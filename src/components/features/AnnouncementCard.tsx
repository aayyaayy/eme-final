import { Calendar, Megaphone, BookOpen, Palmtree, Activity } from 'lucide-react';
import { Announcement } from '@/types';
import { formatDate } from '@/lib/utils';

interface Props {
  announcement: Announcement;
}

const TYPE_CONFIG: Record<string, { color: string; Icon: React.FC<{ size?: number }> }> = {
  'درس': { color: 'bg-blue-100 text-blue-700 border-blue-200', Icon: ({ size }) => <BookOpen size={size} /> },
  'عطلة': { color: 'bg-amber-100 text-amber-700 border-amber-200', Icon: ({ size }) => <Palmtree size={size} /> },
  'نشاط': { color: 'bg-emerald-100 text-emerald-700 border-emerald-200', Icon: ({ size }) => <Activity size={size} /> },
  'مقال': { color: 'bg-purple-100 text-purple-700 border-purple-200', Icon: ({ size }) => <Megaphone size={size} /> },
};

export default function AnnouncementCard({ announcement }: Props) {
  const config = TYPE_CONFIG[announcement.type] || TYPE_CONFIG['مقال'];

  return (
    <div className="glass-card rounded-xl p-5 card-hover border-r-4 border-gold">
      <div className="flex items-start gap-3">
        <div className={`shrink-0 p-2 rounded-lg border ${config.color}`}>
          <config.Icon size={16} />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className={`text-xs px-2 py-0.5 rounded-full border font-medium ${config.color}`}>
              {announcement.type}
            </span>
          </div>
          <h3 className="font-cairo font-bold text-foreground text-base mb-2">{announcement.title}</h3>
          <p className="text-muted-foreground text-sm leading-relaxed">{announcement.content}</p>
          <div className="flex items-center gap-3 mt-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Calendar size={11} />
              {formatDate(announcement.date)}
            </span>
            <span>{announcement.author}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
