import { Check } from "lucide-react";
import { AmpMark } from "./AmpMark";

const YOU = ["Kurzer Fragebogen", "20 Minuten Gespräch", "Eine Unterschrift"];
const WE = ["Kündigung bei der bisherigen Kanzlei", "Übernahme der DATEV-Daten", "Buchhaltung und Lohnhistorie", "Laufende Fristen im Blick", "Vollmacht und Finanzamt", "Einrichtung Ihrer Systeme"];

export function SwitchPlan() {
  return (
    <div className="grid items-stretch md:grid-cols-[1fr_auto_1.5fr]">
      <div className="rounded-[2rem] bg-white p-7 text-ink ring-1 ring-line sm:p-9">
        <p className="title">Ihr Teil</p>
        <ul className="mt-6 space-y-4 text-lg font-medium">{YOU.map((t) => <li key={t} className="flex gap-3"><Check className="mt-1 size-5 shrink-0 text-red" strokeWidth={2.5} aria-hidden />{t}</li>)}</ul>
      </div>
      <div className="z-10 -my-7 flex items-center justify-center md:-mx-8 md:my-0"><span className="rounded-full bg-white p-1.5"><AmpMark className="size-18 md:size-24" /></span></div>
      <div className="rounded-[2rem] bg-ink p-7 pt-10 text-white sm:p-9 md:pl-16">
        <p className="title">Unser Teil</p>
        <ul className="mt-6 grid gap-x-8 gap-y-4 text-lg font-medium lg:grid-cols-2">{WE.map((t) => <li key={t} className="flex gap-3 leading-snug"><Check className="mt-0.5 size-5 shrink-0 text-red" strokeWidth={2.5} aria-hidden />{t}</li>)}</ul>
      </div>
    </div>
  );
}
