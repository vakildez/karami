"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Reveal } from "./reveal";

type Stat = {
  value: number;
  suffix?: string;
  label: string;
  plain?: string;
};

const STATS: Stat[] = [
  { value: 1392, label: "شروع سابقه حرفه‌ای در محیط قضایی" },
  { value: 12, suffix: "+", label: "سال تجربه حقوقی؛ از ۱۳۹۲ تا امروز" },
  { value: 1402, label: "آغاز وکالت مستقل با پروانه پایه یک" },
  { value: 6, label: "حوزه تمرکز و تخصص حرفه‌ای" },
];

/** Animated number that renders Persian digits */
function Counter({ value, suffix }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1600;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(Math.round(value * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return (
    <span ref={ref} className="tabular-nums" dir="ltr">
      {display.toLocaleString("fa-IR", { useGrouping: false })}
      {suffix ? (
        <span className="text-gold-400">{suffix}</span>
      ) : null}
    </span>
  );
}

export function Stats() {
  return (
    <section className="relative border-y border-gold-500/10 bg-ink-900/40" aria-label="آمار حرفه‌ای">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-white/5">
          {STATS.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.1} className="h-full">
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="flex h-full flex-col items-center gap-2 px-4 py-10 md:py-12 text-center"
              >
                <span className="text-3xl md:text-5xl font-extrabold text-gold-gradient">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </span>
                <span className="text-xs md:text-sm text-stone-400 leading-6 max-w-[16rem]">
                  {stat.label}
                </span>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const LEGAL_TERMS = [
  "دادخواست",
  "لایحه دفاعیه",
  "اظهارنامه",
  "شکوائیه",
  "تنظیم قرارداد",
  "مطالبه وجه",
  "مهریه",
  "نفقه",
  "حضانت",
  "اجاره‌نامه",
  "فسخ معامله",
  "ابطال سند",
  "اجرای حکم",
  "مشاوره حقوقی",
];

export function LegalMarquee() {
  const items = [...LEGAL_TERMS, ...LEGAL_TERMS];
  return (
    <div className="relative py-5 overflow-hidden border-b border-white/5 bg-ink-950" aria-hidden="true">
      <div className="marquee-mask" dir="ltr">
        <div className="flex w-max animate-marquee gap-8" dir="rtl">
          {items.map((term, i) => (
            <span key={i} className="flex items-center gap-8 whitespace-nowrap">
              <span className="text-sm md:text-base text-stone-400 font-medium">{term}</span>
              <span className="text-gold-500/70 text-xs">◆</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
