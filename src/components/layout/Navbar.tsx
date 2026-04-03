import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { BookOpen, GraduationCap, Search, BookMarked, HelpCircle, Newspaper, User, LogOut, Menu, X, Bell, FileText, Settings } from 'lucide-react';
import { getUser, logout } from '@/lib/auth';
import logoEmblem from '@/assets/logo-emblem.png';

const navLinks = [
  { label: 'الرئيسية', href: '/', icon: null },
  { label: 'المكتبة', href: '/library', icon: BookOpen },
  { label: 'الدروس', href: '/lessons', icon: GraduationCap },
  { label: 'المعاجم', href: '/dictionary', icon: BookMarked },
  { label: 'بنك الأسئلة', href: '/questions', icon: HelpCircle },
  { label: 'الأخبار', href: '/news', icon: Newspaper },
  { label: 'وثيقة SRS', href: '/srs', icon: FileText },
];

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const user = getUser();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    window.location.reload();
  };

  return (
    <header className="sticky top-0 z-50 bg-navy shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 shrink-0">
            <img src={logoEmblem} alt="الحوزة الرقمية" className="w-10 h-10 object-contain" />
            <div className="hidden sm:block">
              <div className="text-gold font-cairo font-bold text-base leading-tight">الحوزة العلمية</div>
              <div className="text-primary-foreground/70 text-xs">المنصة الرقمية الشاملة</div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map(link => (
              <Link
                key={link.href}
                to={link.href}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                  location.pathname === link.href
                    ? 'bg-gold text-navy font-bold'
                    : 'text-primary-foreground/80 hover:text-gold hover:bg-white/10'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            <button
              className="p-2 rounded-lg text-primary-foreground/70 hover:text-gold hover:bg-white/10 transition-all"
              aria-label="بحث"
              onClick={() => navigate('/library')}
            >
              <Search size={20} />
            </button>

            {user ? (
              <>
                <Link
                  to="/admin/login"
                  className="p-2 rounded-lg text-primary-foreground/70 hover:text-gold hover:bg-white/10 transition-all"
                  title="لوحة التحكم"
                >
                  <Settings size={20} />
                </Link>
                <button className="p-2 rounded-lg text-primary-foreground/70 hover:text-gold hover:bg-white/10 transition-all relative">
                  <Bell size={20} />
                  <span className="absolute top-1 right-1 w-2 h-2 bg-gold rounded-full"></span>
                </button>
                <div className="flex items-center gap-2 bg-white/10 rounded-lg px-3 py-1.5">
                  <span className="text-primary-foreground text-sm hidden sm:block">{user.name}</span>
                  <div className="w-7 h-7 rounded-full bg-gold flex items-center justify-center">
                    <User size={14} className="text-navy" />
                  </div>
                </div>
                <button
                  onClick={handleLogout}
                  className="p-2 rounded-lg text-primary-foreground/70 hover:text-red-400 hover:bg-white/10 transition-all"
                  title="تسجيل الخروج"
                >
                  <LogOut size={18} />
                </button>
              </>
            ) : (
              <Link
                to="/auth"
                className="gold-gradient text-navy font-bold text-sm px-4 py-2 rounded-lg hover:opacity-90 transition-all"
              >
                تسجيل الدخول
              </Link>
            )}

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2 rounded-lg text-primary-foreground/70 hover:text-gold transition-all"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-navy-light border-t border-white/10">
          <nav className="container mx-auto px-4 py-3 flex flex-col gap-1">
            {navLinks.map(link => (
              <Link
                key={link.href}
                to={link.href}
                onClick={() => setMobileOpen(false)}
                className={`px-4 py-3 rounded-lg text-sm font-medium transition-all flex items-center gap-3 ${
                  location.pathname === link.href
                    ? 'bg-gold text-navy font-bold'
                    : 'text-primary-foreground/80 hover:bg-white/10 hover:text-gold'
                }`}
              >
                {link.icon && <link.icon size={18} />}
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
