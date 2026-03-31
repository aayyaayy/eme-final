import { useState } from 'react';
import { HelpCircle, Plus, Eye, MessageCircle, CheckCircle, Clock, Search } from 'lucide-react';
import { MOCK_QUESTIONS } from '@/constants/mockData';
import { formatDate, formatNumber } from '@/lib/utils';
import { toast } from 'sonner';

const CATEGORIES = ['الكل', 'فقه', 'أصول', 'رجال', 'عقائد', 'فلسفة', 'تفسير'];

export default function Questions() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('الكل');
  const [showForm, setShowForm] = useState(false);
  const [newQ, setNewQ] = useState({ title: '', content: '', category: 'فقه' });

  const filtered = MOCK_QUESTIONS.filter(q => {
    const matchSearch = !search || q.title.includes(search) || q.content.includes(search);
    const matchCat = category === 'الكل' || q.category === category;
    return matchSearch && matchCat;
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newQ.title.trim()) return;
    toast.success('تم إرسال سؤالك بنجاح! سيتم مراجعته من قبل الأساتذة');
    setShowForm(false);
    setNewQ({ title: '', content: '', category: 'فقه' });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="navy-gradient py-12 islamic-pattern">
        <div className="container mx-auto px-4 text-center">
          <HelpCircle size={40} className="text-gold mx-auto mb-4" />
          <h1 className="font-cairo font-black text-4xl text-white mb-3">بنك الأسئلة العلمية</h1>
          <p className="text-primary-foreground/70 text-lg">اطرح أسئلتك واحصل على إجابات من الأساتذة والطلاب المتقدمين</p>

          <div className="mt-8 max-w-xl mx-auto relative">
            <Search size={20} className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="ابحث في الأسئلة..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pr-12 pl-4 py-4 rounded-xl bg-white/95 text-foreground placeholder-muted-foreground text-base focus:outline-none focus:ring-2 focus:ring-gold shadow-lg"
              dir="rtl"
            />
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Top Bar */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex gap-2 overflow-x-auto scrollbar-thin">
            {CATEGORIES.map(c => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  category === c ? 'bg-navy text-white' : 'bg-muted text-muted-foreground hover:bg-navy/10'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="shrink-0 flex items-center gap-2 gold-gradient text-navy font-bold px-5 py-2.5 rounded-xl hover:opacity-90 transition-all text-sm shadow"
          >
            <Plus size={16} />
            سؤال جديد
          </button>
        </div>

        {/* New Question Form */}
        {showForm && (
          <form onSubmit={handleSubmit} className="glass-card rounded-xl p-6 mb-6 space-y-4">
            <h3 className="font-cairo font-bold text-navy text-lg">طرح سؤال علمي</h3>
            <div>
              <label className="block text-sm font-medium text-navy mb-1">عنوان السؤال *</label>
              <input
                type="text"
                value={newQ.title}
                onChange={e => setNewQ({ ...newQ, title: e.target.value })}
                placeholder="اكتب سؤالك بوضوح..."
                className="w-full border border-border rounded-lg px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-gold"
                dir="rtl"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-navy mb-1">تفاصيل السؤال</label>
              <textarea
                value={newQ.content}
                onChange={e => setNewQ({ ...newQ, content: e.target.value })}
                placeholder="اشرح سؤالك بتفصيل أكثر..."
                rows={4}
                className="w-full border border-border rounded-lg px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-gold resize-none"
                dir="rtl"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-navy mb-1">التصنيف العلمي</label>
              <select
                value={newQ.category}
                onChange={e => setNewQ({ ...newQ, category: e.target.value })}
                className="border border-border rounded-lg px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-gold bg-white"
                dir="rtl"
              >
                {CATEGORIES.filter(c => c !== 'الكل').map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div className="flex gap-3">
              <button type="submit" className="gold-gradient text-navy font-bold px-6 py-2.5 rounded-lg hover:opacity-90 transition-all">
                إرسال السؤال
              </button>
              <button type="button" onClick={() => setShowForm(false)}
                className="border border-border px-6 py-2.5 rounded-lg hover:bg-muted transition-all text-muted-foreground">
                إلغاء
              </button>
            </div>
          </form>
        )}

        {/* Questions List */}
        <div className="space-y-4">
          {filtered.map(q => (
            <div key={q.id} className="glass-card rounded-xl p-5 card-hover">
              <div className="flex items-start gap-4">
                <div className={`shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
                  q.status === 'answered' ? 'bg-emerald-100' : 'bg-amber-100'
                }`}>
                  {q.status === 'answered'
                    ? <CheckCircle size={20} className="text-emerald-600" />
                    : <Clock size={20} className="text-amber-600" />}
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-cairo font-bold text-navy text-base hover:text-gold cursor-pointer transition-colors">
                      {q.title}
                    </h3>
                    <span className={`shrink-0 text-xs px-2 py-0.5 rounded-full font-medium ${
                      q.status === 'answered' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                    }`}>
                      {q.status === 'answered' ? 'مُجاب' : 'بانتظار الإجابة'}
                    </span>
                  </div>
                  <p className="text-muted-foreground text-sm mt-1 line-clamp-2">{q.content}</p>
                  <div className="flex items-center gap-4 mt-3 text-xs text-muted-foreground">
                    <span className="bg-navy/10 text-navy px-2 py-0.5 rounded-full">{q.category}</span>
                    <span className="flex items-center gap-1"><MessageCircle size={11} /> {q.answersCount} إجابة</span>
                    <span className="flex items-center gap-1"><Eye size={11} /> {formatNumber(q.views)}</span>
                    <span>{formatDate(q.createdAt)}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {filtered.length === 0 && (
            <div className="text-center py-20">
              <HelpCircle size={48} className="text-muted-foreground mx-auto mb-4 opacity-40" />
              <p className="text-muted-foreground text-lg">لا توجد أسئلة</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
