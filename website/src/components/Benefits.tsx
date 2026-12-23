"use client";
import { useState } from "react";
import { Lines } from "./ui";
import { Apple, Baby, Bike, CalendarDays, Car, Clock, Coffee, Compass, DoorOpen, GraduationCap, HeartHandshake, House, KeyRound, Laptop, MessagesSquare, Palmtree, PartyPopper, PiggyBank, Sparkles, TicketCheck, TrendingUp, UserCheck, UtensilsCrossed, Wallet } from "lucide-react";

const ICONS = [[Palmtree, Clock, House, CalendarDays, Baby, Laptop], [GraduationCap, UserCheck, Compass, KeyRound, Sparkles, MessagesSquare], [Wallet, TrendingUp, PiggyBank, Bike, Car, TicketCheck], [UtensilsCrossed, PartyPopper, Coffee, Apple, DoorOpen, HeartHandshake]];

const B: { t: string; items: [string, string][] }[] = [
  { t: "Freiheit", items: [["30 Tage Urlaub", "Und niemand schaut schief, wenn du sie nimmst."], ["Keine Kernarbeitszeit", "Frühaufsteher und Morgenmuffel arbeiten hier friedlich zusammen."], ["Homeoffice", "Je nach Aufgabe bis zu 100 Prozent."], ["4-Tage-Woche möglich", "Vierzig Stunden, flexibel verteilt, oder weniger."], ["Familie zuerst", "Zeiten, die zu Kita und Schule passen."], ["Laptop", "Dein Büro ist da, wo du bist."]] },
  { t: "Wachsen", items: [["Weiterbildung bezahlt", "Volle Kostenübernahme, dazu Freistellung."], ["Fester Pate", "Jemand, den du alles fragen darfst. Wirklich alles."], ["Coaching", "Petra und Jan nehmen sich Zeit für deinen Weg."], ["Verantwortung", "Eigene Mandate, sobald du willst."], ["KI und Digitales", "Du probierst Neues aus, bevor andere davon lesen."], ["Echtes Feedback", "Regelmäßig, ehrlich, in beide Richtungen."]] },
  { t: "Finanzen", items: [["Faire Bezahlung", "Leistung zählt und zeigt sich auf dem Konto."], ["Erfolgsbeteiligung", "Läuft es gut, hast du etwas davon."], ["Altersvorsorge", "Wir helfen bei der Auswahl. Wir sind ja vom Fach."], ["Firmenwagen oder Jobrad", "Auf Wunsch, je nach Position."], ["Fiat 500e Cabrio", "Als Poolfahrzeug, auch am Wochenende."], ["Jobticket und Parkplatz", "Such dir aus, wie du kommst."]] },
  { t: "Miteinander", items: [["Mittagessen im Team", "Einmal im Monat gemeinsam, ohne Tagesordnung."], ["Feste und Events", "Sommerfest, Weihnachtsfeier, Firmenlauf."], ["Küche und Ruheraum", "Für Suppe, Kaffee oder einen Power-Nap."], ["Obst, Kaffee, Getränke", "Immer da, immer frei."], ["Kurze Wege", "Die Tür zu den Partnern steht offen."], ["Gutes tun", "Wir unterstützen soziale Projekte in der Region."]] },
];

export function Benefits() {
  const [n, setN] = useState(0);
  return (
    <div className="mt-10 lg:mt-10">
      <div role="tablist" aria-label="Vorteile" className="grid grid-cols-2 gap-1 rounded-3xl bg-white/12 p-1.5 sm:grid-cols-4 sm:rounded-full">
        {B.map((b, i) => <button key={b.t} type="button" role="tab" id={`vorteil-${i}`} aria-selected={n === i} aria-controls="vorteile" onClick={() => setN(i)} className={`min-h-12 rounded-full px-4 font-semibold tracking-[-0.01em] transition-colors ${n === i ? "bg-white text-ink" : "text-white hover:bg-white/10"}`}>{b.t}</button>)}
      </div>
      <div id="vorteile" role="tabpanel" aria-labelledby={`vorteil-${n}`}>
      <dl key={n} className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {B[n].items.map(([t, d], i) => {
          const Icon = ICONS[n][i];
          return (
            <div key={t} className="rise group flex gap-4 rounded-3xl bg-white/6 p-5 ring-1 ring-white/10 transition-colors duration-300 hover:bg-white/10 sm:p-6" style={{ "--d": `${i * 55}ms` } as React.CSSProperties}>
              <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-moss-300 transition-[background-color,color,rotate] duration-300 group-hover:-rotate-6 group-hover:bg-red group-hover:text-white"><Icon className="size-5" strokeWidth={1.75} aria-hidden /></span>
              <div><dt className="text-lg leading-tight font-semibold tracking-[-0.015em]">{t}</dt><dd className="mt-1.5 leading-relaxed text-white/70"><Lines>{d}</Lines></dd></div>
            </div>
          );
        })}
      </dl>
      </div>
    </div>
  );
}
