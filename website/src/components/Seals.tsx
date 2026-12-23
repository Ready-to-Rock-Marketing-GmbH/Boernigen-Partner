import Image from "next/image";
import d19 from "@/assets/siegel/datev-2019.png"; import d20 from "@/assets/siegel/datev-2020.png"; import d21 from "@/assets/siegel/datev-2021.png";
import d22 from "@/assets/siegel/datev-2022.png"; import d23 from "@/assets/siegel/datev-2023.png";
import exzag from "@/assets/siegel/exzag-2026.png";

export const EXZAG = exzag;

/** Nachweise auf einen Blick: fünf DATEV-Labels, Arbeitgebersiegel, HR-Partnerschaften. */
export function Seals() {
  return (
    <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1.1fr] lg:items-center">
      <div className="flex flex-col gap-3 sm:col-span-2 lg:col-span-1">
        <div className="flex gap-1.5 sm:gap-2.5">
          {[d19, d20, d21, d22, d23].map((d, i) => <Image key={i} src={d} alt={`DATEV-Label Digitale Kanzlei ${2019 + i}`} sizes="80px" className="w-[17%] max-w-19" />)}
        </div>
        <p className="leading-snug"><strong className="font-semibold">DATEV Digitale Kanzlei.</strong> <span className="text-muted">Fünf Jahre in Folge.</span></p>
      </div>
      <div className="flex items-center gap-4">
        <Image src={exzag} alt="Siegel Exzellenter Arbeitgeber 2026" sizes="80px" className="w-15 shrink-0" />
        <p className="leading-snug"><strong className="block font-semibold">Exzellenter Arbeitgeber 2026</strong><span className="text-muted">Gute Beratung braucht gute Leute.</span></p>
      </div>
      <dl className="divide-y divide-line border-y border-line">
        {[["Personio", "Expert Partner"], ["HRworks", "Partner"], ["DATEV", "SmartExpert"]].map(([a, b]) => (
          <div key={a} className="flex justify-between gap-4 py-2.5"><dt className="font-semibold">{a}</dt><dd className="text-muted">{b}</dd></div>
        ))}
      </dl>
    </div>
  );
}
