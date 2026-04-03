import { useState, useEffect } from 'react';
import { booksService, lessonsService, newsService, dictionaryService, commentsService, Book, Lesson, News, Dictionary, Comment } from '@/lib/supabase';

export function useBooks() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadBooks();
  }, []);

  const loadBooks = async () => {
    try {
      setLoading(true);
      const data = await booksService.getAll();
      setBooks(data);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'حدث خطأ');
    } finally {
      setLoading(false);
    }
  };

  const addBook = async (book: Omit<Book, 'id' | 'created_at' | 'updated_at'>) => {
    try {
      const newBook = await booksService.create(book);
      setBooks([newBook, ...books]);
      return newBook;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'خطأ في إضافة الكتاب');
      throw err;
    }
  };

  const updateBook = async (id: string, updates: Partial<Book>) => {
    try {
      const updated = await booksService.update(id, updates);
      setBooks(books.map(b => b.id === id ? updated : b));
      return updated;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'خطأ في تحديث الكتاب');
      throw err;
    }
  };

  const deleteBook = async (id: string) => {
    try {
      await booksService.delete(id);
      setBooks(books.filter(b => b.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'خطأ في حذف الكتاب');
      throw err;
    }
  };

  return { books, loading, error, addBook, updateBook, deleteBook, loadBooks };
}

export function useLessons() {
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadLessons();
  }, []);

  const loadLessons = async () => {
    try {
      setLoading(true);
      const data = await lessonsService.getAll();
      setLessons(data);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'حدث خطأ');
    } finally {
      setLoading(false);
    }
  };

  const addLesson = async (lesson: Omit<Lesson, 'id' | 'created_at' | 'updated_at'>) => {
    try {
      const newLesson = await lessonsService.create(lesson);
      setLessons([newLesson, ...lessons]);
      return newLesson;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'خطأ في إضافة الدرس');
      throw err;
    }
  };

  const updateLesson = async (id: string, updates: Partial<Lesson>) => {
    try {
      const updated = await lessonsService.update(id, updates);
      setLessons(lessons.map(l => l.id === id ? updated : l));
      return updated;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'خطأ في تحديث الدرس');
      throw err;
    }
  };

  const deleteLesson = async (id: string) => {
    try {
      await lessonsService.delete(id);
      setLessons(lessons.filter(l => l.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'خطأ في حذف الدرس');
      throw err;
    }
  };

  return { lessons, loading, error, addLesson, updateLesson, deleteLesson, loadLessons };
}

export function useNews() {
  const [news, setNews] = useState<News[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadNews();
  }, []);

  const loadNews = async () => {
    try {
      setLoading(true);
      const data = await newsService.getAll();
      setNews(data);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'حدث خطأ');
    } finally {
      setLoading(false);
    }
  };

  const addNews = async (newsItem: Omit<News, 'id' | 'created_at' | 'updated_at'>) => {
    try {
      const newNews = await newsService.create(newsItem);
      setNews([newNews, ...news]);
      return newNews;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'خطأ في إضافة الخبر');
      throw err;
    }
  };

  const updateNews = async (id: string, updates: Partial<News>) => {
    try {
      const updated = await newsService.update(id, updates);
      setNews(news.map(n => n.id === id ? updated : n));
      return updated;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'خطأ في تحديث الخبر');
      throw err;
    }
  };

  const deleteNews = async (id: string) => {
    try {
      await newsService.delete(id);
      setNews(news.filter(n => n.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'خطأ في حذف الخبر');
      throw err;
    }
  };

  return { news, loading, error, addNews, updateNews, deleteNews, loadNews };
}

export function useDictionary() {
  const [dictionary, setDictionary] = useState<Dictionary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadDictionary();
  }, []);

  const loadDictionary = async () => {
    try {
      setLoading(true);
      const data = await dictionaryService.getAll();
      setDictionary(data);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'حدث خطأ');
    } finally {
      setLoading(false);
    }
  };

  const addTerm = async (term: Omit<Dictionary, 'id' | 'created_at' | 'updated_at'>) => {
    try {
      const newTerm = await dictionaryService.create(term);
      setDictionary([newTerm, ...dictionary]);
      return newTerm;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'خطأ في إضافة المصطلح');
      throw err;
    }
  };

  const updateTerm = async (id: string, updates: Partial<Dictionary>) => {
    try {
      const updated = await dictionaryService.update(id, updates);
      setDictionary(dictionary.map(d => d.id === id ? updated : d));
      return updated;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'خطأ في تحديث المصطلح');
      throw err;
    }
  };

  const deleteTerm = async (id: string) => {
    try {
      await dictionaryService.delete(id);
      setDictionary(dictionary.filter(d => d.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'خطأ في حذف المصطلح');
      throw err;
    }
  };

  return { dictionary, loading, error, addTerm, updateTerm, deleteTerm, loadDictionary };
}

export function useComments(itemId: string, itemType: 'book' | 'lesson' | 'news') {
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadComments();
  }, [itemId, itemType]);

  const loadComments = async () => {
    try {
      setLoading(true);
      const data = await commentsService.getByItem(itemId, itemType);
      setComments(data);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'حدث خطأ');
    } finally {
      setLoading(false);
    }
  };

  const addComment = async (content: string, author: string, email: string) => {
    try {
      const newComment = await commentsService.create({
        content,
        author,
        email,
        item_id: itemId,
        item_type: itemType,
      });
      setComments([newComment, ...comments]);
      return newComment;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'خطأ في إضافة التعليق');
      throw err;
    }
  };

  const deleteComment = async (id: string) => {
    try {
      await commentsService.delete(id);
      setComments(comments.filter(c => c.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'خطأ في حذف التعليق');
      throw err;
    }
  };

  return { comments, loading, error, addComment, deleteComment, loadComments };
}
