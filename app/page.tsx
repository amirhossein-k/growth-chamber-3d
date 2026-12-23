'use client';
import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import type { Cabinet, JarItem } from '@/components/GrowthChamberScene';

const GrowthChamberScene = dynamic(() => import('@/components/GrowthChamberScene'), { ssr: false });

const INITIAL_DATA = {
  "cabinets": [
    {
      "id": "cab-1",
      "name": "کمد کشت A1"
    },
    {
      "id": "cab-2",
      "name": "کمد کشت A2"
    }
  ],
  "mediaBatches": [
    {
      "id": "med-1",
      "label": "MS-BAP2-NAA0.2",
      "base": "MS (Murashige & Skoog)",
      "ingredients": [
        "ساکارز: 30 g/L",
        "آگار: 7.5 g/L",
        "BAP: 2 mg/L",
        "NAA: 0.2 mg/L",
        "میواینوزیتول: 100 mg/L"
      ],
      "liters": 3,
      "jarsCount": 60,
      "ph": 5.8,
      "date": "۱۴۰۳/۰۲/۱۸",
      "color": "#38bdf8"
    },
    {
      "id": "med-2",
      "label": "WPM-IBA1-Charcoal",
      "base": "WPM (Woody Plant Medium)",
      "ingredients": [
        "ساکارز: 25 g/L",
        "آگار: 7 g/L",
        "IBA: 1 mg/L",
        "زغال فعال: 1.5 g/L"
      ],
      "liters": 2,
      "jarsCount": 40,
      "ph": 5.7,
      "date": "۱۴۰۳/۰۲/۲۱",
      "color": "#c084fc"
    },
    {
      "id": "med-3",
      "label": "1/2MS-Rooting",
      "base": "1/2 MS",
      "ingredients": [
        "ساکارز: 20 g/L",
        "آگار: 7 g/L",
        "IBA: 0.5 mg/L"
      ],
      "liters": 1.5,
      "jarsCount": 30,
      "ph": 5.75,
      "date": "۱۴۰۳/۰۲/۲۳",
      "color": "#34d399"
    }
  ],
  "jars": [
    {
      "id": "j-1",
      "cabinetId": "cab-1",
      "shelf": 4,
      "slot": 0,
      "label": "PHAL-101",
      "plant": "ارکیده فالانوپسیس",
      "mediaId": "med-1",
      "status": "سالم و در حال رشد",
      "date": "۱۴۰۳/۰۲/۱۹",
      "subculture": "واکشت دوم (S2)",
      "notes": "پرآوری شاخساره عالی، ۴ گیاهچه سبز در جار."
    },
    {
      "id": "j-2",
      "cabinetId": "cab-1",
      "shelf": 4,
      "slot": 2,
      "label": "PHAL-102",
      "plant": "ارکیده فالانوپسیس",
      "mediaId": "med-1",
      "status": "سالم و در حال رشد",
      "date": "۱۴۰۳/۰۲/۱۹",
      "subculture": "واکشت دوم (S2)",
      "notes": "بدون آلودگی، برگچه‌های شفاف."
    },
    {
      "id": "j-3",
      "cabinetId": "cab-1",
      "shelf": 3,
      "slot": 1,
      "label": "POT-204",
      "plant": "سیب‌زمینی (رقم آگریا)",
      "mediaId": "med-3",
      "status": "ریشه‌زایی فعال",
      "date": "۱۴۰۳/۰۲/۲۰",
      "subculture": "واکشت سوم (S3)",
      "notes": "ریشه‌های سفید به طول ۲ سانتی‌متر تشکیل شده‌اند."
    },
    {
      "id": "j-4",
      "cabinetId": "cab-1",
      "shelf": 2,
      "slot": 4,
      "label": "WAL-301",
      "plant": "پایه گردو چندلر",
      "mediaId": "med-2",
      "status": "کشت اولیه (ریزنمونه)",
      "date": "۱۴۰۳/۰۲/۲۲",
      "subculture": "کشت اولیه (S0)",
      "notes": "دارای زغال فعال برای کنترل ترکیبات فنولی."
    },
    {
      "id": "j-5",
      "cabinetId": "cab-2",
      "shelf": 4,
      "slot": 1,
      "label": "STR-410",
      "plant": "توت‌فرنگی کاماروسا",
      "mediaId": "med-1",
      "status": "سالم و در حال رشد",
      "date": "۱۴۰۳/۰۲/۲۳",
      "subculture": "واکشت چهارم (S4)",
      "notes": "تکثیر سریع خوشه‌ای؛ آماده انتقال هفته آینده."
    },
    {
      "id": "j-6",
      "cabinetId": "cab-2",
      "shelf": 3,
      "slot": 3,
      "label": "BAN-112",
      "plant": "موز کاوندیش",
      "mediaId": "med-3",
      "status": "مشکوک به آلودگی",
      "date": "۱۴۰۳/۰۲/۲۴",
      "subculture": "واکشت اول (S1)",
      "notes": "هاله کدر خفیف در لبه محیط؛ تحت بررسی روزانه."
    }
  ],
  "workHours": [
    {
      "id": "wh-1",
      "month": "اردیبهشت ۱۴۰۳",
      "weekday": "شنبه",
      "date": "۱۴۰۳/۰۲/۲۲",
      "start": "08:00",
      "end": "16:30",
      "minutes": 510,
      "task": "ساخت ۳ لیتر محیط MS و اتوکلاو شیشه‌های جار"
    },
    {
      "id": "wh-2",
      "month": "اردیبهشت ۱۴۰۳",
      "weekday": "یکشنبه",
      "date": "۱۴۰۳/۰۲/۲۳",
      "start": "08:15",
      "end": "17:00",
      "minutes": 525,
      "task": "واکشت ریزنمونه‌های توت‌فرنگی زیر هود لامینار"
    },
    {
      "id": "wh-3",
      "month": "اردیبهشت ۱۴۰۳",
      "weekday": "دوشنبه",
      "date": "۱۴۰۳/۰۲/۲۴",
      "start": "08:30",
      "end": "15:45",
      "minutes": 435,
      "task": "بررسی آلودگی قفسه‌ها و ثبت مشاهدات رشد"
    }
  ],
  "notes": [
    {
      "id": "nt-1",
      "date": "۱۴۰۳/۰۲/۲۴",
      "status": "رشد مطلوب 🌱",
      "ref": "کمد A1 - طبقه ۴ (JAR PHAL-101)",
      "text": "تمامی ریزنمونه‌های ارکیده فالانوپسیس روی محیط MS-BAP2 وارد فاز پرآوری شاخه شده‌اند و هیچ‌گونه نکروزه شدن بافت مشاهده نشد."
    },
    {
      "id": "nt-2",
      "date": "۱۴۰۳/۰۲/۲۴",
      "status": "مشاهده آلودگی ⚠️",
      "ref": "کمد A2 - طبقه ۳ (JAR BAN-112)",
      "text": "در یک شیشه جار موز هاله باکتریایی جزئی در قاعده ریزنمونه دیده شد؛ جار علامت‌گذاری شد تا در صورت گسترش از اتاقک خارج شود."
    }
  ]
};

