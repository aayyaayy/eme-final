import { useState } from 'react';
import { BookMarked, Search, Link as LinkIcon, Tag } from 'lucide-react';
import { MOCK_DICTIONARY } from '@/constants/mockData';
import { DictionaryType } from '@/types';

const TYPES: (DictionaryType | 'الكل')[] = ['الكل', 'فقهي', 'أصولي', 'رجالي', 'فلسفي', 'لغوي'];

const TYPE_COLORS: Record<string, string> = {
  'فقهي': 'bg-emerald-100 text-emerald-700',
  'أصولي': 'bg-blue-100 text-blue-700',
  'رجالي': 'bg-rose-100 text-rose-700',
  'فلسفي': 'bg-indigo-100 text-indigo-700',
  'لغوي': 'bg-amber-100 text-amber-700',
};

export default function Dictionary() {
  const [search, setSearch] = useState('');
  const [type, setType] = useState<string>('الكل');
  const [selected, setSelected] = useState<string | null>(null);

  const filtered = MOCK_DICTIONARY.filter(e => {
    const matchSearch = !search || e.term.includes(search) || e.definition.includes(search);
    const matchType = type === 'الكل' || e.type === type;
    return matchSearch && matchType;
  });

  const selectedEntry = MOCK_DICTIONARY.find(e => e.id === selected);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="navy-gradient py-12 islamic-pattern">
        <div className="container mx-auto px-4 text-center">
          <BookMarked size={40} className="text-gold mx-auto mb-4" />
          <h1 className="font-cairo font-black text-4xl text-white mb-3">المعاجم العلمية</h1>
          <p className="text-primary-foreground/70 text-lg">معاجم فقهية وأصولية ورجالية وفلسفية ولغوية مفهرسة</p>

          <div className="mt-8 max-w-xl mx-auto relative">
            <Search size={20} className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="ابحث عن مصطلح..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pr-12 pl-4 py-4 rounded-xl bg-white/95 text-foreground placeholder-muted-foreground text-base focus:outline-none focus:ring-2 focus:ring-gold shadow-lg"
              dir="rtl"
            />
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Type Filter */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-6 scrollbar-thin">
          {TYPES.map(t => (
            <button
              key={t}
              onClick={() => setType(t)}
              className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                type === t ? 'bg-navy text-white' : 'bg-muted text-muted-foreground hover:bg-navy/10'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Entries List */}
          <div className="lg:col-span-1 space-y-3">
            {filtered.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <BookMarked size={36} className="mx-auto mb-3" />
                <p>لا توجد نتائج</p>
              </div>
            ) : filtered.map(entry => (
              <button
                key={entry.id}
                onClick={() => setSelected(entry.id)}
                className={`w-full text-right glass-card rounded-xl p-4 card-hover transition-all ${
                  selected === entry.id ? 'ring-2 ring-gold bg-gold-light' : ''
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-cairo font-bold text-navy text-lg">{entry.term}</h3>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${TYPE_COLORS[entry.type] || ''}`}>
                    {entry.type}
                  </span>
                </div>
                <p className="text-muted-foreground text-sm line-clamp-2">{entry.definition}</p>
              </button>
            ))}
          </div>

          {/* Entry Detail */}
          <div className="lg:col-span-2">
            {selectedEntry ? (
              <div className="glass-card rounded-xl p-6 sticky top-20">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h2 className="font-arabic text-3xl font-bold text-navy mb-1">{selectedEntry.term}</h2>
                    <span className={`text-xs px-3 py-1 rounded-full font-medium ${TYPE_COLORS[selectedEntry.type] || ''}`}>
                      معجم {selectedEntry.type}
                    </span>
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="font-bold text-navy text-sm mb-3 flex items-center gap-2">
                    <Tag size={14} className="text-gold" /> التعريف
                  </h4>
                  <p className="text-foreground text-base leading-relaxed font-arabic border-r-4 border-gold pr-4 bg-cream rounded-lg p-4">
                    {selectedEntry.definition}
                  </p>
                </div>

                <div className="mb-6">
                  <h4 className="font-bold text-navy text-sm mb-3 flex items-center gap-2">
                    <LinkIcon size={14} className="text-gold" /> المصادر
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedEntry.sources.map(src => (
                      <span key={src} className="bg-navy/10 text-navy text-sm px-3 py-1.5 rounded-lg font-medium">
                        {src}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-bold text-navy text-sm mb-3">مصطلحات ذات صلة</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedEntry.relatedTerms.map(t => (
                      <button
                        key={t}
                        onClick={() => {
                          const found = MOCK_DICTIONARY.find(e => e.term === t);
                          if (found) setSelected(found.id);
                        }}
                        className="border border-gold/40 text-gold text-sm px-3 py-1.5 rounded-lg hover:bg-gold/10 transition-colors font-medium"
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="glass-card rounded-xl p-12 text-center">
                <BookMarked size={56} className="text-muted-foreground mx-auto mb-4 opacity-40" />
                <p className="text-muted-foreground text-lg font-cairo">اختر مصطلحاً لعرض تعريفه ومصادره</p>
                <p className="text-muted-foreground text-sm mt-2">يمكنك البحث عن أي مصطلح في المعاجم العلمية</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
