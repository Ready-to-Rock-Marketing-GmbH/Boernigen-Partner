import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowDown, ArrowRight, ArrowUpRight, Check, X } from "lucide-react";
import { ArticleCard } from "@/components/ArticleCard";
import { Cta } from "@/components/Cta";
import { Faq } from "@/components/Faq";
import { PageHead } from "@/components/PageHead";
import { Reveal } from "@/components/Reveal";
import { Amp, Button, Head, JsonLd, Section } from "@/components/ui";
import { AmpMark } from "@/components/visuals/AmpMark";
import { VISUALS } from "@/components/visuals";
import { article } from "@/lib/articles";
import { meta, serviceLd } from "@/lib/seo";
import { SERVICES, service } from "@/lib/services";
import { JAN, PETRA } from "@/lib/team";

export const dynamicParams = false;
export const generateStaticParams = () => SERVICES.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/leistungen/[slug]">): Promise<Metadata> {
  const s = service((await params).slug);
  return s ? meta({ ...s.seo, path: `/leistungen/${s.slug}`, og: s.slug }) : {};
}

export default async function Page({ params }: PageProps<"/leistungen/[slug]">) {
  const s = service((await params).slug);
  if (!s) notFound();
  const V = VISUALS[s.visual];
  const wide = s.visual === "whatif";
  const arts = s.articles.map(article).filter((a) => !!a);
  const petra = /lohn|finanz|jahres/.test(s.slug);
  return (
    <>
      <JsonLd data={serviceLd(s.name, s.answer, `/leistungen/${s.slug}`)} />
      <PageHead crumbs={[["Leistungen", "/leistungen"], [s.name, `/leistungen/${s.slug}`]]} h1={s.h1} lead={s.lead}
        aside={
          <figure className="rise relative hidden justify-self-end lg:block" style={{ "--d": "120ms" } as React.CSSProperties}>
            <Image src={petra ? PETRA : JAN} alt={petra ? "Petra Börnigen, Steuerberaterin" : "Jan Börnigen, Steuerberater"} sizes="26rem" className="aspect-[4/5] w-[24rem] rounded-[2.5rem] object-cover object-[50%_12%] xl:w-[26rem]" />
            <AmpMark className="absolute -bottom-6 -left-10 size-24 rounded-full ring-8 ring-paper" />
            <figcaption className="mt-4 pl-18 text-muted"><strong className="font-semibold text-ink">{petra ? "Petra Börnigen" : "Jan Börnigen"}</strong><br />{petra ? "Dipl.-Kffr., Steuerberaterin" : "Dipl.-Kfm., Steuerberater"}</figcaption>
          </figure>
        }>
        <Button />
      </PageHead>

      {/* Vorher / nachher */}
      <section className="bg-paper pb-18 sm:pb-28">
        <div className="mx-auto max-w-[74rem] px-5 sm:px-8">
          <ul className="overflow-hidden rounded-[2rem] bg-white ring-1 ring-line">
            {s.shift.map((x) => (
              <li key={x.to} className="grid border-line not-first:border-t md:grid-cols-[1fr_auto_1.15fr] md:items-center">
                <span className="px-6 pt-6 text-lg text-muted md:px-9 md:py-8 md:text-xl">{x.from}</span>
                <span className="px-6 py-2 text-red md:px-0"><ArrowRight className="hidden size-6 md:block" aria-hidden /><ArrowDown className="size-5 md:hidden" aria-hidden /></span>
                <span className="px-6 pb-6 text-xl leading-snug font-semibold tracking-[-0.02em] md:px-9 md:py-8 md:text-2xl">{x.to}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Grafik zum Anfassen */}
      <Section tone="moss">
        {wide ? (
          <><Head title={s.visualHead.t} sub={s.visualHead.s} /><Reveal className="mt-10 lg:mt-10" delay={80}><V /></Reveal></>
        ) : (
          <div className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
            <Reveal className="lg:sticky lg:top-36 lg:self-start"><h2 className="headline"><Amp>{s.visualHead.t}</Amp></h2><p className="lede mt-6 text-ink-700">{s.visualHead.s}</p></Reveal>
            <Reveal delay={80}><V /></Reveal>
          </div>
        )}
      </Section>

      {/* Umfang */}
      <Section tone="paper">
        <Head title="Das übernehmen wir." sub={s.answer} />
        <ul className="mt-10 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:mt-10 lg:grid-cols-3">
          {s.scope.map((x, i) => (
            <Reveal as="li" key={x.t} delay={(i % 3) * 80} className="scope-card flex gap-4 rounded-3xl bg-white p-6 ring-1 ring-line sm:flex-col sm:gap-6 sm:p-7">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-moss-50 text-moss sm:size-11"><Check className="size-5" strokeWidth={2.5} aria-hidden /></span>
              <div><h3 className="text-xl leading-tight font-semibold tracking-[-0.02em]">{x.t}</h3><p className="mt-2 leading-relaxed text-muted">{x.d}</p></div>
            </Reveal>
          ))}
        </ul>
      </Section>

      {/* Passt es? */}
      <Section tone="ink">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <Reveal><h2 className="headline"><Amp>Für wen das passt.</Amp></h2></Reveal>
          <Reveal delay={80}>
            <ul className="divide-y divide-white/15 border-y border-white/15">
              {s.fit.yes.map((t) => <li key={t} className="flex gap-5 py-6 text-xl leading-snug font-medium tracking-[-0.015em]"><Check className="size-7 shrink-0 text-moss-300" strokeWidth={2.5} aria-hidden />{t}</li>)}
              <li className="flex gap-5 py-6 text-lg leading-relaxed text-white/70"><X className="mt-0.5 size-7 shrink-0 text-red" strokeWidth={2.5} aria-hidden />{s.fit.no}</li>
            </ul>
          </Reveal>
        </div>
      </Section>

      <Faq items={s.faq} />

      <Section tone="paper" className="pb-0! sm:pb-0!">
        <Head title="Zum Weiterlesen & Weiterdenken." />
        <div className="m-swipe mt-10 grid gap-5 md:grid-cols-3">{arts.map((a) => <ArticleCard key={a.slug} a={a} />)}</div>
        <ul className="mt-5 grid gap-4 md:grid-cols-2">
          {s.next.map((n) => { const x = service(n)!; return (
            <li key={n}><Link href={`/leistungen/${n}`} className="group flex items-center justify-between gap-4 rounded-3xl bg-white px-6 py-6 text-xl font-semibold tracking-[-0.02em] ring-1 ring-line sm:px-8"><span><span className="mb-1 block text-base font-normal tracking-normal text-muted">Passt dazu</span><Amp>{x.name}</Amp></span><ArrowUpRight className="size-6 shrink-0 text-red" aria-hidden /></Link></li>
          ); })}
        </ul>
      </Section>
      <Cta title={s.cta} />
    </>
  );
}
