import { useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen } from 'lucide-react';

const NotFound = () => {
  const location = useLocation();
  useEffect(() => {
    console.error('404 Error: User attempted to access non-existent route:', location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-cream islamic-pattern">
      <div className="text-center glass-card rounded-2xl p-12 max-w-md">
        <div className="w-20 h-20 bg-gold-light rounded-full flex items-center justify-center mx-auto mb-6">
          <BookOpen size={36} className="text-navy" />
        </div>
        <h1 className="font-cairo font-black text-5xl text-navy mb-3">٤٠٤</h1>
        <p className="text-xl text-muted-foreground mb-2">الصفحة غير موجودة</p>
        <p className="text-muted-foreground text-sm mb-8">
          الصفحة التي تبحث عنها غير موجودة أو تم نقلها
        </p>
        <Link
          to="/"
          className="navy-gradient text-white font-bold px-8 py-3 rounded-xl hover:opacity-90 transition-all inline-block"
        >
          العودة إلى الرئيسية
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
