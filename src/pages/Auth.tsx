import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Mail, Lock, BookOpen, Eye, EyeOff } from 'lucide-react';
import { mockLogin, mockRegister } from '@/lib/auth';
import { toast } from 'sonner';
import logoEmblem from '@/assets/logo-emblem.png';

type Mode = 'login' | 'register';
type Role = 'student' | 'teacher' | 'researcher';

const ROLES: { value: Role; label: string; desc: string }[] = [
  { value: 'student', label: 'طالب', desc: 'أتعلم في الحوزة' },
  { value: 'teacher', label: 'أستاذ', desc: 'أدرّس في الحوزة' },
  { value: 'researcher', label: 'باحث', desc: 'أبحث في العلوم الإسلامية' },
];

export default function Auth() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<Mode>('login');
  const [showPass, setShowPass] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'student' as Role });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const user = mockLogin(form.email, form.password);
    if (user) {
      toast.success(`مرحباً بعودتك، ${user.name}!`);
      navigate('/');
    } else {
      toast.error('يرجى إدخال البريد الإلكتروني وكلمة المرور');
    }
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.password) {
      toast.error('يرجى تعبئة جميع الحقول المطلوبة');
      return;
    }
    const user = mockRegister(form.name, form.email, form.password, form.role);
    toast.success(`أهلاً وسهلاً، ${user.name}! تم إنشاء حسابك بنجاح`);
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-cream islamic-pattern flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <img src={logoEmblem} alt="" className="w-20 h-20 object-contain mx-auto mb-4" />
          <h1 className="font-cairo font-black text-2xl text-navy">الحوزة العلمية الرقمية</h1>
          <p className="text-muted-foreground text-sm mt-1">المرجع الأول للدراسة الحوزوية الرقمية</p>
        </div>

        <div className="glass-card rounded-2xl p-8 shadow-xl">
          {/* Mode Toggle */}
          <div className="flex rounded-xl bg-muted p-1 mb-6">
            <button
              onClick={() => setMode('login')}
              className={`flex-1 py-2.5 rounded-lg text-sm font-bold transition-all ${
                mode === 'login' ? 'bg-navy text-white shadow' : 'text-muted-foreground'
              }`}
            >
              تسجيل الدخول
            </button>
            <button
              onClick={() => setMode('register')}
              className={`flex-1 py-2.5 rounded-lg text-sm font-bold transition-all ${
                mode === 'register' ? 'bg-navy text-white shadow' : 'text-muted-foreground'
              }`}
            >
              إنشاء حساب
            </button>
          </div>

          {mode === 'login' ? (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-navy mb-1.5">البريد الإلكتروني</label>
                <div className="relative">
                  <Mail size={18} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input
                    type="email"
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    placeholder="example@email.com"
                    className="w-full border border-border rounded-xl pr-10 pl-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-gold"
                    dir="ltr"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-navy mb-1.5">كلمة المرور</label>
                <div className="relative">
                  <Lock size={18} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input
                    type={showPass ? 'text' : 'password'}
                    value={form.password}
                    onChange={e => setForm({ ...form, password: e.target.value })}
                    placeholder="••••••••"
                    className="w-full border border-border rounded-xl pr-10 pl-10 py-3 text-base focus:outline-none focus:ring-2 focus:ring-gold"
                  />
                  <button type="button" onClick={() => setShowPass(!showPass)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-navy transition-colors">
                    {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>
              <button type="submit" className="w-full navy-gradient text-white font-bold py-3.5 rounded-xl hover:opacity-90 transition-all text-base mt-2">
                تسجيل الدخول
              </button>
              <p className="text-center text-sm text-muted-foreground">
                ليس لديك حساب؟{' '}
                <button type="button" onClick={() => setMode('register')} className="text-gold font-bold hover:underline">
                  سجّل الآن
                </button>
              </p>
            </form>
          ) : (
            <form onSubmit={handleRegister} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-navy mb-1.5">الاسم الكامل *</label>
                <div className="relative">
                  <User size={18} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input
                    type="text"
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    placeholder="الاسم الكامل"
                    className="w-full border border-border rounded-xl pr-10 pl-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-gold"
                    dir="rtl"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-navy mb-1.5">البريد الإلكتروني *</label>
                <div className="relative">
                  <Mail size={18} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input
                    type="email"
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    placeholder="example@email.com"
                    className="w-full border border-border rounded-xl pr-10 pl-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-gold"
                    dir="ltr"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-navy mb-1.5">كلمة المرور *</label>
                <div className="relative">
                  <Lock size={18} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input
                    type={showPass ? 'text' : 'password'}
                    value={form.password}
                    onChange={e => setForm({ ...form, password: e.target.value })}
                    placeholder="••••••••"
                    className="w-full border border-border rounded-xl pr-10 pl-10 py-3 text-base focus:outline-none focus:ring-2 focus:ring-gold"
                  />
                  <button type="button" onClick={() => setShowPass(!showPass)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-navy transition-colors">
                    {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-navy mb-2">صفتك العلمية</label>
                <div className="grid grid-cols-3 gap-2">
                  {ROLES.map(r => (
                    <button
                      key={r.value}
                      type="button"
                      onClick={() => setForm({ ...form, role: r.value })}
                      className={`p-3 rounded-xl border-2 text-center transition-all ${
                        form.role === r.value
                          ? 'border-gold bg-gold-light'
                          : 'border-border hover:border-gold/40'
                      }`}
                    >
                      <div className="font-bold text-navy text-sm">{r.label}</div>
                      <div className="text-muted-foreground text-xs mt-0.5">{r.desc}</div>
                    </button>
                  ))}
                </div>
              </div>
              <button type="submit" className="w-full gold-gradient text-navy font-bold py-3.5 rounded-xl hover:opacity-90 transition-all text-base mt-2">
                إنشاء الحساب
              </button>
              <p className="text-center text-sm text-muted-foreground">
                لديك حساب؟{' '}
                <button type="button" onClick={() => setMode('login')} className="text-gold font-bold hover:underline">
                  سجّل دخولك
                </button>
              </p>
            </form>
          )}
        </div>

        <div className="flex items-center justify-center gap-2 mt-6 text-muted-foreground text-sm">
          <BookOpen size={14} />
          <span>العلم نور والجهل ظلام</span>
        </div>
      </div>
    </div>
  );
}
