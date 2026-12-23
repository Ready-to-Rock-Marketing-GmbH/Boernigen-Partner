import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock, MapPin } from "lucide-react";
import type { Job } from "@/lib/jobs";
import { Lines } from "./ui";

/** Stelle als Bildkarte: Foto liegt abgedunkelt dahinter, Text und Knöpfe stehen nie auf einem Gesicht. */
export function JobCard({ job, src, pos = "50% 30%" }: { job: Job; src: StaticImageData; pos?: string }) {
  return (
    <article className="group relative isolate flex h-full flex-col overflow-hidden rounded-[2rem] bg-ink text-white">
      <Image src={src} alt="" fill sizes="(min-width: 1024px) 72rem, 100vw" placeholder="blur" className="-z-20 object-cover opacity-45 transition-[opacity,scale] duration-1000 ease-out-expo group-hover:scale-105 group-hover:opacity-30" style={{ objectPosition: pos }} />
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/85 to-ink/40 lg:bg-linear-to-r lg:via-ink/80 lg:to-ink/25" />
      <div className="flex flex-1 flex-col gap-6 p-6 sm:p-8 lg:flex-row lg:items-end lg:justify-between lg:p-10">
        <div className="min-w-0 max-w-2xl">
        <span className="inline-flex items-center gap-2 self-start rounded-full bg-moss-300/15 px-3 py-1 text-sm font-semibold text-moss-300 ring-1 ring-moss-300/30">
          <span className="relative flex size-2"><span className="absolute inset-0 rounded-full bg-moss-300 motion-safe:animate-ping" /><span className="relative size-2 rounded-full bg-moss-300" /></span>
          Jetzt offen
        </span>
        <h3 className="mt-10 text-2xl leading-tight font-semibold tracking-[-0.025em] sm:mt-14 sm:text-3xl">{job.short} <span className="whitespace-nowrap text-white/60">(m/w/d)</span></h3>
        <p className="mt-3 text-lg leading-relaxed text-white/75"><Lines>{job.hook}</Lines></p>
        <ul className="mt-5 flex flex-wrap gap-2 text-sm">
          <li className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 backdrop-blur-sm"><Clock className="size-3.5" aria-hidden />{job.facts.umfang}</li>
          <li className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 backdrop-blur-sm"><MapPin className="size-3.5" aria-hidden />{job.facts.ort}</li>
        </ul>
        </div>
        <div className="flex shrink-0 flex-wrap gap-2.5">
          <Link href={`/karriere/${job.slug}#bewerben`} aria-label={`Jetzt bewerben: ${job.short}`} className="inline-flex min-h-12 items-center rounded-full bg-white px-5 font-semibold text-ink transition-colors hover:bg-red hover:text-white">Jetzt bewerben</Link>
          <Link href={`/karriere/${job.slug}`} aria-label={`Mehr erfahren: ${job.short}`} className="inline-flex min-h-12 items-center gap-2 rounded-full px-5 font-semibold ring-1 ring-white/40 transition-colors ring-inset hover:bg-white/10">Mehr erfahren <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-45" aria-hidden /></Link>
        </div>
      </div>
    </article>
  );
}
