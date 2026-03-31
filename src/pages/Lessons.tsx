import { useState } from 'react';
import { GraduationCap, Search, Radio, User } from 'lucide-react';
import { MOCK_LESSONS, MOCK_TEACHERS } from '@/constants/mockData';
import LessonCard from '@/components/features/LessonCard';

const LEVELS = ['الكل', 'مقدمات', 'سطوح', 'بحث خارج'];
const SUBJECTS = ['الكل', 'أصول الفقه', 'فقه المعاملات', 'عقائد', 'لغة عربية', 'فقه العبادات'];

export default function Lessons() {
  const [search, setSearch] = useState('');
  const [level, setLevel] = useState('الكل');
  const [subject, setSubject] = useState('الكل');
  const [tab, setTab] = useState<'all' | 'live'>('all');

  const filtered = MOCK_LESSONS.filter(l => {
    const matchSearch = !search || l.title.includes(search) || l.teacher.name.includes(search);
    const matchLevel = level === 'الكل' || l.level === level;
    const matchSubject = subject === 'الكل' || l.subject === subject;
    const matchLive = tab !== 'live' || l.isLive;
    return matchSearch && matchLevel && matchSubject && matchLive;
  });

  const liveCount = MOCK_LESSONS.filter(l => l.isLive).length;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="navy-gradient py-12 islamic-pattern">
        <div className="container mx-auto px-4 text-center">
          <GraduationCap size={40} className="text-gold mx-auto mb-4" />
          <h1 className="font-cairo font-black text-4xl text-white mb-3">الحوزة الإلكترونية</h1>
          <p className="text-primary-foreground/70 text-lg">دروس مسجلة وبث مباشر من كبار علماء الحوزة</p>

          <div className="mt-8 max-w-2xl mx-auto relative">
            <Search size={20} className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="ابحث عن درس أو أستاذ..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pr-12 pl-4 py-4 rounded-xl bg-white/95 text-foreground placeholder-muted-foreground text-base focus:outline-none focus:ring-2 focus:ring-gold shadow-lg"
              dir="rtl"
            />
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Tabs */}
        <div className="flex items-center gap-3 mb-6">
          <button
            onClick={() => setTab('all')}
            className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all ${tab === 'all' ? 'bg-navy text-white' : 'bg-muted text-muted-foreground hover:bg-navy/10'}`}
          >
            جميع الدروس
          </button>
          <button
            onClick={() => setTab('live')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all ${tab === 'live' ? 'bg-red-500 text-white' : 'bg-muted text-muted-foreground hover:bg-red-50'}`}
          >
            <Radio size={14} className={tab === 'live' ? 'animate-pulse' : ''} />
            مباشر الآن
            {liveCount > 0 && (
              <span className="bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full min-w-[18px] text-center">
                {liveCount}
              </span>
            )}
          </button>
        </div>

        {/* Level Filter */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-4 scrollbar-thin">
          {LEVELS.map(l => (
            <button
              key={l}
              onClick={() => setLevel(l)}
              className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                level === l ? 'bg-navy text-white' : 'bg-muted text-muted-foreground hover:bg-navy/10'
              }`}
            >
              {l}
            </button>
          ))}
        </div>

        {/* Subject Filter */}
        <div className="flex gap-2 overflow-x-auto pb-4 mb-6 scrollbar-thin">
          {SUBJECTS.map(s => (
            <button
              key={s}
              onClick={() => setSubject(s)}
              className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                subject === s ? 'bg-gold text-navy' : 'bg-muted text-muted-foreground hover:bg-gold/10'
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        {/* Lessons Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map(l => <LessonCard key={l.id} lesson={l} />)}
          </div>
        ) : (
          <div className="text-center py-20">
            <GraduationCap size={48} className="text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground text-lg">لا توجد دروس تطابق بحثك</p>
          </div>
        )}

        {/* Teachers Section */}
        <div className="mt-16">
          <h2 className="font-cairo font-black text-2xl text-navy mb-2">الأساتذة والعلماء</h2>
          <div className="w-16 h-1 gold-gradient rounded-full mb-8" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {MOCK_TEACHERS.map(t => (
              <div key={t.id} className="glass-card rounded-xl p-5 card-hover text-center">
                <div className="w-16 h-16 bg-gold-light rounded-full flex items-center justify-center mx-auto mb-3">
                  <User size={28} className="text-navy" />
                </div>
                <p className="text-xs text-gold font-medium mb-1">{t.title}</p>
                <h3 className="font-cairo font-bold text-navy text-base mb-1">{t.name}</h3>
                <p className="text-muted-foreground text-xs mb-3">{t.specialty}</p>
                <div className="flex justify-center gap-4 text-xs text-muted-foreground border-t border-border pt-3">
                  <span>{t.lessonsCount} درس</span>
                  <span>{t.studentsCount} طالب</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
