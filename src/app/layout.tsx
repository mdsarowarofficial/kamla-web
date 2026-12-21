import type { Metadata, Viewport } from "next";
import { Hind_Siliguri, Plus_Jakarta_Sans } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { LangProvider, T } from "@/lib/i18n";
import { site } from "@/config/site";
import { ui } from "@/content/copy";
import "./globals.css";

const en = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-en", display: "swap" });
const bn = Hind_Siliguri({ subsets: ["bengali"], weight: ["400", "500", "600", "700"], variable: "--font-bn", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: "%s · KAMLA" },
  description: site.description,
  icons: { icon: "/Kamla.jpg", apple: "/Kamla.jpg" },
  openGraph: { type: "website", locale: "en_US", siteName: site.name, url: site.url, title: site.title, description: site.description },
  twitter: { card: "summary_large_image", title: site.title, description: site.description },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#0f1b2d", width: "device-width", initialScale: 1 };

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  logo: `${site.url}/Kamla.jpg`,
  slogan: site.tagline,
  description: site.description,
  sameAs: Object.values(site.social).filter(Boolean),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${en.variable} ${bn.variable}`} data-scroll-behavior="smooth">
      <body>
        <LangProvider>
          <a href="#main" className="skip"><T {...ui.skip} /></a>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <Reveal />
        </LangProvider>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
      </body>
    </html>
  );
}
