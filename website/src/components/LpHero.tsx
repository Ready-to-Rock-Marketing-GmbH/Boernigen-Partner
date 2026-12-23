import Image from "next/image";
import { Funnel } from "./Funnel";
import { Crumbs } from "./PageHead";
import { Seals } from "./Seals";
import { CheckList, Container, Lines } from "./ui";
import { KANZLEI } from "@/lib/site";
import { JAN, PETRA } from "@/lib/team";

const ZAHLEN = [["5 Jahre", "DATEV Digitale Kanzlei in Folge"], ["20+", "Köpfe im Team, ein fester Ansprechpartner"], ["2 Büros", "Unterföhring und Haar bei München"], ["Expert Partner", "von Personio für Lohn und HR"]];
const KOPF = { jan: { src: JAN, name: "Jan Börnigen", role: "Dipl.-Kfm., Steuerberater" }, petra: { src: PETRA, name: "Petra Börnigen", role: "Dipl.-Kffr., Steuerberaterin" } };
const PUNKTE = ["Für Unternehmen ab 500.000 € Jahresumsatz", "Kostenlos und unverbindlich", "20 Minuten, per Video oder vor Ort"];

/** Kopf im Landingpage-Stil: Versprechen links, Anfrage direkt rechts, darunter prüfbare Nachweise. */
export function LpHero({ crumbs, h1, lead, punkte = PUNKTE, person = "jan" }: { crumbs: [string, string][]; h1: React.ReactNode; lead: string; punkte?: string[]; person?: "jan" | "petra" | "beide" }) {
  const koepfe = person === "beide" ? [KOPF.jan, KOPF.petra] : [KOPF[person]];
  return (
    <section className="licht deko relative overflow-hidden bg-ink pt-5 pb-12 text-white sm:pt-7 sm:pb-16">
      <Container>
        <Crumbs light items={crumbs} />
        <div className="mt-8 grid gap-10 lg:mt-12 lg:grid-cols-[1fr_1.05fr] lg:items-start lg:gap-16">
          <div className="lg:pt-6">
            <h1 className="text-[2.1rem] leading-[1.06] font-semibold tracking-[-0.035em] text-balance sm:text-5xl lg:text-[2.9rem] xl:text-5xl">{h1}</h1>
            <p className="lede mt-6 max-w-xl text-white/75"><Lines>{lead}</Lines></p>
            <CheckList light className="mt-8 max-sm:hidden" items={punkte} />
            <div className="mt-8 flex items-center gap-4 sm:mt-9">
              <div className="flex shrink-0 -space-x-3">
                {koepfe.map((k) => <Image key={k.name} src={k.src} alt={k.name} sizes="4rem" className="size-16 rounded-full object-cover object-[50%_12%] ring-2 ring-ink" />)}
              </div>
              <p className="min-w-0 leading-snug">
                <span className="block text-sm text-white/60">{koepfe.length > 1 ? "Ihre Ansprechpartner" : "Ihr Ansprechpartner"}</span>
                <span className="block font-semibold">{koepfe.length > 1 ? "Jan und Petra Börnigen" : koepfe[0].name}</span>
                <span className="block text-sm text-white/60">{koepfe.length > 1 ? "Steuerberater und Partner" : koepfe[0].role}</span>
              </p>
            </div>
          </div>
          <div id="anfrage" className="scroll-mt-24">
            <Funnel embedded />
            <p className="mt-5 text-center text-white/70">Lieber telefonisch? <a href={KANZLEI.telefonHref} className="font-semibold whitespace-nowrap text-white">{KANZLEI.telefon}</a></p>
          </div>
        </div>
        <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-7 border-t border-white/15 pt-8 lg:mt-16 lg:grid-cols-4">
          {ZAHLEN.map(([a, b]) => (
            <div key={a} className="flex flex-col-reverse justify-end"><dt className="mt-1.5 leading-snug text-white/65">{b}</dt><dd className="text-2xl font-semibold tracking-[-0.025em] sm:text-3xl">{a}</dd></div>
          ))}
        </dl>
        <div className="mt-9 rounded-3xl bg-white p-6 text-ink sm:p-8"><Seals /></div>
      </Container>
    </section>
  );
}
