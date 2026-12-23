import { Check } from "lucide-react";
import { Reveal } from "../Reveal";
import { AmpMark } from "./AmpMark";

/** Vier Beispielansichten: So sieht die Zusammenarbeit im Alltag aus. Alle Werte sind erfunden und als Beispiel gekennzeichnet. */
function Panel({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="relative flex aspect-[4/3] flex-col sm:aspect-[16/10] overflow-hidden rounded-2xl bg-ink p-4 text-white sm:p-5">
      <p className="flex items-center justify-between text-sm font-semibold"><span>{label}</span><span className="text-xs font-medium tracking-wide text-white/45">Beispiel</span></p>
      <div className="mt-3 flex min-h-0 flex-1 flex-col">{children}</div>
    </div>
  );
}

const KPI = [["Umsatz", "4,8 Mio. €"], ["Ergebnis", "12,4 %"], ["Reichweite", "4,5 Mon."]];
const DOCS = ["Eingangsrechnung", "Kassenbeleg", "Kontoumsatz"];
const BOOKED = ["Wareneingang", "Bürobedarf", "Miete"];

const ITEMS = [
  {
    t: "Ihre Zahlen auf einem Bildschirm",
    d: "Die wichtigsten Kennzahlen jeden Monat aktuell.\nNicht erst mit dem Jahresabschluss.",
    v: (
      <Panel label="Zahlen im Blick">
        <ul className="grid grid-cols-3 gap-2">{KPI.map(([k, v]) => <li key={k} className="min-w-0 rounded-lg bg-white/8 px-2 py-2 sm:px-2.5"><p className="text-xs text-white/55">{k}</p><p className="text-sm font-semibold whitespace-nowrap sm:text-base">{v}</p></li>)}</ul>
        <svg viewBox="0 0 400 110" className="mt-2 min-h-0 w-full flex-1" preserveAspectRatio="none" aria-hidden>
          {[30, 60, 90].map((y) => <line key={y} x1="0" x2="400" y1={y} y2={y} stroke="#fff" strokeOpacity=".08" />)}
          <path d="M0 92 C60 88 90 70 140 72 S220 50 270 44 S350 22 400 12" fill="none" stroke="var(--color-moss-300)" strokeWidth="3" strokeLinecap="round" pathLength={1} className="draw" style={{ animationDuration: "1.6s" }} vectorEffect="non-scaling-stroke" />
          <path d="M0 96 C80 92 160 78 240 66 S340 48 400 40" fill="none" stroke="#fff" strokeOpacity=".35" strokeWidth="2" strokeDasharray="5 6" vectorEffect="non-scaling-stroke" />
        </svg>
        <p className="mt-1 flex gap-4 text-xs text-white/55"><span className="flex items-center gap-1.5"><i className="h-0.5 w-4 rounded bg-moss-300" />Ist</span><span className="flex items-center gap-1.5"><i className="h-0.5 w-4 rounded bg-white/40" />Plan</span></p>
      </Panel>
    ),
  },
  {
    t: "Liquidität mit Blick nach vorn",
    d: "Sie sehen, wie das Jahr ausgeht.\nSolange Sie noch handeln können.",
    v: (
      <Panel label="Liquiditätsvorschau">
        <svg viewBox="0 0 400 150" className="min-h-0 w-full flex-1" aria-hidden>
          <line x1="210" x2="210" y1="8" y2="142" stroke="#fff" strokeOpacity=".25" strokeDasharray="3 5" />
          <path d="M210 78 L390 22 L390 118 Z" fill="#fff" fillOpacity=".06" />
          <path d="M10 112 L60 104 L110 108 L160 90 L210 78" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" pathLength={1} className="draw" style={{ animationDuration: "1.2s" }} />
          {[[22, "var(--color-moss-300)", "0.9s"], [70, "#fff", "1.1s"], [118, "var(--color-red)", "1.3s"]].map(([y, c, d]) => <path key={y} d={`M210 78 L390 ${y}`} fill="none" stroke={c as string} strokeWidth="2" strokeDasharray="5 6" className="rise" style={{ "--d": d } as React.CSSProperties} />)}
          <circle cx="210" cy="78" r="5" fill="#fff" />
        </svg>
        <p className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs text-white/55"><span className="flex items-center gap-1.5"><i className="size-2 rounded-full bg-moss-300" />Guter Verlauf</span><span className="flex items-center gap-1.5"><i className="size-2 rounded-full bg-white" />Plan</span><span className="flex items-center gap-1.5"><i className="size-2 rounded-full bg-red" />Vorsichtig</span></p>
      </Panel>
    ),
  },
  {
    t: "Belege, die sich selbst sortieren",
    d: "Foto oder Weiterleitung genügt.\nDer Rest läuft digital bis in die Buchhaltung.",
    v: (
      <Panel label="Digitale Buchhaltung">
        <div className="grid flex-1 grid-cols-[1fr_auto_1fr] items-center gap-2 sm:gap-3">
          <ul className="space-y-2">{DOCS.map((x, i) => <li key={x} className="rise rounded-lg bg-white px-2.5 py-2 text-xs font-semibold text-ink" style={{ "--d": `${i * 150}ms` } as React.CSSProperties}>{x}</li>)}</ul>
          <AmpMark className="schweben size-10 sm:size-12" />
          <ul className="space-y-2">{BOOKED.map((x, i) => <li key={x} className="rise flex items-center justify-between gap-1 rounded-lg bg-white/8 px-2.5 py-2 text-xs font-medium" style={{ "--d": `${600 + i * 150}ms` } as React.CSSProperties}>{x}<Check className="size-4 shrink-0 text-moss-300" strokeWidth={2.5} aria-hidden /></li>)}</ul>
        </div>
      </Panel>
    ),
  },
  {
    t: "Eine Struktur, die mitwächst",
    d: "Holding, Betrieb, Immobilie.\nWir halten das Ganze im Blick, nicht nur eine Gesellschaft.",
    v: (
      <Panel label="Gesellschaftsstruktur">
        <svg viewBox="0 0 400 150" className="min-h-0 w-full flex-1" aria-hidden>
          <path d="M200 46 V74 M70 96 V74 H330 V96 M200 74 V96" fill="none" stroke="#fff" strokeOpacity=".4" strokeWidth="2" pathLength={1} className="draw" style={{ animationDuration: "1.2s" }} />
          <rect x="140" y="10" width="120" height="36" rx="10" fill="var(--color-red)" /><text x="200" y="33" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="600">Holding</text>
          {[[70, "Betrieb"], [200, "Immobilien"], [330, "Beteiligung"]].map(([x, t], i) => <g key={t} className="rise" style={{ "--d": `${700 + i * 140}ms` } as React.CSSProperties}><rect x={(x as number) - 56} y="96" width="112" height="36" rx="10" fill="#fff" fillOpacity=".1" stroke="#fff" strokeOpacity=".3" /><text x={x} y="119" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="500">{t}</text></g>)}
        </svg>
      </Panel>
    ),
  },
];

export function Ausblick() {
  return (
    <ul className="m-swipe mt-10 grid gap-4 md:grid-cols-2">
      {ITEMS.map((x, i) => (
        <Reveal as="li" key={x.t} delay={(i % 2) * 110} className="card-link rounded-3xl bg-white p-3 ring-1 ring-line">
          {x.v}
          <div className="px-3 pt-5 pb-4">
            <h3 className="title">{x.t}</h3>
            <p className="mt-2 leading-relaxed text-muted">{x.d.split("\n").map((l) => <span key={l} className="block">{l}</span>)}</p>
          </div>
        </Reveal>
      ))}
    </ul>
  );
}
