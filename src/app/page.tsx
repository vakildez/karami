import { Navbar } from "@/components/site/navbar";
import { Hero } from "@/components/site/hero";
import { Stats, LegalMarquee } from "@/components/site/stats";
import { About } from "@/components/site/about";
import { PracticeAreas } from "@/components/site/practice-areas";
import { Journey } from "@/components/site/journey";
import { Skills } from "@/components/site/skills";
import { Faq } from "@/components/site/faq";
import { LegalTips } from "@/components/site/legal-tips";
import { CtaBanner } from "@/components/site/cta";
import { Contact } from "@/components/site/contact";
import { Footer } from "@/components/site/footer";
import { FloatingCall } from "@/components/site/floating-call";
import { ScrollProgress } from "@/components/site/scroll-progress";

/** Override with NEXT_PUBLIC_SITE_URL when building for other hosts (e.g. GitHub Pages) */
const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://afsaneh-karami.ir").replace(/\/+$/, "");

/* ------------------------------------------------------------------ */
/* FAQPage schema — must stay in sync with src/components/site/faq.tsx */
/* ------------------------------------------------------------------ */
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "چرا افسانه کرمی به‌عنوان وکیل با تجربه دزفول شناخته می‌شود؟",
      acceptedAnswer: {
        "@type": "Answer",
        text: "سابقه حرفه‌ای از سال ۱۳۹۲ در محیط‌های قضایی و کارشناسی دادگاه آغاز شده و تا امروز، بیش از ۱۲ سال، بی‌وقفه ادامه داشته است؛ ابتدا با همکاری با کارشناس دادگاه، سپس دفتر وکالت و از سال ۱۴۰۲ به‌عنوان وکیل پایه یک دادگستری با پروانه مستقل. این تجربه چندلایه، شناخت عمیقی از رویه رسیدگی، کارشناسی و ادله پرونده‌ها در دزفول و استان خوزستان فراهم کرده است.",
      },
    },
    {
      "@type": "Question",
      name: "چگونه می‌توانم از خدمات وکیل پایه یک دادگستری در دزفول استفاده کنم؟",
      acceptedAnswer: {
        "@type": "Answer",
        text: "کافی است از طریق شماره ۰۹۳۹۱۸۰۶۳۵۵ تماس بگیرید یا فرم درخواست مشاوره را در سایت تکمیل کنید. پس از بررسی مختصر موضوع، جلسه مشاوره در دفتر وکالت واقع در دزفول، خیابان شریعتی هماهنگ می‌شود.",
      },
    },
    {
      "@type": "Question",
      name: "حق‌الوکاله و هزینه‌های پرونده چگونه محاسبه می‌شود؟",
      acceptedAnswer: {
        "@type": "Answer",
        text: "حق‌الوکاله بر اساس تعرفه مصوب کانون وکلای دادگستری، نوع دعوا، ارزش خواسته و میزان پیچیدگی پرونده تعیین می‌شود و در جلسه مشاوره اولیه به‌صورت شفاف اعلام می‌گردد.",
      },
    },
    {
      "@type": "Question",
      name: "آیا پرونده‌های خارج از دزفول هم پذیرش می‌شود؟",
      acceptedAnswer: {
        "@type": "Answer",
        text: "بله؛ فعالیت حرفه‌ای در دزفول متمرکز است اما پذیرش پرونده در سراسر استان خوزستان و دعاوی مطرح در دیگر محاکم کشور نیز انجام می‌شود.",
      },
    },
    {
      "@type": "Question",
      name: "تفاوت وکیل پایه یک دادگستری با سایر اشخاصی که مشاوره حقوقی می‌دهند چیست؟",
      acceptedAnswer: {
        "@type": "Answer",
        text: "وکیل پایه یک دادگستری پس از قبولی در آزمون وکالت، دوره کارآموزی و اخذ پروانه از کانون وکلای دادگستری، مجاز به اقامه دعوا و دفاع در تمامی محاکم است.",
      },
    },
    {
      "@type": "Question",
      name: "برای مطالبه وجه از روی چک یا سفته چه مراحلی طی می‌شود؟",
      acceptedAnswer: {
        "@type": "Answer",
        text: "ابتدا مستندات بررسی و اظهارنامه ارسال می‌شود؛ سپس دادخواست مطالبه وجه یا شکوائیه تنظیم می‌گردد و پس از صدور حکم، مرحله اجرا و توقیف اموال مدیون پیگیری می‌شود.",
      },
    },
    {
      "@type": "Question",
      name: "برای اولین جلسه مشاوره چه مدارکی همراه بیاورم؟",
      acceptedAnswer: {
        "@type": "Answer",
        text: "هر سند مرتبط با موضوع از قبیل قراردادها، چک و سفته، اسناد مالکیت، مکاتبات اداری و ابلاغیه‌های قضایی.",
      },
    },
  ],
};

