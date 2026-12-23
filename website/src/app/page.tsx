import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import teamfoto from "@/assets/fotos/team.jpg";
import { Wortband } from "@/components/Wortband";
import { ArticleCard } from "@/components/ArticleCard";
import { Cta } from "@/components/Cta";
import { Faq } from "@/components/Faq";
import { PartnerDuo } from "@/components/PartnerDuo";
import { ServiceMap } from "@/components/ServiceMap";
import { Reveal } from "@/components/Reveal";
import { Seals } from "@/components/Seals";
import { SelfCheck } from "@/components/SelfCheck";
import { Amp, Button, Container, Head, Lines, Section, TextLink } from "@/components/ui";
import { GrowthPath } from "@/components/visuals/GrowthPath";
import { SwitchPlan } from "@/components/visuals/SwitchPlan";
import { YearBand } from "@/components/visuals/YearBand";
import { ARTICLES } from "@/lib/articles";
import { JOBS } from "@/lib/jobs";
import { meta } from "@/lib/seo";

export const metadata: Metadata = meta({
  title: "Steuerberater München & Unterföhring | Börnigen & Partners",
  description: "Steuerberater und Finanzchef für wachsende Unternehmen im Raum München: Steuern vorausplanen, Lohn und Buchhaltung digital. Kostenloses Erstgespräch.",
  path: "/",
});

const faqs = [
  { q: "Für wen ist Börnigen & Partners der richtige Steuerberater?", a: "Für inhabergeführte Unternehmen im Raum München und im Umkreis von rund 150 Kilometern, meist GmbHs ab etwa 500.000 € Umsatz, die wachsen und digital arbeiten möchten. Gastronomie, Hotellerie und Glücksspiel betreuen wir nicht." },
  { q: "Was kostet das Erstgespräch?", a: "Nichts. Es dauert rund 20 Minuten, ist unverbindlich und findet per Video, am Telefon oder bei uns in der Kanzlei statt." },
  { q: "Ich bin mit meinem Steuerberater eigentlich zufrieden. Lohnt sich ein Gespräch trotzdem?", a: "Ja, als zweite Meinung. Finden wir nichts, was besser gehen könnte, sagen wir Ihnen das offen." },
  { q: "Wie digital arbeitet die Kanzlei?", a: "Nahezu papierlos. Belege, Auswertungen und Lohnunterlagen laufen über DATEV Unternehmen online und angebundene Systeme wie Personio oder HRworks. DATEV hat uns von 2019 bis 2023 jedes Jahr als Digitale Kanzlei ausgezeichnet." },
  { q: "Wo befindet sich die Kanzlei?", a: "In Unterföhring, Münchner Str. 123, und in Haar, Münchener Str. 14. Die Zusammenarbeit funktioniert auf Wunsch vollständig digital." },
];