export default function HomePage() {
  const [tab, setTab] = useState<'chamber' | 'media' | 'hours' | 'notes'>('chamber');
  const [cabinets, setCabinets] = useState<Cabinet[]>(INITIAL_DATA.cabinets);
  const [mediaBatches, setMediaBatches] = useState<any[]>(INITIAL_DATA.mediaBatches);
  const [jars, setJars] = useState<any[]>(INITIAL_DATA.jars);
  const [workHours, setWorkHours] = useState<any[]>(INITIAL_DATA.workHours);
  const [notes, setNotes] = useState<any[]>(INITIAL_DATA.notes);
  const [selectedJarId, setSelectedJarId] = useState<string | null>(null);
  const [growLights, setGrowLights] = useState(true);
  const [selectedMonth, setSelectedMonth] = useState('اردیبهشت ۱۴۰۳');

  const mappedJars: JarItem[] = jars.map(j => {
    const m = mediaBatches.find((x: any) => x.id === j.mediaId);
    return { ...j, mediaLabel: m?.label || 'MS', mediaColor: m?.color || '#38bdf8' };
  });

  const selectedJar = mappedJars.find(j => j.id === selectedJarId);
  const addCabinet = () => setCabinets([...cabinets, { id: 'cab-' + Date.now(), name: `کمد کشت A${cabinets.length + 1}` }]);
  const removeCabinet = (id: string) => {
    if (cabinets.length <= 1) return;
    setCabinets(cabinets.filter(c => c.id !== id));
    setJars(jars.filter(j => j.cabinetId !== id));
  };

  const monthEntries = workHours.filter((h: any) => h.month === selectedMonth);
  const totalMonthMins = monthEntries.reduce((s: number, h: any) => s + h.minutes, 0);

  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur px-6 py-4 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-lg font-bold text-emerald-400">سامانه سه‌بعدی اتاقک کشت بافت (Next.js)</h1>
        <nav className="flex gap-2">
          {[
            ['chamber', '🧊 اتاقک سه‌بعدی'],
            ['media', '🧪 محیط‌های کشت'],
            ['hours', '⏱️ ساعات کاری'],
            ['notes', '📋 مشاهدات روزانه'],
          ].map(([key, title]) => (
            <button
              key={key}
              onClick={() => setTab(key as any)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold ${tab === key ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300'}`}
            >
              {title}
            </button>
          ))}
        </nav>
      </header>

      <main className="flex-1 p-6 max-w-[1550px] w-full mx-auto">
        {tab === 'chamber' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-9 h-[640px] rounded-2xl overflow-hidden border border-slate-800 relative bg-slate-950">
              <div className="absolute top-4 right-4 z-10 flex gap-2">
                <button onClick={addCabinet} className="px-3 py-2 rounded-xl text-xs bg-emerald-500 text-slate-950 font-bold">+ کمد ۴ قفسه‌ای</button>
                <button onClick={() => setGrowLights(!growLights)} className="px-3 py-2 rounded-xl text-xs bg-fuchsia-500/20 border border-fuchsia-500/40 text-fuchsia-300">
                  💡 نور رشد: {growLights ? 'روشن' : 'خاموش'}
                </button>
              </div>
              <GrowthChamberScene
                cabinets={cabinets}
                jars={mappedJars}
                selectedJarId={selectedJarId}
                onSelectJar={setSelectedJarId}
                growLights={growLights}
              />
            </div>

            <div className="lg:col-span-3 space-y-4">
              <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 text-xs space-y-2">
                <h2 className="font-bold text-sm text-white mb-2">مشخصات شیشه جار</h2>
                {selectedJar ? (
                  <>
                    <div className="text-emerald-400 font-bold text-base">{selectedJar.label}</div>
                    <div>گیاه: {selectedJar.plant}</div>
                    <div>محیط کشت: {selectedJar.mediaLabel}</div>
                    <div>طبقه: {selectedJar.shelf} | تاریخ: {selectedJar.date}</div>
                    <p className="text-slate-400 pt-2">{selectedJar.notes}</p>
                  </>
                ) : (
                  <p className="text-slate-400">روی یک شیشه جار در صحنه سه‌بعدی کلیک کنید.</p>
                )}
              </div>

              <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2 text-xs">
                <h3 className="font-bold text-white">کمدهای فعال</h3>
                {cabinets.map(c => (
                  <div key={c.id} className="flex justify-between items-center p-2 rounded-lg bg-slate-950">
                    <span>{c.name}</span>
                    <button onClick={() => removeCabinet(c.id)} className="text-rose-400">حذف</button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === 'media' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {mediaBatches.map((m: any) => (
              <div key={m.id} className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2 text-xs">
                <div className="font-bold text-base text-emerald-400">{m.label}</div>
                <div className="text-cyan-300">{m.base} • pH {m.ph}</div>
                <div>اجزا: {m.ingredients.join(' ، ')}</div>
                <div className="pt-2 font-semibold text-amber-300">{m.liters} لیتر | {m.jarsCount} شیشه جار</div>
              </div>
            ))}
          </div>
        )}

        {tab === 'hours' && (
          <div className="space-y-4">
            <div className="p-5 rounded-2xl bg-slate-900 border border-emerald-500/30 flex justify-between items-center">
              <span>مجموع ساعت کاری پایان ماه ({selectedMonth}):</span>
              <strong className="text-xl text-emerald-400">{Math.floor(totalMonthMins / 60)} ساعت و {totalMonthMins % 60} دقیقه</strong>
            </div>
            <div className="space-y-2">
              {monthEntries.map((h: any) => (
                <div key={h.id} className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex justify-between text-xs">
                  <span>{h.weekday} ({h.date}) | {h.start} تا {h.end}</span>
                  <span className="text-emerald-400 font-bold">{Math.floor(h.minutes / 60)}h {h.minutes % 60}m — {h.task}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'notes' && (
          <div className="space-y-3">
            {notes.map((n: any) => (
              <div key={n.id} className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-1 text-xs">
                <div className="flex justify-between text-emerald-400 font-bold">
                  <span>{n.status} — {n.ref}</span>
                  <span>{n.date}</span>
                </div>
                <p className="text-slate-200 leading-relaxed">{n.text}</p>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
