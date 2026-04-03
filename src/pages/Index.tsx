import { Link } from 'react-router-dom';
import { BookOpen, GraduationCap, BookMarked, HelpCircle, Users, Search, ArrowLeft, Star, TrendingUp, Settings } from 'lucide-react';
import { useAdminStore } from '@/store/adminStore';
import BookCard from '@/components/features/BookCard';
import LessonCard from '@/components/features/LessonCard';
import AnnouncementCard from '@/components/features/AnnouncementCard';
import heroBg from '@/assets/hero-bg.jpg';

const FEATURES = [
  { icon: BookOpen, label: 'المكتبة الإلكترونية', desc: 'آلاف الكتب في علوم الفقه والأصول والعقائد والفلسفة', href: '/library', color: 'text-blue-500' },
  { icon: GraduationCap, label: 'الدروس والمحاضرات', desc: 'دروس مسجلة وبث مباشر من كبار علماء الحوزة', href: '/lessons', color: 'text-emerald-500' },
  { icon: BookMarked, label: 'المعاجم العلمية', desc: 'معاجم فقهية وأصولية ولغوية وفلسفية مفهرسة', href: '/dictionary', color: 'text-purple-500' },
  { icon: HelpCircle, label: 'بنك الأسئلة', desc: 'اطرح أسئلتك واحصل على إجابات من العلماء والطلاب', href: '/questions', color: 'text-amber-500' },
  { icon: Users, label: 'شبكة الطلبة', desc: 'تواصل مع طلاب وعلماء الحوزة حول العالم', href: '/', color: 'text-rose-500' },
  { icon: Search, label: 'البحث الذكي', desc: 'ابحث في الكتب والدروس والمقالات بتقنيات متقدمة', href: '/library', color: 'text-indigo-500' },
];

const STATS = [
  { value: '+٥٠٠٠', label: 'كتاب ومخطوطة' },
  { value: '+٢٠٠', label: 'أستاذ وعالم' },
  { value: '+١٠٠٠٠', label: 'طالب مسجل' },
  { value: '+١٥٠٠٠', label: 'درس مسجل' },
];

