"use client";
import { useState } from "react";

const B: { t: string; items: [string, string][] }[] = [
  { t: "Freiheit", items: [["30 Tage Urlaub", "Und niemand schaut schief, wenn du sie nimmst."], ["Keine Kernarbeitszeit", "Frühaufsteher und Morgenmuffel arbeiten hier friedlich zusammen."], ["Homeoffice", "Je nach Aufgabe bis zu 100 Prozent."], ["4-Tage-Woche möglich", "Vierzig Stunden, flexibel verteilt, oder weniger."], ["Familie zuerst", "Zeiten, die zu Kita und Schule passen."], ["Laptop", "Dein Büro ist da, wo du bist."]] },
  { t: "Wachsen", items: [["Weiterbildung bezahlt", "Volle Kostenübernahme, dazu Freistellung."], ["Fester Pate", "Jemand, den du alles fragen darfst. Wirklich alles."], ["Coaching", "Petra und Jan nehmen sich Zeit für deinen Weg."], ["Verantwortung", "Eigene Mandate, sobald du willst."], ["KI und Digitales", "Du probierst Neues aus, bevor andere davon lesen."], ["Echtes Feedback", "Regelmäßig, ehrlich, in beide Richtungen."]] },
  { t: "Finanzen", items: [["Faire Bezahlung", "Leistung zählt und zeigt sich auf dem Konto."], ["Erfolgsbeteiligung", "Läuft es gut, hast du etwas davon."], ["Altersvorsorge", "Wir helfen bei der Auswahl. Wir sind ja vom Fach."], ["Firmenwagen oder Jobrad", "Auf Wunsch, je nach Position."], ["Fiat 500e Cabrio", "Als Poolfahrzeug, auch am Wochenende."], ["Jobticket und Parkplatz", "Such dir aus, wie du kommst."]] },
  { t: "Miteinander", items: [["Mittagessen im Team", "Einmal im Monat gemeinsam, ohne Tagesordnung."], ["Feste und Events", "Sommerfest, Weihnachtsfeier, Firmenlauf."], ["Küche und Ruheraum", "Für Suppe, Kaffee oder einen Power-Nap."], ["Obst, Kaffee, Getränke", "Immer da, immer frei."], ["Kurze Wege", "Die Tür zu den Partnern steht offen."], ["Gutes tun", "Wir unterstützen soziale Projekte in der Region."]] },
];

export function Benefits() {
  const [n, setN] = useState(0);
  return (
    <div className="mt-10 lg:mt-14">
      <div role="tablist" aria-label="Vorteile" className="grid grid-cols-2 gap-1 rounded-3xl bg-white/12 p-1.5 sm:grid-cols-4 sm:rounded-full">
        {B.map((b, i) => <button key={b.t} type="button" role="tab" id={`vorteil-${i}`} aria-selected={n === i} aria-controls="vorteile" onClick={() => setN(i)} className={`min-h-13 rounded-full px-4 text-lg font-semibold tracking-[-0.01em] transition-colors ${n === i ? "bg-white text-ink" : "text-white hover:bg-white/10"}`}>{b.t}</button>)}
      </div>
      <div id="vorteile" role="tabpanel" aria-labelledby={`vorteil-${n}`}>
      <dl key={n} className="mt-8 grid gap-x-12 sm:grid-cols-2 lg:grid-cols-3">
        {B[n].items.map(([t, d], i) => <div key={t} className="rise border-b border-white/15 py-7" style={{ "--d": `${i * 45}ms` } as React.CSSProperties}><dt className="title">{t}</dt><dd className="mt-2 text-lg leading-relaxed text-white/70">{d}</dd></div>)}
      </dl>
      </div>
    </div>
  );
}
