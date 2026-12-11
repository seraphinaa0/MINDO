import * as pdfjs from 'pdfjs-dist';
import worker from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import type { AISettings, Section, StudyDocument } from '../types/mindo';
import { ocrPdfPagesWithVision, readCachedOCR, type OCRProgress, type OCROptions } from './aiService';
pdfjs.GlobalWorkerOptions.workerSrc = worker;
export { pdfjs };
function openDB(): Promise<IDBDatabase> { return new Promise((resolve,reject)=>{ const req=indexedDB.open('mindo-pdfs',1); req.onupgradeneeded=()=>req.result.createObjectStore('files'); req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);}); }
export async function storePDF(id:string, data:ArrayBuffer) {const db=await openDB(); await new Promise<void>((resolve,reject)=>{const tx=db.transaction('files','readwrite');tx.objectStore('files').put(data,id);tx.oncomplete=()=>resolve();tx.onerror=()=>reject(tx.error);});db.close();}
export async function loadPDF(id:string):Promise<ArrayBuffer|undefined> {const db=await openDB();return new Promise((resolve,reject)=>{const req=db.transaction('files').objectStore('files').get(id);req.onsuccess=()=>{resolve(req.result);db.close();};req.onerror=()=>reject(req.error);});}
async function documentKey(data: ArrayBuffer): Promise<string> {
 const hash = await crypto.subtle.digest('SHA-256', data);
 return Array.from(new Uint8Array(hash), b => b.toString(16).padStart(2, '0')).join('');
}

export function hasCorruptedMathText(text: string): boolean {
 if (/[❑�□\uFFFC]/u.test(text)) return true;
 const lines = text.split(/\r?\n/).map(line => line.trim()).filter(Boolean);
 // A math symbol occupying an entire line often means a fraction or vector lost its layout.
 const isolated = lines.filter(line => /^[IBrπμΦεℰBSENvtq]$/u.test(line));
 if (isolated.length >= 1) return true;
 // Catch flattened fragments such as "2.10 I / B r / (T)" and detached powers.
 if (/\b\d+[.,·×]\s*10\s+(?:[-−]\s*\d+\s+)?[IBrπμ](?:\s+[IBrπμ]|\s*\/)/u.test(text)) return true;
 if (/(?:^|\n)\s*[IBrπμΦεℰ]\s*[=\/×·]\s*(?:\n|$)/u.test(text)) return true;
 const fragments = lines.filter(line => /^[\d\sIBrπμΦεℰBSENvtq=+−\-*/().,·×^_{}]+$/u.test(line) && /[=\/^_×·]\s*$/u.test(line));
 return fragments.length >= 2;
}

export async function renderPdfPageForVision(pdf: pdfjs.PDFDocumentProxy, pageNumber: number, signal?: AbortSignal): Promise<string> {
 signal?.throwIfAborted();
 const page = await pdf.getPage(pageNumber);
 const viewport = page.getViewport({ scale: 2.2 });
 const canvas = document.createElement('canvas');
 canvas.width = Math.ceil(viewport.width); canvas.height = Math.ceil(viewport.height);
 let render: ReturnType<pdfjs.PDFPageProxy['render']> | undefined;
 const abort = () => render?.cancel();
 try {
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Không thể tạo ảnh trang PDF.');
  render = page.render({ canvasContext: context, viewport, background: '#ffffff' });
  signal?.addEventListener('abort', abort, { once: true });
  if (signal?.aborted) abort();
  await render.promise;
  signal?.throwIfAborted();
  return canvas.toDataURL('image/jpeg', 0.92);
 } finally { signal?.removeEventListener('abort', abort); canvas.width = 0; canvas.height = 0; page.cleanup(); }
}

export function withOCRText(section: Section, text: string): Section {
 // Never cut at arbitrary character counts: that can split a LaTeX expression.
 // Keep block math intact even when the model includes blank lines inside it.
 const paragraphs: string[] = [];
 let buffer = '', block = false;
 for (const line of text.split('\n')) {
  if (!line.trim() && !block) { if (buffer.trim()) paragraphs.push(buffer.trim()); buffer = ''; continue; }
  buffer += `${line}\n`;
  if ((line.match(/\$\$/g)?.length || 0) % 2 === 1) block = !block;
 }
 if (buffer.trim()) paragraphs.push(buffer.trim());
 const formula = text.match(/\$\$([\s\S]+?)\$\$/)?.[1] || text.match(/\$([^\n$]+?)\$/)?.[1];
 return { ...section, extraction: 'ocr', formula: section.formula || formula?.trim(), paragraphs: paragraphs.length ? paragraphs : [text], subtitle: 'Đã nhận diện chữ & công thức · Có thể đối chiếu trang gốc', minutes: Math.max(1, Math.ceil(text.split(/\s+/).length / 180)) };
}

