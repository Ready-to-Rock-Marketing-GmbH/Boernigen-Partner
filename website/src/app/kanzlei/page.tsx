import pDatev from "@/assets/partner/datev.png";
import pPersonio from "@/assets/partner/personio.png";
import pLex from "@/assets/partner/lexoffice.png";
import pSev from "@/assets/partner/sevdesk.png";
import pFom from "@/assets/partner/fom.png";
import pIu from "@/assets/partner/iu.png";
import type { Metadata } from "next";
import Image from "next/image";
import buero from "@/assets/fotos/buero.jpg";
import empfang from "@/assets/fotos/empfang.jpg";
import stehpult from "@/assets/fotos/stehpult.jpg";
import team from "@/assets/fotos/team.jpg";
import qub from "@/assets/siegel/qub.png";
import umwelt from "@/assets/siegel/umweltpakt.png";
import { Wortband } from "@/components/Wortband";
import { Cta } from "@/components/Cta";
import { Crumbs } from "@/components/PageHead";
import { Reveal } from "@/components/Reveal";
import { Seals } from "@/components/Seals";
import { Standorte } from "@/components/Standorte";
import { Amp, Container, Head, JsonLd, Section, TextLink } from "@/components/ui";
import { meta, personJan, personPetra } from "@/lib/seo";
import { JAN, PETRA } from "@/lib/team";

export const metadata: Metadata = meta({
  title: "Kanzlei: Petra & Jan Börnigen | Steuerberater bei München",
  description: "Wer hinter Börnigen & Partners steht: zwei Steuerberater mit Konzernerfahrung, über 20 Mitarbeiter und eine papierlose Kanzlei in Unterföhring und Haar.",
  path: "/kanzlei",
  og: "kanzlei",
});

const VALUES = [
  { t: "Klarheit", d: "Wir sagen, was ist. In Sätzen, die man ohne Steuerstudium versteht." },
  { t: "Digitale Konsequenz", d: "Papierlos ist bei uns kein Projekt, sondern Alltag. Deshalb sind wir schnell." },
  { t: "Partnerschaft", d: "Wir denken mit, widersprechen auch mal und bleiben, wenn es schwierig wird." },
  { t: "Auswahl", d: "Wir nehmen nicht jedes Mandat an. Wer bei uns ist, bekommt Zeit." },
];

const PARTNER = [[pDatev, "DATEV"], [pPersonio, "Personio"], [pLex, "lexoffice"], [pSev, "sevdesk"], [pFom, "FOM Hochschule"], [pIu, "IU Internationale Hochschule"]] as const;

