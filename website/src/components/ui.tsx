import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { ERSTGESPRAECH } from "@/lib/site";
import { Reveal } from "./Reveal";

export function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[74rem] px-5 sm:px-8 ${className}`}>{children}</div>;
}

/** Setzt jedes „&“ in einem Text als rotes Logo-Zeichen. */
export function Amp({ children }: { children: string }) {
  return children.split("&").flatMap((part, i) => (i ? [<span key={i} className="amp">&amp;</span>, part.replace(/^ /, "\u00a0")] : [part]));
}

const styles = {
  red: "bg-red text-white hover:bg-red-600",
  ink: "bg-ink text-white hover:bg-ink-700",
  light: "bg-white text-ink hover:bg-paper-200",
  ghost: "text-ink ring-1 ring-inset ring-ink/20 hover:ring-ink/60",
  ghostLight: "text-white ring-1 ring-inset ring-white/30 hover:ring-white",
};

export function Button({
  href = ERSTGESPRAECH,
  children = "Kostenloses Erstgespräch",
  variant = "red",
  className = "",
  arrow = true,
}: {
  href?: string;
  children?: React.ReactNode;
  variant?: keyof typeof styles;
  className?: string;
  arrow?: boolean;
}) {
  const cls = `group inline-flex min-h-13 items-center justify-center gap-3 rounded-full px-7 whitespace-nowrap py-3.5 text-base font-semibold tracking-[-0.01em] transition-[background-color,box-shadow,color] duration-200 ${styles[variant]} ${className}`;
  const inner = (
    <>
      {children}
      {arrow && <ArrowRight className="size-4.5 shrink-0 transition-transform duration-300 ease-out-expo group-hover:translate-x-1" aria-hidden />}
    </>
  );
  return /^(https?:|tel:|mailto:|#)/.test(href) ? (
    <a href={href} className={cls} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{inner}</a>
  ) : (
    <Link href={href} className={cls}>{inner}</Link>
  );
}

export function TextLink({ href, children, light }: { href: string; children: React.ReactNode; light?: boolean }) {
  return (
    <Link href={href} className={`group inline-flex items-center gap-2 font-semibold underline decoration-red decoration-2 underline-offset-[6px] ${light ? "text-white" : "text-ink"}`}>
      <span>{children}</span>
      <ArrowRight className="size-4 text-red transition-transform duration-300 ease-out-expo group-hover:translate-x-1" aria-hidden />
    </Link>
  );
}

/** Abschnittskopf: Überschrift links, Erklärung rechts daneben. */
/** Kurze Texte: Jeder Satz beginnt in einer neuen Zeile, die Zeilen selbst brechen ausgewogen um. */
export function Lines({ children }: { children: string }) {
  const parts = children.split(/(?<=[.?!])\s+(?=[A-ZÄÖÜ„])/);
  return parts.length > 1 && parts.length < 4 ? <>{parts.map((t) => <span key={t} className="block text-balance">{t}</span>)}</> : <>{children}</>;
}

export function Head({ title, sub, light, center, className = "" }: { title: string; sub?: React.ReactNode; light?: boolean; center?: boolean; className?: string }) {
  return (
    <Reveal className={`${center ? "mx-auto max-w-3xl text-center" : "grid gap-5 lg:grid-cols-[1.35fr_1fr] lg:items-end lg:gap-16"} ${className}`}>
      <h2 className={`headline ${light ? "text-white" : "text-ink"}`}><Amp>{title}</Amp></h2>
      {sub && <p className={`lede max-w-xl ${center ? "mx-auto mt-5" : ""} ${light ? "text-white/70" : "text-muted"}`}>{typeof sub === "string" ? <Lines>{sub}</Lines> : sub}</p>}
    </Reveal>
  );
}

export function Section({ children, className = "", tone = "white", id }: { children: React.ReactNode; className?: string; tone?: "white" | "paper" | "ink" | "moss"; id?: string }) {
  const bg = { white: "", paper: "bg-paper", ink: "bg-ink text-white deko", moss: "bg-moss-50" }[tone];
  return (
    <section id={id} className={`py-14 sm:py-20 lg:py-24 ${bg} ${className}`}>
      <Container>{children}</Container>
    </section>
  );
}

export function CheckList({ items, light, className = "" }: { items: string[]; light?: boolean; className?: string }) {
  return (
    <ul className={`space-y-3.5 ${className}`}>
      {items.map((t) => (
        <li key={t} className={`flex gap-3 text-[1.0625rem] leading-snug ${light ? "text-white/90" : "text-ink"}`}>
          <Check className="mt-0.5 size-5 shrink-0 text-red" strokeWidth={2.5} aria-hidden />
          {t}
        </li>
      ))}
    </ul>
  );
}

export function JsonLd({ data }: { data: object | object[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
