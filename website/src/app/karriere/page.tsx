import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, X } from "lucide-react";
import arbeitsplatz from "@/assets/fotos/arbeitsplatz.jpg";
import besprechung from "@/assets/fotos/besprechung.jpg";
import headset from "@/assets/fotos/beratung-headset.jpg";
import { ApplicationForm } from "@/components/ApplicationForm";
import { Benefits } from "@/components/Benefits";
import { Faq } from "@/components/Faq";
import { Crumbs } from "@/components/PageHead";
import { PortraitWall } from "@/components/PortraitWall";
import { Reveal } from "@/components/Reveal";
import { EXZAG } from "@/components/Seals";
import { Amp, Button, Container, Head, Section } from "@/components/ui";
import { JOBS } from "@/lib/jobs";
import { meta } from "@/lib/seo";

export const metadata: Metadata = meta({
  title: "Karriere & Jobs in der Steuerkanzlei | Börnigen & Partners",
  description: "Jobs in Unterföhring und Haar: Bilanzbuchhalter, Steuerberater, Steuerfachangestellter, Werkstudent. 30 Tage Urlaub, Homeoffice, papierlos.",
  path: "/karriere",
  og: "karriere",
});

const DAYS = [
  { src: headset, t: "Du sprichst mit Menschen.", d: "Unternehmer rufen an, weil sie eine Entscheidung treffen müssen. Du hilfst ihnen dabei.", a: "Mitarbeiter mit Headset im Gespräch", p: "50% 30%" },
  { src: arbeitsplatz, t: "Du arbeitest ohne Papier.", d: "Zwei Bildschirme, schlanke Abläufe und kein Regal voller Pendelordner.", a: "Mitarbeiterin am Arbeitsplatz mit zwei Bildschirmen", p: "40% 40%" },
  { src: besprechung, t: "Du redest mit.", d: "Neue Idee? Stell sie vor. Gute Vorschläge setzen wir um, egal von wem.", a: "Zwei Kollegen besprechen eine Auswertung am großen Bildschirm", p: "62% 40%" },
];

