import { createClient } from '@supabase/supabase-js';

// الحصول على مفاتيح Supabase من متغيرات البيئة
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

// إنشاء عميل Supabase
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// أنواع البيانات
export interface Book {
  id: string;
  title: string;
  author: string;
  category: string;
  pages: number;
  year: number;
  description: string;
  created_at: string;
  updated_at: string;
}

export interface Lesson {
  id: string;
  title: string;
  instructor: string;
  category: string;
  duration: number;
  date: string;
  views: number;
  type: 'مباشر' | 'مسجل';
  description: string;
  created_at: string;
  updated_at: string;
}

export interface News {
  id: string;
  title: string;
  content: string;
  date: string;
  category: string;
  created_at: string;
  updated_at: string;
}

export interface Dictionary {
  id: string;
  term: string;
  category: string;
  definition: string;
  examples: string[];
  created_at: string;
  updated_at: string;
}

export interface Comment {
  id: string;
  content: string;
  author: string;
  email: string;
  item_id: string;
  item_type: 'book' | 'lesson' | 'news';
  created_at: string;
  updated_at: string;
}

// دوال للتعامل مع الكتب
export const booksService = {
  async getAll() {
    const { data, error } = await supabase
      .from('books')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data as Book[];
  },

  async create(book: Omit<Book, 'id' | 'created_at' | 'updated_at'>) {
    const { data, error } = await supabase
      .from('books')
      .insert([{
        ...book,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      }])
      .select()
      .single();
    
    if (error) throw error;
    return data as Book;
  },

  async update(id: string, updates: Partial<Book>) {
    const { data, error } = await supabase
      .from('books')
      .update({
        ...updates,
        updated_at: new Date().toISOString(),
      })
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    return data as Book;
  },

  async delete(id: string) {
    const { error } = await supabase
      .from('books')
      .delete()
      .eq('id', id);
    
    if (error) throw error;
  },
};

// دوال للتعامل مع الدروس
export const lessonsService = {
  async getAll() {
    const { data, error } = await supabase
      .from('lessons')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data as Lesson[];
  },

  async create(lesson: Omit<Lesson, 'id' | 'created_at' | 'updated_at'>) {
    const { data, error } = await supabase
      .from('lessons')
      .insert([{
        ...lesson,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      }])
      .select()
      .single();
    
    if (error) throw error;
    return data as Lesson;
  },

  async update(id: string, updates: Partial<Lesson>) {
    const { data, error } = await supabase
      .from('lessons')
      .update({
        ...updates,
        updated_at: new Date().toISOString(),
      })
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    return data as Lesson;
  },

  async delete(id: string) {
    const { error } = await supabase
      .from('lessons')
      .delete()
      .eq('id', id);
    
    if (error) throw error;
  },
};

// دوال للتعامل مع الأخبار
export const newsService = {
  async getAll() {
    const { data, error } = await supabase
      .from('news')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data as News[];
  },

  async create(news: Omit<News, 'id' | 'created_at' | 'updated_at'>) {
    const { data, error } = await supabase
      .from('news')
      .insert([{
        ...news,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      }])
      .select()
      .single();
    
    if (error) throw error;
    return data as News;
  },

  async update(id: string, updates: Partial<News>) {
    const { data, error } = await supabase
      .from('news')
      .update({
        ...updates,
        updated_at: new Date().toISOString(),
      })
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    return data as News;
  },

  async delete(id: string) {
    const { error } = await supabase
      .from('news')
      .delete()
      .eq('id', id);
    
    if (error) throw error;
  },
};

// دوال للتعامل مع المعاجم
export const dictionaryService = {
  async getAll() {
    const { data, error } = await supabase
      .from('dictionary')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data as Dictionary[];
  },

  async create(dict: Omit<Dictionary, 'id' | 'created_at' | 'updated_at'>) {
    const { data, error } = await supabase
      .from('dictionary')
      .insert([{
        ...dict,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      }])
      .select()
      .single();
    
    if (error) throw error;
    return data as Dictionary;
  },

  async update(id: string, updates: Partial<Dictionary>) {
    const { data, error } = await supabase
      .from('dictionary')
      .update({
        ...updates,
        updated_at: new Date().toISOString(),
      })
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    return data as Dictionary;
  },

  async delete(id: string) {
    const { error } = await supabase
      .from('dictionary')
      .delete()
      .eq('id', id);
    
    if (error) throw error;
  },
};

// دوال للتعامل مع التعليقات
export const commentsService = {
  async getByItem(itemId: string, itemType: 'book' | 'lesson' | 'news') {
    const { data, error } = await supabase
      .from('comments')
      .select('*')
      .eq('item_id', itemId)
      .eq('item_type', itemType)
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data as Comment[];
  },

  async create(comment: Omit<Comment, 'id' | 'created_at' | 'updated_at'>) {
    const { data, error } = await supabase
      .from('comments')
      .insert([{
        ...comment,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      }])
      .select()
      .single();
    
    if (error) throw error;
    return data as Comment;
  },

  async delete(id: string) {
    const { error } = await supabase
      .from('comments')
      .delete()
      .eq('id', id);
    
    if (error) throw error;
  },
};
