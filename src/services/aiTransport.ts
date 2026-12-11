import type { AISettings } from '../types/mindo';

export interface ChatMessage { role: 'system' | 'user' | 'assistant'; content: string | Array<Record<string, unknown>>; }
export function aiErrorMessage(error: unknown): string {
 if (error instanceof DOMException && error.name === 'TimeoutError') return 'AI phản hồi quá lâu. Hãy thử lại hoặc chọn mô hình khác trong Cài đặt.';
 if (error instanceof TypeError) return 'Không kết nối được AI. Kiểm tra mạng, địa chỉ API và quyền CORS của nhà cung cấp.';
 return error instanceof Error ? error.message : 'Chưa kết nối được AI. Hãy kiểm tra Cài đặt.';
}

export async function requestChat(settings: AISettings, messages: ChatMessage[], options: { signal?: AbortSignal; timeout?: number; vision?: boolean; temperature?: number } = {}): Promise<string> {
 if (!settings.key.trim()) throw new Error('Thêm khóa API trong Cài đặt để dùng AI.');
 const endpoint = new URL(settings.baseUrl.trim());
 if (!['http:', 'https:'].includes(endpoint.protocol)) throw new Error('Địa chỉ API phải bắt đầu bằng https:// hoặc http://.');
 endpoint.pathname = endpoint.pathname.replace(/\/+$/, '').replace(/\/chat\/completions$/, '') + '/chat/completions';
 const controller = new AbortController();
 const abort = () => controller.abort(options.signal?.reason);
 if (options.signal?.aborted) abort();
 options.signal?.addEventListener('abort', abort, { once: true });
 const timer = setTimeout(() => controller.abort(new DOMException('Timed out', 'TimeoutError')), options.timeout ?? 45000);
 try {
  const response = await fetch(endpoint.toString(), {
   method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${settings.key.trim()}` }, signal: controller.signal,
   body: JSON.stringify({ model: options.vision ? settings.visionModel?.trim() || settings.model : settings.model, messages, temperature: options.temperature ?? 0.3 }),
  });
  if (!response.ok) {
   const messages: Record<number, string> = {
    401: 'Khóa API không hợp lệ hoặc đã hết hạn. Hãy cập nhật trong Cài đặt.',
    403: 'Khóa API chưa được phép sử dụng mô hình này. Kiểm tra quyền tại nhà cung cấp.',
    404: 'Không tìm thấy mô hình hoặc địa chỉ API. Kiểm tra Cài đặt.',
    429: 'API đang giới hạn lượt gọi hoặc hết hạn mức. Hãy kiểm tra hạn mức rồi thử lại.',
   };
   throw new Error(messages[response.status] || `AI chưa xử lý được yêu cầu (HTTP ${response.status}). Kiểm tra mô hình${options.vision ? ' hỗ trợ hình ảnh' : ''} trong Cài đặt.`);
  }
  const data = await response.json();
  const content: unknown = data.choices?.[0]?.message?.content;
  const text = typeof content === 'string' ? content : Array.isArray(content) ? content.map(part => typeof part?.text === 'string' ? part.text : '').join('\n') : '';
  if (!text.trim()) throw new Error('AI không trả về nội dung. Hãy thử mô hình khác trong Cài đặt.');
  if (data.choices?.[0]?.finish_reason === 'length') throw new Error('Phản hồi AI bị cắt do giới hạn mô hình. Hãy chọn phần ngắn hơn hoặc mô hình có giới hạn lớn hơn.');
  return text.trim();
 } finally { clearTimeout(timer); options.signal?.removeEventListener('abort', abort); }
}

export async function checkAIConnection(settings: AISettings): Promise<void> {
 await requestChat(settings, [{ role: 'user', content: 'Trả lời đúng một từ: MINDO' }], { timeout: 20000, temperature: 0 });
}
