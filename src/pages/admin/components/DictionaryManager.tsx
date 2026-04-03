import { useState } from 'react';
import { useAdminStore } from '@/store/adminStore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Trash2, Edit2, Plus } from 'lucide-react';

export default function DictionaryManager() {
  const { dictionaries, addDictionary, updateDictionary, deleteDictionary } = useAdminStore();
  const [isOpen, setIsOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    term: '',
    definition: '',
    category: '',
    examples: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const examplesArray = formData.examples
      .split('\n')
      .map((ex) => ex.trim())
      .filter((ex) => ex);

    if (editingId) {
      updateDictionary(editingId, {
        ...formData,
        examples: examplesArray,
      });
      setEditingId(null);
    } else {
      addDictionary({
        ...formData,
        examples: examplesArray,
      });
    }

    setFormData({
      term: '',
      definition: '',
      category: '',
      examples: '',
    });
    setIsOpen(false);
  };

  const handleEdit = (dict: any) => {
    setFormData({
      term: dict.term,
      definition: dict.definition,
      category: dict.category,
      examples: dict.examples?.join('\n') || '',
    });
    setEditingId(dict.id);
    setIsOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('هل أنت متأكد من حذف هذا المصطلح؟')) {
      deleteDictionary(id);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">إدارة المعاجم</h2>
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button
              onClick={() => {
                setEditingId(null);
                setFormData({
                  term: '',
                  definition: '',
                  category: '',
                  examples: '',
                });
              }}
              className="gap-2"
            >
              <Plus className="w-4 h-4" />
              إضافة مصطلح جديد
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>{editingId ? 'تعديل المصطلح' : 'إضافة مصطلح جديد'}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-sm font-medium">المصطلح</label>
                <Input
                  value={formData.term}
                  onChange={(e) => setFormData({ ...formData, term: e.target.value })}
                  placeholder="المصطلح"
                  required
                />
              </div>
              <div>
                <label className="text-sm font-medium">الفئة</label>
                <Input
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  placeholder="مثال: مصطلحات إسلامية"
                  required
                />
              </div>
              <div>
                <label className="text-sm font-medium">التعريف</label>
                <Textarea
                  value={formData.definition}
                  onChange={(e) => setFormData({ ...formData, definition: e.target.value })}
                  placeholder="تعريف المصطلح"
                  rows={3}
                  required
                />
              </div>
              <div>
                <label className="text-sm font-medium">أمثلة (سطر واحد لكل مثال)</label>
                <Textarea
                  value={formData.examples}
                  onChange={(e) => setFormData({ ...formData, examples: e.target.value })}
                  placeholder="أمثلة على المصطلح"
                  rows={3}
                />
              </div>
              <Button type="submit" className="w-full">
                {editingId ? 'حفظ التعديلات' : 'إضافة المصطلح'}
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
                  <TableHead className="text-right">المصطلح</TableHead>
                  <TableHead className="text-right">الفئة</TableHead>
                  <TableHead className="text-right">التعريف</TableHead>
                  <TableHead className="text-right">الإجراءات</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {dictionaries.map((dict) => (
                  <TableRow key={dict.id}>
                    <TableCell className="text-right font-semibold">{dict.term}</TableCell>
                    <TableCell className="text-right">{dict.category}</TableCell>
                    <TableCell className="text-right text-sm">{dict.definition.substring(0, 50)}...</TableCell>
                    <TableCell className="text-right">
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleEdit(dict)}
                          className="gap-2"
                        >
                          <Edit2 className="w-4 h-4" />
                          تعديل
                        </Button>
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => handleDelete(dict.id)}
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
          {dictionaries.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              لا توجد مصطلحات حالياً
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
