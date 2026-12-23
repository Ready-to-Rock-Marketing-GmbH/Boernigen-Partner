import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { KANZLEI, STANDORTE } from "@/lib/site";

export function Standorte() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {STANDORTE.map((s) => (
        <address key={s.slug} className="flex flex-col rounded-[2rem] bg-paper p-7 not-italic sm:p-10">
          <MapPin className="size-8 text-red" aria-hidden />
          <h3 className="title mt-6">Büro {s.ort}</h3>
          <p className="mt-3 text-lg leading-relaxed text-ink-700">{s.strasse}<br />{s.plz} {s.ort}<br /><a href={KANZLEI.telefonHref} className="whitespace-nowrap underline decoration-ink/25 underline-offset-4">{KANZLEI.telefon}</a></p>
          <p className="mt-7 flex flex-wrap gap-x-7 gap-y-3 font-semibold">
            <Link href={`/standorte/${s.slug}`} className="underline decoration-red decoration-2 underline-offset-[6px]">Zum Standort</Link>
            <a href={s.maps} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5">Route planen <ArrowUpRight className="size-4 text-red" aria-hidden /></a>
          </p>
        </address>
      ))}
    </div>
  );
}
