import { useState } from 'react';
import { useAdminStore } from '@/store/adminStore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Trash2, Edit2, Plus } from 'lucide-react';

export default function LessonsManager() {
  const { lessons, addLesson, updateLesson, deleteLesson } = useAdminStore();
  const [isOpen, setIsOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    instructor: '',
    category: '',
    duration: 0,
    date: '',
    views: 0,
    type: 'recorded' as 'live' | 'recorded',
    description: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (editingId) {
      updateLesson(editingId, formData);
      setEditingId(null);
    } else {
      addLesson(formData);
    }

    setFormData({
      title: '',
      instructor: '',
      category: '',
      duration: 0,
      date: '',
      views: 0,
      type: 'recorded',
      description: '',
    });
    setIsOpen(false);
  };

  const handleEdit = (lesson: any) => {
    setFormData({
      title: lesson.title,
      instructor: lesson.instructor,
      category: lesson.category,
      duration: lesson.duration,
      date: lesson.date,
      views: lesson.views,
      type: lesson.type,
      description: lesson.description,
    });
    setEditingId(lesson.id);
    setIsOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('هل أنت متأكد من حذف هذا الدرس؟')) {
      deleteLesson(id);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">إدارة الدروس</h2>
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button
              onClick={() => {
                setEditingId(null);
                setFormData({
                  title: '',
                  instructor: '',
                  category: '',
                  duration: 0,
                  date: '',
                  views: 0,
                  type: 'recorded',
                  description: '',
                });
              }}
              className="gap-2"
            >
              <Plus className="w-4 h-4" />
              إضافة درس جديد
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>{editingId ? 'تعديل الدرس' : 'إضافة درس جديد'}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-sm font-medium">العنوان</label>
                <Input
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="عنوان الدرس"
                  required
                />
              </div>
              <div>
                <label className="text-sm font-medium">المدرس</label>
                <Input
                  value={formData.instructor}
                  onChange={(e) => setFormData({ ...formData, instructor: e.target.value })}
                  placeholder="اسم المدرس"
                  required
                />
              </div>
              <div>
                <label className="text-sm font-medium">الفئة</label>
                <Input
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  placeholder="مثال: أصول الفقه"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium">المدة (دقيقة)</label>
                  <Input
                    type="number"
                    value={formData.duration}
                    onChange={(e) => setFormData({ ...formData, duration: parseInt(e.target.value) })}
                    placeholder="المدة"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium">النوع</label>
                  <Select value={formData.type} onValueChange={(value: any) => setFormData({ ...formData, type: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="recorded">مسجل</SelectItem>
                      <SelectItem value="live">مباشر</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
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
                <label className="text-sm font-medium">الوصف</label>
                <Input
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="وصف الدرس"
                />
              </div>
              <Button type="submit" className="w-full">
                {editingId ? 'حفظ التعديلات' : 'إضافة الدرس'}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardContent className="pt-6">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-right">العنوان</TableHead>
                  <TableHead className="text-right">المدرس</TableHead>
                  <TableHead className="text-right">الفئة</TableHead>
                  <TableHead className="text-right">النوع</TableHead>
                  <TableHead className="text-right">الإجراءات</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {lessons.map((lesson) => (
                  <TableRow key={lesson.id}>
                    <TableCell className="text-right">{lesson.title}</TableCell>
                    <TableCell className="text-right">{lesson.instructor}</TableCell>
                    <TableCell className="text-right">{lesson.category}</TableCell>
                    <TableCell className="text-right">{lesson.type === 'live' ? 'مباشر' : 'مسجل'}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleEdit(lesson)}
                          className="gap-2"
                        >
                          <Edit2 className="w-4 h-4" />
                          تعديل
                        </Button>
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => handleDelete(lesson.id)}
                          className="gap-2"
                        >
                          <Trash2 className="w-4 h-4" />
                          حذف
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          {lessons.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              لا توجد دروس حالياً
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
