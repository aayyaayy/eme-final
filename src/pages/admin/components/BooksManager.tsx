import { useState } from 'react';
import { useAdminStore } from '@/store/adminStore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Trash2, Edit2, Plus } from 'lucide-react';

export default function BooksManager() {
  const { books, addBook, updateBook, deleteBook } = useAdminStore();
  const [isOpen, setIsOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    category: '',
    pages: 0,
    year: new Date().getFullYear(),
    description: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (editingId) {
      updateBook(editingId, formData);
      setEditingId(null);
    } else {
      addBook(formData);
    }

    setFormData({
      title: '',
      author: '',
      category: '',
      pages: 0,
      year: new Date().getFullYear(),
      description: '',
    });
    setIsOpen(false);
  };

  const handleEdit = (book: any) => {
    setFormData({
      title: book.title,
      author: book.author,
      category: book.category,
      pages: book.pages,
      year: book.year,
      description: book.description,
    });
    setEditingId(book.id);
    setIsOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('هل أنت متأكد من حذف هذا الكتاب؟')) {
      deleteBook(id);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">إدارة الكتب</h2>
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button
              onClick={() => {
                setEditingId(null);
                setFormData({
                  title: '',
                  author: '',
                  category: '',
                  pages: 0,
                  year: new Date().getFullYear(),
                  description: '',
                });
              }}
              className="gap-2"
            >
              <Plus className="w-4 h-4" />
              إضافة كتاب جديد
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>{editingId ? 'تعديل الكتاب' : 'إضافة كتاب جديد'}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-sm font-medium">العنوان</label>
                <Input
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="عنوان الكتاب"
                  required
                />
              </div>
              <div>
                <label className="text-sm font-medium">المؤلف</label>
                <Input
                  value={formData.author}
                  onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                  placeholder="اسم المؤلف"
                  required
                />
              </div>
              <div>
                <label className="text-sm font-medium">الفئة</label>
                <Input
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  placeholder="مثال: فقه، أصول"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium">عدد الصفحات</label>
                  <Input
                    type="number"
                    value={formData.pages}
                    onChange={(e) => setFormData({ ...formData, pages: parseInt(e.target.value) })}
                    placeholder="عدد الصفحات"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium">السنة</label>
                  <Input
                    type="number"
                    value={formData.year}
                    onChange={(e) => setFormData({ ...formData, year: parseInt(e.target.value) })}
                    placeholder="السنة"
                  />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium">الوصف</label>
                <Input
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="وصف الكتاب"
                />
              </div>
              <Button type="submit" className="w-full">
                {editingId ? 'حفظ التعديلات' : 'إضافة الكتاب'}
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
                  <TableHead className="text-right">المؤلف</TableHead>
                  <TableHead className="text-right">الفئة</TableHead>
                  <TableHead className="text-right">الصفحات</TableHead>
                  <TableHead className="text-right">الإجراءات</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {books.map((book) => (
                  <TableRow key={book.id}>
                    <TableCell className="text-right">{book.title}</TableCell>
                    <TableCell className="text-right">{book.author}</TableCell>
                    <TableCell className="text-right">{book.category}</TableCell>
                    <TableCell className="text-right">{book.pages}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleEdit(book)}
                          className="gap-2"
                        >
                          <Edit2 className="w-4 h-4" />
                          تعديل
                        </Button>
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => handleDelete(book.id)}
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
          {books.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              لا توجد كتب حالياً
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
