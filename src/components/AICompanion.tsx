import { useEffect, useRef, useState } from 'react';
import { BookOpen, Bookmark, ChevronRight, Sparkles, Send, Settings } from 'lucide-react';
import type { UserProfile, AISettings, Section } from '../types/mindo';
import { actions, askAI, sectionAIContext } from '../services/aiService';
import type { ChatMessage } from '../services/aiTransport';
import { RichText } from './Visuals';

export function AICompanion({section,settings,profile,save,selection='',standalone=false,openSettings}:{section:Section;settings:AISettings;profile:UserProfile;save:(text:string)=>void;selection?:string;standalone?:boolean;openSettings?:()=>void}) {
 const [query,setQuery]=useState('');
 const [answer,setAnswer]=useState('');
 const [loading,setLoading]=useState(false);
 const [mock,setMock]=useState(!settings.key.trim());
 const [error,setError]=useState('');
 const [action,setAction]=useState(actions[0]);
 const [history,setHistory]=useState<ChatMessage[]>([]);
 const request=useRef<AbortController|null>(null);
 useEffect(()=>{request.current?.abort();setAnswer('');setHistory([]);setError('');setQuery('');setLoading(false);return()=>request.current?.abort();},[section.id,settings.key,settings.model,settings.baseUrl]);
 const explain=async(a:string)=>{
  if(loading)return;
  const controller=new AbortController();request.current=controller;
  const prompt=query.trim()||selection||section.title;
  setLoading(true);setError('');setAction(a);
  try {
   const result=await askAI(prompt,sectionAIContext(section,selection),a,settings,profile,{signal:controller.signal,history});
   if(controller.signal.aborted)return;
   setAnswer(result.text);setMock(result.mock);setError(result.error||'');setQuery('');
   if(!result.mock)setHistory(h=>[...h,{role:'user',content:prompt},{role:'assistant',content:result.text}].slice(-6) as ChatMessage[]);
  } catch { if(!controller.signal.aborted)setError('Chưa nhận được phản hồi. Bạn có thể thử lại.'); }
  finally {if(request.current===controller)setLoading(false);}
 };
 return <div className={`ai-companion ${standalone?'standalone panel':''}`}>
  <div className="ai-header"><div className="ai-orb"><Sparkles size={18}/></div><div><strong>Trợ giảng bên trang sách</strong><span>{section.pdfPages?.length?`Theo trang ${section.pdfPages.join(', ')}`:'Theo phần đang đọc'}</span></div></div>
  <div className="ai-scroll">
   {!settings.key.trim()&&<div className="ai-connection"><strong>Bạn đang học ngoại tuyến</strong><p>Kết nối AI để hỏi theo tài liệu và nhận diện công thức.</p>{openSettings&&<button className="text-button" onClick={openSettings}><Settings size={15}/>Kết nối AI</button>}</div>}
   {error&&<div className="ai-error" role="alert"><p>{error}</p><button className="text-button" disabled={loading} onClick={()=>void explain(action)}>Thử lại</button>{openSettings&&<button className="text-button" onClick={openSettings}>Mở Cài đặt</button>}</div>}
   {!answer&&!loading&&<div className="ai-welcome"><h3>Bạn muốn hiểu rõ điều gì?</h3><p>Thử tự diễn đạt một ý trước. Mình sẽ giúp bạn kiểm tra và nối những chỗ còn thiếu.</p><div className="ai-suggestions">{[actions[0],actions[3],'Gợi ý để tự tìm lời giải'].map(a=><button key={a} onClick={()=>void explain(a)}><Sparkles size={15}/>{a}<ChevronRight size={13}/></button>)}<details><summary>Các cách khám phá khác</summary>{[actions[1],actions[2],actions[4],actions[5]].map(a=><button key={a} onClick={()=>void explain(a)}>{a}<ChevronRight size={13}/></button>)}</details></div></div>}
   {loading&&<div className="thinking" role="status"><Sparkles size={20}/>Đang đọc cùng bạn…<button className="text-button" onClick={()=>{request.current?.abort();setLoading(false);}}>Dừng</button></div>}
   {answer&&!loading&&<div className="ai-response"><span className="response-label"><Sparkles size={14}/>{mock?'Gợi ý ngoại tuyến':action}</span><p><RichText text={answer}/></p><div className="ai-source"><BookOpen size={14}/>{section.title}{section.pdfPages?.length?` · Trang ${section.pdfPages.join(', ')}`:''}</div><button className="text-button" onClick={()=>save(answer)}><Bookmark size={15}/>Lưu cách hiểu này</button><button className="text-button muted" onClick={()=>{setAnswer('');setHistory([]);setError('');}}>Bắt đầu câu hỏi mới</button></div>}
  </div>
  <div className="ai-input-area">{selection&&<div className="selection-chip">Đang hỏi về: {selection.slice(0,140)}</div>}<form className="ai-input" onSubmit={e=>{e.preventDefault();if(query.trim()&&!loading)void explain(action);}}><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={answer?'Hỏi tiếp về điều vừa giải thích…':'Mình chưa hiểu vì sao…'} aria-label="Câu hỏi cho AI"/><button aria-label="Gửi câu hỏi" disabled={loading||!query.trim()}><Send size={16}/></button></form><span className="ai-footnote">{loading?'Đang gửi yêu cầu':answer&&!mock?'Phản hồi từ AI · Đối chiếu với tài liệu':settings.key.trim()?'Đã có khóa API · Sẵn sàng hỏi':'Gợi ý tự học · Không gọi API'}</span></div>
 </div>;
}
