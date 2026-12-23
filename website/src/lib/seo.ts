import type { Metadata } from "next";
import { KANZLEI, SITE_URL, STANDORTE } from "./site";

/** Titel ≤ 70 Zeichen, Beschreibung ≤ 160 Zeichen – wird von scripts/check.mjs geprüft. */
export function meta({
  title,
  description,
  path,
  og = "start",
  type = "website",
  noindex,
}: {
  title: string;
  description: string;
  path: string;
  og?: string;
  type?: "website" | "article";
  noindex?: boolean;
}): Metadata {
  const image = { url: `/og/${og}.jpg`, width: 1200, height: 630, alt: title };
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { type, title, description, url: path, siteName: "Börnigen & Partners Steuerberater", locale: "de_DE", images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

const ORG_ID = `${SITE_URL}/#kanzlei`;
const addr = (s: (typeof STANDORTE)[number]) => ({
  "@type": "PostalAddress",
  streetAddress: s.strasse,
  postalCode: s.plz,
  addressLocality: s.ort,
  addressRegion: "Bayern",
  addressCountry: "DE",
});

export const personJan = {
  "@type": "Person",
  "@id": `${SITE_URL}/kanzlei#jan-boernigen`,
  name: "Jan Börnigen",
  jobTitle: "Steuerberater, Geschäftsführender Partner",
  honorificSuffix: "Dipl.-Kfm.",
  worksFor: { "@id": ORG_ID },
  url: `${SITE_URL}/kanzlei`,
};
export const personPetra = {
  "@type": "Person",
  "@id": `${SITE_URL}/kanzlei#petra-boernigen`,
  name: "Petra Börnigen",
  jobTitle: "Steuerberaterin, Geschäftsführende Partnerin",
  honorificSuffix: "Dipl.-Kffr.",
  worksFor: { "@id": ORG_ID },
  url: `${SITE_URL}/kanzlei`,
};

export const orgLd = {
  "@context": "https://schema.org",
  "@type": "AccountingService",
  "@id": ORG_ID,
  name: "Börnigen & Partners Steuerberater",
  legalName: KANZLEI.firma,
  url: SITE_URL,
  logo: `${SITE_URL}/logo.svg`,
  image: `${SITE_URL}/og/start.jpg`,
  telephone: "+49 89 18935380",
  email: KANZLEI.email,
  description:
    "Digitale Steuerkanzlei in Unterföhring und Haar bei München für inhabergeführte Unternehmen: Steuergestaltung, Lohn & HR, Finanzbuchhaltung, Jahresabschluss, CFO-Service, Unternehmensbewertung und Nachfolge.",
  address: addr(STANDORTE[0]),
  areaServed: ["München", "Landkreis München", "Oberbayern", "Bayern"].map((name) => ({ "@type": "AdministrativeArea", name })),
  employee: [personJan, personPetra],
  department: STANDORTE.map((s) => ({
    "@type": "AccountingService",
    "@id": `${SITE_URL}/standorte/${s.slug}#buero`,
    name: `Börnigen & Partners Steuerberater, Büro ${s.ort}`,
    telephone: "+49 89 18935380",
    url: `${SITE_URL}/standorte/${s.slug}`,
    image: `${SITE_URL}/og/start.jpg`,
    address: addr(s),
  })),
  award: [
    "DATEV Digitale Kanzlei 2019, 2020, 2021, 2022, 2023",
    "Exzellenter Arbeitgeber 2026",
  ],
  knowsAbout: [
    "Steuerberatung für GmbH", "Holdingstruktur", "Geschäftsführergehalt", "Lohnabrechnung mit Personio", "HRworks",
    "DATEV Unternehmen online", "Finanzbuchhaltung", "Jahresabschluss", "CFO-Service", "Unternehmensbewertung", "Unternehmensnachfolge", "GmbH-Gründung",
  ],
  sameAs: [KANZLEI.instagram, KANZLEI.facebook, KANZLEI.linkedin],
};

export const crumbsLd = (items: [name: string, path: string][]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [["Start", "/"] as [string, string], ...items].map(([name, path], i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    item: `${SITE_URL}${path === "/" ? "" : path}`,
  })),
});

export const faqLd = (faqs: { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

export const serviceLd = (name: string, description: string, path: string) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name,
  description,
  serviceType: name,
  url: `${SITE_URL}${path}`,
  provider: { "@id": ORG_ID },
  areaServed: { "@type": "AdministrativeArea", name: "Großraum München" },
});
