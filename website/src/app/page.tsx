import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import poster from "@/assets/fotos/partner-besprechung.jpg";
import teamfoto from "@/assets/fotos/team.jpg";
import { ArticleCard } from "@/components/ArticleCard";
import { Cta } from "@/components/Cta";
import { Faq } from "@/components/Faq";
import { HeroVideo } from "@/components/HeroVideo";
import { Reveal } from "@/components/Reveal";
import { Seals } from "@/components/Seals";
import { SelfCheck } from "@/components/SelfCheck";
import { Amp, Button, Container, Head, Section, TextLink } from "@/components/ui";
import { GrowthPath } from "@/components/visuals/GrowthPath";
import { SwitchPlan } from "@/components/visuals/SwitchPlan";
import { YearBand } from "@/components/visuals/YearBand";
import { ARTICLES } from "@/lib/articles";
import { LEISTUNGEN_NAV } from "@/lib/nav";
import { meta } from "@/lib/seo";
import { JAN, PETRA } from "@/lib/team";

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
      <section className="bg-paper pt-10 sm:pt-16 lg:pt-20">
        <Container>
          <h1 className="display rise"><Amp>Ihr Steuerberater & Finanzchef.</Amp></h1>
          <div className="rise mt-7 grid gap-8 lg:mt-10 lg:grid-cols-[1.25fr_1fr] lg:items-end lg:gap-16" style={{ "--d": "90ms" } as React.CSSProperties}>
            <p className="lede max-w-2xl text-ink-700">
              Für Unternehmer im Raum München, die wachsen. Wir planen Ihre Steuern, bevor sie anfallen, bringen Lohn und Buchhaltung in einen digitalen Fluss und melden uns, bevor es teuer wird.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
              <Button />
              <Button href="/leistungen" variant="ghost" arrow={false}>Leistungen ansehen</Button>
            </div>
          </div>
        </Container>
        <div className="mt-10 px-0 sm:mt-14 sm:px-4">
          <div className="relative mx-auto aspect-[5/4] max-w-[110rem] overflow-hidden bg-paper-200 sm:aspect-[2/1] sm:rounded-t-[2.5rem] lg:aspect-[21/9]">
            <Image src={poster} alt="Petra und Jan Börnigen im Besprechungsraum vor der Mooswand mit dem Kanzleilogo" fill preload fetchPriority="high" sizes="100vw" className="object-cover object-[34%_40%]" />
            <HeroVideo />
          </div>
        </div>
      </section>

      <section className="border-b border-line py-10 sm:py-14"><Container><Seals /></Container></section>

      <Section>
        <Head title="Vom ersten Mitarbeiter & bis zur Holding." sub="Jede Phase stellt andere Fragen. Wählen Sie, wo Ihr Unternehmen gerade steht." />
        <Reveal className="mt-10 lg:mt-14" delay={80}><GrowthPath /></Reveal>
      </Section>

      <Section tone="paper">
        <Head title="Welche Sätze könnten von Ihnen sein?" sub="Sechs Dinge, die wir im ersten Gespräch am häufigsten hören. Seien Sie ehrlich." />
        <SelfCheck />
      </Section>

      <Section>
        <Head title="Alles aus einer Hand & von Menschen, die Sie kennen." sub="Steuern, Lohn und Zahlen gehören zusammen. Wer sie trennt, erklärt alles dreimal." />
        <ul className="mt-10 border-t border-ink/12 lg:mt-14">
          {LEISTUNGEN_NAV.map((n) => (
            <li key={n.href} className="border-b border-ink/12">
              <Link href={n.href} className="group grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 py-5 transition-[padding] duration-300 ease-out-expo sm:py-7 md:grid-cols-[1.1fr_1fr_auto] md:hover:pl-4">
                <span className="text-2xl leading-tight font-semibold tracking-[-0.03em] sm:text-4xl"><Amp>{n.t}</Amp></span>
                <span className="col-start-1 text-muted md:col-start-2 md:text-lg">{n.d}</span>
                <span className="col-start-2 row-span-2 row-start-1 flex size-12 items-center justify-center rounded-full bg-paper-200 transition-colors duration-200 group-hover:bg-red group-hover:text-white sm:size-14 md:col-start-3 md:row-span-1"><ArrowUpRight className="size-5.5" aria-hidden /></span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="ink">
        <Head light title="Zwölf Monate & kein blinder Fleck." sub="Abschluss, Erklärung, Bescheid: Das ist der Blick zurück. Wir schauen mit Ihnen nach vorn, das ganze Jahr über." />
        <Reveal className="mt-12 lg:mt-16" delay={80}><YearBand /></Reveal>
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-20">
          <Reveal>
            <h2 className="headline"><Amp>Petra & Jan Börnigen.</Amp></h2>
            <p className="lede mt-6 text-ink-700">„Wir sagen Unternehmern, was Sache ist. Und zwar bevor die Entscheidung fällt.“</p>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              Jan Börnigen war Finanzchef einer Konzerneinheit und hat das M&A-Geschäft eines Medienkonzerns verantwortet. Petra Börnigen ist Steuerberaterin und verantwortet in der Kanzlei die Personalthemen. Zusammen bringen sie mit, was viele Unternehmen einzeln suchen.
            </p>
            <div className="mt-8"><TextLink href="/kanzlei">Kanzlei kennenlernen</TextLink></div>
          </Reveal>
          <div className="grid grid-cols-2 gap-3 sm:gap-5">
            {[[PETRA, "Petra Börnigen", "Dipl.-Kffr., Steuerberaterin"], [JAN, "Jan Börnigen", "Dipl.-Kfm., Steuerberater"]].map(([src, n, t], i) => (
              <Reveal key={n as string} delay={i * 100} className={i ? "mt-10 sm:mt-16" : ""}>
                <figure>
                  <Image src={src as typeof JAN} alt={`${n}, ${t}`} placeholder="blur" sizes="(min-width: 1024px) 28vw, 48vw" className="aspect-[4/5] rounded-3xl object-cover object-[50%_10%]" />
                  <figcaption className="mt-4"><strong className="block text-lg font-semibold tracking-[-0.015em]">{n as string}</strong><span className="text-muted">{t as string}</span></figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <Section tone="moss">
        <Head title="Wechseln & einfach weiterarbeiten." sub="Der häufigste Grund zu bleiben ist die Angst vor dem Aufwand. Den übernehmen wir." />
        <Reveal className="mt-10 lg:mt-14" delay={80}><SwitchPlan /></Reveal>
        <div className="mt-9"><TextLink href="/steuerberater-wechseln">So läuft der Wechsel ab</TextLink></div>
      </Section>

      <Section>
        <Head title="Steuerwissen, das man versteht." sub="Aktuelle Regeln, klare Antworten, mit Quellen. Geschrieben für Unternehmer." />
        <div className="m-swipe mt-10 grid gap-5 md:grid-cols-3 lg:mt-14">
          {["e-rechnung-pflicht-2027", "holding-gmbh-wann-sinnvoll", "lohn-2027-aenderungen"].map((s) => ARTICLES.find((a) => a.slug === s)).filter((a) => !!a).map((a) => <ArticleCard key={a.slug} a={a} />)}
        </div>
        <div className="mt-9"><TextLink href="/steuerwissen">Alle Artikel</TextLink></div>
      </Section>

      <section className="bg-paper pt-18 sm:pt-28">
        <Container className="grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:items-end lg:gap-16">
          <h2 className="headline"><Amp>Über zwanzig Köpfe & Ihr fester Ansprechpartner.</Amp></h2>
          <div><p className="lede text-muted">Ein Team, das miteinander lacht, arbeitet auch besser für Sie. Wir suchen übrigens Verstärkung.</p><div className="mt-5"><TextLink href="/karriere">Karriere bei uns</TextLink></div></div>
        </Container>
        <div className="mt-10 sm:px-4 lg:mt-14"><Image src={teamfoto} alt="Das Team von Börnigen & Partners von oben fotografiert" placeholder="blur" sizes="100vw" className="mx-auto aspect-[1600/857] w-full max-w-[110rem] object-cover sm:rounded-[2.5rem]" /></div>
      </section>

      <Faq items={faqs} tone="paper" />
      <Cta />
    </>
  );
}