export default function Index() {
  const { books, lessons, news } = useAdminStore();

  // تحويل البيانات من المخزن إلى صيغة متوافقة مع المكونات
  const booksForDisplay = books.map(book => ({
    id: book.id,
    title: book.title,
    author: book.author,
    category: book.category,
    pages: book.pages,
    year: book.year,
    description: book.description,
  }));

  const lessonsForDisplay = lessons.map(lesson => ({
    id: lesson.id,
    title: lesson.title,
    instructor: lesson.instructor,
    category: lesson.category,
    duration: lesson.duration,
    date: lesson.date,
    views: lesson.views,
    type: lesson.type,
    description: lesson.description,
  }));

  const newsForDisplay = news.map(newsItem => ({
    id: newsItem.id,
    title: newsItem.title,
    content: newsItem.content,
    date: newsItem.date,
    category: newsItem.category,
  }));

  return (
    <div>
      {/* ─── Hero ─── */}
      <section className="relative min-h-[600px] flex items-center overflow-hidden">
        <img src={heroBg} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 hero-overlay" />
        <div className="absolute inset-0 islamic-pattern opacity-30" />

        <div className="relative container mx-auto px-4 py-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-gold/20 border border-gold/40 rounded-full px-4 py-1.5 mb-6">
              <Star size={14} className="text-gold" fill="currentColor" />
              <span className="text-gold text-sm font-medium">المرجع الأول للدراسة الحوزوية الرقمية</span>
            </div>

            <h1 className="font-cairo font-black text-5xl sm:text-6xl text-white leading-tight mb-6">
              الحوزة العلمية
              <br />
              <span className="text-gold">الرقمية الشاملة</span>
            </h1>

            <p className="text-white/80 text-xl leading-relaxed mb-8 max-w-2xl">
              منصة متكاملة تجمع علوم الفقه والأصول والعقائد والفلسفة والتفسير في مكان واحد، لخدمة طلبة الحوزة في النجف والعالم.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                to="/library"
                className="gold-gradient text-navy font-bold px-8 py-3.5 rounded-xl hover:opacity-90 transition-all text-base flex items-center gap-2 shadow-lg"
              >
                استعرض المكتبة
                <ArrowLeft size={18} />
              </Link>
              <Link
                to="/lessons"
                className="bg-white/15 border border-white/30 text-white font-bold px-8 py-3.5 rounded-xl hover:bg-white/25 transition-all text-base backdrop-blur-sm"
              >
                ابدأ التعلم
              </Link>
              <Link
                to="/admin/login"
                className="bg-white/10 border border-white/20 text-white font-bold px-8 py-3.5 rounded-xl hover:bg-white/15 transition-all text-base backdrop-blur-sm flex items-center gap-2"
              >
                <Settings size={18} />
                لوحة التحكم
              </Link>
            </div>
          </div>
        </div>

        {/* Floating Stats */}
        <div className="absolute bottom-0 left-0 right-0 bg-navy/80 backdrop-blur-md border-t border-white/10">
          <div className="container mx-auto px-4 py-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {STATS.map(s => (
                <div key={s.label} className="text-center">
                  <div className="text-gold font-cairo font-black text-2xl">{s.value}</div>
                  <div className="text-white/70 text-sm">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Features Grid ─── */}
      <section className="bg-cream py-16 islamic-pattern">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-cairo font-black text-3xl text-navy mb-3">خدمات المنصة</h2>
            <div className="w-20 h-1 gold-gradient rounded-full mx-auto mb-4" />
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              كل ما يحتاجه طالب العلم الديني في منصة واحدة متكاملة
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map(f => (
              <Link key={f.label} to={f.href}>
                <div className="glass-card rounded-xl p-6 card-hover h-full">
                  <div className={`w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center mb-4 ${f.color}`}>
                    <f.icon size={24} />
                  </div>
                  <h3 className="font-cairo font-bold text-navy text-lg mb-2">{f.label}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{f.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Recent Books ─── */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="font-cairo font-black text-2xl text-navy">أحدث الكتب</h2>
              <div className="w-16 h-1 gold-gradient rounded-full mt-1" />
            </div>
            <Link to="/library" className="text-navy hover:text-gold text-sm font-medium flex items-center gap-1 transition-colors">
              عرض الكل <ArrowLeft size={14} />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {booksForDisplay.slice(0, 4).map(book => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
          {booksForDisplay.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              لا توجد كتب حالياً
            </div>
          )}
        </div>
      </section>

      {/* ─── Latest Lessons ─── */}
      <section className="py-16 bg-cream islamic-pattern">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="font-cairo font-black text-2xl text-navy">أحدث الدروس</h2>
              <div className="w-16 h-1 gold-gradient rounded-full mt-1" />
            </div>
            <Link to="/lessons" className="text-navy hover:text-gold text-sm font-medium flex items-center gap-1 transition-colors">
              عرض الكل <ArrowLeft size={14} />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {lessonsForDisplay.slice(0, 3).map(lesson => (
              <LessonCard key={lesson.id} lesson={lesson} />
            ))}
          </div>
          {lessonsForDisplay.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              لا توجد دروس حالياً
            </div>
          )}
        </div>
      </section>

      {/* ─── Announcements ─── */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="font-cairo font-black text-2xl text-navy flex items-center gap-2">
                <TrendingUp size={22} className="text-gold" />
                الأخبار والإعلانات
              </h2>
              <div className="w-16 h-1 gold-gradient rounded-full mt-1" />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {newsForDisplay.map(a => (
              <AnnouncementCard key={a.id} announcement={a} />
            ))}
          </div>
          {newsForDisplay.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              لا توجد أخبار حالياً
            </div>
          )}
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="navy-gradient islamic-pattern py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-cairo font-black text-3xl text-white mb-4">
            انضم إلى مجتمع الحوزة الرقمية
          </h2>
          <p className="text-primary-foreground/80 text-lg mb-8 max-w-xl mx-auto">
            سجّل حسابك مجاناً وابدأ رحلتك في العلوم الإسلامية مع نخبة من علماء الحوزة
          </p>
          <Link
            to="/auth"
            className="gold-gradient text-navy font-bold px-10 py-4 rounded-xl hover:opacity-90 transition-all text-lg shadow-xl inline-block"
          >
            إنشاء حساب مجاني
          </Link>
        </div>
      </section>
    </div>
  );
}
