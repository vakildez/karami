"use client";

import { GraduationCap, BadgeCheck, MapPin, Quote } from "lucide-react";
import { Reveal } from "./reveal";

const CREDENTIALS = [
  {
    icon: GraduationCap,
    title: "تحصیلات",
    lines: ["کارشناسی ارشد حقوق خصوصی"],
  },
  {
    icon: BadgeCheck,
    title: "پروانه و صلاحیت",
    lines: [
      "وکیل پایه یک دادگستری",
      "قبولی در آزمون وکالت سال ۱۴۰۲",
      "فعالیت حرفه‌ای مستقل از سال ۱۴۰۲",
      "سابقه حقوقی از سال ۱۳۹۲ تا امروز",
    ],
  },
  {
    icon: MapPin,
    title: "محدوده خدمات",
    lines: ["دزفول", "استان خوزستان"],
  },
];

export function About() {
  return (
    <section id="about" className="relative py-20 md:py-28 scroll-mt-20 overflow-hidden" aria-label="درباره وکیل">
      <div className="absolute top-1/3 -right-24 h-72 w-72 rounded-full bg-gold-500/8 blur-[100px] pointer-events-none" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16 items-start">
          {/* Text */}
          <div className="lg:col-span-3">
            <Reveal>
              <div className="flex items-center gap-3 mb-4">
                <span className="h-px w-8 bg-gold-500/60" aria-hidden="true" />
                <span className="text-gold-400 text-sm font-medium tracking-wide">درباره من</span>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="text-3xl md:text-5xl font-extrabold leading-tight text-stone-100">
                وکیل با تجربه دزفول؛
                <span className="text-gold-gradient"> از کارشناسی دادگاه تا وکالت پایه یک</span>
              </h2>
            </Reveal>

            <Reveal delay={0.16}>
              <div className="relative mt-8 rounded-3xl border border-gold-500/15 bg-ink-900/60 p-6 md:p-8">
                <Quote className="absolute top-6 left-6 h-8 w-8 text-gold-500/25" aria-hidden="true" />
                <p className="text-base md:text-lg leading-9 text-stone-300">
                  وکیل پایه یک دادگستری با کارشناسی ارشد حقوق خصوصی و بیش از ۱۲ سال تجربه عملی
                  از سال <strong className="text-gold-300">۱۳۹۲</strong> تا امروز در محیط‌های قضایی،
                  کارشناسی و وکالتی. دارای سابقه همکاری با کارشناس دادگاه و وکیل دادگستری،
                  با شناخت دقیق از فرآیند رسیدگی، ارزیابی ادله، کارشناسی پرونده و دفاع حقوقی.
                </p>
                <p className="mt-5 text-base md:text-lg leading-9 text-stone-400">
                  توانمند در مدیریت پرونده از مرحله مشاوره اولیه و تنظیم دادخواست تا حضور در
                  دادگاه و پیگیری اجرای حکم؛ با تمرکز حرفه‌ای بر حقوق خصوصی، قراردادها،
                  دعاوی ملکی، دعاوی خانوادگی و مطالبات. این تجربه چندلایه به من کمک می‌کند
                  پرونده شما را از دید یک قاضی، کارشناس و وکیل، هم‌زمان تحلیل کنم.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="mt-8 grid sm:grid-cols-2 gap-4">
                <div className="rounded-2xl border border-white/8 bg-ink-900/40 p-5">
                  <p className="text-sm text-stone-400">شیوه همکاری</p>
                  <p className="mt-2 font-bold text-stone-100">مشاوره شفاف، راهبرد دقیق، پیگیری مستمر</p>
                </div>
                <div className="rounded-2xl border border-white/8 bg-ink-900/40 p-5">
                  <p className="text-sm text-stone-400">اصل حرفه‌ای</p>
                  <p className="mt-2 font-bold text-stone-100">رازداری کامل و صرفاً کار در چارچوب قانون</p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Credentials cards */}
          <div className="lg:col-span-2 flex flex-col gap-5 lg:pt-16">
            {CREDENTIALS.map((card, i) => (
              <Reveal key={card.title} delay={0.12 * i}>
                <div className="card-sheen group rounded-3xl border border-gold-500/20 bg-ink-900/70 p-6 transition-all duration-500 hover:border-gold-500/45 hover:-translate-y-1 hover:shadow-[0_20px_50px_-18px_rgba(201,162,75,0.35)]">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold-500/12 border border-gold-500/30 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                      <card.icon className="h-5 w-5 text-gold-400" aria-hidden="true" />
                    </span>
                    <h3 className="font-bold text-lg text-stone-100">{card.title}</h3>
                  </div>
                  <ul className="mt-4 space-y-2.5">
                    {card.lines.map((line) => (
                      <li key={line} className="flex items-center gap-2 text-stone-300 text-sm md:text-base">
                        <span className="h-1.5 w-1.5 rounded-full bg-gold-500 shrink-0" aria-hidden="true" />
                        {line}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
