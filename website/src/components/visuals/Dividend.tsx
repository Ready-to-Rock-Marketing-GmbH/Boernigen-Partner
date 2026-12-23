"use client";
import { useState } from "react";

const OPT = [50, 100, 250];
const P = 26.375, H = 1.5; // Abgeltungsteuer inkl. Soli; § 8b KStG: 5 % der Ausschüttung steuerpflichtig, Hebesatz rund 400 %
const eur = (k: number) => `${Math.round(k * 1000).toLocaleString("de-DE")} €`;

/** Gesetzliche Belastung einer Ausschüttung: privat gehaltene GmbH vs. GmbH unter einer Holding. */
export function Dividend() {
  const [v, setV] = useState(100);
  const rows = [
    { t: "Direkt an Sie privat", tax: P, s: "25 % Abgeltungsteuer plus Solidaritätszuschlag", k: "für Sie privat verfügbar" },
    { t: "An Ihre Holding", tax: H, s: "95 % der Ausschüttung bleiben steuerfrei (§ 8b KStG)", k: "in der Holding zum Reinvestieren" },
  ];
  return (
    <div className="rounded-[2rem] bg-white p-6 ring-1 ring-line sm:p-9">
      <fieldset>
        <legend className="text-lg font-semibold tracking-[-0.015em]">Ihre GmbH schüttet Gewinn aus:</legend>
        <div className="mt-4 grid grid-cols-3 gap-1 rounded-full bg-paper-200 p-1.5">
          {OPT.map((o) => <button key={o} type="button" aria-pressed={v === o} onClick={() => setV(o)} className={`min-h-11 rounded-full text-[0.95rem] font-semibold tabular-nums transition-colors sm:text-base ${v === o ? "bg-ink text-white" : "hover:bg-white/70"}`}>{o}.000 €</button>)}
        </div>
      </fieldset>
      <div className="mt-8 space-y-8" aria-live="polite">
        {rows.map((r, i) => (
          <div key={r.t}>
            <div className="flex items-baseline justify-between gap-4">
              <p className="font-semibold">{r.t}</p>
              <p className="text-2xl font-semibold tracking-[-0.03em] tabular-nums sm:text-3xl">{i ? "rund " : ""}{eur(v * (1 - r.tax / 100))}</p>
            </div>
            <div className="mt-2.5 flex h-13 gap-1 overflow-hidden rounded-2xl">
              <div className={`${i ? "bg-moss" : "bg-moss-300"} rounded-l-2xl`} style={{ width: `${100 - r.tax}%` }} />
              <div className="flex-1 rounded-r-2xl bg-red" />
            </div>
            <p className="mt-2.5 text-[0.95rem] leading-snug text-muted"><span className="font-medium text-ink">{r.k}.</span> {r.s}.</p>
          </div>
        ))}
      </div>
      <p className="mt-7 border-t border-line pt-5 text-sm leading-relaxed text-muted">
        <span className="mr-1.5 inline-block size-2.5 rounded-full bg-red" />Steuer auf die Ausschüttung nach geltendem Recht, vereinfacht gerechnet. Kein Geschenk, sondern ein Aufschub: Entnehmen Sie das Geld später privat, fällt die Abgeltungsteuer an. Ob sich eine Holding für Sie lohnt, hängt vom Einzelfall ab.
      </p>
    </div>
  );
}
