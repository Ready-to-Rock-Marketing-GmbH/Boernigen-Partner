import "@fontsource/bebas-neue/latin-400.css";

// Greift die Wortwolke der bisherigen Website auf: dieselben Begriffe, als ruhiges Laufband.
const WORDS = ["Digital", "Liquiditätsplanung", "Schnell", "Problemlöser", "Controlling", "Zuverlässig", "Partner", "Lohnabrechnung", "Innovativ", "Jahresabschluss", "Effizient", "Unternehmensbewertung", "Nachhaltig", "Planer"];
const TONE = ["text-moss", "text-moss-300", "text-ink"];

export function Wortband({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`overflow-hidden py-6 select-none sm:py-8 ${className}`} style={{ maskImage: "linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)" }}>
      <div className="flex w-max motion-safe:animate-marquee" style={{ animationDuration: "90s" }}>
        {[0, 1].map((k) => (
          <ul key={k} className="flex items-baseline gap-8 pr-8 sm:gap-12 sm:pr-12" style={{ fontFamily: '"Bebas Neue", sans-serif' }}>
            {WORDS.map((w, i) => <li key={w} className={`${TONE[i % 3]} ${i % 4 === 1 ? "text-5xl sm:text-7xl" : "text-3xl sm:text-5xl"} leading-none tracking-wide whitespace-nowrap uppercase`}>{w}</li>)}
          </ul>
        ))}
      </div>
    </div>
  );
}
