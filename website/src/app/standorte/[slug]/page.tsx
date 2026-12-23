import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import empfang from "@/assets/fotos/empfang.jpg";
import buero from "@/assets/fotos/buero.jpg";
import { Cta } from "@/components/Cta";
import { Faq } from "@/components/Faq";
import { PageHead } from "@/components/PageHead";
import { Amp, Button, Head, Section } from "@/components/ui";
import { LEISTUNGEN_NAV } from "@/lib/nav";
import { meta } from "@/lib/seo";
import { KANZLEI, STANDORTE } from "@/lib/site";

const TXT = {
  unterfoehring: {
    title: "Steuerberater Unterföhring | Börnigen & Partners",
    description: "Steuerberater in Unterföhring, Münchner Str. 123: Steuergestaltung, Lohn mit Personio, Buchhaltung und CFO-Service für Unternehmen im Münchner Nordosten.",
    h1: "Steuerberater & Nachbar in Unterföhring.",
    lead: "Medien, Technologie, Versicherungen, Dienstleister: Unterföhring ist einer der dichtesten Wirtschaftsstandorte im Münchner Umland. Hier sitzt unser Hauptbüro.",
    way: ["Mit Bus und Bahn wenige Minuten entfernt", "Über A9 und A99 gut erreichbar", "Mit dem Rad entlang der Isarauen"],
    img: empfang,
  },
  haar: {
    title: "Steuerberater Haar bei München | Börnigen & Partners",
    description: "Steuerberater in Haar bei München, Münchener Str. 14: Steuern, Lohn, Buchhaltung und Finanzplanung für Unternehmer im Münchner Osten.",
    h1: "Steuerberater & Sparringspartner in Haar.",
    lead: "Unser zweites Büro liegt im Münchner Osten. Kurze Wege für Unternehmer aus Haar, Vaterstetten, Grasbrunn, Ottobrunn und Trudering.",
    way: ["S-Bahn-Anschluss Haar", "Nahe der A99", "Termine nach Vereinbarung"],
    img: buero,
  },
};

export const dynamicParams = false;
export const generateStaticParams = () => STANDORTE.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: PageProps<"/standorte/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const t = TXT[slug as keyof typeof TXT];
  return t ? meta({ title: t.title, description: t.description, path: `/standorte/${slug}`, og: "kanzlei" }) : {};
}

export default async function Page({ params }: PageProps<"/standorte/[slug]">) {
  const { slug } = await params;
  const s = STANDORTE.find((x) => x.slug === slug);
  if (!s) notFound();
  const t = TXT[s.slug];
  return (
    <>
      <PageHead crumbs={[["Kanzlei", "/kanzlei"], [`Standort ${s.ort}`, `/standorte/${s.slug}`]]} h1={t.h1} lead={t.lead}><Button /></PageHead>
      <Section>
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-20">
          <Image src={t.img} alt={`Büro von Börnigen & Partners`} placeholder="blur" sizes="(min-width: 1024px) 46vw, 100vw" className="aspect-[4/3] w-full rounded-[2rem] object-cover object-[50%_60%]" />
          <div className="self-center">
            <h2 className="headline">So finden Sie uns.</h2>
            <address className="mt-6 text-xl leading-relaxed not-italic">{s.strasse}<br />{s.plz} {s.ort}<br /><a href={KANZLEI.telefonHref} className="font-semibold whitespace-nowrap">{KANZLEI.telefon}</a></address>
            <ul className="mt-6 divide-y divide-ink/12 border-y border-ink/12">{t.way.map((w) => <li key={w} className="py-3.5">{w}</li>)}</ul>
            <div className="mt-8"><Button href={s.maps} variant="ghost">Route planen</Button></div>
          </div>
        </div>
      </Section>
      <Section tone="paper">
        <Head title={`Was wir für Unternehmen in ${s.ort} tun.`} />
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{LEISTUNGEN_NAV.map((n) => <li key={n.href}><Link href={n.href} className="block h-full rounded-3xl bg-white p-6 ring-1 ring-line hover:ring-ink/40"><span className="block text-lg font-semibold tracking-[-0.015em]"><Amp>{n.t}</Amp></span><span className="mt-1.5 block text-muted">{n.d}</span></Link></li>)}</ul>
      </Section>
      <Faq items={[
        { q: `Brauche ich für einen Termin in ${s.ort} eine Anmeldung?`, a: "Ja, bitte vereinbaren Sie vorher einen Termin. So nehmen wir uns Zeit, und der richtige Ansprechpartner ist da." },
        { q: "Kann das Gespräch auch per Video stattfinden?", a: "Ja. Viele Mandanten kommen einmal zum Kennenlernen und arbeiten danach vollständig digital mit uns." },
        { q: "Betreuen Sie auch Unternehmen außerhalb des Landkreises?", a: "Ja, im gesamten Großraum München und im Umkreis von rund 150 Kilometern." },
      ]} />
      <Cta />
    </>
  );
}
