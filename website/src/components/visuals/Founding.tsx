const S = [
  ["Modell und Struktur", "GmbH, UG oder gleich mit Holding? Wir rechnen die Varianten durch.", "Sie & wir"],
  ["Gesellschaftsvertrag", "Wir liefern den steuerlichen Blick, Notar oder Anwalt den rechtlichen.", "Notar & wir"],
  ["Notar, Konto, Stammkapital", "Mindestens 12.500 € müssen vor der Anmeldung eingezahlt sein.", "Sie & Notar"],
  ["Handelsregister", "Mit der Eintragung entsteht Ihre GmbH.", "Notar"],
  ["Finanzamt und Gewerbe", "Fragebogen über ELSTER innerhalb eines Monats, dazu die Eröffnungsbilanz.", "Wir"],
  ["Erste Buchung, erster Lohn", "Digitale Buchhaltung und Lohnkonto stehen, bevor der erste Beleg kommt.", "Wir"],
];
export function Founding() {
  return (
    <ol className="rounded-[2rem] bg-white p-6 ring-1 ring-line sm:p-9">
      {S.map(([t, d, w], i) => (
        <li key={t} className="schritt relative grid grid-cols-[2.75rem_1fr] gap-4 pb-8 last:pb-0">
          {i < S.length - 1 && <span className="absolute top-11 bottom-0 left-[1.3125rem] w-0.5 overflow-hidden bg-line"><i className="linie absolute inset-0 origin-top bg-red" /></span>}
          <span className={`nr relative z-10 flex size-11 items-center justify-center rounded-full text-lg font-semibold bg-red text-white`}>{i + 1}</span>
          <div className="pt-1.5">
            <h3 className="text-lg leading-snug font-semibold tracking-[-0.015em]">{t}</h3>
            <p className="mt-1 leading-relaxed text-muted">{d}</p>
            <p className="mt-2 text-sm font-semibold text-moss">Wer macht’s: {w}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
