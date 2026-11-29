"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { BookOpenText, ArrowLeft, Newspaper, ChevronUp } from "lucide-react";
import { SectionHeading, Reveal } from "./reveal";

const ARTICLES = [
  {
    icon: BookOpenText,
    title: "چطور وکیل مناسب برای پرونده خود در دزفول انتخاب کنیم؟",
    excerpt:
      "انتخاب وکیل، نخستین و مهم‌ترین تصمیم یک پرونده است؛ سه معیار ساده اما تعیین‌کننده برای این انتخاب.",
    paragraphs: [
      "نخست، پروانه و پایه وکالت را بررسی کنید؛ وکیل پایه یک دادگستری پروانه خود از کانون وکلای دادگستری دارد و مجاز به حضور در تمامی محاکم است. دوم، حوزه تخصصی وکیل با موضوع پرونده شما هم‌راستا باشد؛ پرونده خانواده با پرونده ملکی، دانش و رویه متفاوتی می‌خواهد.",
      "سوم، تجربه عملی را بسنجید؛ وکیلی که سال‌ها در متن کارشناسی و رسیدگی پرونده‌ها بوده، ادله و مسیر دعوا را از پیش می‌شناسد و راهبرد واقع‌بینانه‌تری ارائه می‌دهد. علاوه بر این، شفافیت هزینه و ارتباط حرفه‌ای مهم است؛ حق‌الوکاله باید بر مبنای تعرفه مصوب و از ابتدا شفاف اعلام شود.",
      "در نهایت اعتماد، حاصل ترکیب همین عوامل است؛ نه وعده نتیجه. هیچ وکیلی نمی‌تواند نتیجه دعوا را تضمین کند، اما وکیل خبره می‌تواند بهترین مسیر ممکن را با کمترین ریسک برای شما بسازد.",
    ],
  },
  {
    icon: Newspaper,
    title: "اظهارنامه حقوقی؛ ابزاری کم‌هزینه برای مطالبه و اخذ تادیه",
    excerpt:
      "پیش از طرح هر دعوایی، یک اظهارنامه دقیق می‌تواند اختلاف را بدون هزینه دادگاه حل کند یا سند مطالبه شما شود.",
    paragraphs: [
      "اظهارنامه نامه رسمی حقوقی است که از طریق دفاتر خدمات قضایی برای طرف مقابل ارسال می‌شود و در آن، خواسته شما (مثلاً پرداخت وجه چک یا تحویل مال) با مهلت مشخص اعلام می‌گردد. مزیت مهم آن هزینه پایین و سرعت اقدام است.",
      "کارکرد دفاعی آن نیز مهم است؛ اگر طرف مقابل پاسخ معتبری ندهد، سکوت او در روند بعدی دعوا علیه‌اش ارزیابی می‌شود و بر دیدگاه دادگاه اثر می‌گذارد. در دعاوی مطالبه وجه، مهریه و اجاره، اظهارنامه معمولاً نخستین گام راهبردی است.",
      "تنظیم اظهارنامه باید دقیق و حقوقی انجام شود؛ مطالبه غلط یا اتهام بی‌مبنا، خود می‌تواند مسئولیت حقوقی برای فرستنده ایجاد کند. تنظیم اظهارنامه، شکوائیه و دادخواست در دفتر انجام می‌شود.",
    ],
  },
  {
    icon: BookOpenText,
    title: "چک برگشتی؛ از بررسی اسناد تا اجرای حکم",
    excerpt:
      "مسیر قانونی مطالبه وجه چک، گام‌به‌گام؛ از ارسال اظهارنامه تا توقیف اموال مدیون.",
    paragraphs: [
      "گام نخست، بررسی اسناد و وضعیت چک است؛ اطمینان از اینکه چک صیادی است، بانک آن را وصول نکرده و گواهی عدم پرداخت دریافت شده است. بدون این مستند، هیچ مسیر مطالبه‌ای آغاز نمی‌شود.",
      "گام دوم، انتخاب مسیر حقوقی: دادخواست مطالبه وجه در محاکم عمومی حقوقی، یا شکوائیه جزایی در موارد شرایط قانون چک. هر مسیر مزایا و الزامات خود را دارد و بر اساس وضعیت مدیون و مستندات انتخاب می‌شود.",
      "گام پایانی، اجرای حکم است؛ توقیف حساب‌ها و اموال مدیون و در نهایت فروش اموال توقیفی برای پرداخت وجه. پیگیری مرحله اجرا به همان اندازه رسیدگی اهمیت دارد؛ حکم بدون اجرا، نتیجه‌ای برای موکل ندارد.",
    ],
  },
];

