import { useEffect, useRef, useState } from 'react';
import { Check, GraduationCap, X } from 'lucide-react';
import type { UserProfile } from '../types/mindo';
import { profileInitials } from '../services/userProfile';

export function ProfileModal({ profile, close, save }: { profile: UserProfile; close: () => void; save: (profile: UserProfile) => void }) {
  const [draft, setDraft] = useState(profile);
  const dialogRef = useRef<HTMLFormElement>(null);
  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null;
    dialogRef.current?.querySelector('input')?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close();
      if (event.key !== 'Tab') return;
      const controls = dialogRef.current?.querySelectorAll<HTMLElement>('button, input, textarea');
      if (!controls?.length) return;
      const first = controls[0], last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('keydown', onKey); previousFocus?.focus(); };
  }, [close]);
  return <div className="modal-overlay" onClick={close}>
    <form ref={dialogRef} className="modal profile-modal" role="dialog" aria-modal="true" aria-labelledby="profile-title" onClick={event => event.stopPropagation()} onSubmit={event => {
      event.preventDefault();
      if (!draft.displayName.trim() || !draft.major.trim() || !draft.learningGoal.trim()) return;
      save({ ...draft, displayName: draft.displayName.trim(), major: draft.major.trim(), learningGoal: draft.learningGoal.trim() });
    }}>
      <div className="modal-heading"><span className="stat-icon mint"><GraduationCap size={23}/></span><button type="button" className="icon-button" aria-label="Đóng hồ sơ" onClick={close}><X size={20}/></button></div>
      <h2 id="profile-title">Hồ sơ người học</h2>
      <p>Một chút về bạn, để mỗi lần học gần hơn với điều bạn muốn hiểu.</p>
      <div className="profile-preview"><div className="avatar">{profileInitials(draft.displayName)}</div><strong>{draft.displayName || 'Tên của bạn'}</strong></div>
      <label>Tên hiển thị<input required maxLength={80} autoComplete="name" value={draft.displayName} onChange={e => setDraft({ ...draft, displayName: e.target.value })}/></label>
      <label>Ngành học / lĩnh vực<input required maxLength={160} value={draft.major} onChange={e => setDraft({ ...draft, major: e.target.value })}/></label>
      <label>Mục tiêu học tập<textarea required maxLength={500} value={draft.learningGoal} onChange={e => setDraft({ ...draft, learningGoal: e.target.value })}/></label>
      <label>Mục tiêu mỗi ngày (phút)<input required type="number" min={1} max={1440} step={1} value={Number.isNaN(draft.dailyTargetMinutes) ? '' : draft.dailyTargetMinutes} onChange={e => setDraft({ ...draft, dailyTargetMinutes: e.target.valueAsNumber })}/></label>
      <p>Hồ sơ được lưu trên thiết bị này. Ngành học và mục tiêu giúp AI chọn cách giải thích phù hợp.</p>
      <div className="modal-actions"><button type="button" className="button secondary" onClick={close}>Hủy</button><button type="submit" className="button"><Check size={16}/>Lưu hồ sơ</button></div>
    </form>
  </div>;
}
