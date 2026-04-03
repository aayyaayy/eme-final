import { useState } from 'react';
import { useAdminStore } from '@/store/adminStore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Trash2, Edit2, Plus } from 'lucide-react';

export default function NewsManager() {
  const { news, addNews, updateNews, deleteNews } = useAdminStore();
  const [isOpen, setIsOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    date: '',
    category: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (editingId) {
      updateNews(editingId, formData);
      setEditingId(null);
    } else {
      addNews(formData);
    }

    setFormData({
      title: '',
      content: '',
      date: '',
      category: '',
    });
    setIsOpen(false);
  };

  const handleEdit = (newsItem: any) => {
    setFormData({
      title: newsItem.title,
      content: newsItem.content,
      date: newsItem.date,
      category: newsItem.category,
    });
    setEditingId(newsItem.id);
    setIsOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('هل أنت متأكد من حذف هذا الخبر؟')) {
      deleteNews(id);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">إدارة الأخبار</h2>
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button
              onClick={() => {
                setEditingId(null);
                setFormData({
                  title: '',
                  content: '',
                  date: '',
                  category: '',
                });
              }}
              className="gap-2"
            >
              <Plus className="w-4 h-4" />
              إضافة خبر جديد
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>{editingId ? 'تعديل الخبر' : 'إضافة خبر جديد'}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-sm font-medium">العنوان</label>
                <Input
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="عنوان الخبر"
                  required
                />
              </div>
              <div>
                <label className="text-sm font-medium">الفئة</label>
                <Input
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  placeholder="مثال: إعلانات، مكتبة"
                  required
                />
              </div>
              <div>
                <label className="text-sm font-medium">التاريخ</label>
                <Input
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  placeholder="مثال: ٣١ آذار ٢٠٢٦"
                />
              </div>
              <div>
                <label className="text-sm font-medium">المحتوى</label>
                <Textarea
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  placeholder="محتوى الخبر"
                  rows={4}
                  required
                />
              </div>
              <Button type="submit" className="w-full">
                {editingId ? 'حفظ التعديلات' : 'إضافة الخبر'}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardContent className="pt-6">
          <div className="space-y-4">
            {news.map((newsItem) => (
              <div key={newsItem.id} className="border border-slate-200 rounded-lg p-4 space-y-2">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg">{newsItem.title}</h3>
                    <p className="text-sm text-muted-foreground">{newsItem.date} • {newsItem.category}</p>
                    <p className="mt-2 text-sm">{newsItem.content}</p>
                  </div>
                  <div className="flex gap-2 ml-4">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleEdit(newsItem)}
                      className="gap-2"
                    >
                      <Edit2 className="w-4 h-4" />
                      تعديل
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => handleDelete(newsItem.id)}
                      className="gap-2"
                    >
                      <Trash2 className="w-4 h-4" />
                      حذف
                    </Button>
                  </div>
                </div>
              </div>
            ))}
            {news.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                لا توجد أخبار حالياً
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
