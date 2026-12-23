import { LOGO_AMP } from "@/lib/logo-path";

/** Das runde „&“-Signet. Als <svg> frei skalierbar oder als <g> in größeren Grafiken (AmpG). */
export function AmpMark({ className = "", color = "#e31536" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="219 17 93 93" className={className} aria-hidden>
      <path d={LOGO_AMP} fill={color} />
    </svg>
  );
}

/** Signet mit Mittelpunkt (x, y) und Durchmesser d innerhalb eines SVG. */
export function AmpG({ x, y, d, bg = "#fff" }: { x: number; y: number; d: number; bg?: string }) {
  const s = d / 86;
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={d / 2 - 0.5} fill={bg} />
      <path d={LOGO_AMP} fill="#e31536" transform={`scale(${s}) translate(-264.5 -63)`} />
    </g>
  );
}
