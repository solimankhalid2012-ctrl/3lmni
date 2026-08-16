import type { Metadata, Viewport } from "next";
import { Cairo, Heebo } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/components/LanguageProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

/* Arabic-first typeface (also covers latin), Hebrew-first typeface. */
const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["latin", "arabic"],
  display: "swap",
});

const heebo = Heebo({
  variable: "--font-heebo",
  subsets: ["latin", "hebrew"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "OpenCod History Encyclopedia | موسوعة التاريخ",
    template: "%s | OpenCod History Encyclopedia",
  },
  description:
    "A cinematic bilingual (Arabic / Hebrew) historical encyclopedia covering prophets, wars, assassinations, coups, companions, economic crises, world revolutions and kings & nobles — with videos, timelines and interactive quizzes.",
  keywords: [
    "history",
    "encyclopedia",
    "موسوعة التاريخ",
    "אנציקלופדיית היסטוריה",
    "prophets",
    "wars",
    "revolutions",
    "islamic history",
    "world history",
  ],
  openGraph: {
    title: "OpenCod History Encyclopedia",
    description: "استكشف صفحات التاريخ الخالدة — بحرٍ من القصص الموثقة والاختبارات التفاعلية.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0f1c",
};

/**
 * Small inline script: restores the persisted language before first paint
 * so there is no layout flash on reload.
 */
const bootstrapScript = `(function(){try{var l=localStorage.getItem("opencod-history-lang");if(l==="ar"||l==="he"){document.documentElement.lang=l;document.documentElement.dir="rtl";}}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={`${cairo.variable} ${heebo.variable} h-full antialiased`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootstrapScript }} />
      </head>
      <body className="min-h-full flex flex-col">
        <LanguageProvider>
          <Header />
          <main className="flex-1 flex flex-col">{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}