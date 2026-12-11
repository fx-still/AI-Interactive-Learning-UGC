export const subjects = ['Mathematics', 'Physics', 'Computer Science', 'Biology', 'Economics'] as const;
export type Subject = typeof subjects[number];
export const academicLevels = ['Elementary School', 'Middle School', 'High School', 'Undergraduate', 'Master’s'] as const;
export type AcademicLevel = typeof academicLevels[number];
export type Art = 'dice' | 'orbit' | 'tree' | 'cell' | 'chart' | 'wave';
export interface Book {
  id: string;
  title: string;
  subject: Subject;
  academicLevel: AcademicLevel;
  author: string;
  modules: number;
  likes: number;
  art: Art;
  owned?: boolean;
  publishedAt?: string;
}
export const linearProgramDemoId = 'life-of-a-linear-program';

export const books: Book[] = [
  { id: linearProgramDemoId, academicLevel: 'Undergraduate', title: 'The Life of a Linear Program', subject: 'Mathematics', author: 'LearnSpace Team', modules: 4, likes: 0, publishedAt: '2026-12-11', art: 'chart', owned: true },
  { id: 'probability-in-play', academicLevel: 'Elementary School', title: 'Probability in Play', subject: 'Mathematics', author: 'Maya Chen', modules: 8, likes: 124, publishedAt: '2026-11-18', art: 'dice' },
  { id: 'physics-of-motion', academicLevel: 'High School', title: 'The Physics of Motion', subject: 'Physics', author: 'Jordan Lee', modules: 12, likes: 98, publishedAt: '2026-12-01', art: 'orbit' },
  { id: 'algorithms-unpacked', academicLevel: 'Master’s', title: 'Algorithms Unpacked', subject: 'Computer Science', author: 'Sam Rivera', modules: 10, likes: 156, publishedAt: '2026-11-24', art: 'tree' },
  { id: 'inside-the-cell', academicLevel: 'Middle School', title: 'Inside the Cell', subject: 'Biology', author: 'Aisha Patel', modules: 9, likes: 87, publishedAt: '2026-11-16', art: 'cell' },
  { id: 'economics-everyday', academicLevel: 'Undergraduate', title: 'Economics, Everyday', subject: 'Economics', author: 'Noah Brooks', modules: 7, likes: 65, publishedAt: '2026-12-04', art: 'chart' },
  { id: 'calculus-in-motion', academicLevel: 'Undergraduate', title: 'Calculus in Motion', subject: 'Mathematics', author: 'Alex Morgan', modules: 11, likes: 112, publishedAt: '2026-11-28', art: 'wave', owned: true },
  { id: 'chance-and-choice', academicLevel: 'High School', title: 'Chance & Choice', subject: 'Mathematics', author: 'Alex Morgan', modules: 4, likes: 0, art: 'dice', owned: true },
];
const detailTemplate = import.meta.env.VITE_TEXTBOOK_DETAIL_URL;
export const createUrl = import.meta.env.VITE_CREATE_TEXTBOOK_URL || '/create';
export function detailUrl(id: string) {
  if (detailTemplate) return detailTemplate.replaceAll(':id', encodeURIComponent(id));
  return id === linearProgramDemoId ? '/textbook-demo/index.html' : `/textbooks/${encodeURIComponent(id)}`;
}

