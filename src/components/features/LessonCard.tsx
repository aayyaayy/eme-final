import { Play, Clock, Eye, Radio, User } from 'lucide-react';
import { Lesson } from '@/types';
import { formatDate, formatNumber } from '@/lib/utils';

interface Props {
  lesson: Lesson;
}

const LEVEL_COLORS: Record<string, string> = {
  'مقدمات': 'bg-emerald-100 text-emerald-700',
  'سطوح': 'bg-blue-100 text-blue-700',
  'بحث خارج': 'bg-purple-100 text-purple-700',
};

export default function LessonCard({ lesson }: Props) {
  return (
    <div className="glass-card rounded-xl overflow-hidden card-hover cursor-pointer group">
      {/* Thumbnail */}
      <div className="h-36 navy-gradient flex items-center justify-center relative">
        <div className="w-14 h-14 rounded-full bg-white/10 border-2 border-gold/50 flex items-center justify-center group-hover:scale-110 transition-transform">
          <Play size={24} className="text-gold mr-[-2px]" fill="currentColor" />
        </div>

        {lesson.isLive && (
          <div className="absolute top-3 right-3 flex items-center gap-1.5 bg-red-500 text-white text-xs px-2.5 py-1 rounded-full font-bold">
            <Radio size={10} className="animate-pulse" />
            مباشر
          </div>
        )}

        <div className="absolute bottom-3 left-3 bg-black/60 text-white text-xs px-2 py-0.5 rounded flex items-center gap-1">
          <Clock size={10} />
          {lesson.duration}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-center gap-2 mb-2">
          <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${LEVEL_COLORS[lesson.level]}`}>
            {lesson.level}
          </span>
          <span className="text-xs text-muted-foreground">{lesson.subject}</span>
        </div>

        <h3 className="font-cairo font-bold text-foreground text-base leading-snug mb-2 group-hover:text-navy transition-colors line-clamp-2">
          {lesson.title}
        </h3>

        <div className="flex items-center gap-2 mb-3">
          <div className="w-7 h-7 rounded-full bg-gold-light flex items-center justify-center shrink-0">
            <User size={14} className="text-navy" />
          </div>
          <div>
            <p className="text-sm font-medium text-foreground leading-tight">{lesson.teacher.name}</p>
            <p className="text-xs text-muted-foreground">{lesson.teacher.title}</p>
          </div>
        </div>

        <div className="flex items-center justify-between text-xs text-muted-foreground border-t border-border pt-3">
          <span>{formatDate(lesson.date)}</span>
          <div className="flex items-center gap-1">
            <Eye size={12} />
            <span>{formatNumber(lesson.viewCount)} مشاهدة</span>
          </div>
        </div>
      </div>
    </div>
  );
}
