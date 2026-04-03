import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAdminStore } from '@/store/adminStore';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { LogOut } from 'lucide-react';
import BooksManager from './components/BooksManager';
import LessonsManager from './components/LessonsManager';
import NewsManager from './components/NewsManager';
import DictionaryManager from './components/DictionaryManager';
import SettingsManager from './components/SettingsManager';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const { isAdminLoggedIn, logoutAdmin } = useAdminStore();
  const [activeTab, setActiveTab] = useState('books');

  if (!isAdminLoggedIn) {
    navigate('/admin/login');
    return null;
  }

  const handleLogout = () => {
    logoutAdmin();
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-slate-900">لوحة تحكم الإدارة</h1>
          <Button
            variant="outline"
            onClick={handleLogout}
            className="flex items-center gap-2"
          >
            <LogOut className="w-4 h-4" />
            تسجيل الخروج
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-5 mb-8">
            <TabsTrigger value="books">الكتب</TabsTrigger>
            <TabsTrigger value="lessons">الدروس</TabsTrigger>
            <TabsTrigger value="news">الأخبار</TabsTrigger>
            <TabsTrigger value="dictionary">المعاجم</TabsTrigger>
            <TabsTrigger value="settings">الإعدادات</TabsTrigger>
          </TabsList>

          <TabsContent value="books" className="space-y-4">
            <BooksManager />
          </TabsContent>

          <TabsContent value="lessons" className="space-y-4">
            <LessonsManager />
          </TabsContent>

          <TabsContent value="news" className="space-y-4">
            <NewsManager />
          </TabsContent>

          <TabsContent value="dictionary" className="space-y-4">
            <DictionaryManager />
          </TabsContent>

          <TabsContent value="settings" className="space-y-4">
            <SettingsManager />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
