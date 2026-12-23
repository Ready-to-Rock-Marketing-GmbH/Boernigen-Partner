const D = [
  { d: "31.12.2026", t: "Bilanzstichtag", s: "Das Geschäftsjahr endet. Ab jetzt lässt sich kaum noch gestalten." },
  { d: "30.06.2027", t: "Abschluss aufstellen", s: "Gesetzliche Frist für kleine Kapitalgesellschaften." },
  { d: "30.11.2027", t: "Abschluss feststellen", s: "Die Gesellschafter einer kleinen GmbH beschließen." },
  { d: "31.12.2027", t: "Offenlegen", s: "Danach droht ein Ordnungsgeld ab 2.500 €." },
  { d: "29.02.2028", t: "Steuererklärungen", s: "Abgabefrist mit Steuerberater." },
];

export function Deadlines() {
  return (
    <div className="rounded-[2rem] bg-white p-6 ring-1 ring-line sm:p-9">
      <p className="text-lg font-semibold tracking-[-0.015em]">Geschäftsjahr 2026: Das ist jeweils der letzte Tag.</p>
      <ol className="mt-7">
        {D.map((x, i) => (
          <li key={x.d} className="relative grid grid-cols-[1.5rem_1fr] gap-4 pb-7 last:pb-0 sm:grid-cols-[1.5rem_7.5rem_1fr]">
            {i < D.length - 1 && <span className="absolute top-3 bottom-[-0.5rem] left-[0.6875rem] w-0.5 bg-line" />}
            <span className={`relative mt-1 size-6 rounded-full border-[5px] ${i === 0 ? "border-red bg-white" : "border-ink bg-white"}`} />
            <span className="font-semibold tabular-nums sm:pt-0.5">{x.d}</span>
            <span className="col-start-2 sm:col-start-3"><strong className="font-semibold">{x.t}</strong><span className="mt-0.5 block text-[0.95rem] leading-snug text-muted">{x.s}</span></span>
          </li>
        ))}
      </ol>
      <p className="mt-7 rounded-2xl bg-moss-50 px-5 py-4 leading-snug font-medium">Nützlich wird ein Abschluss, wenn er früh kommt. Nicht pünktlich zur Frist.</p>
    </div>
  );
}
