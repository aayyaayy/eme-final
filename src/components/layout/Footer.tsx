import { Link } from 'react-router-dom';
import logoEmblem from '@/assets/logo-emblem.png';

export default function Footer() {
  return (
    <footer className="bg-navy text-primary-foreground islamic-pattern">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <img src={logoEmblem} alt="" className="w-12 h-12 object-contain" />
              <div>
                <div className="font-cairo font-bold text-gold text-lg">الحوزة العلمية</div>
                <div className="text-primary-foreground/60 text-xs">المنصة الرقمية الشاملة</div>
              </div>
            </div>
            <p className="text-primary-foreground/70 text-sm leading-relaxed">
              المرجع الأول عالميًا للدراسة الحوزوية الرقمية، تجمع بين المعرفة والتعليم والبحث والمجتمع العلمي.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-gold font-bold mb-4">المنصة</h4>
            <ul className="space-y-2">
              {[
                { label: 'المكتبة الإلكترونية', href: '/library' },
                { label: 'الدروس والمحاضرات', href: '/lessons' },
                { label: 'المعاجم العلمية', href: '/dictionary' },
                { label: 'بنك الأسئلة', href: '/questions' },
              ].map(l => (
                <li key={l.href}>
                  <Link to={l.href} className="text-primary-foreground/70 hover:text-gold text-sm transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-gold font-bold mb-4">العلوم</h4>
            <ul className="space-y-2">
              {['الفقه', 'الأصول', 'العقائد', 'الفلسفة', 'التفسير', 'الرجال'].map(s => (
                <li key={s}>
                  <Link to="/library" className="text-primary-foreground/70 hover:text-gold text-sm transition-colors">
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-gold font-bold mb-4">تواصل معنا</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/70">
              <li>النجف الأشرف، العراق</li>
              <li>info@hawza.digital</li>
              <li className="mt-4 text-xs text-primary-foreground/50">
                المنصة مكرّسة لخدمة العلم الشريف وطلابه في كل مكان.
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-primary-foreground/50 text-sm">
            © 2026 الحوزة العلمية الرقمية – جميع الحقوق محفوظة
          </p>
          <div className="flex items-center gap-4 text-sm text-primary-foreground/50">
            <a href="#" className="hover:text-gold transition-colors">سياسة الخصوصية</a>
            <a href="#" className="hover:text-gold transition-colors">شروط الاستخدام</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
