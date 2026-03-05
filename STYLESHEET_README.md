# SuraBuilder Stylesheet

## ملف CSS الرئيسي

يحتوي هذا المشروع على ملف CSS منظم في:
```
styles/app.css
```

## بنية الملفات

```
src/
├── styles/
│   └── app.css          # ملف CSS الرئيسي بجميع المكونات
├── components/
│   ├── SlideCanvas.tsx
│   ├── IconSelector.tsx
│   ├── CustomizationTab.tsx
│   └── ThemesTab.tsx
├── App.tsx
└── index.tsx
```

## فئات CSS الرئيسية

### Layout
- `.app-container` - الحاوية الرئيسية للتطبيق
- `.sidebar` - الشريط الجانبي
- `.main-stage` - منطقة العرض الرئيسية

### Components
- `.tab-button` - أزرار التبويبات
- `.ai-card` - بطاقة الذكاء الاصطناعي
- `.upload-button` - أزرار رفع الصور
- `.theme-card` - بطاقات الثيمات
- `.css-editor` - محرر CSS

### Slide Canvas
- `.slide-root` - جذر الشريحة
- `.slide-background` - خلفية الشريحة
- `.slide-content` - محتوى الشريحة
- `.slide-points-grid` - شبكة النقاط
- `.slide-footer` - تذييل الشريحة

## الاستخدام

جميع المكونات تستخدم فئات CSS صديقة بدلاً من Tailwind classes.

## Vercel Deployment

المشروع جاهز للرفع على Vercel. راجع `vercel.json` للإعدادات.
