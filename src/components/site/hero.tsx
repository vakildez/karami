"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { Scale, Phone, MapPin, BadgeCheck, GraduationCap, ChevronDown, ArrowLeft } from "lucide-react";
import { asset } from "@/lib/asset";

/** Deterministic particle positions (avoids SSR hydration mismatch) */
const PARTICLES = [
  { left: "6%", top: "22%", size: 5, delay: 0, duration: 7 },
  { left: "14%", top: "68%", size: 4, delay: 1.2, duration: 8 },
  { left: "24%", top: "35%", size: 3, delay: 2.1, duration: 6.5 },
  { left: "38%", top: "12%", size: 4, delay: 0.6, duration: 7.5 },
  { left: "52%", top: "78%", size: 5, delay: 1.8, duration: 8.5 },
  { left: "64%", top: "18%", size: 3, delay: 2.6, duration: 6 },
  { left: "76%", top: "55%", size: 4, delay: 0.9, duration: 7 },
  { left: "88%", top: "30%", size: 5, delay: 2.3, duration: 9 },
  { left: "93%", top: "72%", size: 3, delay: 1.5, duration: 7.8 },
  { left: "45%", top: "88%", size: 4, delay: 3.0, duration: 8.2 },
];

/** Animated balance scales SVG with gentle swing */
function ScalesOfJustice({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="goldGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ecdfb4" />
          <stop offset="50%" stopColor="#c9a24b" />
          <stop offset="100%" stopColor="#82642b" />
        </linearGradient>
      </defs>
      <motion.g
        style={{ originX: "100px", originY: "30px" }}
        animate={{ rotate: [-3.5, 3.5, -3.5] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      >
        <rect x="97" y="28" width="6" height="112" rx="3" fill="url(#goldGrad)" />
        <rect x="30" y="24" width="140" height="7" rx="3.5" fill="url(#goldGrad)" />
        <circle cx="100" cy="26" r="7" fill="url(#goldGrad)" />
        {/* left pan */}
        <line x1="36" y1="30" x2="22" y2="72" stroke="url(#goldGrad)" strokeWidth="2" />
        <line x1="36" y1="30" x2="50" y2="72" stroke="url(#goldGrad)" strokeWidth="2" />
        <path d="M14 72 Q36 92 58 72" stroke="url(#goldGrad)" strokeWidth="2.5" fill="rgba(201,162,75,0.12)" />
        {/* right pan */}
        <line x1="164" y1="30" x2="150" y2="72" stroke="url(#goldGrad)" strokeWidth="2" />
        <line x1="164" y1="30" x2="178" y2="72" stroke="url(#goldGrad)" strokeWidth="2" />
        <path d="M142 72 Q164 92 186 72" stroke="url(#goldGrad)" strokeWidth="2.5" fill="rgba(201,162,75,0.12)" />
      </motion.g>
      <rect x="62" y="140" width="76" height="8" rx="4" fill="url(#goldGrad)" opacity="0.85" />
      <rect x="84" y="148" width="32" height="6" rx="3" fill="url(#goldGrad)" opacity="0.6" />
    </svg>
  );
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const photoY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      id="home"
      ref={ref}
      className="relative min-h-screen flex items-center overflow-hidden pt-28 pb-16 md:pb-24"
      aria-label="معرفی وکیل"
    >
      {/* Background texture + gradients */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(201,162,75,0.14),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(130,100,43,0.12),transparent_50%)]" />
        <div className="absolute -top-40 left-1/4 h-[480px] w-[480px] rounded-full bg-gold-500/10 blur-[140px]" />
        <div className="absolute bottom-0 right-0 h-[380px] w-[380px] rounded-full bg-gold-700/10 blur-[120px]" />
        {/* Watermark */}
        <span
          className="absolute top-24 -left-6 select-none font-naskh text-[11rem] md:text-[17rem] leading-none text-outline-faint"
          aria-hidden="true"
        >
          عدالت
        </span>
      </motion.div>

      {/* Floating gold particles */}
      <div className="absolute inset-0 -z-10 pointer-events-none" aria-hidden="true">
        {PARTICLES.map((p, i) => (
          <motion.span
            key={i}
            className="absolute rounded-full bg-gold-300/60"
            style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
            animate={{ y: [0, -26, 0], opacity: [0.15, 0.75, 0.15] }}
            transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-10 items-center">
          {/* ---- Text column (right in RTL) ---- */}
          <motion.div style={{ opacity: fade }} className="text-center lg:text-right order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE }}
              className="inline-flex items-center gap-2 rounded-full border border-gold-500/35 bg-gold-500/8 px-4 py-2 text-sm text-gold-300"
            >
              <MapPin className="h-4 w-4" aria-hidden="true" />
              پذیرش پرونده در دزفول و استان خوزستان
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.12, ease: EASE }}
              className="mt-6 font-naskh text-5xl sm:text-6xl md:text-7xl font-bold leading-[1.15]"
            >
              <span className="text-stone-100">افسانه </span>
              <span className="text-gold-gradient">کرمی</span>
              <span className="mt-3 block text-2xl sm:text-3xl md:text-[2.6rem] font-bold leading-snug text-stone-200">
                وکیل با تجربه <span className="text-gold-gradient">دزفول</span>
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.24, ease: EASE }}
              className="mt-4 text-lg md:text-2xl font-bold text-stone-200"
            >
              وکیل پایه یک دادگستری
              <span className="mx-2 text-gold-500" aria-hidden="true">|</span>
              کارشناسی ارشد حقوق خصوصی
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.36, ease: EASE }}
              className="mt-6 max-w-xl mx-auto lg:mx-0 text-base md:text-lg leading-8 text-stone-400"
            >
              به‌عنوان <strong className="text-gold-300 font-bold">وکیل با تجربه دزفول</strong>،
              از سال <strong className="text-gold-300 font-bold">۱۳۹۲</strong> تا امروز بیش از
              ۱۲ سال در محیط‌های قضایی، کارشناسی و وکالتی فعالیت کرده‌ام؛ از مشاوره اولیه
              و تنظیم دادخواست تا دفاع در دادگاه و اجرای حکم، مسیر حقوقی شما را دقیق و شفاف همراهی می‌کنم.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.48, ease: EASE }}
              className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-4"
            >
              <a
                href="#contact"
                className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-l from-gold-600 via-gold-500 to-gold-400 px-7 py-4 font-bold text-ink-950 shadow-[0_10px_36px_-8px_rgba(201,162,75,0.55)] hover:shadow-[0_14px_44px_-8px_rgba(201,162,75,0.75)] hover:-translate-y-0.5 transition-all min-h-[52px]"
              >
                درخواست مشاوره حقوقی
                <ArrowLeft className="h-5 w-5 transition-transform duration-300 group-hover:-translate-x-1" aria-hidden="true" />
              </a>
              <a
                href="tel:+989391806355"
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-gold-500/45 bg-ink-900/60 px-7 py-4 font-bold text-gold-300 hover:bg-gold-500/10 hover:border-gold-400 transition-all min-h-[52px]"
              >
                <Phone className="h-5 w-5" aria-hidden="true" />
                <span dir="ltr">۰۹۳۹ ۱۸۰ ۶۳۵۵</span>
              </a>
            </motion.div>

            {/* Trust chips */}
            <motion.ul
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6, ease: EASE }}
              className="mt-10 flex flex-wrap justify-center lg:justify-start gap-3"
            >
              <li className="flex items-center gap-2 rounded-full border border-white/8 bg-ink-900/70 px-4 py-2.5 text-sm text-stone-300">
                <BadgeCheck className="h-4 w-4 text-gold-400" aria-hidden="true" />
                پروانه وکالت پایه یک دادگستری
              </li>
              <li className="flex items-center gap-2 rounded-full border border-white/8 bg-ink-900/70 px-4 py-2.5 text-sm text-stone-300">
                <Scale className="h-4 w-4 text-gold-400" aria-hidden="true" />
                سابقه حقوقی از ۱۳۹۲ تا امروز
              </li>
              <li className="flex items-center gap-2 rounded-full border border-white/8 bg-ink-900/70 px-4 py-2.5 text-sm text-stone-300">
                <GraduationCap className="h-4 w-4 text-gold-400" aria-hidden="true" />
                کارشناسی ارشد حقوق خصوصی
              </li>
            </motion.ul>
          </motion.div>

          {/* ---- Photo column ---- */}
          <div className="relative order-1 lg:order-2 flex justify-center">
            <motion.div
              style={{ y: photoY }}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.3, ease: EASE }}
              className="relative w-full max-w-md lg:max-w-lg"
            >
              {/* Decorative offset frame */}
              <div className="absolute -inset-3 rounded-[2.4rem] border border-gold-500/25 rotate-2" aria-hidden="true" />
              <div className="absolute -inset-3 rounded-[2.4rem] bg-gradient-to-br from-gold-500/15 via-transparent to-gold-700/15 blur-sm -rotate-1" aria-hidden="true" />

              <figure className="relative overflow-hidden rounded-[2rem] border border-gold-500/35 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)]">
                <Image
                  src={asset("/images/afsaneh-karami.jpg")}
                  alt="افسانه کرمی، وکیل پایه یک دادگستری در دفتر وکالت خود در دزفول"
                  width={1280}
                  height={853}
                  priority
                  className="h-auto w-full object-cover"
                  sizes="(max-width: 1024px) 92vw, 480px"
                />
                {/* Elegant bottom fade */}
                <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-ink-950/85 to-transparent" aria-hidden="true" />
                <figcaption className="absolute bottom-4 inset-x-4 text-center text-sm text-gold-200/95 font-medium">
                  دفتر وکالت – دزفول، خیابان شریعتی
                </figcaption>
              </figure>

              {/* Floating badge: license */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-5 -right-3 md:-right-6 flex items-center gap-2.5 rounded-2xl border border-gold-500/40 bg-ink-900/90 backdrop-blur px-4 py-3 shadow-[0_16px_40px_-12px_rgba(0,0,0,0.8)]"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gold-500/15">
                  <BadgeCheck className="h-5 w-5 text-gold-400" aria-hidden="true" />
                </span>
                <span className="flex flex-col text-right leading-tight">
                  <span className="text-sm font-bold text-stone-100">وکیل پایه یک</span>
                  <span className="text-[11px] text-stone-400">دادگستری و مرکز وکالت</span>
                </span>
              </motion.div>

              {/* Floating badge: experience */}
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
                className="absolute -bottom-6 -left-3 md:-left-6 flex items-center gap-2.5 rounded-2xl border border-gold-500/40 bg-ink-900/90 backdrop-blur px-4 py-3 shadow-[0_16px_40px_-12px_rgba(0,0,0,0.8)]"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gold-500/15">
                  <GraduationCap className="h-5 w-5 text-gold-400" aria-hidden="true" />
                </span>
                <span className="flex flex-col text-right leading-tight">
                  <span className="text-sm font-bold text-stone-100">کارشناسی ارشد</span>
                  <span className="text-[11px] text-stone-400">حقوق خصوصی</span>
                </span>
              </motion.div>
            </motion.div>

            {/* Animated scales watermark behind photo */}
            <ScalesOfJustice className="absolute -bottom-16 -left-10 md:-left-20 w-56 md:w-72 opacity-25 pointer-events-none -z-10" />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        style={{ opacity: fade }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-1.5 text-stone-400 hover:text-gold-300 transition-colors"
        aria-label="رفتن به بخش درباره من"
      >
        <span className="text-xs">اسکرول کنید</span>
        <motion.span animate={{ y: [0, 8, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}>
          <ChevronDown className="h-5 w-5" aria-hidden="true" />
        </motion.span>
      </motion.a>
    </section>
  );
}
