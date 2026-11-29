"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  once?: boolean;
};

/** Scroll-triggered fade + rise reveal wrapper */
export function Reveal({ children, className, delay = 0, y = 28, once = true }: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "center" | "start";
};

export function SectionHeading({ eyebrow, title, description, align = "center" }: SectionHeadingProps) {
  return (
    <div className={cn("mb-12 md:mb-16", align === "center" ? "text-center" : "text-right")}>
      <Reveal>
        <div
          className={cn(
            "flex items-center gap-3 mb-4",
            align === "center" && "justify-center"
          )}
        >
          <span className="h-px w-8 bg-gold-500/60" aria-hidden="true" />
          <span className="text-gold-400 text-sm font-medium tracking-wide">
            {eyebrow}
          </span>
          <span className="h-px w-8 bg-gold-500/60" aria-hidden="true" />
        </div>
      </Reveal>
      <Reveal delay={0.1}>
        <h2 className="text-3xl md:text-5xl font-extrabold leading-tight text-stone-100">
          {title}
        </h2>
      </Reveal>
      {description ? (
        <Reveal delay={0.2}>
          <p className="mt-4 text-stone-400 text-base md:text-lg leading-relaxed max-w-2xl mx-auto md:mx-0">
            {description}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}
