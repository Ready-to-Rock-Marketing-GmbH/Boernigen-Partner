import type { Metadata } from "next";
import { ArrowUpRight, FileText, FolderOpen } from "lucide-react";
import { Faq } from "@/components/Faq";
import { PageHead } from "@/components/PageHead";
import { Container, Section } from "@/components/ui";
import { meta } from "@/lib/seo";
import { KANZLEI } from "@/lib/site";

export const metadata: Metadata = meta({
  title: "Mandantenbereich: DATEV Unternehmen online & Portal",
  description: "Direkter Zugang für Mandanten von Börnigen & Partners: DATEV Unternehmen online und Steuerbüro.Online. Mit Hilfe bei Anmeldung und Belegen.",
  path: "/mandanten",
  og: "kontakt",
});

export default function Page() {
  return (
    <>
      <PageHead crumbs={[["Für Mandanten", "/mandanten"]]} h1="Anmelden & loslegen." lead="Ihre digitalen Zugänge an einem Ort. Ein Klick, und Sie sind da." />
      <section className="bg-paper pb-18 sm:pb-28">
        <Container className="grid gap-4 md:grid-cols-2">
          {[
            { h: KANZLEI.datevUo, I: FileText, t: "DATEV Unternehmen online", d: "Belege hochladen, Auswertungen ansehen, Zahlungen vorbereiten.", c: "bg-ink text-white", m: "text-white/70" },
            { h: KANZLEI.portal, I: FolderOpen, t: "Steuerbüro.Online", d: "Dokumente sicher austauschen und Aufgaben mit der Kanzlei teilen.", c: "bg-white ring-1 ring-line", m: "text-muted" },
          ].map(({ h, I, t, d, c, m }) => (
            <a key={h} href={h} target="_blank" rel="noopener noreferrer" className={`group flex min-h-72 flex-col rounded-[2rem] p-7 transition-transform duration-300 ease-out-expo hover:-translate-y-1 sm:p-10 ${c}`}>
              <span className="flex justify-between"><I className="size-9 text-red" strokeWidth={1.75} aria-hidden /><ArrowUpRight className="size-7" aria-hidden /></span>
              <span className="headline mt-auto pt-12">{t}</span>
              <span className={`mt-3 text-lg ${m}`}>{d}</span>
            </a>
          ))}
        </Container>
      </section>
      <Section><div className="grid gap-6 rounded-[2rem] bg-moss-50 p-7 sm:p-11 md:grid-cols-[1.5fr_1fr] md:items-center"><div><h2 className="title">Etwas klemmt?</h2><p className="mt-2 text-lg text-muted">Rufen Sie an. Wir helfen Ihnen beim Zugang.</p></div><p className="text-xl font-semibold md:text-right"><a href={KANZLEI.telefonHref} className="whitespace-nowrap">{KANZLEI.telefon}</a><br /><a href={`mailto:${KANZLEI.email}`} className="text-base font-normal break-words underline">{KANZLEI.email}</a></p></div></Section>
      <Faq items={[
        { q: "Was brauche ich für die Anmeldung bei DATEV?", a: "Je nach Einrichtung eine DATEV SmartCard, einen mIDentity-Stick oder die App DATEV SmartLogin auf Ihrem Smartphone. Den Zugang richten wir gemeinsam mit Ihnen ein." },
        { q: "Wie lade ich Belege am schnellsten hoch?", a: "Mit der App DATEV Upload mobil fotografieren Sie Belege direkt mit dem Handy. Rechnungen im PDF- oder E-Rechnungsformat ziehen Sie am Computer einfach in das Belegfenster." },
        { q: "Darf ich Unterlagen per E-Mail schicken?", a: "Bitte senden Sie vertrauliche Unterlagen über die Portale. Sie sind verschlüsselt und Ihre Dokumente landen direkt am richtigen Platz." },
      ]} />
    </>
  );
}
