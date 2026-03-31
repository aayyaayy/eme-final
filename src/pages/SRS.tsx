
import { useState, useRef } from 'react';
import {
  FileText, BookOpen, GraduationCap, MessageSquare, BookMarked,
  ShoppingBag, NotebookPen, Newspaper, Search, Headphones,
  HelpCircle, Users, Scroll, Shield, ChevronRight, Download,
  Database, Code, Server, Globe, Zap, ArrowLeft, CheckCircle,
  User, BookCopy
} from 'lucide-react';

interface Section {
  id: string;
  label: string;
  icon: React.ElementType;
}

const SECTIONS: Section[] = [
  { id: 'intro', label: '١. مقدمة ورؤية المشروع', icon: FileText },
  { id: 'lib', label: '٢. المكتبة الإلكترونية', icon: BookOpen },
  { id: 'lms', label: '٣. الحوزة الإلكترونية (LMS)', icon: GraduationCap },
  { id: 'annotations', label: '٤. التعليق على الكتب', icon: MessageSquare },
  { id: 'dict', label: '٥. المعاجم العلمية', icon: BookMarked },
  { id: 'services', label: '٦. الخدمات المدفوعة', icon: ShoppingBag },
  { id: 'reports', label: '٧. دفاتر التقارير', icon: NotebookPen },
  { id: 'news', label: '٨. الأخبار والإعلانات', icon: Newspaper },
  { id: 'search', label: '٩. البحث الذكي', icon: Search },
  { id: 'media', label: '١٠. مكتبة الدروس الصوتية', icon: Headphones },
  { id: 'questions', label: '١١. بنك الأسئلة', icon: HelpCircle },
  { id: 'network', label: '١٢. شبكة الطلبة', icon: Users },
  { id: 'manuscripts', label: '١٣. مكتبة المخطوطات', icon: Scroll },
  { id: 'users', label: '١٤. نظام المستخدمين', icon: Shield },
  { id: 'flows', label: '١٥. تدفقات المستخدم', icon: ArrowLeft },
  { id: 'tech', label: '١٦. المتطلبات التقنية', icon: Server },
  { id: 'phases', label: '١٧. مراحل التنفيذ', icon: Zap },
];

interface UseCase {
  id: string;
  title: string;
  desc: string;
}

