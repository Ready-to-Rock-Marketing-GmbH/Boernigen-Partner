/** Ablauf als Zeitachse: Nummern und Linie füllen sich beim Scrollen nacheinander. */
export function Schritte({ items }: { items: { t: string; d: string }[] }) {
  return (
    <ol className="mt-10 grid gap-x-5 md:grid-flow-col md:auto-cols-fr">
      {items.map((s, i) => (
        <li key={s.t} className="schritt relative flex gap-5 pb-8 last:pb-0 md:block md:pb-0">
          <div className="relative flex flex-col items-center md:flex-row">
            <p className="nr relative z-10 flex size-12 shrink-0 items-center justify-center rounded-full bg-red text-lg font-semibold text-white">{i + 1}</p>
            {i < items.length - 1 && <span className="relative mt-2 w-0.5 flex-1 overflow-hidden rounded-full bg-moss/15 md:mt-0 md:ml-3 md:h-0.5 md:w-auto"><i className="linie absolute inset-0 origin-top bg-red md:origin-left" /></span>}
          </div>
          <div className="min-w-0 pt-1.5 md:pt-5 md:pr-4"><h3 className="text-xl font-semibold tracking-[-0.02em]">{s.t}</h3><p className="mt-2 leading-relaxed text-muted">{s.d}</p></div>
        </li>
      ))}
    </ol>
  );
}