/* -------------------------------------------------------------- */
/* LegalService + Attorney — keyword & experience since 1392       */
/* -------------------------------------------------------------- */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LegalService",
      "@id": `${SITE_URL}/#lawoffice`,
      name: "دفتر وکالت افسانه کرمی",
      alternateName: "وکیل با تجربه دزفول",
      slogan: "وکیل با تجربه دزفول با سابقه فعالیت از سال ۱۳۹۲ تا امروز",
      description:
        "وکیل پایه یک دادگستری با کارشناسی ارشد حقوق خصوصی و بیش از ۱۲ سال تجربه عملی از سال ۱۳۹۲ تا امروز؛ مشاوره حقوقی و پذیرش پرونده در دزفول و استان خوزستان.",
      telephone: "+98-939-180-6355",
      url: `${SITE_URL}/`,
      image: `${SITE_URL}/images/afsaneh-karami.jpg`,
      priceRange: "$$",
      foundingDate: "2013",
      address: {
        "@type": "PostalAddress",
        streetAddress: "خیابان شریعتی، کوچه میرزکیان، جنب پاساژ ولی‌عصر",
        addressLocality: "دزفول",
        addressRegion: "استان خوزستان",
        addressCountry: "IR",
      },
      areaServed: [
        { "@type": "City", name: "دزفول" },
        { "@type": "AdministrativeArea", name: "استان خوزستان" },
      ],
      knowsLanguage: "fa",
      employee: { "@id": `${SITE_URL}/#attorney` },
      founder: { "@id": `${SITE_URL}/#attorney` },
    },
    {
      "@type": "Attorney",
      "@id": `${SITE_URL}/#attorney`,
      name: "افسانه کرمی",
      alternateName: "وکیل با تجربه دزفول",
      givenName: "افسانه",
      familyName: "کرمی",
      jobTitle: "وکیل پایه یک دادگستری",
      description:
        "وکیل پایه یک دادگستری، دارای کارشناسی ارشد حقوق خصوصی، بیش از ۱۲ سال تجربه عملی از سال ۱۳۹۲ تا امروز در محیط‌های قضایی، کارشناسی و وکالتی؛ فعالیت مستقل از سال ۱۴۰۲.",
      telephone: "+98-939-180-6355",
      image: `${SITE_URL}/images/afsaneh-karami.jpg`,
      workLocation: {
        "@type": "Place",
        name: "دفتر وکالت در دزفول، خیابان شریعتی، کوچه میرزکیان، جنب پاساژ ولی‌عصر",
      },
      alumniOf: {
        "@type": "EducationalOrganization",
        name: "کارشناسی ارشد حقوق خصوصی",
      },
      hasCredential: {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "پروانه وکالت",
        name: "وکیل پایه یک دادگستری",
      },
      knowsAbout: [
        "حقوق خصوصی",
        "قراردادها و تعهدات",
        "دعاوی ملکی",
        "دعاوی خانوادگی",
        "مطالبات و اجرای احکام",
        "مشاوره حقوقی و تنظیم اسناد و لوایح",
      ],
      worksFor: { "@id": `${SITE_URL}/#lawoffice` },
    },
  ],
};

