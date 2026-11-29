"use client";

import { motion } from "framer-motion";
import {
  Scale,
  FileSignature,
  Landmark,
  HeartHandshake,
  Gavel,
  PenLine,
  ArrowLeft,
} from "lucide-react";
import { SectionHeading, Reveal } from "./reveal";

const AREAS = [
  {
    icon: Scale,
    title: "حقوق خصوصی",
    desc: "رسیدگی تخصصی به دعاوی و اختلافات روابط خصوصی اشخاص؛ با تحلیل دقیق اسناد، ادله و رویه قضایی مرتبط.",
  },
  {
    icon: FileSignature,
    title: "قراردادها و تعهدات",
    desc: "تنظیم و بررسی قراردادهای مدنی و تجاری، پیش‌بینی ریسک‌های حقوقی و دفاع در دعاوی ناشی از نقش تعهدات.",
  },
  {
    icon: Landmark,
    title: "دعاوی ملکی و حقوقی",
    desc: "اختلافات ملکی، اسناد مالکیت، اجاره، فسخ و ابطال معامله؛ با راهبردی متناسب با مستندات هر پرونده.",
  },
  {
    icon: HeartHandshake,
    title: "دعاوی خانوادگی",
    desc: "ازدواج، طلاق، مهریه، نفقه، حضانت و اختلافات خانوادگی؛ با رویکردی انسانی، محرمانه و پیگیر.",
  },
  {
    icon: Gavel,
    title: "مطالبات و اجرای احکام",
    desc: "مطالبه وجه، چک، سفته و برات؛ از ارسال اظهارنامه و طرح دعوا تا پیگیری اجرای حکم و توقیف اموال.",
  },
  {
    icon: PenLine,
    title: "مشاوره و تنظیم اسناد و لوایح",
    desc: "مشاوره حقوقی تخصصی و تنظیم دقیق دادخواست، اظهارنامه، شکوائیه، لایحه دفاعیه و انواع قراردادها.",
  },
];

const FA_DIGITS = ["۰۱", "۰۲", "۰۳", "۰۴", "۰۵", "۰۶"];

export function PracticeAreas() {
  return (
    <section id="practice" className="relative py-20 md:py-28 scroll-mt-20 bg-ink-900/30 border-y border-white/5 overflow-hidden" aria-label="حوزه‌های تمرکز">
      <div className="absolute -top-32 left-1/3 h-96 w-96 rounded-full bg-gold-500/8 blur-[130px] pointer-events-none" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="حوزه‌های تمرکز"
          title="حوزه‌های وکالت؛ در چه پرونده‌هایی کنار شما هستم؟"
          description="تمرکز حرفه‌ای من بر دعاوی حقوقی و خصوصی است؛ هر حوزه با تجربه‌ای که از سال ۱۳۹۲ در محیط‌های قضایی و وکالتی شکل گرفته و شناخت دقیق رویه قضایی دزفول همراه است."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {AREAS.map((area, i) => (
            <Reveal key={area.title} delay={(i % 3) * 0.1} className="h-full">
              <motion.article
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 260, damping: 22 }}
                className="card-sheen group relative h-full rounded-3xl border border-white/8 bg-ink-900/70 p-6 md:p-7 transition-colors duration-500 hover:border-gold-500/40 hover:shadow-[0_24px_60px_-20px_rgba(201,162,75,0.4)]"
              >
                {/* Ghost number */}
                <span
                  className="absolute top-5 left-6 text-5xl font-extrabold text-outline-faint select-none transition-opacity duration-500 group-hover:opacity-70"
                  aria-hidden="true"
                >
                  {FA_DIGITS[i]}
                </span>

                {/* Icon diamond */}
                <span className="relative mb-6 inline-flex h-14 w-14 rotate-45 items-center justify-center rounded-2xl border border-gold-500/35 bg-gradient-to-br from-gold-500/15 to-transparent transition-all duration-500 group-hover:from-gold-500/25 group-hover:border-gold-400/60">
                  <area.icon className="h-6 w-6 -rotate-45 text-gold-400 transition-transform duration-500 group-hover:scale-110" aria-hidden="true" />
                </span>

                <h3 className="text-xl md:text-2xl font-bold text-stone-100 group-hover:text-gold-200 transition-colors duration-300">
                  {area.title}
                </h3>
                <p className="mt-3 text-sm md:text-[15px] leading-7 text-stone-400">{area.desc}</p>

                <a
                  href="#contact"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-gold-400/0 transition-all duration-300 group-hover:text-gold-300"
                  aria-label={`درخواست مشاوره در حوزه ${area.title}`}
                >
                  درخواست مشاوره در این حوزه
                  <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" aria-hidden="true" />
                </a>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
