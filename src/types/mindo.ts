export type View = 'dashboard' | 'reader' | 'structure' | 'context' | 'active' | 'learning';
export interface Section { id: string; title: string; subtitle: string; minutes: number; objective: string; terms: string[]; paragraphs: string[]; formula?: string; symbols?: string; completed: boolean; pdfPages?: number[]; extraction?: 'text' | 'needs-ocr' | 'ocr'; }
export interface StudyDocument { id: string; title: string; subject: string; description: string; sections: Section[]; pageCount: number; color: string; uploaded?: boolean; }
export interface Note { id: string; docId: string; sectionId: string; text: string; quote?: string; kind: 'note' | 'highlight' | 'explanation'; date: string; }
export interface SavedFormula { id: string; docId: string; sectionId: string; formula: string; title: string; symbols: string; }
export interface StudyState { documents: StudyDocument[]; currentDocId: string; currentSectionId: string; notes: Note[]; formulas: SavedFormula[]; ratings: Record<string, number>; missed: string[]; dark: boolean; activity: string[]; }
export interface AISettings { key: string; baseUrl: string; model: string; visionModel?: string; }
export interface UserProfile { displayName: string; major: string; learningGoal: string; dailyTargetMinutes: number; }
export interface Question { id: string; question: string; options: string[]; answer: number; explanation: string; sectionId: string; }

