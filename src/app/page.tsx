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

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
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

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LegalService",
      "@id": "https://afsaneh-karami.ir/#lawoffice",
      name: "دفتر وکالت افسانه کرمی",
      alternateName: "وکیل با تجربه دزفول",
      description:
        "وکیل پایه یک دادگستری با کارشناسی ارشد حقوق خصوصی و بیش از یک دهه تجربه عملی؛ مشاوره حقوقی و پذیرش پرونده در دزفول و استان خوزستان.",
      telephone: "+98-939-180-6355",
      url: "https://afsaneh-karami.ir/",
      image: "https://afsaneh-karami.ir/images/afsaneh-karami.jpg",
      priceRange: "$$",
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
      employee: { "@id": "https://afsaneh-karami.ir/#attorney" },
      founder: { "@id": "https://afsaneh-karami.ir/#attorney" },
    },
    {
      "@type": "Attorney",
      "@id": "https://afsaneh-karami.ir/#attorney",
      name: "افسانه کرمی",
      givenName: "افسانه",
      familyName: "کرمی",
      jobTitle: "وکیل پایه یک دادگستری",
      description:
        "وکیل پایه یک دادگستری، دارای کارشناسی ارشد حقوق خصوصی، بیش از یک دهه تجربه عملی از سال ۱۳۹۲ در محیط‌های قضایی، کارشناسی و وکالتی؛ فعالیت مستقل از سال ۱۴۰۲.",
      telephone: "+98-939-180-6355",
      image: "https://afsaneh-karami.ir/images/afsaneh-karami.jpg",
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
      worksFor: { "@id": "https://afsaneh-karami.ir/#lawoffice" },
    },
  ],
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
