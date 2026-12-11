import type { UserProfile } from '../types/mindo';

export const profileStorageKey = 'mindo_user_profile';
export const defaultProfile: UserProfile = {
  displayName: 'Mạnh Tuấn',
  major: 'Vật lý Kỹ thuật – ĐHBK Hà Nội',
  learningGoal: 'Nắm vững bản chất & giảm quá tải nhận thức',
  dailyTargetMinutes: 45,
};

export function readProfile(): UserProfile {
  try {
    const saved = JSON.parse(localStorage.getItem(profileStorageKey) || 'null');
    const text = (key: 'displayName' | 'major' | 'learningGoal') =>
      typeof saved?.[key] === 'string' && saved[key].trim() ? saved[key].trim() : defaultProfile[key];
    return {
      displayName: text('displayName'), major: text('major'), learningGoal: text('learningGoal'),
      dailyTargetMinutes: Number.isInteger(saved?.dailyTargetMinutes) && saved.dailyTargetMinutes >= 1 && saved.dailyTargetMinutes <= 1440
        ? saved.dailyTargetMinutes : defaultProfile.dailyTargetMinutes,
    };
  } catch { return { ...defaultProfile }; }
}

export function profileInitials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  return words.slice(-2).map(word => Array.from(word)[0]).join('').toLocaleUpperCase('vi-VN') || 'MT';
}
