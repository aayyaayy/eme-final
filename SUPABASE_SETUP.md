# 🔧 دليل إعداد Supabase للموقع

هذا الدليل يشرح كيفية ربط موقع "الحوزة العلمية الرقمية" بقاعدة بيانات Supabase السحابية لحفظ البيانات بشكل دائم.

---

## 📋 المتطلبات
- حساب بريد إلكتروني (Gmail أو أي بريد آخر)
- متصفح ويب

---

## 🚀 خطوات الإعداد

### الخطوة 1: إنشاء حساب Supabase مجاني
1. اذهب إلى [supabase.com](https://supabase.com)
2. اضغط على **"Start your project"** أو **"Sign Up"**
3. سجل دخولك باستخدام بريدك الإلكتروني أو حساب GitHub
4. تحقق من بريدك الإلكتروني وأكمل التسجيل

### الخطوة 2: إنشاء مشروع جديد
1. بعد التسجيل، اضغط على **"New Project"**
2. أدخل اسم المشروع (مثلاً: `eme-hawza`)
3. أنشئ كلمة مرور قوية للقاعدة (احفظها في مكان آمن)
4. اختر المنطقة الجغرافية الأقرب لك
5. اضغط **"Create new project"** (قد يستغرق دقيقة أو دقيقتين)

### الخطوة 3: الحصول على مفاتيح الاتصال
1. بعد إنشاء المشروع، اذهب إلى **Settings** (الإعدادات)
2. اختر **API** من القائمة الجانبية
3. ستجد:
   - **Project URL** (انسخه)
   - **anon public** (انسخه أيضاً)

### الخطوة 4: إضافة المفاتيح إلى المشروع
1. افتح مجلد المشروع على جهازك
2. أنشئ ملف جديد باسم `.env.local` (لاحظ النقطة في البداية)
3. أضف المحتوى التالي:
```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```
4. استبدل `your-project.supabase.co` بـ Project URL الخاص بك
5. استبدل `your-anon-key-here` بـ anon public key الخاص بك

---

## 🗄️ إنشاء جداول قاعدة البيانات

الآن نحتاج إلى إنشاء الجداول التي ستحفظ البيانات. اتبع الخطوات التالية:

### جدول الكتب (Books)
1. في لوحة تحكم Supabase، اذهب إلى **SQL Editor**
2. انسخ والصق الكود التالي:
```sql
CREATE TABLE books (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  author TEXT NOT NULL,
  category TEXT NOT NULL,
  pages INTEGER NOT NULL,
  year INTEGER NOT NULL,
  description TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```
3. اضغط **Run** (أو Ctrl+Enter)

### جدول الدروس (Lessons)
```sql
CREATE TABLE lessons (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  instructor TEXT NOT NULL,
  category TEXT NOT NULL,
  duration INTEGER NOT NULL,
  date TEXT NOT NULL,
  views INTEGER DEFAULT 0,
  type TEXT NOT NULL,
  description TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

### جدول الأخبار (News)
```sql
CREATE TABLE news (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  date TEXT NOT NULL,
  category TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

### جدول المعاجم (Dictionary)
```sql
CREATE TABLE dictionary (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  term TEXT NOT NULL,
  category TEXT NOT NULL,
  definition TEXT NOT NULL,
  examples TEXT[] DEFAULT ARRAY[]::TEXT[],
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

### جدول التعليقات (Comments)
```sql
CREATE TABLE comments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  content TEXT NOT NULL,
  author TEXT NOT NULL,
  email TEXT NOT NULL,
  item_id TEXT NOT NULL,
  item_type TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

---

## 🔐 تفعيل السياسات الأمنية (Row Level Security)

لحماية البيانات، نحتاج إلى تفعيل السياسات الأمنية:

1. اذهب إلى **Authentication** في القائمة الجانبية
2. ثم اذهب إلى **Policies**
3. لكل جدول، أضف السياسات التالية:
   - **SELECT:** السماح للجميع بقراءة البيانات
   - **INSERT/UPDATE/DELETE:** السماح فقط للمسؤولين

---

## ✅ اختبار الاتصال

1. شغل المشروع محلياً:
```bash
npm run dev
```

2. افتح المتصفح على `http://localhost:5173/eme/`

3. جرب إضافة كتاب جديد من لوحة التحكم

4. تحقق من لوحة تحكم Supabase لترى البيانات الجديدة

---

## 🚀 النشر على GitHub Pages

بعد إعداد Supabase، يمكنك نشر الموقع:

```bash
npm run deploy
```

---

## 📞 الدعم والمساعدة

إذا واجهت أي مشاكل:
1. تحقق من أن المفاتيح صحيحة في ملف `.env.local`
2. تأكد من إنشاء جميع الجداول
3. افتح console المتصفح (F12) للبحث عن الأخطاء

---

**ملاحظة:** البيانات ستكون محفوظة بشكل دائم وآمن في السحابة، ويمكن الوصول إليها من أي مكان في العالم!
