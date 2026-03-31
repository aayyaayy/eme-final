import { Book, BookOpen, Download, Bookmark, BookmarkCheck } from 'lucide-react';
import { useState } from 'react';
import { Book as BookType } from '@/types';
import { cn } from '@/lib/utils';

interface Props {
  book: BookType;
}

const CATEGORY_COLORS: Record<string, string> = {
  'فقه': 'bg-emerald-100 text-emerald-800',
  'أصول': 'bg-blue-100 text-blue-800',
  'عقائد': 'bg-purple-100 text-purple-800',
  'فلسفة': 'bg-indigo-100 text-indigo-800',
  'تفسير': 'bg-green-100 text-green-800',
  'رجال': 'bg-rose-100 text-rose-800',
  'تاريخ': 'bg-amber-100 text-amber-800',
  'لغة ومنطق': 'bg-orange-100 text-orange-800',
};

export default function BookCard({ book }: Props) {
  const [bookmarked, setBookmarked] = useState(book.isBookmarked ?? false);

  return (
    <div className="glass-card rounded-xl p-4 card-hover cursor-pointer flex gap-4 group">
      {/* Book Spine Visual */}
      <div
        className="shrink-0 w-14 h-20 rounded-md flex items-center justify-center shadow-md"
        style={{ background: `linear-gradient(160deg, ${book.coverColor}dd, ${book.coverColor}88)` }}
      >
        <Book size={24} className="text-white/80" />
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-cairo font-bold text-foreground text-base leading-snug line-clamp-2 group-hover:text-navy transition-colors">
            {book.title}
          </h3>
          <button
            onClick={(e) => { e.stopPropagation(); setBookmarked(!bookmarked); }}
            className="shrink-0 text-muted-foreground hover:text-gold transition-colors"
          >
            {bookmarked ? <BookmarkCheck size={18} className="text-gold" /> : <Bookmark size={18} />}
          </button>
        </div>

        <p className="text-muted-foreground text-sm mt-1">{book.author}</p>

        <div className="flex items-center gap-2 mt-2 flex-wrap">
          <span className={cn('text-xs px-2 py-0.5 rounded-full font-medium', CATEGORY_COLORS[book.category] || 'bg-gray-100 text-gray-700')}>
            {book.category}
          </span>
          {book.year && (
            <span className="text-xs text-muted-foreground">{book.year}</span>
          )}
        </div>

        <p className="text-muted-foreground text-xs mt-2 line-clamp-2">{book.description}</p>

        <div className="flex items-center justify-between mt-3">
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <BookOpen size={12} />
            <span>{book.pages} صفحة</span>
          </div>
          <div className="flex items-center gap-2">
            <button className="text-xs text-navy hover:text-gold font-medium transition-colors flex items-center gap-1">
              <BookOpen size={12} />
              قراءة
            </button>
            {book.downloadable && (
              <button className="text-xs text-muted-foreground hover:text-navy transition-colors flex items-center gap-1">
                <Download size={12} />
                تحميل
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
