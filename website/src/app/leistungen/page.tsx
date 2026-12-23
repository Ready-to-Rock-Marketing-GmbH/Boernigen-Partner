import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Cta } from "@/components/Cta";
import { Faq } from "@/components/Faq";
import { PageHead } from "@/components/PageHead";
import { Reveal } from "@/components/Reveal";
import { Amp, Button, Head, Section } from "@/components/ui";
import { SwitchPlan } from "@/components/visuals/SwitchPlan";
import { SERVICES } from "@/lib/services";
import { meta } from "@/lib/seo";

export const metadata: Metadata = meta({
  title: "Leistungen: Steuern, Lohn, Buchhaltung, CFO | Börnigen & Partners",
  description: "Steuergestaltung, Lohn & HR, Finanzbuchhaltung, Jahresabschluss, CFO-Service, Nachfolge und Gründung: alle Leistungen der Kanzlei bei München.",
  path: "/leistungen",
  og: "leistungen",
});

const GROUPS = [
  { t: "Läuft.", d: "Das Tagesgeschäft, digital und pünktlich.", s: ["lohn-hr", "finanzbuchhaltung", "jahresabschluss-steuererklaerung"], c: "bg-white ring-1 ring-line" },
  { t: "Wächst.", d: "Struktur und Zahlen für die nächste Stufe.", s: ["steuerliche-gestaltung-holding", "cfo-service"], c: "bg-ink text-white" },
  { t: "Bleibt.", d: "Am Anfang und am Ende zählt jede Entscheidung.", s: ["gmbh-gruendung", "unternehmensbewertung-nachfolge"], c: "bg-moss-50" },
];

export default function Page() {
  return (
    <>
      <PageHead crumbs={[["Leistungen", "/leistungen"]]} h1="Alles geregelt & einen Schritt voraus." lead="Lohn, Buchhaltung und Abschluss laufen im Hintergrund. So bleibt Zeit für das, was Ihr Unternehmen weiterbringt."><Button /></PageHead>
      <Section>
        <div className="space-y-16 lg:space-y-24">
          {GROUPS.map((g) => (
            <div key={g.t} className="grid gap-8 lg:grid-cols-[1fr_2.4fr] lg:gap-14">
              <Reveal><h2 className="headline">{g.t}</h2><p className="mt-3 max-w-xs text-lg text-muted">{g.d}</p></Reveal>
              <ul className="grid min-w-0 gap-4 sm:grid-cols-2">
                {g.s.map((slug, i) => {
                  const s = SERVICES.find((x) => x.slug === slug)!;
                  const wide = g.s.length === 3 && i === 0;
                  return (
                    <Reveal as="li" key={slug} delay={i * 70} className={wide ? "sm:col-span-2" : ""}>
                      <Link href={`/leistungen/${slug}`} className={`group flex h-full min-h-60 flex-col rounded-[2rem] p-7 transition-transform duration-300 ease-out-expo hover:-translate-y-1 sm:p-9 ${g.c}`}>
                        <span className="flex items-start justify-between gap-4"><span className="title"><Amp>{s.name.replace("Unternehmensbewertung", "Unternehmens\u00adbewertung")}</Amp></span><ArrowUpRight className="size-7 shrink-0 text-red transition-transform duration-300 ease-out-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden /></span>
                        <span className={`mt-auto pt-8 text-[1.0625rem] leading-relaxed ${g.c.includes("ink") && !g.c.includes("white ring") ? "text-white/70" : "text-muted"}`}>{s.lead}</span>
                      </Link>
                    </Reveal>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </Section>
      <Section tone="paper">
        <Head title="Noch bei einer anderen Kanzlei?" sub="Der Umzug ist unsere Aufgabe. Ihr Anteil daran passt in eine Kaffeepause." />
        <Reveal className="mt-10 lg:mt-14"><SwitchPlan /></Reveal>
        <div className="mt-9"><Button href="/steuerberater-wechseln" variant="ghost">Ablauf ansehen</Button></div>
      </Section>
      <Faq items={[
        { q: "Kann ich einzelne Leistungen buchen?", a: "Am meisten haben Sie davon, wenn Steuern, Lohn und Buchhaltung zusammenlaufen. Projekte wie Unternehmensbewertung, Holding oder Gründung sind auch einzeln möglich." },
        { q: "Wie setzt sich das Honorar zusammen?", a: "Grundlage ist die Steuerberatervergütungsverordnung. Wo es möglich ist, vereinbaren wir feste Preise, damit Sie planen können. Ein konkretes Angebot bekommen Sie nach dem Erstgespräch." },
        { q: "Wer ist mein Ansprechpartner?", a: "Sie haben feste Ansprechpartner, die Ihre Zahlen kennen. Bei Gestaltung, Finanzplanung und Nachfolge sprechen Sie direkt mit den Partnern." },
      ]} />
      <Cta />
    </>
  );
}
