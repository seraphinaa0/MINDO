import { useEffect, useState } from 'react';

const storageKey = 'mindo_daily_study_time';
const today = () => new Date().toLocaleDateString('vi-VN');
function readTime() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || 'null');
    if (saved?.date === today() && Number.isFinite(saved.seconds) && saved.seconds >= 0) return saved.seconds as number;
  } catch { /* Start a fresh day when storage is unavailable. */ }
  return 0;
}

export function useDailyStudyTime(studying: boolean) {
  const [seconds, setSeconds] = useState(readTime);
  useEffect(() => {
    let date = today(), total = readTime(), lastTick = Date.now();
    setSeconds(total);
    const tick = () => {
      const now = Date.now();
      if (date !== today()) { date = today(); total = 0; lastTick = now; }
      if (studying && document.visibilityState === 'visible') total += Math.min((now - lastTick) / 1000, 10);
      lastTick = now;
      setSeconds(total);
      try { localStorage.setItem(storageKey, JSON.stringify({ date, seconds: total })); } catch { /* Time remains available for this session. */ }
    };
    const onVisibility = () => { lastTick = Date.now(); };
    const interval = window.setInterval(tick, 10000);
    document.addEventListener('visibilitychange', onVisibility);
    return () => { tick(); window.clearInterval(interval); document.removeEventListener('visibilitychange', onVisibility); };
  }, [studying]);
  return Math.floor(seconds / 60);
}
