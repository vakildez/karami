"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Check, Building2, Briefcase } from "lucide-react";
import { SectionHeading, Reveal } from "./reveal";

const TIMELINE = [
  {
    period: "۱۴۰۲ تاکنون",
    title: "وکیل پایه یک دادگستری",
    org: "فعالیت مستقل | دزفول",
    current: true,
    points: [
      "پذیرش، ارزیابی و مدیریت پرونده‌های حقوقی با تمرکز بر حقوق خصوصی",
      "تنظیم دادخواست، لایحه دفاعیه، اظهارنامه، شکوائیه و قراردادها",
      "حضور مؤثر در جلسات دادگاه و پیگیری پرونده تا صدور و اجرای حکم",
      "مذاکره حرفه‌ای و تلاش برای حل‌وفصل اختلافات پیش از طرح دعوا",
    ],
  },
  {
    period: "۱۴۰۰ تا ۱۴۰۲",
    title: "همکاری تخصصی با وکیل دادگستری",
    org: "دفتر وکالت",
    current: false,
    points: [
      "همکاری در مدیریت پرونده‌های حقوقی و تنظیم لوایح و مستندات",
      "پژوهش حقوقی، بررسی رویه قضایی و آماده‌سازی پرونده برای جلسات رسیدگی",
      "همراهی در جلسات مشاوره، مذاکره و پیگیری امور قضایی",
    ],
  },
  {
    period: "۱۳۹۶ تا ۱۴۰۰",
    title: "همکاری هم‌زمان با کارشناس دادگاه و وکیل دادگستری",
    org: "کارشناسی و دفتر وکالت",
    current: false,
    points: [
      "همکاری در فرآیند کارشناسی پرونده‌ها و تنظیم گزارش‌های مرتبط",
      "آشنایی عملی با رویه دادگاه‌ها، ارزیابی ادله و روند رسیدگی",
      "هماهنگی میان کارشناسی، وکالت و پیگیری امور پرونده",
    ],
  },
  {
    period: "۱۳۹۲ تا ۱۳۹۶",
    title: "همکاری با کارشناس دادگاه",
    org: "محیط قضایی",
    current: false,
    points: [
      "کسب تجربه عملی در فرآیند رسیدگی و کارشناسی پرونده‌ها",
      "مستندسازی، بررسی ادله و آشنایی با رویه قضایی",
      "همکاری در آماده‌سازی گزارش‌های کارشناسی و پیگیری پرونده‌ها",
    ],
  },
];

export function Journey() {
  const lineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: lineRef,
    offset: ["start 75%", "end 55%"],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 25, restDelta: 0.001 });

  return (
    <section id="journey" className="relative py-20 md:py-28 scroll-mt-20 overflow-hidden" aria-label="سوابق حرفه‌ای">
      <div className="absolute top-1/4 -left-24 h-80 w-80 rounded-full bg-gold-700/10 blur-[120px] pointer-events-none" aria-hidden="true" />

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="سوابق حرفه‌ای"
          title="سابقه کار حقوقی از سال ۱۳۹۲ تا امروز"
          description="مسیر حرفه‌ای من از سال ۱۳۹۲ با محیط کارشناسی دادگاه آغاز شد، در دفتر وکالت ادامه یافت و امروز به وکالت مستقل پایه یک رسیده است؛ بیش از ۱۲ سال تجربه از هر دو سو، کارشناسی و قضایی."
        />

        <div ref={lineRef} className="relative">
          {/* Track + animated progress line */}
          <div className="absolute right-[27px] md:right-[31px] top-2 bottom-2 w-px bg-white/8" aria-hidden="true" />
          <motion.div
            style={{ scaleY }}
            className="absolute right-[27px] md:right-[31px] top-2 bottom-2 w-px origin-top bg-gradient-to-b from-gold-300 via-gold-500 to-gold-700 shadow-[0_0_12px_rgba(201,162,75,0.6)]"
            aria-hidden="true"
          />

          <ol className="space-y-10 md:space-y-12">
            {TIMELINE.map((item, i) => (
              <li key={item.period} className="relative pr-16 md:pr-24">
                {/* Node dot */}
                <motion.span
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ type: "spring", stiffness: 300, damping: 18, delay: 0.15 }}
                  className={`absolute right-0 top-1.5 flex h-14 w-14 md:h-16 md:w-16 items-center justify-center rounded-2xl border ${
                    item.current
                      ? "border-gold-400/70 bg-gradient-to-br from-gold-500/25 to-gold-700/10 shadow-[0_0_24px_rgba(201,162,75,0.4)]"
                      : "border-gold-500/25 bg-ink-900"
                  }`}
                >
                  {item.current ? (
                    <Briefcase className="h-6 w-6 text-gold-300" aria-hidden="true" />
                  ) : (
                    <Building2 className="h-6 w-6 text-gold-500/80" aria-hidden="true" />
                  )}
                </motion.span>

                <Reveal delay={0.1}>
                  <article
                    className={`card-sheen rounded-3xl border p-6 md:p-8 transition-all duration-500 hover:-translate-y-1 ${
                      item.current
                        ? "border-gold-500/45 bg-gradient-to-br from-gold-500/10 via-ink-900 to-ink-900 shadow-[0_20px_60px_-24px_rgba(201,162,75,0.5)]"
                        : "border-white/8 bg-ink-900/70 hover:border-gold-500/30"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-3">
                        <span
                          className={`rounded-full px-3.5 py-1.5 text-sm font-bold ${
                            item.current
                              ? "bg-gold-500 text-ink-950"
                              : "border border-gold-500/35 text-gold-300"
                          }`}
                        >
                          {item.period}
                        </span>
                        {item.current ? (
                          <span className="rounded-full border border-emerald-400/40 bg-emerald-400/10 px-3 py-1.5 text-xs font-bold text-emerald-300">
                            فعالیت فعلی
                          </span>
                        ) : null}
                      </div>
                      <span className="text-xs md:text-sm text-stone-500">{item.org}</span>
                    </div>

                    <h3 className="mt-4 text-lg md:text-2xl font-bold text-stone-100">{item.title}</h3>

                    <ul className="mt-4 grid gap-2.5">
                      {item.points.map((point) => (
                        <li key={point} className="flex items-start gap-2.5 text-sm md:text-[15px] leading-7 text-stone-400">
                          <Check className="mt-1.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
