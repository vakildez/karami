"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Phone, MapPin, Landmark, Loader2, Send, ShieldCheck, Clock3 } from "lucide-react";
import { SectionHeading, Reveal } from "./reveal";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const SUBJECTS = [
  "حقوق خصوصی",
  "قراردادها و تعهدات",
  "دعاوی ملکی و حقوقی",
  "دعاوی خانوادگی",
  "مطالبات و اجرای احکام",
  "مشاوره عمومی",
];

type FormState = {
  name: string;
  phone: string;
  subject: string;
  message: string;
};

const INITIAL: FormState = { name: "", phone: "", subject: "", message: "" };

export function Contact() {
  const [form, setForm] = useState<FormState>(INITIAL);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [loading, setLoading] = useState(false);

  const update = (key: keyof FormState, value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (loading) return;

    // client-side validation
    const next: Partial<Record<keyof FormState, string>> = {};
    if (form.name.trim().length < 3) next.name = "نام و نام خانوادگی را کامل وارد کنید.";
    const phoneDigits = form.phone.replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d))).replace(/[\s-]/g, "");
    if (!/^0?9\d{9}$/.test(phoneDigits.replace(/^\+?98/, "0"))) {
      next.phone = "شماره موبایل معتبر نیست.";
    }
    if (!form.subject) next.subject = "موضوع پرونده را انتخاب کنید.";
    if (form.message.trim().length < 10) next.message = "شرح موضوع را کمی کامل‌تر بنویسید.";
    if (Object.keys(next).length > 0) {
      setErrors(next);
      toast.error("لطفاً خطاهای فرم را برطرف کنید.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/consult", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      let data: { ok?: boolean; message?: string; error?: string; errors?: Record<string, string> } = {};
      try {
        data = await res.json();
      } catch {
        // Non-JSON response → static hosting (e.g. GitHub Pages) without API
        throw new Error("static-host");
      }

      if (res.ok && data.ok) {
        toast.success(data.message);
        setForm(INITIAL);
      } else if (data.errors) {
        setErrors(data.errors);
        toast.error("لطفاً اطلاعات فرم را بررسی کنید.");
      } else {
        toast.error(data.error ?? "ثبت درخواست انجام نشد. لطفاً تلفنی تماس بگیرید.");
      }
    } catch {
      // API unavailable (static hosting): open WhatsApp with the prefilled request
      const text =
        `درخواست مشاوره حقوقی\n` +
        `نام و نام خانوادگی: ${form.name}\n` +
        `شماره تماس: ${form.phone}\n` +
        `موضوع پرونده: ${form.subject}\n` +
        `شرح موضوع: ${form.message}`;
      window.open(`https://wa.me/989391806355?text=${encodeURIComponent(text)}`, "_blank", "noopener");
      toast.info("درخواست شما در واتس‌اپ آماده شد؛ ارسال پیام را تأیید کنید تا در اولین فرصت پیگیری شود.");
      setForm(INITIAL);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="contact" className="relative py-20 md:py-28 scroll-mt-20 overflow-hidden" aria-label="تماس و مشاوره">
      <div className="absolute bottom-0 right-1/4 h-80 w-80 rounded-full bg-gold-500/8 blur-[120px] pointer-events-none" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="تماس و مشاوره"
          title="گفت‌وگو با وکیل، نخستین گام پرونده شما"
          description="فرم زیر را پر کنید تا در اولین فرصت برای هماهنگی جلسه مشاوره با شما تماس بگیرم؛ یا مستقیماً تلفنی در دسترس هستم."
        />

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Info cards */}
          <div className="flex flex-col gap-5 order-2 lg:order-1">
            <Reveal>
              <a
                href="tel:+989391806355"
                className="card-sheen group flex items-center gap-4 rounded-3xl border border-gold-500/30 bg-gradient-to-l from-gold-500/12 to-transparent p-6 transition-all duration-500 hover:border-gold-400/60 hover:shadow-[0_20px_50px_-20px_rgba(201,162,75,0.5)]"
              >
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gold-500/15 border border-gold-500/35 transition-transform duration-500 group-hover:scale-110">
                  <Phone className="h-6 w-6 text-gold-400" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-sm text-stone-400">تماس مستقیم با وکیل</span>
                  <span className="block mt-1 text-2xl font-extrabold tracking-wider text-gold-200" dir="ltr">
                    ۰۹۳۹ ۱۸۰ ۶۳۵۵
                  </span>
                </span>
              </a>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="card-sheen flex items-start gap-4 rounded-3xl border border-white/10 bg-ink-900/70 p-6 transition-colors duration-500 hover:border-gold-500/35">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-ink-800 border border-white/10">
                  <MapPin className="h-6 w-6 text-gold-400" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm text-stone-400">نشانی دفتر وکالت</p>
                  <p className="mt-1.5 font-bold text-stone-100 leading-8">
                    دزفول، خیابان شریعتی، کوچه میرزکیان، جنب پاساژ ولی‌عصر
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.16}>
              <div className="grid sm:grid-cols-2 gap-5">
                <div className="rounded-3xl border border-white/10 bg-ink-900/70 p-6">
                  <Landmark className="h-6 w-6 text-gold-400 mb-3" aria-hidden="true" />
                  <p className="text-sm text-stone-400">محدوده خدمات</p>
                  <p className="mt-1 font-bold text-stone-100">دزفول و استان خوزستان</p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-ink-900/70 p-6">
                  <Clock3 className="h-6 w-6 text-gold-400 mb-3" aria-hidden="true" />
                  <p className="text-sm text-stone-400">هماهنگی جلسه مشاوره</p>
                  <p className="mt-1 font-bold text-stone-100">با تماس تلفنی، در اولین فرصت</p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.22}>
              <p className="flex items-center gap-2.5 rounded-2xl border border-gold-500/25 bg-gold-500/6 px-5 py-4 text-sm leading-7 text-gold-200/90">
                <ShieldCheck className="h-5 w-5 shrink-0 text-gold-400" aria-hidden="true" />
                کلیه اطلاعات شما محرمانه تلقی شده و صرفاً برای ارزیابی اولیه موضوع استفاده می‌شود.
              </p>
            </Reveal>
          </div>

          {/* Form */}
          <Reveal delay={0.1} className="order-1 lg:order-2">
            <form
              onSubmit={onSubmit}
              noValidate
              className="rounded-[2rem] border border-gold-500/25 bg-ink-900/80 backdrop-blur p-6 md:p-8 space-y-5 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)]"
              aria-label="فرم درخواست مشاوره حقوقی"
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-stone-300">نام و نام خانوادگی</Label>
                  <Input
                    id="name"
                    value={form.name}
                    onChange={(e) => update("name", e.target.value)}
                    placeholder="مثلاً: علی رضایی"
                    className="h-12 rounded-xl bg-ink-950/70 border-white/10 text-stone-100 placeholder:text-stone-600 focus-visible:ring-gold-500/50"
                    autoComplete="name"
                  />
                  {errors.name ? <p className="text-xs text-red-400">{errors.name}</p> : null}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-stone-300">شماره موبایل</Label>
                  <Input
                    id="phone"
                    value={form.phone}
                    onChange={(e) => update("phone", e.target.value)}
                    placeholder="۰۹۱۲ ۰۰۰ ۰۰۰۰"
                    inputMode="tel"
                    className="h-12 rounded-xl bg-ink-950/70 border-white/10 text-stone-100 placeholder:text-stone-600 focus-visible:ring-gold-500/50"
                    autoComplete="tel"
                  />
                  {errors.phone ? <p className="text-xs text-red-400">{errors.phone}</p> : null}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="subject" className="text-stone-300">موضوع پرونده</Label>
                <Select value={form.subject} onValueChange={(v) => update("subject", v)}>
                  <SelectTrigger
                    id="subject"
                    className="h-12 w-full rounded-xl bg-ink-950/70 border-white/10 text-stone-100 data-[placeholder]:text-stone-600 focus-visible:ring-gold-500/50"
                  >
                    <SelectValue placeholder="حوزه پرونده خود را انتخاب کنید" />
                  </SelectTrigger>
                  <SelectContent className="bg-popover border-white/10 rounded-xl">
                    {SUBJECTS.map((s) => (
                      <SelectItem key={s} value={s} className="text-stone-200 focus:bg-gold-500/15 focus:text-gold-200 rounded-lg">
                        {s}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.subject ? <p className="text-xs text-red-400">{errors.subject}</p> : null}
              </div>

              <div className="space-y-2">
                <Label htmlFor="message" className="text-stone-300">شرح مختصر موضوع</Label>
                <Textarea
                  id="message"
                  value={form.message}
                  onChange={(e) => update("message", e.target.value)}
                  placeholder="موضوع پرونده را در چند خط توضیح دهید؛ هرچه دقیق‌تر، مشاوره اولیه دقیق‌تر خواهد بود."
                  rows={5}
                  className="rounded-xl bg-ink-950/70 border-white/10 text-stone-100 placeholder:text-stone-600 focus-visible:ring-gold-500/50 resize-none"
                />
                {errors.message ? <p className="text-xs text-red-400">{errors.message}</p> : null}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="group relative w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-l from-gold-600 via-gold-500 to-gold-400 px-8 py-4 font-bold text-ink-950 shadow-[0_10px_36px_-8px_rgba(201,162,75,0.55)] hover:shadow-[0_14px_44px_-8px_rgba(201,162,75,0.8)] hover:-translate-y-0.5 transition-all disabled:opacity-70 disabled:hover:translate-y-0 min-h-[52px]"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                    در حال ثبت درخواست...
                  </>
                ) : (
                  <>
                    <Send className="h-5 w-5 transition-transform duration-300 group-hover:-translate-x-1" aria-hidden="true" />
                    ثبت درخواست مشاوره
                  </>
                )}
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
