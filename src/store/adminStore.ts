import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Book {
  id: string;
  title: string;
  author: string;
  category: string;
  pages: number;
  year: number;
  description: string;
  image?: string;
}

export interface Lesson {
  id: string;
  title: string;
  instructor: string;
  category: string;
  duration: number;
  date: string;
  views: number;
  type: 'live' | 'recorded';
  description: string;
}

export interface News {
  id: string;
  title: string;
  content: string;
  date: string;
  category: string;
  image?: string;
}

export interface Dictionary {
  id: string;
  term: string;
  definition: string;
  category: string;
  examples?: string[];
}

interface AdminStore {
  // Admin Auth
  isAdminLoggedIn: boolean;
  adminPassword: string;
  setAdminPassword: (password: string) => void;
  loginAdmin: (password: string) => boolean;
  logoutAdmin: () => void;

  // Books Management
  books: Book[];
  addBook: (book: Omit<Book, 'id'>) => void;
  updateBook: (id: string, book: Partial<Book>) => void;
  deleteBook: (id: string) => void;

  // Lessons Management
  lessons: Lesson[];
  addLesson: (lesson: Omit<Lesson, 'id'>) => void;
  updateLesson: (id: string, lesson: Partial<Lesson>) => void;
  deleteLesson: (id: string) => void;

  // News Management
  news: News[];
  addNews: (newsItem: Omit<News, 'id'>) => void;
  updateNews: (id: string, newsItem: Partial<News>) => void;
  deleteNews: (id: string) => void;

  // Dictionary Management
  dictionaries: Dictionary[];
  addDictionary: (dict: Omit<Dictionary, 'id'>) => void;
  updateDictionary: (id: string, dict: Partial<Dictionary>) => void;
  deleteDictionary: (id: string) => void;
}

const generateId = () => Math.random().toString(36).substr(2, 9);

export const useAdminStore = create<AdminStore>()(
  persist(
    (set) => ({
      // Admin Auth
      isAdminLoggedIn: false,
      adminPassword: 'admin123', // كلمة المرور الافتراضية - يمكن تغييرها من لوحة التحكم
      setAdminPassword: (password: string) =>
        set({ adminPassword: password }),
      loginAdmin: (password: string) => {
        const store = useAdminStore.getState();
        if (password === store.adminPassword) {
          set({ isAdminLoggedIn: true });
          return true;
        }
        return false;
      },
      logoutAdmin: () => set({ isAdminLoggedIn: false }),

      // Books Management
      books: [
        {
          id: '1',
          title: 'المحقق الخراساني',
          author: 'المحقق الخراساني',
          category: 'أصول',
          pages: 520,
          year: 1329,
          description: 'من أهم كتب الأصول في الحوزة العلمية، يُدرَّس في مرحلة السطوح',
        },
        {
          id: '2',
          title: 'الشيخ الأنصاري',
          author: 'الشيخ الأنصاري',
          category: 'فقه',
          pages: 720,
          year: 1281,
          description: 'موسوعة فقهية شاملة في أحكام التجارة والمعاملات',
        },
        {
          id: '3',
          title: 'الشيخ ميثم البحراني',
          author: 'الشيخ ميثم البحراني',
          category: 'عقائد',
          pages: 200,
          year: 699,
          description: 'رسالة عقدية موجزة مع شرح وافٍ في أصول الدين',
        },
      ],
      addBook: (book: Omit<Book, 'id'>) =>
        set((state) => ({
          books: [...state.books, { ...book, id: generateId() }],
        })),
      updateBook: (id: string, book: Partial<Book>) =>
        set((state) => ({
          books: state.books.map((b) => (b.id === id ? { ...b, ...book } : b)),
        })),
      deleteBook: (id: string) =>
        set((state) => ({
          books: state.books.filter((b) => b.id !== id),
        })),

      // Lessons Management
      lessons: [
        {
          id: '1',
          title: 'بحث خارج',
          instructor: 'السيد كاظم الحائري',
          category: 'أصول الفقه',
          duration: 55,
          date: '٣٠ آذار ٢٠٢٦',
          views: 1200,
          type: 'recorded',
          description: 'درس متقدم في أصول الفقه',
        },
        {
          id: '2',
          title: 'سطوح',
          instructor: 'الشيخ باقر الإيرواني',
          category: 'فقه المعاملات',
          duration: 45,
          date: '٣١ آذار ٢٠٢٦',
          views: 430,
          type: 'recorded',
          description: 'درس في فقه المعاملات',
        },
      ],
      addLesson: (lesson: Omit<Lesson, 'id'>) =>
        set((state) => ({
          lessons: [...state.lessons, { ...lesson, id: generateId() }],
        })),
      updateLesson: (id: string, lesson: Partial<Lesson>) =>
        set((state) => ({
          lessons: state.lessons.map((l) =>
            l.id === id ? { ...l, ...lesson } : l
          ),
        })),
      deleteLesson: (id: string) =>
        set((state) => ({
          lessons: state.lessons.filter((l) => l.id !== id),
        })),

      // News Management
      news: [
        {
          id: '1',
          title: 'انطلاق الدروس الحوزوية بعد عطلة الربيع',
          content:
            'تعلن الحوزة العلمية الرقمية عن استئناف الدروس في جميع المراحل ابتداءً من الأول من رمضان المبارك',
          date: '٣١ آذار ٢٠٢٦',
          category: 'إعلانات',
        },
        {
          id: '2',
          title: 'إضافة مجموعة جديدة من مخطوطات النجف',
          content:
            'تم إضافة أكثر من 200 مخطوطة نادرة من مكتبة الإمام الحكيم رقمياً للمنصة',
          date: '٢٨ آذار ٢٠٢٦',
          category: 'مكتبة',
        },
      ],
      addNews: (newsItem: Omit<News, 'id'>) =>
        set((state) => ({
          news: [...state.news, { ...newsItem, id: generateId() }],
        })),
      updateNews: (id: string, newsItem: Partial<News>) =>
        set((state) => ({
          news: state.news.map((n) =>
            n.id === id ? { ...n, ...newsItem } : n
          ),
        })),
      deleteNews: (id: string) =>
        set((state) => ({
          news: state.news.filter((n) => n.id !== id),
        })),

      // Dictionary Management
      dictionaries: [
        {
          id: '1',
          term: 'الفقه',
          definition: 'العلم بالأحكام الشرعية العملية المكتسب من أدلتها التفصيلية',
          category: 'مصطلحات إسلامية',
          examples: ['فقه المعاملات', 'فقه العبادات'],
        },
      ],
      addDictionary: (dict: Omit<Dictionary, 'id'>) =>
        set((state) => ({
          dictionaries: [...state.dictionaries, { ...dict, id: generateId() }],
        })),
      updateDictionary: (id: string, dict: Partial<Dictionary>) =>
        set((state) => ({
          dictionaries: state.dictionaries.map((d) =>
            d.id === id ? { ...d, ...dict } : d
          ),
        })),
      deleteDictionary: (id: string) =>
        set((state) => ({
          dictionaries: state.dictionaries.filter((d) => d.id !== id),
        })),
    }),
    {
      name: 'admin-store',
    }
  )
);
