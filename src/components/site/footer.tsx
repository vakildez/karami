"use client";

import { Scale, Phone, MapPin } from "lucide-react";

const QUICK_LINKS = [
  { href: "#home", label: "خانه" },
  { href: "#about", label: "درباره من" },
  { href: "#practice", label: "حوزه‌های وکالت" },
  { href: "#journey", label: "سوابق حرفه‌ای" },
  { href: "#skills", label: "مهارت‌ها" },
  { href: "#articles", label: "مقالات حقوقی" },
  { href: "#faq", label: "پرسش‌های متداول" },
  { href: "#contact", label: "تماس و مشاوره" },
];

function getFaYear(): string {
  try {
    return new Intl.DateTimeFormat("fa-IR", { year: "numeric" }).format(new Date());
  } catch {
    return "۱۴۰۴";
  }
}

export function Footer() {
  return (
    <footer className="mt-auto border-t border-gold-500/12 bg-ink-900/50" aria-label="پانوشت سایت">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-gold-500/25 to-gold-700/10 border border-gold-500/40">
                <Scale className="h-5 w-5 text-gold-400" aria-hidden="true" />
              </span>
              <div className="leading-tight">
                <p className="font-bold text-stone-100">افسانه کرمی</p>
                <p className="text-xs text-gold-400/90 mt-0.5">وکیل پایه یک دادگستری | کارشناسی ارشد حقوق خصوصی</p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-7 text-stone-400 max-w-sm">
              وکیل با تجربه دزفول با بیش از ۱۲ سال سابقه حقوقی از سال ۱۳۹۲ تا امروز؛
              مشاوره حقوقی، پذیرش و مدیریت پرونده‌های حقوق خصوصی، قراردادها، دعاوی ملکی
              و خانوادگی، مطالبات و اجرای احکام در دزفول و استان خوزستان.
            </p>
          </div>

          {/* Quick links */}
          <nav aria-label="لینک‌های سریع">
            <h3 className="font-bold text-stone-100 mb-4">دسترسی سریع</h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-stone-400 hover:text-gold-300 transition-colors inline-flex items-center gap-2"
                  >
                    <span className="h-1 w-1 rounded-full bg-gold-500/70" aria-hidden="true" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-stone-100 mb-4">اطلاعات تماس</h3>
            <ul className="space-y-3.5 text-sm">
              <li>
                <a href="tel:+989391806355" className="flex items-center gap-2.5 text-stone-300 hover:text-gold-300 transition-colors">
                  <Phone className="h-4 w-4 text-gold-400" aria-hidden="true" />
                  <span dir="ltr" className="tracking-wider">۰۹۳۹ ۱۸۰ ۶۳۵۵</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-stone-400 leading-7">
                <MapPin className="h-4 w-4 mt-1.5 text-gold-400 shrink-0" aria-hidden="true" />
                دزفول، خیابان شریعتی، کوچه میرزکیان، جنب پاساژ ولی‌عصر
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 gold-hairline" aria-hidden="true" />

        <div className="pt-6 pb-16 sm:pb-0 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-stone-500">
          <p>© {getFaYear()} افسانه کرمی — وکیل با تجربه دزفول، وکیل پایه یک دادگستری. تمامی حقوق محفوظ است.</p>
          <p>پذیرش پرونده و مشاوره حقوقی در دزفول و استان خوزستان</p>
        </div>
      </div>
    </footer>
  );
}
