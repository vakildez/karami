import type { Metadata, Viewport } from "next";
import "@fontsource-variable/vazirmatn";
import "@fontsource-variable/noto-naskh-arabic";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

const SITE_URL = "https://afsaneh-karami.ir";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "افسانه کرمی | وکیل با تجربه دزفول – وکیل پایه یک دادگستری",
    template: "%s | افسانه کرمی – وکیل پایه یک دادگستری دزفول",
  },
  description:
    "افسانه کرمی، وکیل با تجربه دزفول و وکیل پایه یک دادگستری، دارای کارشناسی ارشد حقوق خصوصی و بیش از یک دهه تجربه عملی از سال ۱۳۹۲؛ مشاوره حقوقی، دعاوی ملکی، خانواده، قراردادها، مطالبات و اجرای احکام در دزفول و استان خوزستان. تماس: ۰۹۳۹۱۸۰۶۳۵۵",
  keywords: [
    "وکیل دزفول",
    "وکیل با تجربه دزفول",
    "وکیل پایه یک دزفول",
    "وکیل پایه یک دادگستری",
    "مشاوره حقوقی دزفول",
    "وکیل خانواده دزفول",
    "وکیل ملکی دزفول",
    "وکیل حقوق خصوصی خوزستان",
    "مطالبه وجه دزفول",
    "وکیل در دزفول",
    "افسانه کرمی",
  ],
  authors: [{ name: "افسانه کرمی" }],
  creator: "افسانه کرمی",
  alternates: { canonical: "/" },
  openGraph: {
    title: "افسانه کرمی | وکیل با تجربه دزفول – وکیل پایه یک دادگستری",
    description:
      "وکیل پایه یک دادگستری با کارشناسی ارشد حقوق خصوصی و بیش از یک دهه تجربه؛ مشاوره حقوقی و پذیرش پرونده در دزفول و استان خوزستان.",
    url: "/",
    siteName: "افسانه کرمی – وکیل پایه یک دادگستری",
    locale: "fa_IR",
    type: "website",
    images: [
      {
        url: "/images/afsaneh-karami.jpg",
        width: 1280,
        height: 853,
        alt: "افسانه کرمی – وکیل پایه یک دادگستری در دزفول",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "افسانه کرمی | وکیل با تجربه دزفول",
    description:
      "وکیل پایه یک دادگستری، کارشناسی ارشد حقوق خصوصی، بیش از یک دهه تجربه؛ مشاوره و پذیرش پرونده در دزفول و خوزستان.",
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
