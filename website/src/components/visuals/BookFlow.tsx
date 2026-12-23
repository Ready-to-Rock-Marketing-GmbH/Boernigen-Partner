import { AmpG } from "./AmpMark";

const SRC = [["Bankkonto", 70], ["Rechnungen", 210], ["Belege per App", 350], ["Shop, Kasse", 490]] as const;
const BARS = [34, 42, 38, 50, 47, 58, 62, 71];

/** Belegfluss: vier Quellen laufen im Signet zusammen und kommen als aktuelle Zahlen wieder heraus. */
export function BookFlow() {
  return (
    <div className="rounded-[2rem] bg-white p-3 ring-1 ring-line sm:p-8">
      <svg viewBox="0 0 560 500" className="w-full" role="img" aria-label="Bankdaten, Rechnungen, Belege und Vorsysteme fließen automatisch in die Buchhaltung und werden zu aktuellen Monatszahlen">
        {SRC.map(([, x], i) => {
          const d = `M${x} 74 C${x} 160 280 110 280 200`;
          return (
            <g key={x}>
              <path d={d} fill="none" stroke="#e6e1db" strokeWidth="2.5" />
              <circle r="5.5" fill="#e31536" style={{ offsetPath: `path("${d}")`, animation: `travel 2.6s ${i * 0.62}s cubic-bezier(.5,0,.6,1) infinite backwards` }} />
            </g>
          );
        })}
        <path d="M280 200 V300" stroke="#1d1b1c" strokeWidth="2.5" />
        {SRC.map(([t, x]) => (
          <g key={t} transform={`translate(${x} 44)`}>
            <rect x="-64" y="-28" width="128" height="58" rx="29" fill="#f7f5f2" />
            <text textAnchor="middle" y="6.5" fontSize="15.5" fontWeight="600" letterSpacing="-0.3" fill="#1d1b1c">{t}</text>
          </g>
        ))}
        <AmpG x={280} y={212} d={78} />
        <g transform="translate(60 292)">
          <rect width="440" height="196" rx="26" fill="#1d1b1c" />
          <text x="28" y="42" fontSize="18" fontWeight="600" letterSpacing="-0.3" fill="#fff">Ihre Zahlen, laufend aktuell</text>
          {BARS.map((h, i) => <rect key={i} x={28 + i * 49} y={168 - h * 1.35} width="37" height={h * 1.35} rx="7" fill={i === 7 ? "#e31536" : "#a9c287"} opacity={i === 7 ? 1 : 0.45 + i * 0.07} />)}
        </g>
      </svg>
      <p className="px-3 pb-2 text-sm text-muted">Schematische Darstellung.</p>
    </div>
  );
}
