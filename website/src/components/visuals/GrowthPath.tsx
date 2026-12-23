"use client";
import { useState } from "react";
import { TextLink, Amp } from "../ui";
import { AmpG } from "./AmpMark";

type Id = "sie" | "holding" | "gmbh" | "zwei" | "team" | "neu";
type Pos = [x: number, y: number, r: number];

const PHASES: {
  tab: string; title: string; text: string; does: string[]; href: string; link: string;
  nodes: Partial<Record<Id, Pos>>; lines: [Id, Id][]; alt: string;
}[] = [
  {
    tab: "Gründen",
    title: "Einmal richtig aufsetzen.",
    text: "Rechtsform, Gesellschafterstruktur und Ihr eigenes Gehalt entscheiden sich am Anfang. Was hier fehlt, kostet später am meisten.",
    does: ["Rechtsform und Struktur wählen", "Gründungskosten richtig zuordnen", "Finanzamt, ELSTER und Lohnkonto anmelden"],
    href: "/leistungen/gmbh-gruendung", link: "Zur GmbH-Gründung",
    nodes: { sie: [280, 130, 52], gmbh: [280, 310, 62] }, lines: [["sie", "gmbh"]],
    alt: "Sie und Ihre GmbH, direkt verbunden",
  },
  {
    tab: "Wachsen",
    title: "Mehr Mitarbeiter, weniger Papier.",
    text: "Mit jedem neuen Kollegen wachsen Lohn, Belege und Fristen. Wir verbinden Ihr HR-System mit der Lohnabrechnung und Ihre Belege mit der Buchhaltung.",
    does: ["Personio oder HRworks anbinden", "Belege digital verarbeiten", "Zahlen monatlich aktuell halten"],
    href: "/leistungen/lohn-hr", link: "Zu Lohn & HR",
    nodes: { sie: [280, 78, 44], gmbh: [280, 222, 62], team: [280, 372, 0] }, lines: [["sie", "gmbh"]],
    alt: "Sie, Ihre GmbH und ein wachsendes Team",
  },
  {
    tab: "Strukturieren",
    title: "Gewinne arbeiten lassen.",
    text: "Läuft das Geschäft, stellt sich eine neue Frage: Wohin mit dem Gewinn? Eine Holding kann Vermögen vom operativen Risiko trennen und Reinvestitionen erleichtern.",
    does: ["Holding prüfen und aufbauen", "Geschäftsführergehalt festlegen", "Liquidität und Steuern vorausplanen"],
    href: "/leistungen/steuerliche-gestaltung-holding", link: "Zu Gestaltung & Holding",
    nodes: { sie: [280, 62, 40], holding: [280, 192, 58], gmbh: [160, 334, 54], zwei: [400, 334, 54] },
    lines: [["sie", "holding"], ["holding", "gmbh"], ["holding", "zwei"]],
    alt: "Sie halten eine Holding, darunter Ihre GmbH und eine zweite Beteiligung",
  },
  {
    tab: "Übergeben",
    title: "Den richtigen Preis kennen.",
    text: "Verkauf, Nachfolge oder Zukauf: Wir bewerten das Unternehmen und klären die steuerlichen Folgen, bevor verhandelt wird. Jan Börnigen hat das M&A-Geschäft eines Medienkonzerns verantwortet.",
    does: ["Unternehmenswert ermitteln", "Verkauf oder Nachfolge vorbereiten", "Steuerfolgen vor der Entscheidung kennen"],
    href: "/leistungen/unternehmensbewertung-nachfolge", link: "Zu Bewertung & Nachfolge",
    nodes: { sie: [120, 78, 44], holding: [120, 232, 56], gmbh: [280, 350, 58], neu: [440, 232, 56] },
    lines: [["sie", "holding"], ["holding", "gmbh"], ["gmbh", "neu"]],
    alt: "Ihre GmbH geht von der Holding auf einen Nachfolger über",
  },
];

const LABEL: Record<Id, [string, string?]> = {
  sie: ["Sie"], holding: ["Holding"], gmbh: ["Ihre", "GmbH"], zwei: ["Immobilie,", "Beteiligung"], team: [""], neu: ["Käufer,", "Nachfolger"],
};
const IDS: Id[] = ["sie", "holding", "gmbh", "zwei", "neu"];
const TEAM = Array.from({ length: 14 }, (_, i) => [140 + (i % 7) * 46.7, 352 + Math.floor(i / 7) * 46] as const);