/* ------------------------------------------------------------------ */
/* BlogPosting schema for the SEO articles rendered in LegalTips      */
/* ------------------------------------------------------------------ */
const ARTICLES_SCHEMA = [
  {
    id: "article-1",
    headline: "وکیل با تجربه دزفول؛ چرا سابقه کار، سرنوشت پرونده را تغییر می‌دهد؟",
    description:
      "سابقه کار واقعی، مهم‌ترین ملاک انتخاب وکیل است؛ چرا که تجربه عملی، مسیر رسیدگی و ادله را پیش از هر جلسه‌ای می‌شناسد.",
    date: "2025-08-12",
    keywords: ["وکیل با تجربه دزفول", "سابقه کار وکیل", "وکیل پایه یک دزفول", "تجربه وکیل دادگستری"],
  },
  {
    id: "article-2",
    headline: "هفت معیار طلایی برای انتخاب وکیل در دزفول، پیش از امضای قرارداد وکالت",
    description:
      "پیش از سپردن پرونده، این هفت معیار را بررسی کنید تا تصمیم شما هم مطمئن و هم اقتصادی باشد.",
    date: "2025-08-28",
    keywords: ["انتخاب وکیل در دزفول", "وکیل پایه یک دادگستری", "حق‌الوکاله", "قرارداد وکالت"],
  },
  {
    id: "article-3",
    headline: "دعاوی ملکی در دزفول؛ از مبایعه‌نامه تا ابطال سند",
    description:
      "بیشتر اختلافات ملکی از تنظیم نادرست قرارداد آغاز می‌شود؛ شناخت این ریسک‌ها، هم در معامله و هم در دادگاه ارزشمند است.",
    date: "2025-09-15",
    keywords: ["وکیل ملکی دزفول", "ابطال سند", "الزام به تنظیم سند رسمی", "دعاوی ملکی خوزستان"],
  },
  {
    id: "article-4",
    headline: "وکیل خانواده در دزفول؛ طلاق، مهریه، نفقه و حضانت با رویکردی انسانی",
    description:
      "پرونده‌های خانواده بیش از هر پرونده دیگری به دقت حقوقی و هم‌زمان به آرامش روحی طرفین نیاز دارد.",
    date: "2025-10-02",
    keywords: ["وکیل خانواده دزفول", "طلاق توافقی", "مهریه", "حضانت فرزند"],
  },
  {
    id: "article-5",
    headline: "مطالبه وجه چک و سفته در دزفول؛ سریع‌ترین مسیر قانونی برای وصول طلب",
    description: "انتخاب درست میان مسیر حقوقی و کیفری، سرعت و هزینه وصول طلب را به‌شدت تغییر می‌دهد.",
    date: "2025-10-21",
    keywords: ["مطالبه وجه دزفول", "چک برگشتی", "سفته", "اجرای حکم"],
  },
  {
    id: "article-6",
    headline: "اظهارنامه حقوقی؛ نخستین گام کم‌هزینه برای مطالبه حق",
    description:
      "پیش از هزینه‌کرد دادگاه، یک اظهارنامه دقیق می‌تواند اختلاف را حل کند یا بهترین مستند پرونده شما شود.",
    date: "2025-11-09",
    keywords: ["اظهارنامه حقوقی", "مطالبه وجه", "دفاتر خدمات قضایی دزفول", "مشاوره حقوقی"],
  },
];

const articlesJsonLd = {
  "@context": "https://schema.org",
  "@graph": ARTICLES_SCHEMA.map((a) => ({
    "@type": "BlogPosting",
    "@id": `${SITE_URL}/#${a.id}`,
    headline: a.headline,
    description: a.description,
    inLanguage: "fa",
    datePublished: a.date,
    dateModified: a.date,
    image: `${SITE_URL}/images/afsaneh-karami.jpg`,
    keywords: a.keywords.join("، "),
    author: { "@id": `${SITE_URL}/#attorney` },
    publisher: { "@id": `${SITE_URL}/#lawoffice` },
    mainEntityOfPage: `${SITE_URL}/#articles`,
  })),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articlesJsonLd) }}
      />
      <ScrollProgress />
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Stats />
        <LegalMarquee />
        <About />
        <PracticeAreas />
        <Journey />
        <Skills />
        <LegalTips />
        <Faq />
        <CtaBanner />
        <Contact />
      </main>
      <Footer />
      <FloatingCall />
    </>
  );
}