export default function Page() {
  return (
    <>
      <JsonLd data={[personJan, personPetra].map((p) => ({ "@context": "https://schema.org", ...p }))} />
      <section className="bg-paper pt-7">
        <Container>
          <Crumbs items={[["Kanzlei", "/kanzlei"]]} />
          <h1 className="display rise mt-10 sm:mt-16"><Amp>Börnigen & Partners.</Amp></h1>
          <p className="lede rise mt-7 max-w-3xl text-ink-700" style={{ "--d": "90ms" } as React.CSSProperties}>Im Namen steckt das Wichtigste: das „&“. Zwischen Ihnen und uns. Zwischen Zahlen und Menschen. Zwischen dem, was war, und dem, was Sie vorhaben.</p>
        </Container>
        <div className="mt-12 sm:px-4 lg:mt-12"><Image src={team} alt="Das Team von Börnigen & Partners" preload placeholder="blur" sizes="100vw" className="mx-auto aspect-[1600/857] w-full max-w-[110rem] object-cover sm:rounded-t-[2.5rem]" /></div>
      </section>

      {[
        { id: "jan-boernigen", src: JAN, n: "Jan Börnigen", t: "Dipl.-Kfm., Steuerberater, Geschäftsführender Partner", h: "Hat selbst unterschrieben & verantwortet.", p: ["Bevor Jan Börnigen Steuerberater wurde, saß er auf der anderen Seite des Tisches. Er war Finanzchef einer Konzerneinheit, arbeitete im Controlling und leitete verantwortlich Käufe und Verkäufe von Unternehmen bei einem Medienkonzern.", "Diese Erfahrung prägt jedes Gespräch: Er fragt nicht zuerst nach Belegen, sondern danach, was Sie vorhaben."], l: ["Gestaltung und Holding", "CFO-Service und Finanzplanung", "Unternehmensbewertung, Kauf und Verkauf"] },
        { id: "petra-boernigen", src: PETRA, n: "Petra Börnigen", t: "Dipl.-Kffr., Steuerberaterin, Geschäftsführende Partnerin", h: "Zahlen im Kopf & Menschen im Blick.", p: ["Petra Börnigen verbindet Steuerberatung mit Personalthemen. Sie sorgt dafür, dass Lohn, HR-Systeme und Buchhaltung wirklich zusammenspielen.", "Dass die Kanzlei als Exzellenter Arbeitgeber ausgezeichnet ist, passt dazu. Wer sein eigenes Team gut führt, versteht auch die Fragen seiner Mandanten."], l: ["Lohn, HR und Personio", "Digitale Prozesse", "Team und Ausbildung"] },
      ].map((x, i) => (
        <section key={x.id} id={x.id} className={`py-14 sm:py-20 ${i ? "bg-paper" : ""}`}>
          <Container className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-20">
            <Reveal className={i ? "lg:order-2" : ""}><Image src={x.src} alt={`${x.n}, ${x.t}`} placeholder="blur" sizes="(min-width: 1024px) 46vw, 100vw" className="aspect-[4/5] w-full rounded-[2rem] object-cover object-[50%_10%]" /></Reveal>
            <Reveal delay={80}>
              <h2 className="headline"><Amp>{x.h}</Amp></h2>
              <p className="mt-6 text-lg leading-snug"><strong className="block font-semibold">{x.n}</strong><span className="text-muted">{x.t}</span></p>
              {x.p.map((t) => <p key={t} className="mt-5 text-lg leading-relaxed text-ink-700">{t}</p>)}
              <ul className="mt-8 divide-y divide-ink/12 border-y border-ink/12">{x.l.map((t) => <li key={t} className="py-3.5 font-medium">{t}</li>)}</ul>
            </Reveal>
          </Container>
        </section>
      ))}

      <Wortband />
      <Section tone="ink">
        <Head light title="Vier Dinge & keine Floskeln." sub="Woran Sie uns messen dürfen." />
        <dl className="mt-12 grid gap-x-12 border-t border-white/15 md:grid-cols-2">
          {VALUES.map((v) => <div key={v.t} className="border-b border-white/15 py-8 sm:py-10"><dt className="headline">{v.t}</dt><dd className="mt-3 max-w-md text-lg leading-relaxed text-white/70">{v.d}</dd></div>)}
        </dl>
      </Section>

      <Section>
        <Head title="Ausgezeichnet & überprüfbar." />
        <Reveal className="mt-10 lg:mt-10"><Seals /></Reveal>
        <Reveal className="mt-10">
          <h3 className="title">Partner, mit denen wir arbeiten</h3>
          <p className="mt-2 max-w-2xl text-muted">Software, die bei Ihnen schon läuft, binden wir an. Mit zwei Hochschulen bilden wir im dualen Studium aus.</p>
          <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {PARTNER.map(([src, alt]) => <li key={alt} className="flex h-24 items-center justify-center rounded-2xl bg-white p-5 ring-1 ring-line"><Image src={src} alt={alt} sizes="160px" className="max-h-full w-auto max-w-full object-contain" /></li>)}
          </ul>
        </Reveal>
        <div className="mt-14 grid gap-4 md:grid-cols-[1.5fr_1fr]">
          <Image src={empfang} alt="Empfang der Kanzlei mit großer Zimmerpflanze" placeholder="blur" sizes="(min-width: 768px) 58vw, 100vw" className="aspect-[4/3] w-full rounded-[2rem] object-cover object-[50%_60%]" />
          <Image src={buero} alt="Helles Büro mit Pflanzen" placeholder="blur" sizes="(min-width: 768px) 38vw, 100vw" className="aspect-[4/3] w-full rounded-[2rem] object-cover md:aspect-auto md:h-full" />
        </div>
      </Section>

      <Section tone="moss">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-center lg:gap-20">
          <Reveal>
            <h2 className="headline"><Amp>Weniger Papier & mehr Grün.</Amp></h2>
            <p className="lede mt-6 text-ink-700">Unsere Abläufe sind nahezu vollständig digital. Das spart Zeit und Papier. Die Kanzlei nimmt am Umwelt- und Klimapakt Bayern teil und ist als QuB-Betrieb zertifiziert.</p>
            <div className="mt-8 flex items-center gap-6"><Image src={umwelt} alt="Umweltpakt Bayern" className="h-24 w-auto" /><Image src={qub} alt="QuB, Qualitätsverbund umweltbewusster Betriebe" className="h-24 w-auto rounded-full" /></div>
          </Reveal>
          <Reveal delay={80}><Image src={stehpult} alt="Arbeitsplatz mit Stehpult und Pflanzen in der Kanzlei" placeholder="blur" sizes="(min-width: 1024px) 40vw, 100vw" className="aspect-[4/3] w-full rounded-[2rem] object-cover object-[60%_50%]" /></Reveal>
        </div>
      </Section>

      <Section><Head title="Unterföhring & Haar." sub="Zwei Büros im Münchner Osten. Oder kein Weg: Wir arbeiten auch komplett digital mit Ihnen." /><div className="mt-10 lg:mt-10"><Standorte /></div><div className="mt-10"><TextLink href="/karriere">Teil des Teams werden</TextLink></div></Section>
      <Cta />
    </>
  );
}
