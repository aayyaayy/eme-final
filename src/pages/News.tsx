import { Newspaper } from 'lucide-react';
import { MOCK_ANNOUNCEMENTS } from '@/constants/mockData';
import AnnouncementCard from '@/components/features/AnnouncementCard';

const ALL_ANNOUNCEMENTS = [
  ...MOCK_ANNOUNCEMENTS,
  {
    id: '4',
    title: 'افتتاح قسم المخطوطات النادرة',
    content: 'أعلنت المنصة عن إطلاق قسم جديد مخصص للمخطوطات النادرة يضم أكثر من 500 مخطوط من مكتبات النجف الأشرف وكربلاء المقدسة',
    type: 'نشاط' as const,
    date: '2026-03-25',
    author: 'إدارة المنصة',
  },
  {
    id: '5',
    title: 'مقال: منهجية البحث في علم الرجال',
    content: 'مقال علمي يشرح منهجية التعامل مع كتب الرجال واستخراج المعلومات التوثيقية للرواة، كتبه الشيخ أحمد الفلسفي',
    type: 'مقال' as const,
    date: '2026-03-22',
    author: 'الشيخ أحمد الفلسفي',
  },
];

export default function News() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="navy-gradient py-12 islamic-pattern">
        <div className="container mx-auto px-4 text-center">
          <Newspaper size={40} className="text-gold mx-auto mb-4" />
          <h1 className="font-cairo font-black text-4xl text-white mb-3">الأخبار والإعلانات</h1>
          <p className="text-primary-foreground/70 text-lg">آخر الأخبار والفعاليات والمقالات العلمية</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {ALL_ANNOUNCEMENTS.map(a => (
            <AnnouncementCard key={a.id} announcement={a} />
          ))}
        </div>
      </div>
    </div>
  );
}
