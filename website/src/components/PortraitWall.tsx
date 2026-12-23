import Image from "next/image";
import { TEAM } from "@/lib/team";

/** Zwei gegenläufige Portraitreihen. Köpfe bleiben immer vollständig im Bild. */
export function PortraitWall() {
  const half = Math.ceil(TEAM.length / 2);
  const rows = [TEAM.slice(0, half), TEAM.slice(half)];
  return (
    <div className="space-y-3 overflow-hidden sm:space-y-5" aria-label="Portraits aus dem Team" role="img">
      {rows.map((r, k) => (
        <div key={k} className={`flex w-max gap-3 pr-3 motion-safe:animate-marquee hover:[animation-play-state:paused] sm:gap-5 sm:pr-5 ${k ? "[animation-direction:reverse]" : ""}`}>
          {[...r, ...r].map((src, i) => <Image key={i} src={src} alt="" sizes="(min-width: 640px) 160px, 112px" loading={k === 0 && i < 4 ? "eager" : "lazy"} fetchPriority={k === 0 && i < 4 ? "high" : "low"} className="aspect-[4/5] w-28 rounded-2xl object-cover object-[50%_12%] sm:w-40" />)}
        </div>
      ))}
    </div>
  );
}
