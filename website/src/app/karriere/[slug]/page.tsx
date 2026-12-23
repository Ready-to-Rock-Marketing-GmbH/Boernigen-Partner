import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ApplicationForm } from "@/components/ApplicationForm";
import { PageHead } from "@/components/PageHead";
import { Button, CheckList, Container, JsonLd, Section, TextLink } from "@/components/ui";
import { JOBS, job } from "@/lib/jobs";
import { meta } from "@/lib/seo";
import { KANZLEI, SITE_URL, STANDORTE } from "@/lib/site";
import { TEAM } from "@/lib/team";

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
      <PageHead crumbs={[["Karriere", "/karriere"], [j.short, `/karriere/${j.slug}`]]} h1={j.title} lead={j.hook}
        aside={<div className="grid grid-cols-3 gap-2.5 sm:gap-4">{[0, 1, 2].map((i) => <Image key={i} src={TEAM[(offset + i) % TEAM.length]} alt="Mitglied des Teams" sizes="(min-width: 1024px) 14vw, 31vw" className={`aspect-[3/4] rounded-3xl object-cover object-[50%_12%] ${i === 1 ? "translate-y-6" : ""}`} />)}</div>}>
        <Button href="#bewerben">Jetzt bewerben</Button>
      </PageHead>
      <section className="border-b border-line py-8 sm:py-10">
        <Container><dl className="grid gap-5 sm:grid-cols-3">{[["Umfang", j.facts.umfang], ["Arbeitsort", j.facts.ort], j.salary ? ["Vergütung", j.salary.text] : ["Start", j.facts.start]].map(([a, b]) => <div key={a}><dt className="text-muted">{a}</dt><dd className="mt-1 text-lg font-semibold tracking-[-0.015em]">{b}</dd></div>)}</dl></Container>
      </section>
      <Section>
        <div className="grid gap-14 lg:grid-cols-3 lg:gap-12">
          {[["Deine Aufgaben", j.tasks], ["Das bringst du mit", j.profile], ["Das bekommst du", j.offer]].map(([t, l]) => <div key={t as string}><h2 className="title">{t as string}</h2><CheckList items={l as string[]} className="mt-6" /></div>)}
        </div>
      </Section>
      <section id="bewerben" className="bg-red py-14 text-white sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div className="min-w-0"><h2 className="display-2">Zwei Minuten.<br />Kein Anschreiben.</h2><p className="lede mt-6 max-w-md">Du erfüllst nicht jeden Punkt? Schreib uns trotzdem. Wir reden lieber einmal zu viel als einmal zu wenig.</p><p className="mt-8 text-lg">Lieber per E-Mail?<br /><a href={`mailto:${KANZLEI.emailKarriere}`} className="font-semibold underline underline-offset-4">{KANZLEI.emailKarriere}</a></p></div>
          <ApplicationForm stelle={j.title} />
        </Container>
      </section>
      <Section><TextLink href="/karriere#stellen">Alle offenen Stellen</TextLink></Section>
    </>
  );
}
