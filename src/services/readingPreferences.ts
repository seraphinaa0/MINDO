export interface ReadingPreferences { fontSize: number; lineHeight: number; }
export const readingPreferencesKey = 'mindo_reading_preferences';
export function readReadingPreferences(): ReadingPreferences {
  try {
    const saved = JSON.parse(localStorage.getItem(readingPreferencesKey) || 'null');
    return {
      fontSize: Number.isInteger(saved?.fontSize) && saved.fontSize >= 16 && saved.fontSize <= 26 ? saved.fontSize : 19,
      lineHeight: saved?.lineHeight === 2 ? 2 : 1.8,
    };
  } catch { return { fontSize: 19, lineHeight: 1.8 }; }
}
