"use client";

import { MessageCircleQuestion } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SectionHeading, Reveal } from "./reveal";

const FAQS = [
  {
    q: "چگونه می‌توانم از خدمات وکیل پایه یک دادگستری در دزفول استفاده کنم؟",
    a: "کافی است از طریق شماره ۰۹۳۹۱۸۰۶۳۵۵ تماس بگیرید یا فرم درخواست مشاوره را در همین صفحه تکمیل کنید. پس از بررسی مختصر موضوع، جلسه مشاوره در دفتر وکالت واقع در دزفول، خیابان شریعتی هماهنگ می‌شود و در همان جلسه، مسیر حقوقی پرونده شما به‌صورت شفاف ترسیم خواهد شد.",
  },
  {
    q: "حق‌الوکاله و هزینه‌های پرونده چگونه محاسبه می‌شود؟",
    a: "حق‌الوکاله بر اساس تعرفه مصوب کانون وکلای دادگستری، نوع دعوا، ارزش خواسته و میزان پیچیدگی پرونده تعیین می‌شود. در جلسه مشاوره اولیه، پیش از هر اقدامی، هزینه‌ها به‌صورت شفاف و کتبی اعلام می‌شود تا هیچ هزینه پنهانی برای موکل وجود نداشته باشد.",
  },
  {
    q: "آیا پرونده‌های خارج از دزفول هم پذیرش می‌شود؟",
    a: "بله؛ فعالیت حرفه‌ای در دزفول متمرکز است اما پذیرش پرونده در سراسر استان خوزستان و دعاوی‌ای که در دیگر شهرها و محاکم کشور مطرح می‌شوند نیز انجام می‌شود. پیگیری امور پرونده، مراجعات قضایی و اجرای حکم از طریق دفتر دزفول صورت می‌گیرد.",
  },
  {
    q: "تفاوت وکیل پایه یک دادگستری با سایر اشخاصی که مشاوره حقوقی می‌دهند چیست؟",
    a: "وکیل پایه یک دادگستری پس از قبولی در آزمون وکالت، دوره کارآموزی و اخذ پروانه از کانون وکلای دادگستری، مجاز به اقامه دعوا و دفاع در تمامی محاکم است. این تفاوت مهم در دادگاه‌ها و مراحل اجرایی بسیار تعیین‌کننده است؛ چرا که تنظیم لایحه و دفاع در جلسه رسیدگی نیازمند تسلط بر آیین دادرسی است.",
  },
  {
    q: "برای مطالبه وجه از روی چک یا سفته چه مراحلی طی می‌شود؟",
    a: "ابتدا مستندات و تاریخ چک بررسی و در صورت صلاحیت، اظهارنامه ارسال می‌شود؛ سپس دادخواست مطالبه وجه یا شکوائیه در مسیر قانونی مناسب تنظیم می‌گردد. پس از صدور حکم، مرحله اجرا و توقیف اموال مدیون با پیگیری مستمر پیش می‌رود. تشخیص سریع‌ترین و کم‌هزینه‌ترین مسیر، بخشی از جلسه مشاوره اولیه است.",
  },
  {
    q: "برای اولین جلسه مشاوره چه مدارکی همراه بیاورم؟",
    a: "هر سند مرتبط با موضوع از قبیل قراردادها، چک و سفته، اسناد مالکیت، مکاتبات اداری و ابلاغیه‌های قضایی. هرچه مستندات کامل‌تر باشد، تحلیل اولیه دقیق‌تر و راهبرد حقوقی پرونده واقع‌بینانه‌تر خواهد بود.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="relative py-20 md:py-28 scroll-mt-20 bg-ink-900/30 border-y border-white/5 overflow-hidden" aria-label="پرسش‌های متداول">
      <div className="absolute top-10 right-1/4 h-72 w-72 rounded-full bg-gold-500/8 blur-[110px] pointer-events-none" aria-hidden="true" />

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="پرسش‌های متداول"
          title="پاسخ پرسش‌های رایج درباره وکالت در دزفول"
          description="پاسخ‌های کوتاه و شفاف به پرسش‌هایی که بیشترین بار را در جلسات مشاوره دارند؛ برای پرسش تخصصی‌تر، تماس تلفنی یا ثبت فرم در دسترس است."
        />

        <Reveal>
          <div className="rounded-3xl border border-gold-500/25 bg-ink-900/70 p-2 md:p-4 shadow-[0_24px_70px_-30px_rgba(0,0,0,0.9)]">
            <Accordion type="single" collapsible className="w-full px-2 md:px-4">
              {FAQS.map((faq, i) => (
                <AccordionItem
                  key={faq.q}
                  value={`faq-${i}`}
                  className="border-white/8 last:border-0"
                >
                  <AccordionTrigger className="py-5 text-right text-base md:text-lg font-bold text-stone-100 hover:text-gold-300 hover:no-underline [&>svg]:text-gold-400 [&>svg]:size-5">
                    <span className="flex items-start gap-3">
                      <MessageCircleQuestion className="mt-1 h-5 w-5 shrink-0 text-gold-500" aria-hidden="true" />
                      {faq.q}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="pb-6 pr-9 text-sm md:text-[15px] leading-8 text-stone-400 border-r border-gold-500/15 mr-6">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