function UCTable({ cases }: { cases: UseCase[] }) {
  return (
    <div className="overflow-x-auto mt-4 rounded-xl border border-border">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-navy text-white">
            <th className="px-4 py-3 text-right font-bold w-28">المعرّف</th>
            <th className="px-4 py-3 text-right font-bold w-52">حالة الاستخدام</th>
            <th className="px-4 py-3 text-right font-bold">الوصف التفصيلي</th>
          </tr>
        </thead>
        <tbody>
          {cases.map((uc, i) => (
            <tr key={uc.id} className={i % 2 === 0 ? 'bg-white' : 'bg-muted/40'}>
              <td className="px-4 py-3 font-mono text-gold font-bold">{uc.id}</td>
              <td className="px-4 py-3 font-cairo font-semibold text-navy">{uc.title}</td>
              <td className="px-4 py-3 text-foreground leading-relaxed">{uc.desc}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function SectionCard({ id, title, icon: Icon, color, children }: {
  id: string; title: string; icon: React.ElementType; color: string; children: React.ReactNode;
}) {
  return (
    <div id={id} className="glass-card rounded-2xl p-6 md:p-8 mb-8 scroll-mt-24">
      <div className={`flex items-center gap-3 mb-6 pb-4 border-b border-border`}>
        <div className={`w-10 h-10 rounded-xl ${color} flex items-center justify-center shrink-0`}>
          <Icon size={20} className="text-white" />
        </div>
        <h2 className="font-cairo font-black text-navy text-xl md:text-2xl">{title}</h2>
      </div>
      {children}
    </div>
  );
}

function FlowStep({ num, text, sub }: { num: string; text: string; sub?: string }) {
  return (
    <div className="flex items-start gap-4">
      <div className="w-9 h-9 rounded-full bg-navy text-white font-bold flex items-center justify-center shrink-0 text-sm">
        {num}
      </div>
      <div className="flex-1 pt-1">
        <p className="font-semibold text-navy">{text}</p>
        {sub && <p className="text-muted-foreground text-sm mt-0.5">{sub}</p>}
      </div>
    </div>
  );
}

export default function SRS() {
  const [activeSection, setActiveSection] = useState('intro');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  const scrollTo = (id: string) => {
    setActiveSection(id);
    setSidebarOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-background" dir="rtl">
      {/* Hero Header */}
      <div className="navy-gradient py-10 islamic-pattern print:hidden">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gold/20 border-2 border-gold/40 flex items-center justify-center">
                <FileText size={28} className="text-gold" />
              </div>
              <div>
                <div className="text-gold/70 text-xs font-bold tracking-widest uppercase mb-1">Software Requirements Specification</div>
                <h1 className="font-cairo font-black text-white text-2xl md:text-3xl leading-tight">
                  وثيقة متطلبات النظام — AlHawza Platform
                </h1>
                <p className="text-primary-foreground/60 text-sm mt-1">نسخة قابلة للتسليم للمطورين والشركات التقنية · الإصدار 1.0</p>
              </div>
            </div>
            <button
              onClick={handlePrint}
              className="shrink-0 flex items-center gap-2 gold-gradient text-navy font-bold px-5 py-2.5 rounded-xl hover:opacity-90 transition-all text-sm shadow-lg"
            >
              <Download size={16} />
              تصدير PDF
            </button>
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6">
            {[
              { label: 'مكوّن رئيسي', value: '١٢' },
              { label: 'حالة استخدام', value: '٤٢+' },
              { label: 'تدفق مستخدم', value: '٦' },
              { label: 'مرحلة تنفيذ', value: '٥' },
            ].map(s => (
              <div key={s.label} className="bg-white/10 rounded-xl px-4 py-3 text-center border border-white/10">
                <div className="text-gold font-cairo font-black text-2xl">{s.value}</div>
                <div className="text-primary-foreground/70 text-xs mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex gap-8 relative">
          {/* Sidebar */}
          <aside className="hidden lg:block w-64 shrink-0">
            <div className="sticky top-20 glass-card rounded-2xl p-4 max-h-[calc(100vh-7rem)] overflow-y-auto scrollbar-thin">
              <div className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-3 px-2">محتويات الوثيقة</div>
              <nav className="space-y-0.5">
                {SECTIONS.map(s => (
                  <button
                    key={s.id}
                    onClick={() => scrollTo(s.id)}
                    className={`w-full text-right flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-all ${
                      activeSection === s.id
                        ? 'bg-navy text-white font-bold'
                        : 'text-muted-foreground hover:bg-muted hover:text-navy'
                    }`}
                  >
                    <s.icon size={14} className="shrink-0" />
                    <span className="leading-snug">{s.label}</span>
                  </button>
                ))}
              </nav>
            </div>
          </aside>

          {/* Mobile Sidebar Toggle */}
          <button
            className="lg:hidden fixed bottom-6 left-6 z-50 w-12 h-12 bg-navy text-white rounded-full shadow-xl flex items-center justify-center print:hidden"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            <FileText size={20} />
          </button>
          {sidebarOpen && (
            <div className="lg:hidden fixed inset-0 z-40 bg-black/50 print:hidden" onClick={() => setSidebarOpen(false)}>
              <div className="absolute right-0 top-0 h-full w-72 bg-white p-4 overflow-y-auto" onClick={e => e.stopPropagation()}>
                <div className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-3 px-2">محتويات الوثيقة</div>
                <nav className="space-y-0.5">
                  {SECTIONS.map(s => (
                    <button key={s.id} onClick={() => scrollTo(s.id)}
                      className="w-full text-right flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-muted-foreground hover:bg-muted hover:text-navy transition-all">
                      <s.icon size={14} className="shrink-0" />
                      <span>{s.label}</span>
                    </button>
                  ))}
                </nav>
              </div>
            </div>
          )}

          {/* Main Content */}
          <div ref={contentRef} className="flex-1 min-w-0">

            {/* 1. Introduction */}
            <SectionCard id="intro" title="١. مقدمة ورؤية المشروع" icon={FileText} color="bg-navy">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-bold text-navy mb-3 flex items-center gap-2"><ChevronRight size={16} className="text-gold" />اسم المشروع</h3>
                  <div className="bg-cream rounded-xl p-4 border-r-4 border-gold">
                    <p className="font-cairo font-bold text-navy text-lg">المنصة الحوزوية الشاملة</p>
                    <p className="text-muted-foreground text-sm mt-1">AlHawza Platform</p>
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-navy mb-3 flex items-center gap-2"><ChevronRight size={16} className="text-gold" />إصدار الوثيقة</h3>
                  <div className="bg-cream rounded-xl p-4 border-r-4 border-gold">
                    <p className="font-mono text-navy font-bold">v1.0 — 2026</p>
                    <p className="text-muted-foreground text-sm mt-1">نسخة أولية للمطورين</p>
                  </div>
                </div>
              </div>
              <div className="mt-6">
                <h3 className="font-bold text-navy mb-3 flex items-center gap-2"><ChevronRight size={16} className="text-gold" />الرؤية الاستراتيجية</h3>
                <div className="bg-navy/5 rounded-xl p-5 border border-navy/10">
                  <p className="text-foreground leading-relaxed text-base font-arabic">
                    إنشاء أكبر منصة رقمية للحوزة العلمية في العالم، تجمع بين المكتبة الشاملة، التعليم عن بُعد، والشبكة العلمية —
                    لتكون المرجع الأول عالميًا للدراسة الحوزوية الرقمية، وتخدم طلبة الحوزة في النجف والعالم.
                  </p>
                </div>
              </div>
              <div className="mt-6">
                <h3 className="font-bold text-navy mb-3 flex items-center gap-2"><ChevronRight size={16} className="text-gold" />الجمهور المستهدف</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {[
                    { icon: User, label: 'طلبة الحوزة', sub: 'جميع المستويات' },
                    { icon: GraduationCap, label: 'الأساتذة', sub: 'بث الدروس' },
                    { icon: Search, label: 'الباحثون', sub: 'بحث علمي' },
                    { icon: BookOpen, label: 'المهتمون', sub: 'علوم إسلامية' },
                  ].map(item => (
                    <div key={item.label} className="glass-card rounded-xl p-4 text-center border border-gold/20">
                      <div className="w-10 h-10 bg-gold-light rounded-full mx-auto flex items-center justify-center mb-2">
                        <item.icon size={18} className="text-navy" />
                      </div>
                      <p className="font-bold text-navy text-sm">{item.label}</p>
                      <p className="text-muted-foreground text-xs mt-0.5">{item.sub}</p>
                    </div>
                  ))}
                </div>
              </div>
            </SectionCard>

            {/* 2. Library */}
            <SectionCard id="lib" title="٢. المكتبة الإلكترونية الشاملة" icon={BookOpen} color="bg-emerald-600">
              <p className="text-muted-foreground mb-2 leading-relaxed">
                مكتبة رقمية تحتوي على آلاف الكتب في: الفقه، الأصول، العقائد، الفلسفة، التفسير، الرجال، التاريخ، اللغة والمنطق.
                تدعم عرض PDF داخل الموقع، البحث الداخلي والشامل، والتصنيفات المتعددة.
              </p>
              <UCTable cases={[
                { id: 'UC-01', title: 'تصفح الكتب', desc: 'عرض قائمة الكتب مصنفة حسب الموضوع (الفقه، الأصول، العقائد...) مع فلترة متقدمة بالمؤلف والعصر والمرحلة الدراسية' },
                { id: 'UC-02', title: 'قراءة كتاب', desc: 'فتح كتاب بتنسيق PDF أو EPUB مع مشاهد عالية الجودة، تنقل بين الصفحات، فهرس تفاعلي، وضبط الخط' },
                { id: 'UC-03', title: 'بحث في الكتاب', desc: 'بحث نصي داخل الكتاب الحالي مع تمييز النتائج وإمكانية الانتقال إلى الصفحة المحددة مباشرة' },
                { id: 'UC-04', title: 'بحث في المكتبة', desc: 'بحث نصي في جميع الكتب باستخدام فهرس موحد (Elasticsearch) مع دعم البحث الدلالي والكلمات المفتاحية' },
                { id: 'UC-05', title: 'وضع علامة مرجعية', desc: 'إضافة إشارة مرجعية (Bookmark) على صفحة محددة مع إمكانية التسمية والتصنيف، وعرضها في لوحة التحكم' },
                { id: 'UC-06', title: 'إضافة إلى مكتبتي', desc: 'حفظ الكتاب في المكتبة الشخصية للمستخدم مع تصنيف مخصص وإمكانية الرفع (للكتب الخاصة)' },
                { id: 'UC-07', title: 'تحميل الكتاب', desc: 'تحميل الكتاب كاملاً بصيغة PDF إذا أذن به صاحب الحق، مع تسجيل عمليات التحميل' },
              ]} />
            </SectionCard>

            {/* 3. LMS */}
            <SectionCard id="lms" title="٣. الحوزة الإلكترونية — نظام إدارة التعلم" icon={GraduationCap} color="bg-blue-600">
              <p className="text-muted-foreground mb-2 leading-relaxed">
                نظام تعليمي متكامل يدعم البث المباشر، أرشفة الدروس، صفحات الأساتذة، وغرف المباحثة. يُقسَّم المحتوى حسب المراحل: مقدمات، سطوح، بحث خارج.
              </p>
              <UCTable cases={[
                { id: 'UC-08', title: 'بث مباشر للدروس', desc: 'مشاهدة درس مباشر عبر بروتوكول RTMP/HLS مع دعم الدردشة الجانبية، أسئلة الحضور، والتسجيل التلقائي' },
                { id: 'UC-09', title: 'جدولة الدروس', desc: 'عرض جدول الدروس القادمة مع إشعارات مسبقة (10 دقائق قبل البدء) عبر إشعارات الموقع والبريد الإلكتروني' },
                { id: 'UC-10', title: 'أرشيف الدروس', desc: 'تصفح الدروس المسجلة حسب الأستاذ، الموضوع، المرحلة، السنة. مع بحث نصي في محتوى الدروس المفرّغة' },
                { id: 'UC-11', title: 'صفحة الأستاذ', desc: 'عرض السيرة العلمية للأستاذ، قائمة دروسه الكاملة، إحصائياته، وإمكانية المتابعة لاستقبال إشعارات دروسه' },
                { id: 'UC-12', title: 'غرف المباحثة', desc: 'دخول غرف نقاش نصية وصوتية مرتبطة بدروس محددة، إنشاء غرف خاصة، مشاركة الملفات، وضبط الصلاحيات' },
              ]} />
            </SectionCard>

            {/* 4. Annotations */}
            <SectionCard id="annotations" title="٤. نظام التعليق والشرح على الكتب" icon={MessageSquare} color="bg-violet-600">
              <p className="text-muted-foreground mb-2 leading-relaxed">
                أداة تفاعلية للتعليق على نصوص الكتب وإضافة الحواشي الشخصية أو المشتركة، بأنواع متعددة من الوسائط.
              </p>
              <UCTable cases={[
                { id: 'UC-13', title: 'إضافة حاشية', desc: 'تحديد نص في الكتاب وإضافة تعليق من نوع: نصي (Rich Text)، صورة، تسجيل صوتي، أو رابط. مع تظليل النص المُعلَّق عليه' },
                { id: 'UC-14', title: 'مشاركة الحاشية', desc: 'مشاركة التعليق مع مستخدمين محددين أو الجمهور، مع خيارات الخصوصية: خاص، للمتابعين، عام' },
                { id: 'UC-15', title: 'تنظيم الحواشي', desc: 'عرض جميع تعليقات المستخدم منظمة حسب الكتاب والصفحة، مع إمكانية التصدير كملف PDF أو DOCX' },
              ]} />
            </SectionCard>

            {/* 5. Dictionary */}
            <SectionCard id="dict" title="٥. المعاجم العلمية" icon={BookMarked} color="bg-amber-600">
              <p className="text-muted-foreground mb-2 leading-relaxed">
                خمسة معاجم متخصصة: لغوي، فقهي، أصولي، رجالي، فلسفي ومنطقي — مع ربط المصطلحات بمصادرها في المكتبة.
              </p>
              <UCTable cases={[
                { id: 'UC-16', title: 'بحث في المعجم', desc: 'البحث عن مصطلح في أحد المعاجم المتخصصة مع عرض التعريف الموسّع، الشواهد النصية، والمصادر' },
                { id: 'UC-17', title: 'الربط مع الكتب', desc: 'عند تحديد كلمة في كتاب، يُقترح تلقائياً البحث عنها في المعجم المناسب، مع عرض المصطلحات المرتبطة' },
              ]} />
            </SectionCard>

            {/* 6. Services */}
            <SectionCard id="services" title="٦. الخدمات العلمية المدفوعة" icon={ShoppingBag} color="bg-rose-600">
              <p className="text-muted-foreground mb-2 leading-relaxed">
                سوق متخصص للخدمات العلمية: تنضيد الكتب، التصحيح اللغوي، التحقيق العلمي، تفريغ الصوتيات — بنظام طلب ودفع إلكتروني.
              </p>
              <UCTable cases={[
                { id: 'UC-18', title: 'تسجيل كمقدم خدمة', desc: 'التقديم لتسجيل كمقدم خدمة مع رفع السيرة الذاتية، نماذج الأعمال، والتخصصات. يُفعَّل بعد مراجعة المشرف' },
                { id: 'UC-19', title: 'طلب خدمة', desc: 'إنشاء طلب خدمة مع وصف دقيق، الجدول الزمني المطلوب، الملفات المرفقة، وتحديد الميزانية' },
                { id: 'UC-20', title: 'دفع إلكتروني', desc: 'دفع قيمة الخدمة عبر بوابة دفع آمنة (Stripe/PayPal) مع الاحتفاظ بنسبة للمنصة وإيداع الباقي للمزود' },
                { id: 'UC-21', title: 'تقييم الخدمة', desc: 'تقييم مقدم الخدمة بنجوم (1–5) وكتابة مراجعة نصية بعد اكتمال الطلب وتأكيد الاستلام' },
              ]} />
            </SectionCard>

            {/* 7. Reports */}
            <SectionCard id="reports" title="٧. دفاتر التقارير والملاحظات" icon={NotebookPen} color="bg-teal-600">
              <p className="text-muted-foreground mb-2 leading-relaxed">
                أداة لكتابة تقارير الدروس اليومية وتنظيمها، مع إمكانية الربط بالكتب والدروس وتصدير PDF.
              </p>
              <UCTable cases={[
                { id: 'UC-22', title: 'إنشاء دفتر', desc: 'إنشاء دفتر تقارير جديد مرتبط بمادة دراسية معينة (الأصول، الفقه...) أو أستاذ محدد' },
                { id: 'UC-23', title: 'كتابة تقرير درس', desc: 'إضافة تقرير يومي يتضمن: عنوان الدرس، تاريخه، ملخص المحتوى، النقاط المهمة، والأسئلة المثارة' },
                { id: 'UC-24', title: 'ربط التقرير', desc: 'ربط التقرير بكتاب (رقم الصفحة) أو درس مسجل في المنصة لسهولة الرجوع إليه لاحقًا' },
                { id: 'UC-25', title: 'تصدير PDF', desc: 'تصدير تقرير واحد أو مجموعة تقارير كملف PDF منسق جاهز للطباعة أو المشاركة' },
              ]} />
            </SectionCard>

            {/* 8. News */}
            <SectionCard id="news" title="٨. الأخبار والإعلانات" icon={Newspaper} color="bg-sky-600">
              <p className="text-muted-foreground mb-2 leading-relaxed">
                نظام نشر الأخبار والإعلومات الحوزوية، المقالات العلمية، وإرسال الإشعارات الفورية.
              </p>
              <UCTable cases={[
                { id: 'UC-26', title: 'عرض الأخبار', desc: 'مشاهدة آخر الأخبار والإعلانات (الدروس، العطل، النشاطات) مصنفة ومؤرخة بتصفح سهل' },
                { id: 'UC-27', title: 'نشر مقال علمي', desc: 'رفع مقال للنشر (نص + صور + مراجع) يخضع لمراجعة المشرف قبل الإتاحة للعموم' },
                { id: 'UC-28', title: 'نظام الإشعارات', desc: 'استلام إشعار فوري (Web Push + بريد إلكتروني) للأخبار الهامة، الدروس الجديدة، وردود الأسئلة' },
              ]} />
            </SectionCard>

            {/* 9. Search */}
            <SectionCard id="search" title="٩. البحث العلمي الذكي" icon={Search} color="bg-indigo-600">
              <p className="text-muted-foreground mb-2 leading-relaxed">
                محرك بحث موحد يغطي الكتب، الدروس، المقالات، والأسئلة — مع دعم البحث الدلالي (Semantic Search).
              </p>
              <UCTable cases={[
                { id: 'UC-29', title: 'بحث موحد', desc: 'البحث بكلمة أو عبارة في جميع محتوى المنصة (كتب، دروس، مقالات، أسئلة) دفعة واحدة مع ترتيب الصلة' },
                { id: 'UC-30', title: 'نتائج مترابطة', desc: 'عرض النتائج مصنفة بحسب النوع، مع اقتراح مصطلحات ذات صلة، كتب مرتبطة، ودروس متعلقة بالموضوع' },
              ]} />
            </SectionCard>

            {/* 10. Media */}
            <SectionCard id="media" title="١٠. مكتبة الدروس الصوتية والمرئية" icon={Headphones} color="bg-purple-600">
              <p className="text-muted-foreground mb-2 leading-relaxed">
                أرشيف صوتي ومرئي للدروس القديمة والحديثة وعلماء الحوزة، مع دعم التشغيل، التحميل، والتفريغ النصي.
              </p>
              <UCTable cases={[
                { id: 'UC-31', title: 'تشغيل درس', desc: 'تشغيل درس صوتي أو مرئي مع مشغّل متقدم يدعم: ضبط السرعة (0.5x–2x)، النقر للانتقال، وضع النوم' },
                { id: 'UC-32', title: 'تحميل للاستماع', desc: 'تحميل الدرس للاستخدام دون اتصال بالإنترنت بصيغ متعددة (MP3, MP4) بجودات مختلفة' },
                { id: 'UC-33', title: 'التفريغ النصي', desc: 'عرض النص المفرّغ للدرس (Auto-transcription بالعربية) مع مزامنة مع الصوت وإمكانية البحث النصي فيه' },
              ]} />
            </SectionCard>

            {/* 11. Questions */}
            <SectionCard id="questions" title="١١. بنك الأسئلة العلمية" icon={HelpCircle} color="bg-orange-600">
              <p className="text-muted-foreground mb-2 leading-relaxed">
                منصة أسئلة وأجوبة متخصصة يطرح فيها الطلبة أسئلتهم ويجيب عليها الأساتذة والطلبة المتقدمون.
              </p>
              <UCTable cases={[
                { id: 'UC-34', title: 'طرح سؤال', desc: 'طرح سؤال علمي مع تصنيف (فقه، أصول، رجال...) وإرفاق الملفات، مع تلقي إشعار عند ورود إجابة' },
                { id: 'UC-35', title: 'الإجابة على سؤال', desc: 'الإجابة على الأسئلة للأساتذة وللطلبة المتقدمين المخولين، مع دعم النص المنسق والمراجع' },
                { id: 'UC-36', title: 'تقييم الإجابات', desc: 'التصويت على الإجابات (صحيح/مفيد) واختيار الإجابة الأفضل من قِبل صاحب السؤال أو المشرف' },
              ]} />
            </SectionCard>

            {/* 12. Network */}
            <SectionCard id="network" title="١٢. شبكة طلبة الحوزة" icon={Users} color="bg-cyan-600">
              <p className="text-muted-foreground mb-2 leading-relaxed">
                شبكة اجتماعية علمية تجمع طلبة الحوزة والأساتذة، تشمل الملفات الشخصية، المتابعة، المقالات، والمجموعات.
              </p>
              <UCTable cases={[
                { id: 'UC-37', title: 'ملف شخصي', desc: 'إنشاء وتحرير ملف شخصي يتضمن: الصورة الشخصية، السيرة العلمية، المرحلة الدراسية، الاهتمامات' },
                { id: 'UC-38', title: 'متابعة المستخدمين', desc: 'متابعة أساتذة وطلبة آخرين لاستقبال منشوراتهم في الخلاصة الرئيسية والحصول على إشعارات دروسهم' },
                { id: 'UC-39', title: 'رسائل خاصة', desc: 'إرسال واستقبال رسائل نصية خاصة مع دعم الملفات المرفقة وإشعار الاستلام والقراءة' },
                { id: 'UC-40', title: 'المجموعات العلمية', desc: 'إنشاء أو الانضمام لمجموعات علمية (حلقات دراسية) مع مناقشات داخلية، ملفات مشتركة، وإدارة الأعضاء' },
              ]} />
            </SectionCard>

            {/* 13. Manuscripts */}
            <SectionCard id="manuscripts" title="١٣. مكتبة المخطوطات والكتب النادرة" icon={Scroll} color="bg-stone-600">
              <p className="text-muted-foreground mb-2 leading-relaxed">
                أرشيف رقمي عالي الجودة للمخطوطات والكتب النادرة والنسخ الحجرية — بتقنيات عرض متقدمة.
              </p>
              <UCTable cases={[
                { id: 'UC-41', title: 'عرض المخطوط', desc: 'مشاهدة صور المخطوطات بجودة عالية مع أداة تكبير (Zoom up to 800%)، تنقل بين الصفحات، ووضع ملء الشاشة' },
                { id: 'UC-42', title: 'بحث في المخطوطات', desc: 'البحث حسب: العنوان، اسم الناسخ، القرن، الموضوع، مكان الحفظ — مع عرض البيانات الوصفية الكاملة' },
              ]} />
            </SectionCard>

            {/* 14. Users */}
            <SectionCard id="users" title="١٤. نظام المستخدمين والصلاحيات" icon={Shield} color="bg-navy">
              <div className="grid md:grid-cols-2 gap-4">
                {[
                  { role: 'زائر', color: 'bg-muted', perms: ['تصفح المكتبة العامة', 'مشاهدة صفحات الأساتذة', 'قراءة الأخبار', 'البحث الأساسي'] },
                  { role: 'طالب', color: 'bg-emerald-50 border border-emerald-200', perms: ['كل صلاحيات الزائر', 'حفظ مكتبة شخصية', 'إضافة تعليقات وحواشي', 'دخول غرف المباحثة', 'كتابة التقارير', 'طرح الأسئلة'] },
                  { role: 'أستاذ', color: 'bg-blue-50 border border-blue-200', perms: ['كل صلاحيات الطالب', 'رفع الدروس والبث المباشر', 'الإجابة على الأسئلة', 'نشر المقالات', 'إدارة طلابه'] },
                  { role: 'مدير', color: 'bg-amber-50 border border-amber-200', perms: ['كل الصلاحيات', 'إدارة المستخدمين', 'مراجعة المحتوى', 'إدارة الخدمات المدفوعة', 'إحصائيات المنصة'] },
                ].map(item => (
                  <div key={item.role} className={`rounded-xl p-4 ${item.color}`}>
                    <h4 className="font-cairo font-bold text-navy text-base mb-3">{item.role}</h4>
                    <ul className="space-y-1.5">
                      {item.perms.map(p => (
                        <li key={p} className="flex items-center gap-2 text-sm text-foreground">
                          <CheckCircle size={13} className="text-emerald-500 shrink-0" />
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </SectionCard>

            {/* 15. User Flows */}
            <SectionCard id="flows" title="١٥. تدفقات المستخدم الرئيسية" icon={ArrowLeft} color="bg-gold">
              <div className="space-y-8">
                {/* Flow 1 */}
                <div>
                  <h3 className="font-cairo font-bold text-navy text-base mb-4 flex items-center gap-2">
                    <span className="bg-navy text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">١</span>
                    تجربة طالب جديد — الانضمام للمنصة
                  </h3>
                  <div className="bg-cream rounded-xl p-5 space-y-4 border border-gold/20">
                    <FlowStep num="1" text="تسجيل حساب جديد" sub="بريد إلكتروني + كلمة مرور / أو Google OAuth" />
                    <FlowStep num="2" text="اختيار المرحلة الدراسية" sub="مقدمات / سطوح / بحث خارج" />
                    <FlowStep num="3" text="اقتراح كتب أساسية للمرحلة" sub="بناءً على المرحلة المختارة تظهر قائمة مقررات" />
                    <FlowStep num="4" text="اقتراح أساتذة للمتابعة" sub="أساتذة ذوو صلة بمستوى الطالب واهتماماته" />
                    <FlowStep num="5" text="الوصول إلى لوحة التحكم الرئيسية" sub="جدول الدروس، آخر القراءات، الإشعارات" />
                  </div>
                </div>
                {/* Flow 2 */}
                <div>
                  <h3 className="font-cairo font-bold text-navy text-base mb-4 flex items-center gap-2">
                    <span className="bg-navy text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">٢</span>
                    قراءة كتاب مع إضافة حاشية
                  </h3>
                  <div className="bg-cream rounded-xl p-5 space-y-4 border border-gold/20">
                    <FlowStep num="1" text="فتح المكتبة" sub="تصفح الكتب أو البحث عن كتاب محدد" />
                    <FlowStep num="2" text="اختيار كتاب وفتحه" sub="PDF Viewer داخل الموقع مع تنقل سلس" />
                    <FlowStep num="3" text="تحديد فقرة من النص" sub="النقر والسحب لتحديد النص المراد التعليق عليه" />
                    <FlowStep num="4" text="اختيار &quot;إضافة تعليق&quot;" sub="ظهور قائمة: نص / صوت / صورة / تظليل" />
                    <FlowStep num="5" text="كتابة التعليق أو تسجيل صوتي" sub="ثم الحفظ في حساب المستخدم" />
                    <FlowStep num="6" text="مراجعة التعليقات" sub="من قسم «تعليقاتي» في لوحة التحكم مع تصدير PDF" />
                  </div>
                </div>
                {/* Flow 3 */}
                <div>
                  <h3 className="font-cairo font-bold text-navy text-base mb-4 flex items-center gap-2">
                    <span className="bg-navy text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">٣</span>
                    مشاهدة درس مباشر والتفاعل معه
                  </h3>
                  <div className="bg-cream rounded-xl p-5 space-y-4 border border-gold/20">
                    <FlowStep num="1" text="استلام إشعار قبل 10 دقائق من بدء الدرس" />
                    <FlowStep num="2" text="فتح صفحة الدرس المباشر" sub="مشغّل الفيديو + قائمة الحضور" />
                    <FlowStep num="3" text="التفاعل عبر الدردشة الجانبية" sub="أسئلة للأستاذ، ردود الطلبة" />
                    <FlowStep num="4" text="كتابة تقرير الدرس" sub="مباشرة من نافذة الدرس دون مغادرة الصفحة" />
                    <FlowStep num="5" text="بعد انتهاء الدرس" sub="يُحفظ التسجيل تلقائياً في الأرشيف" />
                  </div>
                </div>
                {/* Flow 4 */}
                <div>
                  <h3 className="font-cairo font-bold text-navy text-base mb-4 flex items-center gap-2">
                    <span className="bg-navy text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">٤</span>
                    طلب خدمة علمية مدفوعة
                  </h3>
                  <div className="bg-cream rounded-xl p-5 space-y-4 border border-gold/20">
                    <FlowStep num="1" text="الدخول لقسم الخدمات" sub="اختيار نوع الخدمة (تنضيد / تحقيق / تفريغ...)" />
                    <FlowStep num="2" text="عرض قائمة مقدمي الخدمة" sub="مع التقييمات والأسعار والنماذج" />
                    <FlowStep num="3" text="إنشاء طلب خدمة" sub="وصف دقيق + ملفات + الجدول الزمني" />
                    <FlowStep num="4" text="الموافقة على السعر" sub="من مقدم الخدمة وإحالته لبوابة الدفع" />
                    <FlowStep num="5" text="الدفع الإلكتروني" sub="Stripe / PayPal مع إيصال رسمي" />
                    <FlowStep num="6" text="تسليم العمل وتقييم الخدمة" sub="التحقق من الجودة ثم الإفراج عن المبلغ للمزود" />
                  </div>
                </div>
              </div>
            </SectionCard>

            {/* 16. Tech */}
            <SectionCard id="tech" title="١٦. المتطلبات التقنية" icon={Server} color="bg-slate-700">
              <div className="grid md:grid-cols-2 gap-4">
                {[
                  {
                    icon: Code, color: 'bg-blue-50 border-blue-200', label: 'الواجهة الأمامية (Frontend)',
                    items: ['React 18+ / Next.js 14+', 'TypeScript 5.x', 'Tailwind CSS + shadcn/ui', 'React Query / Zustand', 'Vite (bundler)', 'دعم RTL كامل (بيدي للعربية)']
                  },
                  {
                    icon: Server, color: 'bg-emerald-50 border-emerald-200', label: 'الخلفية (Backend)',
                    items: ['Node.js (NestJS) أو Django', 'REST API + GraphQL', 'PostgreSQL (قاعدة البيانات)', 'Redis (Cache + Sessions)', 'JWT + OAuth2 (Auth)', 'WebSocket (إشعارات + دردشة)']
                  },
                  {
                    icon: Database, color: 'bg-purple-50 border-purple-200', label: 'البحث والتخزين',
                    items: ['Elasticsearch / OpenSearch', 'AWS S3 / Cloudflare R2 (ملفات)', 'CDN للوسائط المتعددة', 'RTMP/HLS (بث مباشر)', 'Whisper API (تفريغ صوتي)', 'PDF.js (عارض PDF)']
                  },
                  {
                    icon: Globe, color: 'bg-amber-50 border-amber-200', label: 'النشر والبنية التحتية',
                    items: ['Docker + Kubernetes', 'CI/CD (GitHub Actions)', 'SSL/HTTPS إلزامي', 'CDN (Cloudflare)', 'Web Push Notifications', 'SEO + Schema.org']
                  },
                ].map(item => (
                  <div key={item.label} className={`rounded-xl p-4 border ${item.color}`}>
                    <div className="flex items-center gap-2 mb-3">
                      <item.icon size={16} className="text-navy" />
                      <h4 className="font-cairo font-bold text-navy text-sm">{item.label}</h4>
                    </div>
                    <ul className="space-y-1.5">
                      {item.items.map(i => (
                        <li key={i} className="flex items-center gap-2 text-sm text-foreground">
                          <div className="w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
                          <span className="font-mono text-xs">{i}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </SectionCard>

            {/* 17. Phases */}
            <SectionCard id="phases" title="١٧. مراحل التنفيذ" icon={Zap} color="bg-gold">
              <div className="space-y-4">
                {[
                  {
                    num: '١', title: 'المرحلة الأولى — الأساس', duration: '٣ أشهر',
                    color: 'border-navy bg-navy/5',
                    items: ['المكتبة الإلكترونية (رفع + عرض الكتب)', 'نظام المستخدمين (تسجيل + تسجيل دخول + صلاحيات)', 'البحث الأساسي (Elasticsearch)', 'المعاجم العلمية', 'الأخبار والإعلانات']
                  },
                  {
                    num: '٢', title: 'المرحلة الثانية — التعليم', duration: '٣ أشهر',
                    color: 'border-blue-400 bg-blue-50',
                    items: ['نظام الدروس المسجلة (رفع + تصنيف)', 'البث المباشر (Live Streaming)', 'صفحات الأساتذة', 'جدولة الدروس + الإشعارات', 'التفريغ النصي التلقائي']
                  },
                  {
                    num: '٣', title: 'المرحلة الثالثة — المجتمع', duration: '٢ شهر',
                    color: 'border-emerald-400 bg-emerald-50',
                    items: ['شبكة الطلبة (ملفات شخصية + متابعة)', 'غرف المباحثة (نص + صوت)', 'بنك الأسئلة', 'نظام التعليق على الكتب', 'دفاتر التقارير']
                  },
                  {
                    num: '٤', title: 'المرحلة الرابعة — الخدمات', duration: '٢ شهر',
                    color: 'border-rose-400 bg-rose-50',
                    items: ['سوق الخدمات المدفوعة', 'بوابة الدفع الإلكتروني', 'مكتبة المخطوطات', 'نظام التقييمات', 'لوحة تحكم المدير']
                  },
                  {
                    num: '٥', title: 'المرحلة الخامسة — الذكاء الاصطناعي', duration: '٣ أشهر',
                    color: 'border-purple-400 bg-purple-50',
                    items: ['البحث الدلالي (Semantic Search)', 'اقتراح المحتوى الذكي', 'مساعد علمي (Chatbot)', 'تحليل الأسئلة الآلي', 'تلخيص الدروس تلقائياً']
                  },
                ].map(phase => (
                  <div key={phase.num} className={`rounded-xl p-5 border-r-4 ${phase.color}`}>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <span className="w-8 h-8 bg-navy text-white rounded-full flex items-center justify-center font-cairo font-bold text-sm">{phase.num}</span>
                        <h4 className="font-cairo font-bold text-navy text-base">{phase.title}</h4>
                      </div>
                      <span className="text-xs bg-white border border-border px-3 py-1 rounded-full text-muted-foreground font-medium">{phase.duration}</span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-1.5 mr-11">
                      {phase.items.map(item => (
                        <div key={item} className="flex items-center gap-2 text-sm text-foreground">
                          <CheckCircle size={13} className="text-emerald-500 shrink-0" />
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Total Timeline */}
              <div className="mt-6 bg-navy text-white rounded-xl p-5 text-center">
                <p className="text-primary-foreground/70 text-sm">المدة الإجمالية للتنفيذ الكامل</p>
                <p className="font-cairo font-black text-3xl text-gold mt-1">١٣ شهراً</p>
                <p className="text-primary-foreground/60 text-xs mt-1">للمنصة الكاملة بجميع مراحلها الخمس</p>
              </div>
            </SectionCard>

            {/* Footer note */}
            <div className="glass-card rounded-2xl p-6 text-center border border-gold/30">
              <BookCopy size={28} className="text-gold mx-auto mb-3" />
              <p className="font-cairo font-bold text-navy text-base mb-1">وثيقة متطلبات النظام — AlHawza Platform v1.0</p>
              <p className="text-muted-foreground text-sm">
                هذه الوثيقة سرية ومخصصة للمطورين والشركات التقنية المشاركة في التنفيذ.
                جميع الحقوق محفوظة © 2026
              </p>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
