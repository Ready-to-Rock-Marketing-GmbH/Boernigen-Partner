import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, CalendarCheck, ClipboardList, Clock, Gift, MapPin, Sparkles, Wallet, type LucideIcon } from "lucide-react";
import buero from "@/assets/fotos/buero.jpg";
import stehpult from "@/assets/fotos/stehpult.jpg";
import { ApplicationForm } from "@/components/ApplicationForm";
import { Crumbs } from "@/components/PageHead";
import { Reveal } from "@/components/Reveal";
import { Button, CheckList, Container, Head, JsonLd, Lines, Section } from "@/components/ui";
import { JOBS, job } from "@/lib/jobs";
import { meta } from "@/lib/seo";
import { KANZLEI, SITE_URL, STANDORTE } from "@/lib/site";
import { TEAM } from "@/lib/team";

// Hinter dem Text nur Fotos ohne Gesichter
const FOTOS = [[buero, "50% 50%"], [stehpult, "60% 40%"]] as const;

export const dynamicParams = false;
export const generateStaticParams = () => JOBS.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: PageProps<"/karriere/[slug]">): Promise<Metadata> {
  const j = job((await params).slug);
  return j ? meta({ ...j.seo, path: `/karriere/${j.slug}`, og: "karriere" }) : {};
}

