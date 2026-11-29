"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Scale, Phone, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "#home", label: "خانه" },
  { href: "#about", label: "درباره من" },
  { href: "#practice", label: "حوزه‌های وکالت" },
  { href: "#journey", label: "سوابق حرفه‌ای" },
  { href: "#articles", label: "مقالات" },
  { href: "#faq", label: "پرسش‌های متداول" },
  { href: "#contact", label: "تماس و مشاوره" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll, { passive: true });
  }, []);

  /**
   * Explicit smooth-scroll for in-page navigation. The default browser
   * fragment scroll gets canceled on mobile when the menu unmounts
   * (AnimatePresence exit), so we scroll manually instead.
   */
  const handleAnchor = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    const el = document.querySelector(href);
    if (!el) return;
    e.preventDefault();
    if (open) setOpen(false);
    requestAnimationFrame(() => {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState(null, "", href);
    });
  };

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-ink-950/85 backdrop-blur-xl border-b border-gold-500/10 shadow-[0_8px_40px_-12px_rgba(0,0,0,0.7)]"
          : "bg-transparent border-b border-transparent"
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 md:h-20 items-center justify-between">
          {/* Brand */}
          <a href="#home" className="flex items-center gap-3 group" aria-label="افسانه کرمی – وکیل پایه یک دادگستری">
            <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-gold-500/25 to-gold-700/10 border border-gold-500/40 transition-transform duration-500 group-hover:rotate-6">
              <Scale className="h-5 w-5 text-gold-400" aria-hidden="true" />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="font-bold text-stone-100 text-sm md:text-base">افسانه کرمی</span>
              <span className="text-[11px] md:text-xs text-gold-400/90">وکیل پایه یک دادگستری</span>
            </span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="ناوبری اصلی">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleAnchor(e, item.href)}
                className="relative px-3 py-2 text-sm text-stone-300 hover:text-gold-300 transition-colors after:absolute after:bottom-0 after:right-3 after:left-3 after:h-px after:bg-gold-500/70 after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300 after:origin-right"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="tel:+989391806355"
              className="flex items-center gap-2 rounded-full border border-gold-500/40 px-4 py-2 text-sm text-gold-300 hover:bg-gold-500/10 transition-colors"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span dir="ltr">۰۹۳۹ ۱۸۰ ۶۳۵۵</span>
            </a>
            <a
              href="#contact"
              className="rounded-full bg-gradient-to-l from-gold-600 to-gold-400 px-5 py-2.5 text-sm font-bold text-ink-950 shadow-[0_4px_20px_-4px_rgba(201,162,75,0.5)] hover:shadow-[0_6px_28px_-4px_rgba(201,162,75,0.7)] hover:-translate-y-0.5 transition-all"
            >
              درخواست مشاوره
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden flex h-11 w-11 items-center justify-center rounded-xl border border-gold-500/30 text-gold-300 hover:bg-gold-500/10 transition-colors"
            aria-label={open ? "بستن منو" : "باز کردن منو"}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="lg:hidden overflow-hidden bg-ink-950/95 backdrop-blur-xl border-b border-gold-500/15"
            aria-label="ناوبری موبایل"
          >
            <div className="px-4 py-4 flex flex-col gap-1">
              {NAV_ITEMS.map((item, i) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleAnchor(e, item.href)}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                  className="rounded-lg px-4 py-3 text-stone-200 hover:bg-gold-500/10 hover:text-gold-300 transition-colors text-base"
                >
                  {item.label}
                </motion.a>
              ))}
              <a
                href="tel:+989391806355"
                className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-l from-gold-600 to-gold-400 px-5 py-3.5 font-bold text-ink-950"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                تماس: <span dir="ltr">۰۹۳۹ ۱۸۰ ۶۳۵۵</span>
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