export async function extractPDFPagesWithVision(docId: string, pages: number[], settings: AISettings, onProgress?: OCRProgress, options: OCROptions = {}): Promise<Map<number, string>> {
 options.signal?.throwIfAborted();
 const data = await loadPDF(docId);
 if (!data) throw new Error('Không tìm thấy bản PDF. Hãy tải lại tài liệu.');
 const key = await documentKey(data);
 const pdf = await pdfjs.getDocument({ data }).promise;
 try {
  const uniquePages = [...new Set(pages)].sort((a, b) => a - b);
  if (uniquePages.some(page => !Number.isInteger(page) || page < 1 || page > pdf.numPages)) throw new Error('Số trang OCR nằm ngoài tài liệu.');
  return await ocrPdfPagesWithVision(key, uniquePages, page => renderPdfPageForVision(pdf, page, options.signal), settings, onProgress, options);
 }
 finally { await pdf.destroy(); }
}

export async function parsePDF(file: File, settings?: AISettings, onProgress?: OCRProgress, onWarning?: OCRProgress): Promise<StudyDocument> {
 const data = await file.arrayBuffer();
 const key = await documentKey(data);
 const pdf = await pdfjs.getDocument({ data: data.slice(0) }).promise;
 const id = `pdf-${crypto.randomUUID()}`;
 let sections: Section[] = [];
 const ocrPages: number[] = [];
 try {
  for (let i = 1; i <= pdf.numPages; i++) {
   onProgress?.(`Đang đọc lớp văn bản PDF (Trang ${i}/${pdf.numPages})...`);
   const page = await pdf.getPage(i);
   const content = await page.getTextContent();
   const text = content.items.map(item => 'str' in item ? `${item.str}${item.hasEOL ? '\n' : ' '}` : '').join('').normalize('NFC').trim();
   const needsOCR = text.length < 40 || hasCorruptedMathText(text);
   if (needsOCR && !readCachedOCR(key, i)) ocrPages.push(i);
   const section: Section = { id: `${id}-${i}`, title: `Trang ${i}`, subtitle: text.slice(0, 90) || 'Trang hình ảnh', minutes: Math.max(1, Math.ceil(text.split(/\s+/).length / 180)), objective: 'Đọc, xác định ý chính và ghi lại những điều cần làm rõ.', terms: [], paragraphs: [text || 'Trang này chưa có lớp văn bản. Dùng AI OCR & Công thức để nhận diện hoặc xem trang PDF gốc.'], completed: false, pdfPages: [i] };
   section.extraction = needsOCR ? 'needs-ocr' : 'text';
   if (text) section.paragraphs = text.split(/\n\s*\n/).map(p => p.trim()).filter(Boolean);
   const cached = readCachedOCR(key, i);
   sections.push(cached ? withOCRText(section, cached) : section);
   page.cleanup();
  }
  await storePDF(id, data);
  if (ocrPages.length && settings?.key.trim()) {
   const pages = ocrPages.slice(0, 5);
   try { await ocrPdfPagesWithVision(key, pages, page => renderPdfPageForVision(pdf, page), settings, onProgress); }
   catch (error) { onWarning?.(error instanceof Error ? error.message : 'AI OCR chưa hoàn tất. Bạn có thể thử lại trong không gian đọc.'); }
   // Recover every successful page even if a later request failed.
   sections = sections.map((section, i) => { const cached = readCachedOCR(key, i + 1); return cached ? withOCRText(section, cached) : section; });
  }
  return { id, title: file.name.replace(/\.pdf$/i, ''), subject: 'Tài liệu cá nhân', description: file.name, pageCount: sections.length, color: 'amber', uploaded: true, sections };
 } finally { await pdf.destroy(); }
}


