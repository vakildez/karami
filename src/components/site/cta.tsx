"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Phone, CalendarCheck } from "lucide-react";
import { Reveal } from "./reveal";
import { asset } from "@/lib/asset";

export function CtaBanner() {
  return (
    <section className="relative py-20 md:py-24" aria-label="دعوت به مشاوره">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] border border-gold-500/35">
            {/* Marble texture bg */}
            <Image
              src={asset("/images/gold-marble.jpg")}
              alt=""
              fill
              className="object-cover opacity-45"
              aria-hidden="true"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-ink-950/85 via-ink-950/70 to-ink-950/85" aria-hidden="true" />

            <div className="relative px-6 py-14 md:px-16 md:py-16 text-center">
              <motion.h2
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="max-w-3xl mx-auto text-2xl md:text-4xl font-extrabold leading-relaxed text-stone-100"
              >
                آماده پذیرش پرونده، مشاوره حقوقی و همکاری حرفه‌ای در{" "}
                <span className="text-gold-gradient">دزفول و استان خوزستان</span>
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="mt-4 text-stone-300 md:text-lg"
              >
                وکیل با تجربه دزفول با سابقه فعالیت از سال ۱۳۹۲ تا امروز؛ یک تماس کوتاه، شروع مسیر حقوقی روشن برای شماست.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.8, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4"
              >
                <a
                  href="tel:+989391806355"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-l from-gold-600 via-gold-500 to-gold-400 px-8 py-4 font-bold text-ink-950 shadow-[0_10px_36px_-8px_rgba(201,162,75,0.6)] hover:-translate-y-0.5 hover:shadow-[0_14px_44px_-8px_rgba(201,162,75,0.8)] transition-all min-h-[52px]"
                >
                  <Phone className="h-5 w-5" aria-hidden="true" />
                  تماس مستقیم: <span dir="ltr">۰۹۳۹ ۱۸۰ ۶۳۵۵</span>
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-gold-500/50 bg-ink-950/50 px-8 py-4 font-bold text-gold-300 backdrop-blur hover:bg-gold-500/10 transition-all min-h-[52px]"
                >
                  <CalendarCheck className="h-5 w-5" aria-hidden="true" />
                  ثبت درخواست مشاوره
                </a>
              </motion.div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
