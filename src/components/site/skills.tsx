"use client";

import { motion } from "framer-motion";
import { Gavel, UserRound } from "lucide-react";
import { SectionHeading } from "./reveal";

const PROFESSIONAL = [
  "تسلط بر آیین دادرسی مدنی",
  "حقوق خصوصی",
  "تنظیم دقیق دادخواست",
  "لایحه دفاعیه و اظهارنامه",
  "تحلیل پرونده و تدوین راهبرد حقوقی",
  "مشاوره و مذاکره حرفه‌ای",
  "پژوهش حقوقی و بررسی رویه قضایی",
  "آشنایی با فرآیند کارشناسی و ارزیابی ادله",
  "مدیریت پرونده تا اجرای حکم",
];

const PERSONAL = [
  "دقت و رازداری حرفه‌ای",
  "توانایی تحلیل و حل مسئله",
  "ارتباط مؤثر با موکلان",
  "مدیریت زمان و پیگیری مستمر",
  "مسئولیت‌پذیری و تعهد حرفه‌ای",
];

function Chip({ label, delay, variant }: { label: string; delay: number; variant: "pro" | "per" }) {
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.85 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -3, scale: 1.03 }}
      className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm md:text-[15px] border transition-colors cursor-default ${
        variant === "pro"
          ? "border-gold-500/35 bg-gold-500/8 text-gold-200 hover:border-gold-400/70"
          : "border-white/10 bg-ink-800/70 text-stone-300 hover:border-white/25"
      }`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${variant === "pro" ? "bg-gold-400" : "bg-stone-500"}`} aria-hidden="true" />
      {label}
    </motion.span>
  );
}

export function Skills() {
  return (
    <section id="skills" className="relative py-20 md:py-28 scroll-mt-20 bg-ink-900/30 border-y border-white/5" aria-label="مهارت‌ها">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="مهارت‌ها"
          title="ابزارهای یک دفاع محکم"
          description="ترکیبی از دانش حقوقی، تجربه عملی بیش از ۱۲ سال از ۱۳۹۲ تا امروز و مهارت‌های انسانی؛ همان چیزی که یک پرونده را به نتیجه می‌رساند."
        />

        <div className="grid lg:grid-cols-2 gap-6 md:gap-8">
          {/* Professional */}
          <div className="card-sheen rounded-3xl border border-gold-500/25 bg-ink-900/70 p-6 md:p-8">
            <div className="flex items-center gap-3 mb-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold-500/15 border border-gold-500/30">
                <Gavel className="h-5 w-5 text-gold-400" aria-hidden="true" />
              </span>
              <h3 className="text-xl md:text-2xl font-bold text-stone-100">مهارت‌های تخصصی</h3>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {PROFESSIONAL.map((skill, i) => (
                <Chip key={skill} label={skill} delay={i * 0.05} variant="pro" />
              ))}
            </div>
          </div>

          {/* Personal */}
          <div className="card-sheen rounded-3xl border border-white/10 bg-ink-900/70 p-6 md:p-8">
            <div className="flex items-center gap-3 mb-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-ink-800 border border-white/10">
                <UserRound className="h-5 w-5 text-stone-300" aria-hidden="true" />
              </span>
              <h3 className="text-xl md:text-2xl font-bold text-stone-100">مهارت‌های فردی</h3>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {PERSONAL.map((skill, i) => (
                <Chip key={skill} label={skill} delay={i * 0.05} variant="per" />
              ))}
            </div>

            <div className="mt-8 rounded-2xl border border-gold-500/20 bg-gold-500/5 p-5">
              <p className="text-sm md:text-base leading-8 text-stone-300">
                هر پرونده برای من یک تعهد حرفه‌ای است؛ با تحلیل دقیق، راهبرد مشخص و پیگیری
                مستمر تا لحظه ابلاغ و اجرای حکم همراه موکل خود هستم.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
