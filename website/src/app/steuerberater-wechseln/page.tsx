import type { Metadata } from "next";
import { Cta } from "@/components/Cta";
import { Faq } from "@/components/Faq";
import { LpHero } from "@/components/LpHero";
import { PartnerDuo } from "@/components/PartnerDuo";
import { Reveal } from "@/components/Reveal";
import { Schritte } from "@/components/Schritte";
import { SelfCheck } from "@/components/SelfCheck";
import { Amp, Button, CheckList, Head, JsonLd, Section, TextLink } from "@/components/ui";
import { Ausblick } from "@/components/visuals/Ausblick";
import { SwitchPlan } from "@/components/visuals/SwitchPlan";
import { meta, serviceLd } from "@/lib/seo";

export const metadata: Metadata = meta({
  title: "Steuerberater wechseln in München: Ablauf & Fristen",
  description: "Steuerberater wechseln ohne Aufwand: Kündigung, DATEV-Datenübernahme, Lohnkonten und Fristen übernehmen wir. Ablauf in fünf Schritten erklärt.",
  path: "/steuerberater-wechseln",
  og: "steuerberater-wechseln",
});

const STEPS = [
  { t: "Kennenlernen", d: "Zwanzig Minuten, kostenlos. Sie erzählen, was Sie stört, wir sagen, ob wir helfen können." },
  { t: "Angebot", d: "Sie bekommen Umfang, Ablauf und Honorar schriftlich. Entscheiden Sie in Ruhe." },
  { t: "Vollmacht", d: "Eine Unterschrift genügt. Damit übernehmen wir Kündigung und Kontakt zur bisherigen Kanzlei." },
  { t: "Datenumzug", d: "Buchhaltung, Lohnkonten und Stammdaten werden übertragen, bei DATEV-Kanzleien meist komplett digital." },
  { t: "Startgespräch", d: "Wir richten Ihre Zugänge ein, klären offene Fristen und planen die ersten Monate." },
];

const QUOTES = [
  ["Die Auswertung kommt, wenn der Monat längst vorbei ist.", "Entscheidungen treffen Sie dann aus dem Bauch. Die Zahlen bestätigen sie erst im Nachhinein."],
  ["Von der Kanzlei höre ich nur, wenn Belege fehlen.", "Hinweise bekommen Sie, wenn Sie danach fragen. Von selbst kommt wenig."],
  ["Eigentlich müsste ich wechseln. Aber der Aufwand …", "Ein Wechsel ist einfacher, als viele denken. Das meiste übernimmt die neue Kanzlei."],
];

