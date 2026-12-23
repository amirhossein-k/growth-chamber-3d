import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'اتاقک کشت سه‌بعدی | Next.js BioLab 3D',
  description: 'سامانه مدیریت اتاقک کشت بافت، شیشه‌های جار، محیط کشت، ساعات کاری و مشاهدات روزانه',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@300;400;500;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="min-h-screen bg-[#090d16] text-slate-100">{children}</body>
    </html>
  );
}
