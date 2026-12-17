import type { Metadata, Viewport } from "next";
import { Gilda_Display, Hanken_Grotesk, Noto_Sans_Tamil, Noto_Serif_Tamil } from "next/font/google";
import "./globals.css";
import Analytics from "@/components/analytics/Analytics";
import T from "@/components/language/T";
import ContactBar from "@/components/layout/ContactBar";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import PageTransition from "@/components/motion/PageTransition";
import SmoothScroll from "@/components/motion/SmoothScroll";
import JsonLd from "@/components/ui/JsonLd";
import { site } from "@/data/site";
import { baseUrl } from "@/lib/seo";
import { organizationJsonLd } from "@/lib/structuredData";

const gilda = Gilda_Display({ weight: "400", subsets: ["latin"], variable: "--font-gilda" });
const hanken = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-hanken" });

// Tamil fonts download only when Tamil text is on the page.
const tamil = Noto_Sans_Tamil({ subsets: ["tamil"], variable: "--font-tamil", preload: false });
const tamilSerif = Noto_Serif_Tamil({ subsets: ["tamil"], variable: "--font-tamil-serif", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: site.name,
};

export const viewport: Viewport = { themeColor: "#071426" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${gilda.variable} ${hanken.variable} ${tamil.variable} ${tamilSerif.variable}`}
    >
      <body>
        <a
          href="#content"
          className="fixed top-3 left-3 z-70 -translate-y-24 bg-gold px-5 py-3 text-deep focus:translate-y-0"
        >
          <T en="Skip to content" ta="உள்ளடக்கத்திற்குச் செல்க" />
        </a>
        <JsonLd data={organizationJsonLd} />
        <SmoothScroll />
        <Analytics />
        <Header />
        <main id="content" tabIndex={-1} className="outline-none">
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer />
        <ContactBar />
      </body>
    </html>
  );
}