function ArticleCard({
  article,
  index,
}: {
  article: (typeof ARTICLES)[number];
  index: number;
}) {
  const [open, setOpen] = useState(false);

  return (
    <Reveal delay={(index % 3) * 0.1} className="h-full">
      <motion.article
        whileHover={{ y: -6 }}
        transition={{ type: "spring", stiffness: 260, damping: 22 }}
        className="card-sheen group relative h-full rounded-3xl border border-white/8 bg-ink-900/70 p-6 md:p-7 transition-colors duration-500 hover:border-gold-500/40 hover:shadow-[0_24px_60px_-20px_rgba(201,162,75,0.35)]"
      >
        <span className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-gold-500/30 bg-gold-500/10 transition-transform duration-500 group-hover:scale-110">
          <article.icon className="h-6 w-6 text-gold-400" aria-hidden="true" />
        </span>

        <h3 className="text-lg md:text-xl font-bold leading-8 text-stone-100 group-hover:text-gold-200 transition-colors duration-300">
          {article.title}
        </h3>
        <p className="mt-3 text-sm leading-7 text-stone-400">{article.excerpt}</p>

        {/* Expandable body — content stays in DOM for SEO */}
        <div
          className="grid transition-[grid-template-rows] duration-500 ease-out"
          style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
        >
          <div className="overflow-hidden">
            <div className="mt-4 space-y-3 border-t border-gold-500/15 pt-4">
              {article.paragraphs.map((p, j) => (
                <p key={j} className="text-[13px] md:text-sm leading-7 text-stone-400">
                  {p}
                </p>
              ))}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="mt-5 inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-3 -mx-3 text-sm font-bold text-gold-400 hover:text-gold-300 transition-colors"
        >
          {open ? "بستن مطلب" : "مشاهده مطلب کامل"}
          {open ? (
            <ChevronUp className="h-4 w-4" aria-hidden="true" />
          ) : (
            <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" aria-hidden="true" />
          )}
        </button>
      </motion.article>
    </Reveal>
  );
}

export function LegalTips() {
  return (
    <section id="tips" className="relative py-20 md:py-28 scroll-mt-20 overflow-hidden" aria-label="راهنمای حقوقی">
      <div className="absolute bottom-10 left-1/4 h-72 w-72 rounded-full bg-gold-700/10 blur-[110px] pointer-events-none" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="راهنمای حقوقی"
          title="دانش حقوقی، پیش از آنکه پرونده شوید"
          description="کوچک‌ترین تصمیم‌ها بزرگ‌ترین اثر را بر سرنوشت دعوا دارند؛ این یادداشت‌های کوتاه، نکاتی است که هر شخصی پیش از ورود به دعوا بهتر است بداند."
        />

        <div className="grid md:grid-cols-3 gap-5 md:gap-6">
          {ARTICLES.map((article, i) => (
            <ArticleCard key={article.title} article={article} index={i} />
          ))}
        </div>

        <Reveal delay={0.2}>
          <p className="mt-8 text-center text-xs md:text-sm text-stone-500 leading-7 max-w-3xl mx-auto">
            مطالب این بخش صرفاً جهت آگاهی عمومی است و جایگزین مشاوره تخصصی بر اساس شرایط اختصاصی هر پرونده نیست.
            برای تحلیل دقیق موضوع، با شماره{" "}
            <a href="tel:+989391806355" className="text-gold-400 font-bold hover:text-gold-300" dir="ltr">
              ۰۹۳۹۱۸۰۶۳۵۵
            </a>{" "}
            تماس بگیرید.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
