import { Navbar } from "@/components/site/navbar";
import { Hero } from "@/components/site/hero";
import { Stats, LegalMarquee } from "@/components/site/stats";
import { About } from "@/components/site/about";
import { PracticeAreas } from "@/components/site/practice-areas";
import { Journey } from "@/components/site/journey";
import { Skills } from "@/components/site/skills";
import { CtaBanner } from "@/components/site/cta";
import { Contact } from "@/components/site/contact";
import { Footer } from "@/components/site/footer";
import { FloatingCall } from "@/components/site/floating-call";
import { ScrollProgress } from "@/components/site/scroll-progress";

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
        <CtaBanner />
        <Contact />
      </main>
      <Footer />
      <FloatingCall />
    </>
  );
}
