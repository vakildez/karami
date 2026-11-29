"use client";

import { motion } from "framer-motion";
import { Phone } from "lucide-react";

export function FloatingCall() {
  return (
    <motion.a
      href="tel:+989391806355"
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1.2, type: "spring", stiffness: 260, damping: 18 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.94 }}
      className="fixed bottom-5 left-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-gold-400 to-gold-600 text-ink-950 shadow-[0_12px_36px_-6px_rgba(201,162,75,0.7)]"
      aria-label="تماس تلفنی با وکیل: ۰۹۳۹۱۸۰۶۳۵۵"
    >
      {/* pulse ring */}
      <span
        className="absolute inset-0 rounded-full bg-gold-500/50 animate-ping"
        style={{ animationDuration: "2.6s" }}
        aria-hidden="true"
      />
      <Phone className="relative h-6 w-6" aria-hidden="true" />
    </motion.a>
  );
}
