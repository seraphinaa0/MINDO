import { useEffect, useRef, useState } from 'react';
import { Check, Settings, X, ShieldCheck } from 'lucide-react';
import type { AISettings } from '../types/mindo';
import { aiErrorMessage, checkAIConnection } from '../services/aiTransport';
import { Button } from './UI';

export function SettingsModal({settings,close,save}:{settings:AISettings;close:()=>void;save:(s:AISettings)=>void}) {
 const [draft,setDraft]=useState(settings);
 const [checking,setChecking]=useState(false);
 const [status,setStatus]=useState('');
 const revision=useRef(0);
 const closeRef=useRef(close);closeRef.current=close;
 useEffect(()=>{const listener=(e:KeyboardEvent)=>{if(e.key==='Escape')closeRef.current();};window.addEventListener('keydown',listener);return()=>window.removeEventListener('keydown',listener);},[]);
 const edit=(value:Partial<AISettings>)=>{revision.current++;setDraft(d=>({...d,...value}));setStatus('');};
 return <div className="modal-overlay" onClick={close}><form className="modal" role="dialog" aria-modal="true" aria-labelledby="settings-title" onClick={e=>e.stopPropagation()} onSubmit={e=>{e.preventDefault();save({...draft,key:draft.key.trim(),baseUrl:draft.baseUrl.trim(),model:draft.model.trim(),visionModel:draft.visionModel?.trim()});}}>
 <div className="modal-heading"><span className="stat-icon mint"><Settings size={21}/></span><button className="icon-button" type="button" aria-label="Đóng cài đặt" onClick={close}><X size={20}/></button></div><h2 id="settings-title">Kết nối trợ giảng của bạn</h2><p>Dùng AI cho giải thích, câu hỏi tự kiểm tra và nhận diện trang PDF.</p>
 <label>Khóa API<input autoFocus type="password" value={draft.key} onChange={e=>edit({key:e.target.value})} placeholder="sk-…" autoComplete="off"/></label><label>Địa chỉ API<input required type="url" value={draft.baseUrl} onChange={e=>edit({baseUrl:e.target.value})}/></label><label>Mô hình trợ giảng<input required value={draft.model} onChange={e=>edit({model:e.target.value})}/></label><label>Mô hình đọc ảnh PDF (tùy chọn)<input value={draft.visionModel||''} onChange={e=>edit({visionModel:e.target.value})} placeholder="Để trống để dùng cùng mô hình trợ giảng"/></label>
 <div className="connection-check"><Button secondary disabled={checking||!draft.key.trim()||!draft.model.trim()} onClick={async()=>{const version=revision.current;setChecking(true);setStatus('Đang kiểm tra kết nối…');try{await checkAIConnection(draft);if(version===revision.current)setStatus('Đã kết nối mô hình trợ giảng. OCR cần mô hình hỗ trợ hình ảnh.');}catch(error){if(version===revision.current)setStatus(aiErrorMessage(error));}finally{setChecking(false);}}}>{checking?'Đang kiểm tra…':'Kiểm tra kết nối'}</Button><p role="status">{status}</p></div>
 <div className="settings-notice"><ShieldCheck size={17}/><span>Khóa chỉ giữ trong phiên này. Nhà cung cấp API nhận phần tài liệu, ngành học và mục tiêu khi hỏi AI; OCR gửi ảnh trang được chọn. Kiểm tra kết nối sẽ gửi một yêu cầu ngắn.</span></div><div className="modal-actions"><Button secondary onClick={close}>Đóng</Button><button className="button" type="submit"><Check size={16}/>Lưu cài đặt</button></div></form></div>;
}