export function GrowthPath() {
  const [p, setP] = useState(1);
  const ph = PHASES[p];

  return (
    <div>
      <div role="tablist" aria-label="Unternehmensphase" className="grid grid-cols-2 gap-1 rounded-3xl bg-paper-200 p-1.5 sm:grid-cols-4 sm:rounded-full" onKeyDown={(e) => {
        const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
        if (!d) return;
        const n = (p + d + 4) % 4;
        setP(n);
        document.getElementById(`phase-${n}`)?.focus();
      }}>
        {PHASES.map((x, i) => (
          <button key={x.tab} id={`phase-${i}`} type="button" role="tab" aria-selected={p === i} aria-controls="phase-inhalt" tabIndex={p === i ? 0 : -1} onClick={() => setP(i)}
            className={`min-h-13 rounded-full px-4 text-base font-semibold tracking-[-0.01em] transition-colors duration-200 sm:text-lg ${p === i ? "bg-ink text-white" : "text-ink-700 hover:bg-white/70"}`}>
            {x.tab}
          </button>
        ))}
      </div>

      <div id="phase-inhalt" role="tabpanel" aria-labelledby={`phase-${p}`} className="mt-5 grid overflow-hidden rounded-[2rem] bg-white ring-1 ring-line lg:grid-cols-[1.1fr_1fr]">
        <div className="bg-[radial-gradient(circle_at_50%_40%,#fff_0%,#fff_30%,var(--color-moss-50)_100%)] px-2 py-4 sm:p-8">
          <svg viewBox="0 0 560 440" role="img" aria-label={ph.alt} className="mx-auto w-full max-w-[36rem]">
            <g key={`l${p}`}>
              {ph.lines.map(([a, b], i) => {
                const A = ph.nodes[a]!, B = ph.nodes[b]!;
                return <line key={i} x1={A[0]} y1={A[1]} x2={B[0]} y2={B[1]} pathLength={1} stroke="#1d1b1c" strokeWidth="2" className="draw" style={{ "--d": `${250 + i * 120}ms` } as React.CSSProperties} />;
              })}
              {ph.nodes.team && TEAM.map(([x, y], i) => (
                <circle key={i} cx={x} cy={y} r="15" fill={i < 10 ? "#47602a" : "#a9c287"} className="pop" style={{ "--d": `${300 + i * 45}ms` } as React.CSSProperties} />
              ))}
              {ph.nodes.team && <line x1="280" y1="284" x2="280" y2="332" pathLength={1} stroke="#1d1b1c" strokeWidth="2" className="draw" style={{ "--d": "250ms" } as React.CSSProperties} />}
            </g>
            {IDS.map((id) => {
              const n = ph.nodes[id];
              const [x, y, r] = n ?? [280, 220, 40];
              const dark = id === "holding" || id === "neu" || (id === "gmbh" && !ph.nodes.holding);
              const [l1, l2] = LABEL[id];
              return (
                <g key={id} style={{ transform: `translate(${x}px, ${y}px)`, opacity: n ? 1 : 0, transition: "transform .8s var(--ease-out-expo), opacity .35s" }}>
                  <circle r={r} fill={dark ? "#1d1b1c" : "#fff"} stroke="#1d1b1c" strokeWidth="2" style={{ transition: "r .6s var(--ease-out-expo), fill .4s" }} />
                  <text textAnchor="middle" fontSize="17" fontWeight="600" letterSpacing="-0.3" fill={dark ? "#fff" : "#1d1b1c"} style={{ transition: "fill .4s" }}>
                    <tspan x="0" y={l2 ? -3 : 6}>{l1}</tspan>
                    {l2 && <tspan x="0" y="17">{l2}</tspan>}
                  </text>
                </g>
              );
            })}
            <g key={`a${p}`}>
              {ph.lines.map(([a, b], i) => {
                const A = ph.nodes[a]!, B = ph.nodes[b]!;
                const len = Math.hypot(B[0] - A[0], B[1] - A[1]);
                const t = (A[2] + (len - A[2] - B[2]) / 2) / len;
                return <g key={i} className="pop" style={{ "--d": `${520 + i * 120}ms` } as React.CSSProperties}><AmpG x={A[0] + (B[0] - A[0]) * t} y={A[1] + (B[1] - A[1]) * t} d={30} /></g>;
              })}
            </g>
          </svg>
        </div>
        <div key={p} className="rise flex flex-col justify-center p-6 pb-8 sm:p-12">
          <h3 className="title">{ph.title}</h3>
          <p className="mt-4 text-[1.0625rem] leading-relaxed text-muted">{ph.text}</p>
          <ul className="mt-6 divide-y divide-line border-y border-line">
            {ph.does.map((d) => <li key={d} className="py-3.5 font-medium">{d}</li>)}
          </ul>
          <div className="mt-7"><TextLink href={ph.href}><Amp>{ph.link}</Amp></TextLink></div>
        </div>
      </div>
    </div>
  );
}