export default function Home() {
  return (
    <>
      <section className="deko bg-paper pt-8 pb-14 sm:pt-12 sm:pb-20 lg:pt-16">
        <Container className="grid gap-12 lg:grid-cols-[1.25fr_0.85fr] lg:items-center lg:gap-16">
          <div>
            <h1 className="display font-semibold tracking-[-0.045em] text-balance"><Amp>Ihr Steuerberater & Finanzchef.</Amp></h1>
            <p className="lede rise mt-6 max-w-xl text-ink-700 sm:mt-8" style={{ "--d": "90ms" } as React.CSSProperties}>
              Für Unternehmer, die wachsen. Wir planen Ihre Steuern, bevor sie anfallen, und bringen Lohn und Buchhaltung in einen digitalen Fluss.
            </p>
            <div className="rise mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row" style={{ "--d": "160ms" } as React.CSSProperties}>
              <Button />
              <Button href="#leistungen" variant="ghost" arrow={false}>Leistungen ansehen</Button>
            </div>
            <p className="rise mt-6 text-muted" style={{ "--d": "220ms" } as React.CSSProperties}>Kostenlos, 20 Minuten, per Video oder vor Ort.</p>
          </div>
          <PartnerDuo priority className="mx-auto w-full max-w-md lg:max-w-none" />
        </Container>
      </section>

      <section className="border-b border-line py-10 sm:py-14"><Container><Seals /></Container></section>

      <Section>
        <Head title="Vom ersten Mitarbeiter bis zur Holding." sub="Jede Phase stellt andere Fragen. Wählen Sie, wo Ihr Unternehmen gerade steht." />
        <Reveal className="mt-10 lg:mt-10" delay={80}><GrowthPath /></Reveal>
      </Section>

      <Section tone="paper">
        <Head title="Welche Sätze könnten von Ihnen sein?" sub="Sechs Dinge, die wir im ersten Gespräch am häufigsten hören. Seien Sie ehrlich." />
        <SelfCheck />
      </Section>

      <Section id="leistungen">
        <Head title="Alle Leistungen aus einer Hand." sub="Steuern, Lohn und Zahlen gehören zusammen. Wer sie trennt, erklärt alles dreimal." />
        <ServiceMap />
      </Section>

      <Section tone="ink">
        <Head light title="Zwölf Monate im Blick." sub="Abschluss, Erklärung, Bescheid: Das ist der Blick zurück. Wir schauen mit Ihnen nach vorn, das ganze Jahr über." />
        <Reveal className="mt-12 lg:mt-12" delay={80}><YearBand /></Reveal>
      </Section>

      <Section tone="moss">
        <Head title="Wechseln & einfach weiterarbeiten." sub="Der häufigste Grund zu bleiben ist die Angst vor dem Aufwand. Den übernehmen wir." />
        <Reveal className="mt-10 lg:mt-10" delay={80}><SwitchPlan /></Reveal>
        <div className="mt-9"><TextLink href="/steuerberater-wechseln">So läuft der Wechsel ab</TextLink></div>
      </Section>

      <Wortband className="bg-white" />
      <Section>
        <Head title="Steuerwissen, das man versteht." sub="Aktuelle Regeln, klare Antworten, mit Quellen. Geschrieben für Unternehmer." />
        <div className="m-swipe mt-10 grid gap-5 md:grid-cols-3 lg:mt-10">
          {["e-rechnung-pflicht-2027", "holding-gmbh-wann-sinnvoll", "lohn-2027-aenderungen"].map((s) => ARTICLES.find((a) => a.slug === s)).filter((a) => !!a).map((a) => <ArticleCard key={a.slug} a={a} />)}
        </div>
        <div className="mt-9"><TextLink href="/steuerwissen">Alle Artikel</TextLink></div>
      </Section>

      <Section tone="paper">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-14">
          <Reveal><Image src={teamfoto} alt="Das Team von Börnigen & Partners von oben fotografiert" placeholder="blur" sizes="(min-width: 1024px) 38rem, 100vw" className="aspect-[4/3] w-full rounded-[2rem] object-cover" /></Reveal>
          <Reveal delay={90}>
            <h2 className="headline">Über zwanzig Köpfe, ein fester Ansprechpartner.</h2>
            <p className="lede mt-4 text-muted"><Lines>Ein Team, das miteinander lacht, arbeitet auch besser für Sie. Wir suchen Verstärkung.</Lines></p>
            <ul className="mt-7 space-y-2">
              {JOBS.slice(0, 3).map((j) => (
                <li key={j.slug}>
                  <Link href={`/karriere/${j.slug}`} className="card-link group flex items-center gap-4 rounded-2xl bg-white px-5 py-4 ring-1 ring-line">
                    <span className="min-w-0 flex-1"><strong className="block font-semibold tracking-[-0.01em]">{j.short} <span className="font-normal text-muted">(m/w/d)</span></strong><span className="text-sm text-muted">{j.facts.umfang}</span></span>
                    <ArrowUpRight className="size-5 shrink-0 text-ink/35 transition-[color,transform] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-red" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6"><TextLink href="/karriere">Alle {JOBS.length} offenen Stellen</TextLink></div>
          </Reveal>
        </div>
      </Section>

      <Faq items={faqs} tone="paper" />
      <Cta />
    </>
  );
}
