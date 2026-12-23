import Image from "next/image";
import { JAN, PETRA } from "@/lib/team";
import { AmpMark } from "./visuals/AmpMark";

const P = [
  { src: PETRA, name: "Petra Börnigen", role: "Dipl.-Kffr., Steuerberaterin", cls: "mt-10 sm:mt-16" },
  { src: JAN, name: "Jan Börnigen", role: "Dipl.-Kfm., Steuerberater", cls: "" },
];
const RING = { paper: "ring-paper", white: "ring-white", ink: "ring-ink", moss: "ring-moss-50" };

/** Die beiden Partner, verbunden durch das „&“ aus dem Logo. Das Signet sitzt zwischen den Bildern, nie auf einem Gesicht. */
export function PartnerDuo({ tone = "paper", priority, className = "" }: { tone?: keyof typeof RING; priority?: boolean; className?: string }) {
  return (
    <div className={`relative grid grid-cols-2 gap-3 sm:gap-5 ${className}`}>
      {P.map((p, k) => (
        <figure key={p.name} className={p.cls}>
          <div className="relative">
            <Image src={p.src} alt={`${p.name}, ${p.role.split(", ")[1]}`} sizes="(min-width: 1024px) 15rem, 44vw" preload={priority} fetchPriority={priority ? "high" : undefined} placeholder="blur" className="aspect-[4/5] w-full rounded-[1.75rem] object-cover object-[50%_12%] sm:rounded-[2.25rem]" />
            {k === 0 && <AmpMark className={`schweben absolute top-0 -right-1.5 z-10 size-14 translate-x-1/2 -translate-y-1/3 rounded-full ring-[6px] sm:-right-2.5 sm:size-20 ${RING[tone]}`} />}
          </div>
          <figcaption className="mt-3 leading-snug sm:mt-4">
            <strong className="block font-semibold tracking-[-0.01em] sm:text-lg">{p.name}</strong>
            <span className={`text-sm sm:text-base ${tone === "ink" ? "text-white/65" : "text-muted"}`}>{p.role}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
