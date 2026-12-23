"use client";
import { useState } from "react";
import { AmpMark } from "./AmpMark";

const M = ["Jan", "Feb", "Mär", "Apr", "Mai", "Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Dez"];
const BASE = [54, 57, 55, 60, 63, 61, 66, 64, 70, 73, 71, 78];
const RES = 30; // gewünschte Reserve
const EV = [
  { t: "Zwei neue Mitarbeiter", f: (i: number) => (i < 3 ? 0 : -Math.min((i - 2) * 3.4, 17) + Math.max(0, i - 8) * 3), tip: "Einstellung um ein Quartal versetzen oder Förderung prüfen." },
  { t: "Große Investition", f: (i: number) => (i < 5 ? 0 : -21 + (i - 5) * 1.2), tip: "Finanzieren statt bar bezahlen und die Abschreibung mitplanen." },
  { t: "Steuernachzahlung", f: (i: number) => (i < 7 ? 0 : -16), tip: "Vorauszahlungen früh anpassen, dann trifft sie Sie nicht im August." },
  { t: "Großkunde zahlt später", f: (i: number) => (i === 7 || i === 8 ? -14 : i === 6 || i === 9 ? -8 : 0), tip: "Anzahlungen vereinbaren und das Mahnwesen automatisieren." },
];
const W = 640, HT = 300, L = 14, R = 14, T = 16, B = 34;
const X = (i: number) => L + (i * (W - L - R)) / 11;
const Y = (v: number) => T + (1 - v / 90) * (HT - T - B);

/** Szenario-Planung zum Ausprobieren: Ereignisse an- und ausschalten, Liquidität reagiert. */
export function WhatIf() {
  const [on, setOn] = useState([false, true, false, false]);
  const data = BASE.map((b, i) => Math.max(3, b + EV.reduce((s, e, k) => s + (on[k] ? e.f(i) : 0), 0)));
  const low = data.map((v, i) => (v < RES ? i : -1)).filter((i) => i >= 0);
  const path = data.map((v, i) => `${i ? "L" : "M"}${X(i)} ${Y(v)}`).join(" ");
  const base = BASE.map((v, i) => `${i ? "L" : "M"}${X(i)} ${Y(v)}`).join(" ");
  const tips = EV.filter((_, k) => on[k]);
  return (
    <div className="overflow-hidden rounded-[2rem] bg-ink text-white">
      <div className="grid lg:grid-cols-[1fr_1.7fr]">
        <fieldset className="p-6 sm:p-9">
          <legend className="sr-only">Szenarien</legend>
          <p className="title">Was wäre, wenn …</p>
          <div className="mt-5 space-y-2">
            {EV.map((e, k) => (
              <label key={e.t} className={`flex min-h-14 cursor-pointer items-center justify-between gap-4 rounded-2xl px-5 font-medium transition-colors ${on[k] ? "bg-white text-ink" : "bg-white/[0.08] hover:bg-white/[0.14]"}`}>
                {e.t}
                <input type="checkbox" className="peer sr-only" checked={on[k]} onChange={() => setOn(on.map((v, j) => (j === k ? !v : v)))} />
                <span aria-hidden className={`flex h-7 w-12 shrink-0 items-center rounded-full p-1 transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-red ${on[k] ? "bg-red" : "bg-white/25"}`}>
                  <span className={`size-5 rounded-full bg-white transition-transform duration-300 ease-out-expo ${on[k] ? "translate-x-5" : ""}`} />
                </span>
              </label>
            ))}
          </div>
        </fieldset>
        <div className="flex flex-col bg-white/[0.05] p-6 sm:p-9">
          <p className="text-white/70">Ihre Liquidität über zwölf Monate</p>
          <p aria-live="polite" className={`title mt-1 ${low.length ? "text-white" : "text-moss-300"}`}>
            {low.length ? `Ab ${["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"][low[0]]} wird es eng.` : "Ihre Reserve bleibt unberührt."}
          </p>
          <svg viewBox={`0 0 ${W} ${HT}`} className="mt-6 w-full" role="img" aria-label={`Liquiditätsverlauf. ${low.length ? `${low.length} Monate unter der gewünschten Reserve` : "Alle Monate über der gewünschten Reserve"}.`}>
            <rect x={L} y={Y(RES)} width={W - L - R} height={Y(0) - Y(RES)} fill="#e31536" opacity="0.16" />
            <line x1={L} x2={W - R} y1={Y(RES)} y2={Y(RES)} stroke="#e31536" strokeWidth="1.5" />
            <text className="max-sm:text-[24px]" x={L + 8} y={Y(0) - 10} fontSize="15" fill="#ff9db0">Unter Ihrer Reserve</text>
            <path d={base} fill="none" stroke="#fff" strokeOpacity="0.28" strokeWidth="2" strokeDasharray="3 6" />
            <path d={path} fill="none" stroke="#fff" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round" style={{ transition: "d .6s var(--ease-out-expo)" }} />
            {data.map((v, i) => <circle key={i} r="6" fill={v < RES ? "#e31536" : "#a9c287"} stroke="#2b2829" strokeWidth="2.5" style={{ transform: `translate(${X(i)}px, ${Y(v)}px)`, transition: "transform .6s var(--ease-out-expo), fill .3s" }} />)}
            {M.map((m, i) => <text key={m} className={`max-sm:text-[24px] ${i % 3 && i !== 11 || i === 9 ? "max-sm:hidden" : ""}`} x={X(i)} y={HT - 6} textAnchor={i === 0 ? "start" : i === 11 ? "end" : "middle"} fontSize="15" fill="#fff" fillOpacity="0.6">{m}</text>)}
          </svg>
          <div className="mt-6 flex min-h-28 gap-4 rounded-2xl bg-white p-5 text-ink">
            <AmpMark className="size-9 shrink-0" />
            <div><p className="font-semibold">Darüber sprechen wir dann mit Ihnen</p>
              <p className="mt-1 leading-relaxed text-muted">{tips.length ? tips.map((t) => t.tip).join(" ") : "Alles läuft nach Plan. Dann reden wir darüber, wie Ihr Geld für Sie arbeitet."}</p></div>
          </div>
        </div>
      </div>
      <p className="border-t border-white/10 px-6 py-4 text-sm text-white/60 sm:px-9">Vereinfachtes Rechenbeispiel ohne echte Mandantendaten. Gestrichelt: der ursprüngliche Plan.</p>
    </div>
  );
}