export default async function Page({ params }: PageProps<"/karriere/[slug]">) {
  const j = job((await params).slug);
  if (!j) notFound();
  const li = (t: string, l: string[]) => `<h3>${t}</h3><ul>${l.map((x) => `<li>${x}</li>`).join("")}</ul>`;
  const offset = JOBS.indexOf(j) * 3;
  const [foto, pos] = FOTOS[JOBS.indexOf(j) % FOTOS.length];
  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "JobPosting",
        title: j.title.replace(" (m/w/d)", ""),
        description: `<p>${j.hook}</p>${li("Deine Aufgaben", j.tasks)}${li("Das bringst du mit", j.profile)}${li("Das bekommst du", j.offer)}`,
        datePosted: j.posted,
        employmentType: j.employmentType,
        directApply: true,
        hiringOrganization: { "@type": "Organization", name: KANZLEI.firma, sameAs: SITE_URL, logo: `${SITE_URL}/logo.svg` },
        jobLocation: STANDORTE.map((s) => ({ "@type": "Place", address: { "@type": "PostalAddress", streetAddress: s.strasse, postalCode: s.plz, addressLocality: s.ort, addressRegion: "Bayern", addressCountry: "DE" } })),
        ...(j.salary ? { baseSalary: { "@type": "MonetaryAmount", currency: "EUR", value: { "@type": "QuantitativeValue", value: j.salary.min, unitText: j.salary.unit } } } : {}),
      }} />
      <section className="bg-paper pt-5 pb-10 sm:pt-7 sm:pb-14">
        <Container>
          <Crumbs items={[["Karriere", "/karriere"], [j.short, `/karriere/${j.slug}`]]} />
          <div className="relative isolate mt-6 overflow-hidden rounded-[2rem] bg-ink text-white lg:rounded-[2.5rem]">
            <Image src={foto} alt="" fill preload sizes="(min-width: 1024px) 72rem, 100vw" placeholder="blur" className="-z-20 object-cover opacity-40 lg:right-0! lg:left-auto! lg:w-[55%]! lg:opacity-60" style={{ objectPosition: pos }} />
            <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/85 to-ink/40 lg:bg-linear-to-r lg:from-ink lg:from-45% lg:via-ink/70 lg:via-60% lg:to-ink/10" />
            <div className="p-6 pt-8 sm:p-10 lg:p-14">
              <span className="inline-flex items-center gap-2 rounded-full bg-moss-300/15 px-3 py-1 text-sm font-semibold text-moss-300 ring-1 ring-moss-300/30">
                <span className="relative flex size-2"><span className="absolute inset-0 rounded-full bg-moss-300 motion-safe:animate-ping" /><span className="relative size-2 rounded-full bg-moss-300" /></span>
                Jetzt offen
              </span>
              <h1 className="text-4xl leading-[1.05] font-semibold tracking-[-0.035em] sm:text-5xl lg:text-6xl mt-10 max-w-3xl sm:mt-16">{j.short} <span className="whitespace-nowrap text-white/60">(m/w/d)</span></h1>
              <p className="lede mt-4 max-w-2xl text-white/80"><Lines>{j.hook}</Lines></p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {[[Clock, j.facts.umfang], [MapPin, j.facts.ort], j.salary ? [Wallet, j.salary.text] : [CalendarCheck, `Start: ${j.facts.start}`]].map(([I, t]) => { const Icon = I as LucideIcon; return <li key={t as string} className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-2 text-[0.95rem] backdrop-blur-sm"><Icon className="size-4 shrink-0" aria-hidden />{t as string}</li>; })}
              </ul>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"><Button href="#bewerben">Jetzt bewerben</Button><p className="text-white/70 sm:ml-2">Zwei Minuten, ohne Anschreiben.</p></div>
            </div>
          </div>
        </Container>
      </section>
      <Section>
        <div className="grid gap-4 lg:grid-cols-3">
          {([["Deine Aufgaben", j.tasks, ClipboardList, "bg-paper"], ["Das bringst du mit", j.profile, Sparkles, "bg-paper"], ["Das bekommst du", j.offer, Gift, "bg-moss-50 ring-1 ring-moss/15"]] as const).map(([t, l, Icon, c], i) => (
            <Reveal key={t} delay={i * 100} className={`scope-card rounded-[2rem] p-6 sm:p-8 ${c}`}>
              <span className="flex size-12 items-center justify-center rounded-2xl bg-white text-moss ring-1 ring-line"><Icon className="size-5.5" strokeWidth={1.75} aria-hidden /></span>
              <h2 className="title mt-5">{t}</h2>
              <CheckList items={[...l]} className="mt-5" />
            </Reveal>
          ))}
        </div>
      </Section>
      <Section tone="paper">
        <Head title="So läuft deine Bewerbung." sub="Drei Schritte. Ohne Auswahltests, ohne Fangfragen." />
        <ol className="mt-10 grid gap-4 md:grid-cols-3">
          {[["Formular ausfüllen", "Name, Kontakt und, wenn du magst, dein Lebenslauf. Mehr brauchen wir nicht."], ["Wir melden uns", "Persönlich und mit einem Terminvorschlag für ein erstes Gespräch."], ["Kennenlernen", "Vor Ort in Unterföhring oder per Video. Du lernst auch das Team kennen."]].map(([t, d], i) => (
            <Reveal as="li" key={t} delay={i * 120} className="rounded-3xl bg-white p-6 ring-1 ring-line sm:p-7"><p className="flex size-11 items-center justify-center rounded-full bg-red text-lg font-semibold text-white">{i + 1}</p><h3 className="title mt-5">{t}</h3><p className="mt-2 leading-relaxed text-muted">{d}</p></Reveal>
          ))}
        </ol>
      </Section>
      <section id="bewerben" className="licht bg-ink py-14 text-white sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-20">
          <div className="min-w-0">
            <h2 className="text-4xl leading-[1.05] font-semibold tracking-[-0.035em] sm:text-5xl">Zwei Minuten.<br />Kein Anschreiben.</h2>
            <p className="lede mt-5 max-w-md text-white/75">Du erfüllst nicht jeden Punkt? Schreib uns trotzdem. Wir reden lieber einmal zu viel als einmal zu wenig.</p>
            <div className="mt-8 flex -space-x-3">{[0, 1, 2, 3].map((i) => <Image key={i} src={TEAM[(offset + i) % TEAM.length]} alt="" sizes="56px" className="size-14 rounded-full object-cover object-[50%_12%] ring-2 ring-ink" />)}</div>
            <p className="mt-3 text-white/70">Deine künftigen Kollegen freuen sich auf dich.</p>
            <p className="mt-6 text-lg">Lieber per E-Mail?<br /><a href={`mailto:${KANZLEI.emailKarriere}`} className="font-semibold underline underline-offset-4">{KANZLEI.emailKarriere}</a></p>
          </div>
          <div className="min-w-0 rounded-[2rem] bg-white p-5 text-ink sm:p-8"><ApplicationForm stelle={j.title} /></div>
        </Container>
      </section>
      <Section>
        <Head title="Weitere offene Stellen." />
        <ul className="mt-8 grid gap-2 md:grid-cols-2">
          {JOBS.filter((x) => x.slug !== j.slug).map((x) => (
            <li key={x.slug}>
              <Link href={`/karriere/${x.slug}`} className="card-link group flex items-center gap-4 rounded-2xl bg-paper px-5 py-4">
                <span className="min-w-0 flex-1"><strong className="block font-semibold tracking-[-0.01em]">{x.short} <span className="font-normal text-muted">(m/w/d)</span></strong><span className="text-sm text-muted">{x.facts.umfang}</span></span>
                <ArrowUpRight className="size-5 shrink-0 text-ink/35 transition-[color,transform] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-red" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
