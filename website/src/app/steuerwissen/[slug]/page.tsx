import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { ArticleCard } from "@/components/ArticleCard";
import { Cta } from "@/components/Cta";
import { Faq } from "@/components/Faq";
import { Crumbs } from "@/components/PageHead";
import { Amp, Container, Head, JsonLd, Section } from "@/components/ui";
import { ArtCover } from "@/components/visuals/ArtCover";
import { ARTICLES, article, dateDe } from "@/lib/articles";
import { meta, personJan } from "@/lib/seo";
import { service } from "@/lib/services";
import { SITE_URL } from "@/lib/site";
import { JAN } from "@/lib/team";

export const dynamicParams = false;
export const generateStaticParams = () => ARTICLES.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: PageProps<"/steuerwissen/[slug]">): Promise<Metadata> {
  const a = article((await params).slug);
  return a ? meta({ title: a.title, description: a.description, path: `/steuerwissen/${a.slug}`, og: a.slug, type: "article" }) : {};
}

export default async function Page({ params }: PageProps<"/steuerwissen/[slug]">) {
  const a = article((await params).slug);
  if (!a) notFound();
  const s = service(a.service);
  const target = s ? { href: `/leistungen/${s.slug}`, t: s.name } : { href: "/steuerberater-wechseln", t: "Steuerberater wechseln" };
  const more = [...ARTICLES.filter((x) => x !== a && x.category === a.category), ...ARTICLES.filter((x) => x !== a && x.category !== a.category)].slice(0, 3);
  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "BlogPosting", headline: a.title, description: a.description, image: `${SITE_URL}/og/${a.slug}.jpg`,
        datePublished: a.date, dateModified: a.updated, inLanguage: "de-DE", articleSection: a.category, mainEntityOfPage: `${SITE_URL}/steuerwissen/${a.slug}`,
        author: { "@type": "Organization", "@id": `${SITE_URL}/#kanzlei`, name: "Börnigen & Partners" }, publisher: { "@id": `${SITE_URL}/#kanzlei` },
        about: a.h1, citation: a.sources.map((q) => q.u), mentions: { "@id": personJan["@id"] },
      }} />
      <article>
        <header className="bg-paper pt-7 pb-14 sm:pb-20">
          <Container>
            <Crumbs items={[["Steuerwissen", "/steuerwissen"], [a.h1, `/steuerwissen/${a.slug}`]]} />
            <div className="mt-10 grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-center lg:gap-16">
              <div>
                <p className="font-semibold text-moss">{a.category}</p>
                <h1 className="headline mt-3 sm:text-5xl! lg:text-6xl!"><Amp>{a.h1}</Amp></h1>
                <p className="mt-6 text-muted">Stand: <time dateTime={a.updated}>{dateDe(a.updated)}</time><span className="ml-5">{a.minutes} Min. Lesezeit</span></p>
              </div>
              <ArtCover slug={a.slug} className="aspect-[16/10] w-full rounded-[2rem]" />
            </div>
          </Container>
        </header>
        <Container className="grid grid-cols-1 gap-12 py-14 sm:py-20 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-20">
          <div className="max-w-[44rem] min-w-0">
            <div className="rounded-[2rem] bg-ink p-7 text-white sm:p-10">
              <h2 className="font-semibold text-moss-300">Kurz beantwortet</h2>
              <p className="mt-3 text-xl leading-relaxed font-medium tracking-[-0.01em]">{a.answer}</p>
              <ul className="mt-6 divide-y divide-white/15 border-t border-white/15">{a.points.map((p) => <li key={p} className="py-3 leading-snug text-white/80">{p}</li>)}</ul>
            </div>
            <div className="prose mt-12" dangerouslySetInnerHTML={{ __html: a.html }} />
            <section className="mt-14 border-t border-line pt-8">
              <h2 className="font-semibold">Quellen</h2>
              <ul className="mt-3 space-y-2 text-muted">{a.sources.map((q) => <li key={q.u}><a href={q.u} target="_blank" rel="noopener noreferrer" className="underline decoration-ink/25 underline-offset-4 hover:text-ink">{q.t}</a></li>)}</ul>
              <p className="mt-7 text-sm leading-relaxed text-muted">Dieser Artikel informiert allgemein und ersetzt keine Beratung im Einzelfall. Er gibt den Rechtsstand vom {dateDe(a.updated)} wieder.</p>
            </section>
          </div>
          <aside className="lg:sticky lg:top-32 lg:self-start">
            <nav aria-label="Inhalt" className="hidden lg:block">
              <p className="font-semibold">In diesem Artikel</p>
              <ol className="mt-3 border-l border-line">{a.toc.map((t) => <li key={t.id}><a href={`#${t.id}`} className="-ml-px block border-l border-transparent py-1.5 pl-4 text-[0.95rem] leading-snug text-muted hover:border-red hover:text-ink">{t.t}</a></li>)}</ol>
            </nav>
            <div className="rounded-3xl bg-moss-50 p-6 lg:mt-10">
              <Image src={JAN} alt="Jan Börnigen" sizes="80px" className="size-20 rounded-full object-cover object-[50%_8%]" />
              <p className="mt-4 text-lg leading-snug font-semibold tracking-[-0.015em]">Was heißt das für Ihr Unternehmen?</p>
              <p className="mt-2 leading-relaxed text-muted">Jan und Petra Börnigen schauen es sich mit Ihnen an.</p>
              <Link href={target.href} className="mt-5 flex items-center justify-between gap-3 border-t border-ink/12 pt-4 font-semibold"><span><Amp>{target.t}</Amp></span><ArrowUpRight className="size-5 shrink-0 text-red" aria-hidden /></Link>
              <Link href="/erstgespraech" className="mt-4 flex min-h-13 items-center justify-center rounded-full bg-ink px-5 font-semibold text-white hover:bg-red">Erstgespräch vereinbaren</Link>
            </div>
          </aside>
        </Container>
      </article>
      <Faq items={a.faq} tone="paper" title="Häufige Fragen dazu." />
      <Section><Head title="Weiterlesen." /><div className="m-swipe mt-8 grid gap-5 md:grid-cols-3">{more.map((x) => <ArticleCard key={x.slug} a={x} />)}</div></Section>
      <Cta />
    </>
  );
}
