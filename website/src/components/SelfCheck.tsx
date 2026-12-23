"use client";
import { useState } from "react";
import { Check } from "lucide-react";
import { Button, Lines } from "./ui";

const P = [
  "Von der Kanzlei kommt nie ein Vorschlag.",
  "Auf eine Antwort warte ich zwei Wochen.",
  "Die letzte Nachzahlung kam überraschend.",
  "Meine Zahlen sehe ich erst Monate später.",
  "Lohn läuft über Excel und E-Mails.",
  "Lohnt sich eine Holding? Hat nie jemand geprüft.",
];
const A = [
  "Nichts davon trifft zu? Dann sind Sie gut betreut. Bleiben Sie dort.",
  "Ein Punkt kann Zufall sein. Sprechen Sie ihn an.",
  "Zwei Punkte sind ein Muster. Eine zweite Meinung schadet nicht.",
  "Das kostet Sie Zeit und wahrscheinlich Geld. Lassen Sie uns reden.",
];

export function SelfCheck() {
  const [on, setOn] = useState<number[]>([]);
  return (
    <div className="mt-10 grid gap-5 lg:mt-10 lg:grid-cols-[1.6fr_1fr]">
      <ul className="grid gap-3 sm:grid-cols-2">
        {P.map((t, i) => {
          const a = on.includes(i);
          return (
            <li key={t}>
              <button type="button" aria-pressed={a} onClick={() => setOn(a ? on.filter((x) => x !== i) : [...on, i])} className={`flex h-full min-h-22 w-full items-center gap-4 rounded-3xl px-5 py-4 text-left text-lg leading-snug font-medium tracking-[-0.01em] transition-colors duration-200 sm:min-h-32 sm:px-7 ${a ? "bg-ink text-white" : "bg-white ring-1 ring-line ring-inset hover:bg-paper-200"}`}>
                <span className={`flex size-7 shrink-0 items-center justify-center rounded-full transition-colors ${a ? "bg-red" : "ring-2 ring-ink/20 ring-inset"}`}>{a && <Check className="size-4" strokeWidth={3.5} aria-hidden />}</span>
                <span><Lines>{t}</Lines></span>
              </button>
            </li>
          );
        })}
      </ul>
      <div className="flex flex-col rounded-3xl bg-white p-7 ring-1 ring-line ring-inset sm:p-9" aria-live="polite">
        <p className="text-muted">Trifft auf mich zu</p>
        <p className="mt-1 text-6xl leading-none font-semibold tracking-[-0.06em] tabular-nums">{on.length}<span className="text-4xl text-muted"> / {P.length}</span></p>
        <p className="title mt-6 mb-8">{on.length ? A[Math.min(on.length, 3)] : "Tippen Sie an, was Sie kennen."}</p>
        <Button variant={on.length > 1 ? "red" : "ghost"} className="mt-auto w-full">Erstgespräch vereinbaren</Button>
      </div>
    </div>
  );
}
