import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Search } from "@/components/Search";
import { SEARCH } from "@/lib/search";
import { StickyCta } from "@/components/StickyCta";
import { JsonLd } from "@/components/ui";
import { orgLd } from "@/lib/seo";
import { INDEXABLE, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Börnigen & Partners Steuerberater", template: "%s | Börnigen & Partners" },
  robots: INDEXABLE ? { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } : { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#ffffff", viewportFit: "cover" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="de" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <JsonLd data={orgLd} />
      </head>
      <body>
        <a href="#inhalt" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-white">Zum Inhalt springen</a>
        <Header />
        <Search items={SEARCH} />
        <main id="inhalt">{children}</main>
        <Footer />
        <StickyCta />
      </body>
    </html>
  );
}
