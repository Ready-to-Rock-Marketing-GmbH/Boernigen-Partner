import type { Metadata } from "next";
import { ArticleCard } from "@/components/ArticleCard";
import { Cta } from "@/components/Cta";
import { PageHead } from "@/components/PageHead";
import { Button, Head, JsonLd, Section } from "@/components/ui";
import { ARTICLES } from "@/lib/articles";
import { meta } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = meta({
  title: "Steuerwissen für Unternehmer & GmbH | Börnigen & Partners",
  description: "Holding, E-Rechnung 2027, Geschäftsführergehalt, Lohn und Fristen: verständliche Steuerartikel für Unternehmer, geprüft und mit Quellen.",
  path: "/steuerwissen",
  og: "steuerwissen",
});
const CATS = ["Struktur & Gestaltung", "Lohn & Personal", "Buchhaltung & Abschluss", "Kanzleiwechsel"];

export default function Page() {
  const top = ARTICLES.find((a) => a.slug === "e-rechnung-pflicht-2027") ?? ARTICLES[0];
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Blog", name: "Steuerwissen", url: `${SITE_URL}/steuerwissen`, inLanguage: "de-DE", blogPost: ARTICLES.map((a) => ({ "@type": "BlogPosting", headline: a.title, url: `${SITE_URL}/steuerwissen/${a.slug}`, datePublished: a.date, dateModified: a.updated })) }} />
      <PageHead crumbs={[["Steuerwissen", "/steuerwissen"]]} h1="Steuern & Klartext." lead="Was Unternehmer wirklich wissen wollen: Was gilt gerade, was heißt das für mich, und was sollte ich jetzt tun?" />
      <section className="bg-paper pb-18 sm:pb-24"><div className="mx-auto max-w-[82rem] px-5 sm:px-8"><ArticleCard a={top} big /></div></section>
      <Section>
        <Head title="Alle Themen." />
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3">
          {ARTICLES.filter((a) => a !== top).sort((a, b) => CATS.indexOf(a.category) - CATS.indexOf(b.category)).map((a) => <ArticleCard key={a.slug} a={a} />)}
          <div className="flex min-h-80 flex-col rounded-[1.75rem] bg-moss p-7 text-white">
            <p className="title">Ihre Frage fehlt?</p>
            <p className="mt-3 text-lg leading-relaxed text-white/80">Schreiben Sie uns. Vielleicht wird daraus der nächste Artikel.</p>
            <Button href="/kontakt" variant="light" className="mt-auto self-start">Frage stellen</Button>
          </div>
        </div>
      </Section>
      <Cta title="Gelesen & noch Fragen?" text="Ein Artikel kennt Ihre Zahlen nicht. Im kostenlosen Erstgespräch übertragen wir das Thema auf Ihr Unternehmen." />
    </>
  );
}
