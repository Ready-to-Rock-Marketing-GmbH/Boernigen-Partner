import Link from "next/link";
import { ArrowLeftRight, ArrowUpRight, ChartLine, FileCheck2, Network, ReceiptText, Scale, Sprout, Users, type LucideIcon } from "lucide-react";
import { LEISTUNGEN_GROUPS, LEISTUNGEN_NAV } from "@/lib/nav";
import { ERSTGESPRAECH } from "@/lib/site";
import { Amp } from "./ui";
import { Reveal } from "./Reveal";

export const SERVICE_ICON: Record<string, LucideIcon> = {
  "/leistungen/finanzbuchhaltung": ReceiptText,
  "/leistungen/lohn-hr": Users,
  "/leistungen/jahresabschluss-steuererklaerung": FileCheck2,
  "/leistungen/steuerliche-gestaltung-holding": Network,
  "/leistungen/cfo-service": ChartLine,
  "/leistungen/gmbh-gruendung": Sprout,
  "/leistungen/unternehmensbewertung-nachfolge": Scale,
  "/steuerberater-wechseln": ArrowLeftRight,
};

/** Alle Leistungen auf einen Blick, sortiert nach Anlass statt als lange Liste. */
export function ServiceMap() {
  return (
    <div className="mt-10 grid gap-4 lg:mt-10 lg:grid-cols-3 lg:gap-5">
      {LEISTUNGEN_GROUPS.map((g, k) => (
        <Reveal as="section" key={g.t} delay={k * 110} className="flex flex-col rounded-[2rem] bg-paper p-3 sm:p-4">
          <header className="px-3 pt-4 pb-5 sm:px-4 sm:pt-5">
            <h3 className="title">{g.t}</h3>
            <p className="mt-1 text-muted">{g.d}</p>
          </header>
          <ul className="flex flex-1 flex-col gap-2">
            {g.items.map((href) => {
              const n = LEISTUNGEN_NAV.find((x) => x.href === href)!;
              const Icon = SERVICE_ICON[href];
              return (
                <li key={href}>
                  <Link href={href} className="card-link group flex items-center gap-4 rounded-3xl bg-white p-4 ring-1 ring-line sm:p-5">
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-paper text-ink transition-colors duration-200 group-hover:bg-red group-hover:text-white"><Icon className="size-5.5" strokeWidth={1.75} aria-hidden /></span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-lg leading-tight font-semibold tracking-[-0.02em] sm:text-xl"><Amp>{n.t}</Amp></span>
                      <span className="mt-1 block leading-snug text-muted">{n.d}</span>
                    </span>
                    <ArrowUpRight className="size-5 shrink-0 text-ink/35 transition-[color,transform] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-red" aria-hidden />
                  </Link>
                </li>
              );
            })}
            {k === 1 && (
              <li className="flex flex-1">
                <Link href={ERSTGESPRAECH} className="card-link group flex flex-1 flex-col justify-between gap-6 rounded-3xl bg-ink p-5 text-white sm:p-6">
                  <span className="text-lg leading-snug font-semibold tracking-[-0.02em] sm:text-xl">Nicht sicher, was Sie brauchen?<br />Das klären wir in 20 Minuten.</span>
                  <span className="flex items-center gap-2 font-semibold text-white">Erstgespräch anfragen <ArrowUpRight className="size-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden /></span>
                </Link>
              </li>
            )}
          </ul>
        </Reveal>
      ))}
    </div>
  );
}
