import { AmpMark } from "./AmpMark";

const M = ["Jan", "Feb", "Mär", "Apr", "Mai", "Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Dez"];
const Q = [
  { t: "Abschluss & Bescheide", d: "Wir erstellen den Abschluss früh und prüfen, ob die Bescheide des Finanzamts stimmen." },
  { t: "Erste Hochrechnung", d: "Wohin läuft das Jahr? Passen die Vorauszahlungen noch, oder droht eine Nachzahlung?" },
  { t: "Planung mit Ihnen", d: "Investitionen, Gehalt, neue Mitarbeiter, Struktur: Wir rechnen durch, was Sie vorhaben." },
  { t: "Gestalten vor dem 31.12.", d: "Was bis Silvester entschieden sein muss, liegt im Herbst auf dem Tisch. Nicht danach." },
];

/** Ein Jahr Zusammenarbeit: laufende Zahlen (Punkte) und Planungsgespräche (Signet). */
export function YearBand() {
  return (
    <div>
      <div className="relative" role="img" aria-label="Zeitstrahl: aktuelle Zahlen in jedem Monat, ein Planungsgespräch in jedem Quartal">
        <div className="absolute inset-x-[4.16%] top-6 h-0.5 bg-white/20 sm:top-8" />
        <ol className="grid grid-cols-12">
          {M.map((m, i) => {
            const big = i % 3 === 2;
            return (
              <li key={m} className="flex flex-col items-center">
                <span className="relative flex h-12 items-center justify-center sm:h-16">
                  {big ? <span className="rounded-full bg-white p-0.5"><AmpMark className="size-7 sm:size-13" /></span> : <span className="size-2.5 rounded-full bg-moss-300 sm:size-3.5" />}
                </span>
                <span className={`text-[0.68rem] sm:text-base ${big ? "font-semibold text-white" : "text-white/60"}`}>{m}</span>
              </li>
            );
          })}
        </ol>
      </div>
      <p className="mt-6 flex flex-wrap gap-x-7 gap-y-2 text-sm text-white/70">
        <span className="flex items-center gap-2"><span className="size-2.5 rounded-full bg-moss-300" />Aktuelle Zahlen</span>
        <span className="flex items-center gap-2"><AmpMark className="size-4" />Gemeinsamer Blick nach vorn</span>
      </p>
      <ol className="m-swipe mt-10 grid gap-4 md:grid-cols-4">
        {Q.map((q, i) => (
          <li key={q.t} className="rounded-3xl bg-white/[0.07] p-6 lg:p-7">
            <p className="font-medium text-moss-300">{i + 1}. Quartal</p>
            <h3 className="mt-2 text-xl leading-snug font-semibold tracking-[-0.02em] text-white">{q.t}</h3>
            <p className="mt-3 leading-relaxed text-white/70">{q.d}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
