import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/source-serif-4";
import "./globals.css";
import { LeadKeeper } from "@/components/LeadKeeper";
import { MetaPixel } from "@/components/MetaPixel";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://boernigen-partner.kanzleianfrage.de"),
  title: "Steuerberater für Unternehmer im Raum München | Börnigen & Partners",
  description:
    "Für Unternehmer im Raum München ab 500.000 € Umsatz: Weniger Steuern, weniger Papierkram. Kostenloses Erstgespräch: In 20 Minuten wissen Sie, wo Sie Steuern und Zeit sparen können.",
  openGraph: {
    type: "website",
    locale: "de_DE",
    siteName: "Börnigen & Partners Steuerberater",
    url: "/",
    title: "Steuerberater für Unternehmer im Raum München | Börnigen & Partners",
    description:
      "Für Unternehmer im Raum München ab 500.000 € Umsatz: Weniger Steuern, weniger Papierkram. Kostenloses Erstgespräch in 20 Minuten.",
    images: [{ url: "/img/og-image.jpg", width: 1200, height: 630, alt: "Petra und Jan Börnigen, Börnigen & Partners Steuerberater" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Steuerberater für Unternehmer im Raum München | Börnigen & Partners",
    description:
      "Für Unternehmer im Raum München ab 500.000 € Umsatz: Weniger Steuern, weniger Papierkram. Kostenloses Erstgespräch in 20 Minuten.",
    images: ["/img/og-image.jpg"],
  },
  robots: { index: false, follow: false }, // Kampagnen-Landingpage
};

export const viewport: Viewport = {
  themeColor: "#1d1b1c",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="de" data-scroll-behavior="smooth">
      <body>
        {children}
        <LeadKeeper />
        <MetaPixel />
      </body>
    </html>
  );
}
