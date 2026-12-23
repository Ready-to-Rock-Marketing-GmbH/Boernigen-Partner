"use client";
import { useState } from "react";
import { UserPlus, TrendingUp, Thermometer, Baby, LogOut, type LucideIcon } from "lucide-react";
import { AmpMark } from "./AmpMark";

const EV: { i: LucideIcon; t: string; you: string; sync: string; we: string[] }[] = [
  { i: UserPlus, t: "Neuer Mitarbeiter", you: "Sie legen das Profil einmal an.", sync: "Stammdaten, Eintritt, Gehalt", we: ["Anmeldung zur Sozialversicherung", "Abruf der Steuermerkmale", "Erste Abrechnung zum Monatsende"] },
  { i: TrendingUp, t: "Gehaltserhöhung", you: "Sie ändern das Gehalt im System.", sync: "Neuer Betrag, Gültigkeitsdatum", we: ["Abrechnung ab dem richtigen Monat", "Prüfung von Freigrenzen und Umlagen", "Buchungsbeleg für die Buchhaltung"] },
  { i: Thermometer, t: "Krankmeldung", you: "Ihr Mitarbeiter meldet sich in der App krank.", sync: "Zeitraum der Abwesenheit", we: ["Abruf der elektronischen Krankschreibung", "Erstattungsantrag bei der Krankenkasse", "Korrekte Entgeltfortzahlung"] },
  { i: Baby, t: "Elternzeit", you: "Sie genehmigen den Antrag.", sync: "Beginn, Ende, Teilzeitquote", we: ["Meldungen an die Krankenkasse", "Anteilige Abrechnung", "Automatischer Wiedereinstieg"] },
  { i: LogOut, t: "Austritt", you: "Sie tragen das Austrittsdatum ein.", sync: "Letzter Arbeitstag, Resturlaub", we: ["Schlussabrechnung", "Abmeldung und Bescheinigungen", "Abgeltung offener Urlaubstage"] },
];

export function PayrollEvents() {
  const [n, setN] = useState(0);
  const e = EV[n];
  return (
    <div className="rounded-[2rem] bg-white p-5 ring-1 ring-line sm:p-8">
      <p className="font-semibold">Was ist bei Ihnen passiert?</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {EV.map((x, i) => (
          <button key={x.t} type="button" aria-pressed={n === i} onClick={() => setN(i)} className={`flex min-h-11 items-center gap-2 rounded-full px-4 text-[0.95rem] font-medium transition-colors ${n === i ? "bg-ink text-white" : "bg-paper hover:bg-paper-200"}`}>
            <x.i className={`size-4 ${n === i ? "text-white" : "text-red"}`} aria-hidden />{x.t}
          </button>
        ))}
      </div>
      <div key={n} aria-live="polite" className="mt-6">
        <div className="rise rounded-3xl bg-paper p-5 sm:p-6">
          <p className="text-sm font-semibold text-muted">Ihr Teil</p>
          <p className="mt-1 text-lg font-semibold tracking-[-0.015em]">{e.you}</p>
        </div>
        <div className="flex items-center gap-4 pl-6">
          <div className="flex flex-col items-center">
            <span className="h-5 w-0.5 bg-red" />
            <span className="pop" style={{ "--d": "200ms" } as React.CSSProperties}><AmpMark className="size-11" /></span>
            <span className="h-5 w-0.5 bg-red" />
          </div>
          <p className="rise text-sm leading-snug" style={{ "--d": "250ms" } as React.CSSProperties}><strong className="block font-semibold">Wird automatisch übertragen</strong><span className="text-muted">{e.sync}</span></p>
        </div>
        <div className="rise rounded-3xl bg-ink p-5 text-white sm:p-6" style={{ "--d": "350ms" } as React.CSSProperties}>
          <p className="text-sm font-semibold text-white/60">Unser Teil</p>
          <ul className="mt-2 space-y-1.5 text-lg font-semibold tracking-[-0.015em]">{e.we.map((w) => <li key={w}>{w}</li>)}</ul>
        </div>
      </div>
      <p className="mt-4 text-sm text-muted">Beispielhafter Ablauf. Umfang je nach System und Vereinbarung.</p>
    </div>
  );
}