export default function Page() {
  return (
    <>
      <section className="bg-paper pt-7 pb-14 sm:pb-20">
        <Container>
          <Crumbs items={[["Karriere", "/karriere"]]} />
          <h1 className="display rise mt-10 sm:mt-14"><Amp>Ehrgeizig & menschlich.</Amp></h1>
          <div className="rise mt-7 grid gap-8 lg:grid-cols-[1.25fr_1fr] lg:items-end lg:gap-16" style={{ "--d": "90ms" } as React.CSSProperties}>
            <p className="lede max-w-2xl text-ink-700">Ehrgeizig genug, um wirklich etwas zu bewegen. Menschlich genug, um gerne herzukommen. Klingt nach dir? Dann lies weiter.</p>
            <div className="flex flex-col gap-3 sm:flex-row lg:justify-end"><Button href="#stellen">Offene Stellen</Button><Button href="#bewerben" variant="ghost" arrow={false}>Einfach bewerben</Button></div>
          </div>
        </Container>
        <div className="mt-12 lg:mt-16"><PortraitWall /></div>
      </section>

      <Section>
        <Head title="So fühlt sich ein Tag bei uns an." />
        <div className="m-swipe mt-10 grid gap-5 md:grid-cols-3 lg:mt-14">
          {DAYS.map((d) => <figure key={d.t}><Image src={d.src} alt={d.a} placeholder="blur" sizes="(min-width: 768px) 32vw, 82vw" className="aspect-[4/3] w-full rounded-[1.75rem] object-cover" style={{ objectPosition: d.p }} /><figcaption className="mt-5"><h3 className="title">{d.t}</h3><p className="mt-2 text-lg leading-relaxed text-muted">{d.d}</p></figcaption></figure>)}
        </div>
      </Section>

      <Section tone="ink">
        <Head light title="Was du davon hast." sub="Keine Liste mit Tischkicker. Oder doch, aber die wichtigen Dinge zuerst." />
        <Benefits />
      </Section>

      <Section id="stellen">
        <Head title="Hier fehlst du." sub="Nichts Passendes dabei? Bewirb dich trotzdem. Gute Leute stellen wir auch ohne Anzeige ein." />
        <ul className="mt-10 border-t border-ink/12 lg:mt-14">
          {JOBS.map((j) => (
            <li key={j.slug} className="border-b border-ink/12">
              <Link href={`/karriere/${j.slug}`} className="group grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2 py-6 transition-[padding] duration-300 ease-out-expo sm:py-8 md:grid-cols-[1.5fr_1fr_auto] md:hover:pl-4">
                <h3 className="text-2xl leading-tight font-semibold tracking-[-0.03em] sm:text-3xl">{j.short} <span className="whitespace-nowrap text-ink/65">(m/w/d)</span></h3>
                <p className="col-start-1 text-muted md:col-start-2">{j.facts.umfang}<br />{j.facts.ort}</p>
                <span className="col-start-2 row-span-2 row-start-1 flex size-12 items-center justify-center rounded-full bg-paper-200 transition-colors group-hover:bg-red group-hover:text-white sm:size-14 md:col-start-3 md:row-span-1"><ArrowUpRight className="size-5.5" aria-hidden /></span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="moss">
        <Head title="Passt du zu uns & wir zu dir?" sub="Ehrlich in beide Richtungen. Das spart uns allen Zeit." />
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:mt-14">
          {[
            { t: "Du wirst dich wohlfühlen, wenn …", ok: true, l: ["du lieber fragst, als still zu grübeln", "du digitale Werkzeuge magst oder magst lernen", "du Verantwortung willst und zu Ergebnissen stehst", "dir Kollegen nicht egal sind"] },
            { t: "Eher nicht, wenn …", ok: false, l: ["du am liebsten mit Papier und Ordnern arbeitest", "du nur Aufgaben abhaken möchtest", "dich Veränderungen stressen", "du Feedback als Angriff verstehst"] },
          ].map((c) => (
            <div key={c.t} className={`rounded-[2rem] p-7 sm:p-10 ${c.ok ? "bg-white" : "ring-1 ring-ink/15 ring-inset"}`}>
              <h3 className="title">{c.t}</h3>
              <ul className="mt-6 space-y-4 text-lg leading-snug">{c.l.map((t) => <li key={t} className="flex gap-3.5">{c.ok ? <Check className="size-6 shrink-0 text-moss" strokeWidth={3} aria-hidden /> : <X className="size-6 shrink-0 text-red" strokeWidth={3} aria-hidden />}{t}</li>)}</ul>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid gap-10 md:grid-cols-[auto_1fr] md:items-center md:gap-20">
          <Reveal><Image src={EXZAG} alt="Siegel: Exzellenter Arbeitgeber 2026" sizes="280px" className="w-44 md:w-64" /></Reveal>
          <Reveal delay={80}>
            <h2 className="headline">Nicht nur wir finden uns gut.</h2>
            <p className="lede mt-6 max-w-2xl text-muted">Die Kanzlei ist als Exzellenter Arbeitgeber 2026 ausgezeichnet. Das Lob, das uns am meisten freut, kam aber aus dem Team:</p>
            <blockquote className="title mt-6 max-w-2xl">„Tolles Team, tolle Chefs. Es wird gefordert, aber auch wirklich gefördert.“</blockquote>
          </Reveal>
        </div>
      </Section>

      <section id="bewerben" className="bg-red py-18 text-white sm:py-28">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div>
            <h2 className="display-2">Zwei Minuten.<br />Kein Anschreiben.</h2>
            <ol className="mt-10 space-y-6 text-xl leading-snug font-medium">
              {["Du schickst uns deine Eckdaten.", "Wir telefonieren kurz und lernen uns kennen.", "Du kommst vorbei und triffst das Team.", "Beide sagen Ja. Wir stoßen an."].map((t, i) => <li key={t} className="flex items-start gap-5"><span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white text-lg font-semibold text-red">{i + 1}</span><span className="pt-1.5">{t}</span></li>)}
            </ol>
          </div>
          <ApplicationForm stelle="Initiativbewerbung" />
        </Container>
      </section>

      <Faq title="Was Bewerber uns fragen." items={[
        { q: "Kann ich komplett im Homeoffice arbeiten?", a: "Je nach Aufgabe und Arbeitsmodell ist das bis zu 100 Prozent möglich. Zur Einarbeitung ist es schön, wenn du öfter da bist." },
        { q: "Brauche ich ein Anschreiben?", a: "Nein. Name, Kontakt und deine Erfahrung reichen. Einen Lebenslauf kannst du anhängen oder später nachreichen." },
        { q: "Wo würde ich arbeiten?", a: "In Unterföhring, in Haar oder mobil. Beide Büros sind gut mit Bus und Bahn erreichbar, Parkplätze gibt es auch." },
        { q: "Unterstützt ihr Weiterbildungen?", a: "Ja, mit Kostenübernahme und Freistellung. Ob Fachwirt, Bilanzbuchhalter oder Steuerberaterexamen, das besprechen wir individuell." },
      ]} />
    </>
  );
}
