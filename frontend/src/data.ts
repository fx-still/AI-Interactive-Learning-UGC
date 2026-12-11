export const subjects = ['Mathematics', 'Physics', 'Computer Science', 'Biology', 'Economics'] as const;
export type Subject = typeof subjects[number];
export type Art = 'dice' | 'orbit' | 'tree' | 'cell' | 'chart' | 'wave';
export interface Book {
  id: string;
  title: string;
  subject: Subject;
  author: string;
  modules: number;
  likes: number;
  art: Art;
  owned?: boolean;
}
export const books: Book[] = [
  { id: 'probability-in-play', title: 'Probability in Play', subject: 'Mathematics', author: 'Maya Chen', modules: 8, likes: 124, art: 'dice' },
  { id: 'physics-of-motion', title: 'The Physics of Motion', subject: 'Physics', author: 'Jordan Lee', modules: 12, likes: 98, art: 'orbit' },
  { id: 'algorithms-unpacked', title: 'Algorithms Unpacked', subject: 'Computer Science', author: 'Sam Rivera', modules: 10, likes: 156, art: 'tree' },
  { id: 'inside-the-cell', title: 'Inside the Cell', subject: 'Biology', author: 'Aisha Patel', modules: 9, likes: 87, art: 'cell' },
  { id: 'economics-everyday', title: 'Economics, Everyday', subject: 'Economics', author: 'Noah Brooks', modules: 7, likes: 65, art: 'chart' },
  { id: 'calculus-in-motion', title: 'Calculus in Motion', subject: 'Mathematics', author: 'Alex Morgan', modules: 11, likes: 112, art: 'wave', owned: true },
  { id: 'chance-and-choice', title: 'Chance & Choice', subject: 'Mathematics', author: 'Alex Morgan', modules: 4, likes: 0, art: 'dice', owned: true },
];
const detailTemplate = import.meta.env.VITE_TEXTBOOK_DETAIL_URL || '/textbooks/:id';
export const createUrl = import.meta.env.VITE_CREATE_TEXTBOOK_URL || '/create';
export const detailUrl = (id: string) => detailTemplate.replaceAll(':id', encodeURIComponent(id));

