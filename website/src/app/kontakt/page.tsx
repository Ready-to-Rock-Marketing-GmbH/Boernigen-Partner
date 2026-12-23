import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { Crumbs } from "@/components/PageHead";
import { Standorte } from "@/components/Standorte";
import { Amp, Container, Head, Section } from "@/components/ui";
import { meta } from "@/lib/seo";
import { KANZLEI } from "@/lib/site";

export const metadata: Metadata = meta({
  title: "Kontakt | Steuerberater Unterföhring & Haar bei München",
  description: "So erreichen Sie Börnigen & Partners: Telefon +49 89 189 3538 0, E-Mail oder persönlich in Unterföhring und Haar bei München.",
  path: "/kontakt",
  og: "kontakt",
});

export default function Page() {
  const row = "group flex items-center gap-5 py-6 text-xl font-semibold tracking-[-0.02em] sm:text-2xl";
  return (
    <>
      <section className="bg-moss-50 pt-7 pb-18 sm:pb-28">
        <Container>
          <Crumbs items={[["Kontakt", "/kontakt"]]} />
          <div className="mt-10 grid gap-12 lg:mt-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
            <div>
              <h1 className="display"><Amp>Sie & wir.</Amp></h1>
              <p className="lede mt-6 max-w-lg text-ink-700">Rufen Sie an, schreiben Sie oder kommen Sie vorbei. Sie sprechen mit Menschen, nicht mit einem Callcenter.</p>
              <ul className="mt-10 divide-y divide-ink/12 border-y border-ink/12">
                <li><a href={KANZLEI.telefonHref} className={row}><Phone className="size-6 shrink-0 text-red" aria-hidden /><span className="whitespace-nowrap">{KANZLEI.telefon}</span></a></li>
                <li><a href={`mailto:${KANZLEI.email}`} className={`${row} text-lg! sm:text-2xl!`}><Mail className="size-6 shrink-0 text-red" aria-hidden /><span className="min-w-0 break-words">{KANZLEI.email}</span></a></li>
                <li><Link href="/erstgespraech" className={row}><ArrowUpRight className="size-6 shrink-0 text-red" aria-hidden />Neu bei uns? Erstgespräch anfragen</Link></li>
                <li><Link href="/karriere#bewerben" className={row}><ArrowUpRight className="size-6 shrink-0 text-red" aria-hidden />Bewerben? Zur Karriereseite</Link></li>
              </ul>
            </div>
            <ContactForm />
          </div>
        </Container>
      </section>
      <Section><Head title="Zwei Türen & beide offen." sub="Bitte vereinbaren Sie vorab einen Termin, damit Zeit für Sie da ist." /><div className="mt-10 lg:mt-10"><Standorte /></div></Section>
    </>
  );
}
