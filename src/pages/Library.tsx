import { useState } from 'react';
import { Search, Filter, BookOpen, SlidersHorizontal } from 'lucide-react';
import { MOCK_BOOKS } from '@/constants/mockData';
import BookCard from '@/components/features/BookCard';
import { BookCategory } from '@/types';

const CATEGORIES: (BookCategory | 'الكل')[] = [
  'الكل', 'فقه', 'أصول', 'عقائد', 'فلسفة', 'تفسير', 'رجال', 'تاريخ', 'لغة ومنطق',
];

const ERAS = ['الكل', 'قديم', 'حديث', 'معاصر'];

export default function Library() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<string>('الكل');
  const [era, setEra] = useState('الكل');
  const [showFilters, setShowFilters] = useState(false);

  const filtered = MOCK_BOOKS.filter(book => {
    const matchSearch = !search ||
      book.title.includes(search) ||
      book.author.includes(search) ||
      book.description.includes(search);
    const matchCat = category === 'الكل' || book.category === category;
    const matchEra = era === 'الكل' || book.era === era;
    return matchSearch && matchCat && matchEra;
  });

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="navy-gradient py-12 islamic-pattern">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <BookOpen size={36} className="text-gold" />
          </div>
          <h1 className="font-cairo font-black text-4xl text-white mb-3">المكتبة الإلكترونية</h1>
          <p className="text-primary-foreground/70 text-lg">آلاف الكتب في مجالات العلوم الإسلامية والحوزوية</p>

          {/* Search Bar */}
          <div className="mt-8 max-w-2xl mx-auto relative">
            <Search size={20} className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="ابحث عن كتاب أو مؤلف..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pr-12 pl-4 py-4 rounded-xl border border-white/20 bg-white/95 text-foreground placeholder-muted-foreground text-base focus:outline-none focus:ring-2 focus:ring-gold shadow-lg"
              dir="rtl"
            />
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Filter Toggle */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-muted-foreground text-sm">
            عرض <span className="text-navy font-bold">{filtered.length}</span> كتاب
          </p>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 text-sm text-navy border border-border px-4 py-2 rounded-lg hover:bg-navy hover:text-white transition-all"
          >
            <SlidersHorizontal size={15} />
            تصفية النتائج
          </button>
        </div>

        {/* Filters */}
        {showFilters && (
          <div className="glass-card rounded-xl p-5 mb-6 space-y-4">
            <div>
              <p className="text-sm font-bold text-navy mb-3 flex items-center gap-2">
                <Filter size={14} /> التصنيف العلمي
              </p>
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map(c => (
                  <button
                    key={c}
                    onClick={() => setCategory(c)}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                      category === c
                        ? 'bg-navy text-white'
                        : 'bg-muted text-muted-foreground hover:bg-navy/10'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-sm font-bold text-navy mb-3">العصر</p>
              <div className="flex flex-wrap gap-2">
                {ERAS.map(e => (
                  <button
                    key={e}
                    onClick={() => setEra(e)}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                      era === e
                        ? 'bg-gold text-navy'
                        : 'bg-muted text-muted-foreground hover:bg-gold/10'
                    }`}
                  >
                    {e}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Category Quick Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-6 scrollbar-thin">
          {CATEGORIES.map(c => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                category === c
                  ? 'bg-navy text-white'
                  : 'bg-muted text-muted-foreground hover:bg-navy/10'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Books Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filtered.map(book => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <BookOpen size={48} className="text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground text-lg">لا توجد كتب تطابق بحثك</p>
            <button onClick={() => { setSearch(''); setCategory('الكل'); setEra('الكل'); }}
              className="mt-4 text-navy font-medium hover:underline">
              إعادة تعيين التصفية
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
