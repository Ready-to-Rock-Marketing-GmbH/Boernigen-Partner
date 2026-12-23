import type { Metadata } from "next";
import { Cta } from "@/components/Cta";
import { Faq } from "@/components/Faq";
import { PageHead } from "@/components/PageHead";
import { Reveal } from "@/components/Reveal";
import { SelfCheck } from "@/components/SelfCheck";
import { Button, Head, JsonLd, Section, TextLink } from "@/components/ui";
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

export default function Page() {
  return (
    <>
      <JsonLd data={serviceLd("Steuerberaterwechsel", "Begleitung beim Wechsel des Steuerberaters: Kündigung, Datenübernahme, Lohnkonten, Fristen und Vollmachten.", "/steuerberater-wechseln")} />
      <PageHead crumbs={[["Steuerberater wechseln", "/steuerberater-wechseln"]]} h1="Kündigen & ankommen." lead="Ein Steuerberaterwechsel klingt nach Arbeit. Die Arbeit haben wir. Sie führen ein Gespräch und leisten eine Unterschrift."><Button /></PageHead>
      <Section>
        <Head title="Wer macht was?" sub="Die ehrliche Aufteilung. Links steht wirklich alles, was wir von Ihnen brauchen." />
        <Reveal className="mt-10 lg:mt-10"><SwitchPlan /></Reveal>
      </Section>
      <Section tone="paper">
        <Head title="Das erwartet Sie nach dem Wechsel." sub="Vier Dinge, die Mandanten im ersten Jahr am häufigsten auffallen. Die Ansichten sind Beispiele." />
        <Ausblick />
      </Section>
      <Section tone="moss">
        <Head title="Fünf Schritte & ein guter Start." />
        <ol className="m-swipe mt-10 grid gap-4 md:grid-cols-5 lg:mt-10">
          {STEPS.map((s, i) => (
            <Reveal as="li" key={s.t} delay={i * 120} className="rounded-3xl bg-white p-6 ring-1 ring-line lg:p-7"><p className="text-6xl font-semibold tracking-[-0.06em] text-red">{i + 1}</p><h3 className="mt-6 text-xl font-semibold tracking-[-0.02em]">{s.t}</h3><p className="mt-2 leading-relaxed text-muted">{s.d}</p></Reveal>
          ))}
        </ol>
        <div className="mt-9"><TextLink href="/steuerwissen/steuerberater-wechseln-ablauf">Ausführlich: Fristen, Kosten, Unterlagen</TextLink></div>
      </Section>
      <Section><Head title="Zeit für einen Wechsel?" sub="Tippen Sie an, was auf Ihre jetzige Betreuung zutrifft." /><SelfCheck /></Section>
      <Faq items={[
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
