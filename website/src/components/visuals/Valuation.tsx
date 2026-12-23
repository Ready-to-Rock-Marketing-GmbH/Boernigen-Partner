const R = [
  { t: "Ertragswert", s: "Was verdient das Unternehmen künftig?", a: 38, b: 76 },
  { t: "Multiplikatoren", s: "Was zahlen andere für ähnliche Firmen?", a: 46, b: 90 },
  { t: "DCF-Verfahren", s: "Wie viel Geld fließt wirklich zurück?", a: 42, b: 82 },
  { t: "Substanzwert", s: "Was wäre das Vermögen einzeln wert?", a: 12, b: 34 },
];

/** Bewertungsspannen verschiedener Verfahren; grün: Bereich, in dem sich die Ertragsverfahren überschneiden. */
export function Valuation() {
  return (
    <div className="rounded-[2rem] bg-white p-6 ring-1 ring-line sm:p-9">
      <p className="text-lg font-semibold tracking-[-0.015em]">Ein Unternehmen, vier Verfahren</p>
      <div className="relative mt-7">
        <ul className="relative space-y-5">
          {R.map((r) => (
            <li key={r.t}>
              <p className="leading-snug"><span className="font-semibold">{r.t}.</span> <span className="text-muted">{r.s}</span></p>
              <div className="relative mt-2.5 h-11 overflow-hidden rounded-xl bg-paper"><div className="absolute inset-y-0 bg-moss-300/50" style={{ left: "46%", width: "30%" }} /><div className={`absolute inset-y-3 rounded-full ${r.a < 30 ? "bg-ink/30" : "bg-ink"}`} style={{ left: `${r.a}%`, width: `${r.b - r.a}%` }} /></div>
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-3 flex justify-between text-sm text-muted"><span>niedriger Wert</span><span>hoher Wert</span></div>
      <p className="mt-6 flex gap-3 rounded-2xl bg-moss-50 px-5 py-4 leading-snug font-medium">Grün ist der Bereich, in dem ernsthafte Verhandlungen stattfinden.</p>
      <p className="mt-4 text-sm text-muted">Schematisches Beispiel.</p>
    </div>
  );
}
