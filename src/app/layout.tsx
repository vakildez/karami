import type { Metadata, Viewport } from "next";
import "@fontsource-variable/vazirmatn";
import "@fontsource-variable/noto-naskh-arabic";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

/** Override with NEXT_PUBLIC_SITE_URL when building for other hosts (e.g. GitHub Pages) */
const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://afsaneh-karami.ir").replace(/\/+$/, "");

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "وکیل با تجربه دزفول | افسانه کرمی – وکیل پایه یک دادگستری",
    template: "%s | افسانه کرمی – وکیل پایه یک دادگستری دزفول",
  },
  description:
    "افسانه کرمی، وکیل با تجربه دزفول و وکیل پایه یک دادگستری با کارشناسی ارشد حقوق خصوصی؛ بیش از ۱۲ سال سابقه حقوقی از سال ۱۳۹۲ تا امروز در محیط‌های قضایی و کارشناسی. مشاوره حقوقی و پذیرش پرونده‌های ملکی، خانواده، قراردادها، مطالبات و اجرای احکام در دزفول و استان خوزستان. تماس: ۰۹۳۹۱۸۰۶۳۵۵",
  keywords: [
    "وکیل با تجربه دزفول",
    "وکیل دزفول",
    "وکیل پایه یک دزفول",
    "وکیل پایه یک دادگستری",
    "وکیل با سابقه دزفول",
    "بهترین وکیل دزفول",
    "مشاوره حقوقی دزفول",
    "وکیل خانواده دزفول",
    "وکیل ملکی دزفول",
    "مطالبه وجه دزفول",
    "چک برگشتی دزفول",
    "سابقه کار وکیل دزفول",
    "وکیل حقوق خصوصی خوزستان",
    "وکیل در دزفول",
    "افسانه کرمی",
  ],
  authors: [{ name: "افسانه کرمی" }],
  creator: "افسانه کرمی",
  alternates: { canonical: "/" },
  openGraph: {
    title: "وکیل با تجربه دزفول | افسانه کرمی – وکیل پایه یک دادگستری",
    description:
      "وکیل پایه یک دادگستری با کارشناسی ارشد حقوق خصوصی و بیش از ۱۲ سال سابقه حقوقی از سال ۱۳۹۲ تا امروز؛ مشاوره حقوقی و پذیرش پرونده در دزفول و استان خوزستان.",
    url: "/",
    siteName: "افسانه کرمی – وکیل با تجربه دزفول",
    locale: "fa_IR",
    type: "website",
    images: [
      {
        url: "/images/afsaneh-karami.jpg",
        width: 1280,
        height: 853,
        alt: "افسانه کرمی، وکیل با تجربه دزفول – وکیل پایه یک دادگستری",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "وکیل با تجربه دزفول | افسانه کرمی",
    description:
      "وکیل پایه یک دادگستری، کارشناسی ارشد حقوق خصوصی، بیش از ۱۲ سال سابقه از ۱۳۹۲ تا امروز؛ مشاوره و پذیرش پرونده در دزفول و خوزستان.",
    images: ["/images/afsaneh-karami.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  category: "law",
};

export const viewport: Viewport = {
  themeColor: "#0b0a08",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" suppressHydrationWarning>
      <body className="antialiased bg-ink-950 text-foreground min-h-screen flex flex-col">
        {children}
        <Toaster position="top-center" richColors theme="dark" />
      </body>
    </html>
  );
}
