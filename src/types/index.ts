export interface User {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'teacher' | 'researcher' | 'admin';
  level?: 'beginner' | 'intermediate' | 'advanced';
  avatar?: string;
  bio?: string;
  joinedAt: string;
}

export interface Book {
  id: string;
  title: string;
  author: string;
  category: BookCategory;
  era: string;
  description: string;
  pages: number;
  coverColor: string;
  tags: string[];
  isBookmarked?: boolean;
  downloadable: boolean;
  year?: string;
}

export type BookCategory =
  | 'فقه'
  | 'أصول'
  | 'عقائد'
  | 'فلسفة'
  | 'تفسير'
  | 'رجال'
  | 'تاريخ'
  | 'لغة ومنطق';

export interface Lesson {
  id: string;
  title: string;
  teacher: Teacher;
  subject: string;
  level: 'مقدمات' | 'سطوح' | 'بحث خارج';
  duration: string;
  date: string;
  isLive?: boolean;
  viewCount: number;
  description: string;
  thumbnail?: string;
}

export interface Teacher {
  id: string;
  name: string;
  title: string;
  specialty: string;
  bio: string;
  lessonsCount: number;
  studentsCount: number;
  avatar?: string;
}

export interface DictionaryEntry {
  id: string;
  term: string;
  type: DictionaryType;
  definition: string;
  sources: string[];
  relatedTerms: string[];
}

export type DictionaryType =
  | 'لغوي'
  | 'فقهي'
  | 'أصولي'
  | 'رجالي'
  | 'فلسفي';

export interface Question {
  id: string;
  title: string;
  content: string;
  category: string;
  askedBy: string;
  answersCount: number;
  views: number;
  createdAt: string;
  status: 'pending' | 'answered';
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  type: 'درس' | 'عطلة' | 'نشاط' | 'مقال';
  date: string;
  author: string;
}
