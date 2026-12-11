import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, ScanText, X } from 'lucide-react';
import type { AISettings, Section, StudyDocument } from '../types/mindo';
import { extractPDFPagesWithVision } from '../services/pdfService';
import { aiErrorMessage } from '../services/aiTransport';
import { Button } from './UI';

function parsePages(value: string, count: number): number[] {
 const result = new Set<number>();
 for (const entry of value.split(',')) {
  const match = entry.trim().match(/^(\d+)(?:\s*-\s*(\d+))?$/);
  if (!match) throw new Error('Nhập số trang như 1, 3-5.');
  const first = Number(match[1]), last = Number(match[2] || match[1]);
  if (first < 1 || last > count || last < first) throw new Error(`Chọn trang từ 1 đến ${count}, theo thứ tự tăng dần trong mỗi khoảng.`);
  for (let page = first; page <= last; page++) result.add(page);
 }
 return [...result].sort((a, b) => a - b);
}

export function OCRPanel({ doc, section, settings, onOCR, openSettings, close }: { doc: StudyDocument; section: Section; settings: AISettings; onOCR: (docId: string, sectionId: string, text: string) => void; openSettings: () => void; close: () => void }) {
 const [scope, setScope] = useState('current');
 const [custom, setCustom] = useState('');
 const [busy, setBusy] = useState(false);
 const [status, setStatus] = useState('');
 const [saved, setSaved] = useState(0);
 const request = useRef<AbortController | null>(null);
 useEffect(() => () => request.current?.abort(), [doc.id]);
 const pagesOf = (part: Section) => part.pdfPages?.length ? part.pdfPages : [doc.sections.findIndex(s => s.id === part.id) + 1];
 const pending = [...new Set(doc.sections.filter(s => s.extraction === 'needs-ocr').flatMap(pagesOf))];
 const run = async () => {
  if (busy) return;
  let pages: number[];
  try { pages = scope === 'custom' ? parsePages(custom, doc.pageCount) : scope === 'pending' ? pending : pagesOf(section); }
  catch (error) { setStatus(aiErrorMessage(error)); return; }
  if (!pages.length) { setStatus('Không còn trang nào được đánh dấu cần OCR. Bạn có thể chọn trang cụ thể.'); return; }
  const controller = new AbortController(); request.current = controller;
  const texts = new Map<number, string>();
  setBusy(true); setSaved(0); setStatus('Đang kiểm tra kết quả đã lưu…');
  try {
   await extractPDFPagesWithVision(doc.id, pages, settings, setStatus, {
    signal: controller.signal,
    onPage: (page, text) => {
     texts.set(page, text); setSaved(texts.size);
     for (const part of doc.sections) {
      const partPages = pagesOf(part);
      if (partPages.every(p => texts.has(p))) onOCR(doc.id, part.id, partPages.map(p => texts.get(p)!).join('\n\n'));
     }
    },
   });
   const partial = doc.sections.some(part => pagesOf(part).some(p => texts.has(p)) && !pagesOf(part).every(p => texts.has(p)));
   setStatus(partial ? 'Đã lưu các trang được chọn. Với phần gồm nhiều trang đã gộp, chọn “Phần đang đọc” để cập nhật toàn bộ bản đọc.' : 'Đã lưu kết quả. Chọn Văn bản học tập để đọc; kết quả này không cần gọi lại API.');
  } catch (error) { if (!controller.signal.aborted) setStatus(aiErrorMessage(error)); }
  finally { if (request.current === controller) setBusy(false); }
 };
 return <section className="ocr-workbench" aria-label="Nhận diện tài liệu PDF">
  <div className="workbench-heading"><div><ScanText size={20}/><h2>Đọc rõ chữ, giữ đúng công thức</h2></div><button className="icon-button" aria-label="Đóng công cụ OCR" onClick={close}><X size={18}/></button></div>
  <p>Đối chiếu ảnh trang để khôi phục ký hiệu, phân số và tiếng Việt. Chỉ trang chưa có kết quả lưu mới gửi đến AI.</p>
  {!settings.key.trim() && <div className="ai-connection"><strong>Chưa có khóa API</strong><p>Thêm khóa để nhận diện trang mới. Các trang đã lưu vẫn có thể mở ngoại tuyến.</p><button className="text-button" onClick={openSettings}>Mở Cài đặt AI</button></div>}
  <div className="ocr-controls"><label>Phạm vi<select disabled={busy} value={scope} onChange={e => setScope(e.target.value)}><option value="current">Phần đang đọc ({pagesOf(section).length} trang)</option><option value="pending">Trang cần nhận diện ({pending.length} trang)</option><option value="custom">Chọn số trang</option></select></label>{scope === 'custom' && <label>Số trang<input disabled={busy} value={custom} onChange={e => setCustom(e.target.value)} placeholder="Ví dụ: 1, 3-5"/></label>}<Button disabled={busy} onClick={() => void run()}><ScanText size={16}/>{settings.key.trim() ? 'Nhận diện & lưu' : 'Mở kết quả đã lưu'}</Button>{busy && <Button secondary onClick={() => { request.current?.abort(); setBusy(false); setStatus('Đã dừng. Các trang nhận diện xong vẫn được giữ lại.'); }}>Dừng OCR</Button>}</div>
  <div className="ocr-feedback" role="status">{saved > 0 && <span><CheckCircle2 size={15}/>{saved} trang đã lưu / mở</span>}<p>{status}</p></div>
 </section>;
}
