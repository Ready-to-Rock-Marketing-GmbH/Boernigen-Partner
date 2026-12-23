import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { crumbsLd } from "@/lib/seo";
import { Amp, Container, JsonLd } from "./ui";

export function Crumbs({ items, light }: { items: [string, string][]; light?: boolean }) {
  return (
    <nav aria-label="Brotkrümel" className={`text-sm ${light ? "text-white/60" : "text-muted"}`}>
      <JsonLd data={crumbsLd(items)} />
      <ol className="flex flex-wrap items-center gap-1.5">
        <li><Link href="/" className="hover:underline">Start</Link></li>
        {items.map(([t, h], i) => (
          <li key={h} className="flex items-center gap-1.5">
            <ChevronRight className="size-3.5" aria-hidden />
            {i === items.length - 1 ? <span aria-current="page">{t}</span> : <Link href={h} className="hover:underline">{t}</Link>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageHead({ crumbs, h1, lead, children, aside }: { crumbs: [string, string][]; h1: string; lead: string; children?: React.ReactNode; aside?: React.ReactNode }) {
  return (
    <section className="bg-paper pt-7 pb-16 sm:pb-24">
      <Container>
        <Crumbs items={crumbs} />
        <div className={`mt-10 sm:mt-16 ${aside ? "grid gap-12 lg:grid-cols-[1.25fr_1fr] lg:items-center lg:gap-16" : ""}`}>
          <div>
            <h1 className={`${/[^\s]{17,}/.test(h1) ? "headline sm:text-6xl!" : "display-2"} rise max-w-5xl`}><Amp>{h1}</Amp></h1>
            <p className="lede rise mt-6 max-w-2xl text-ink-700" style={{ "--d": "90ms" } as React.CSSProperties}>{lead}</p>
            {children && <div className="rise mt-9" style={{ "--d": "160ms" } as React.CSSProperties}>{children}</div>}
          </div>
          {aside}
        </div>
      </Container>
    </section>
  );
}