export default function Page() {
  return (
    <>
      <JsonLd data={serviceLd("Steuerberaterwechsel", "Begleitung beim Wechsel des Steuerberaters: Kündigung, Datenübernahme, Lohnkonten, Fristen und Vollmachten.", "/steuerberater-wechseln")} />
      <LpHero person="beide" crumbs={[["Steuerberater wechseln", "/steuerberater-wechseln"]]} lead="Kündigung, Datenumzug und Fristen übernehmen wir. In 20 Minuten wissen Sie, ob wir zu Ihrem Unternehmen passen." punkte={["Für Unternehmen ab 500.000 € Jahresumsatz", "Kostenlos und unverbindlich", "Wechsel zu jedem Monatsanfang möglich"]}
        h1={<>Unzufrieden mit Ihrem Steuerberater?<br /><span className="text-white/60">Der Wechsel kostet Sie ein Gespräch <Amp>&</Amp> eine Unterschrift.</span></>} />
      <Section tone="paper">
        <Head title="Nicht unzufrieden. Nur rausgewachsen." sub="Ihr Unternehmen ist gewachsen, die Betreuung ist stehen geblieben. Drei Sätze, die wir in Erstgesprächen oft hören." />
        <ul className="m-swipe mt-10 grid gap-4 md:grid-cols-3">
          {QUOTES.map(([q, d], i) => (
            <Reveal as="li" key={q} delay={i * 110} className="rounded-3xl bg-white p-7 ring-1 ring-line sm:p-8">
              <span aria-hidden className="block font-serif text-6xl leading-none text-red italic">“</span>
              <h3 className="title -mt-2 text-balance">„{q}“</h3>
              <p className="mt-3 leading-relaxed text-muted">{d}</p>
            </Reveal>
          ))}
        </ul>
      </Section>
      <Section tone="ink">
        <Head light title="Das erwartet Sie nach dem Wechsel." sub="Vier Dinge, die Mandanten im ersten Jahr am häufigsten auffallen. Die Ansichten sind Beispiele." />
        <Ausblick />
        <div className="mt-10"><Button href="#anfrage">Erstgespräch anfragen</Button></div>
      </Section>
      <Section>
        <Head title="Wer macht was?" sub="Die ehrliche Aufteilung. Links steht wirklich alles, was wir von Ihnen brauchen." />
        <Reveal className="mt-10 lg:mt-10"><SwitchPlan /></Reveal>
      </Section>
      <Section tone="moss">
        <Head title="Fünf Schritte & ein guter Start." sub="Ihr Tagesgeschäft läuft in dieser Zeit normal weiter." />
        <Schritte items={STEPS} />
        <p className="mt-9 text-sm text-muted">Ein Wechsel ist grundsätzlich jederzeit möglich. Maßgeblich ist, was Sie mit Ihrer bisherigen Kanzlei vereinbart haben.</p>
        <div className="mt-5"><TextLink href="/steuerwissen/steuerberater-wechseln-ablauf">Ausführlich: Fristen, Kosten, Unterlagen</TextLink></div>
      </Section>
      <Section tone="paper">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-16">
          <Reveal><PartnerDuo className="mx-auto w-full max-w-md" /></Reveal>
          <Reveal delay={90}>
            <h2 className="headline"><Amp>Ihre Gesprächspartner: Jan & Petra Börnigen.</Amp></h2>
            <p className="lede mt-4 text-muted">Jan Börnigen war Finanzchef einer Konzerneinheit, bevor er Steuerberater wurde. Petra Börnigen verbindet Steuerberatung mit Lohn und HR. Zusammen sehen sie Ihr Unternehmen von beiden Seiten.</p>
            <CheckList className="mt-7" items={["DATEV Digitale Kanzlei, fünf Jahre in Folge", "Personio Expert Partner und HRworks Partner", "Über zwanzig Köpfe, ein fester Ansprechpartner", "Büros in Unterföhring und Haar bei München"]} />
            <div className="mt-8"><Button href="#anfrage">Erstgespräch anfragen</Button></div>
          </Reveal>
        </div>
      </Section>
      <Section><Head title="Zeit für einen Wechsel?" sub="Tippen Sie an, was auf Ihre jetzige Betreuung zutrifft." /><SelfCheck /></Section>
      <Faq items={[
        { q: "Was passiert im Erstgespräch?", a: "Sie schildern in 20 Minuten, wie Ihr Unternehmen aufgestellt ist und was Sie an Ihrer heutigen Betreuung stört. Danach wissen Sie, ob wir zu Ihnen passen und wie der Wechsel bei Ihnen ablaufen würde." },
        { q: "Welche Kündigungsfrist gilt beim Steuerberater?", a: "Das steht in Ihrem Vertrag. Fehlt eine Regelung, können Mandate nach § 627 BGB in vielen Fällen jederzeit gekündigt werden. Bei Dauermandaten mit festem Honorar können andere Fristen gelten. Wir schauen in Ihren Vertrag." },
        { q: "Kann ich mitten im Jahr wechseln?", a: "Ja. Buchhaltung und Lohnkonten lassen sich zu jedem Monatsanfang übernehmen. Zum Jahreswechsel ist es besonders einfach, notwendig ist er nicht." },
        { q: "Muss ich mit meinem alten Steuerberater sprechen?", a: "Das können Sie, müssen es aber nicht. Mit Ihrer Vollmacht übernehmen wir Kündigung und Abstimmung." },
        { q: "Gibt die alte Kanzlei alle Unterlagen heraus?", a: "Sie ist dazu grundsätzlich verpflichtet. Sind noch Honorare offen, darf sie Unterlagen unter Umständen zurückhalten. Deshalb klären wir offene Rechnungen früh." },
        { q: "Kostet der Wechsel etwas?", a: "Das Erstgespräch ist kostenlos. Ob für die Einrichtung ein Aufwand anfällt, steht vorab in Ihrem Angebot." },
      ]} />
      <Cta title="Ein Gespräch, den Rest erledigen wir." />
    </>
  );
}
