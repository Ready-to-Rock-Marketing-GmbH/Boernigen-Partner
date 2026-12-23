import type { Metadata } from "next";
import Image from "next/image";
import foto from "@/assets/fotos/partner-tisch.jpg";
import { Funnel } from "@/components/Funnel";
import { Crumbs } from "@/components/PageHead";
import { Amp, CheckList, Container } from "@/components/ui";
import { meta } from "@/lib/seo";
import { KANZLEI } from "@/lib/site";

export const metadata: Metadata = meta({
  title: "Kostenloses Erstgespräch | Steuerberater München",
  description: "In 20 Minuten klären wir, ob und wie wir Ihrem Unternehmen helfen können. Kostenlos, unverbindlich, per Video, Telefon oder in der Kanzlei.",
  path: "/erstgespraech",
  og: "erstgespraech",
});

export default function Page() {
  return (
    <section className="bg-paper pt-7 pb-18 sm:pb-28">
      <Container>
        <Crumbs items={[["Erstgespräch", "/erstgespraech"]]} />
        <div className="mt-8 grid gap-10 lg:mt-14 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
          <div>
            <h1 className="headline sm:text-6xl!"><Amp>Zwanzig Minuten & ein ehrliches Urteil.</Amp></h1>
            <p className="lede mt-5 text-ink-700">Kostenlos und unverbindlich. Fünf kurze Fragen, dann melden wir uns für einen Termin.</p>
            <div className="hidden lg:block">
              <CheckList className="mt-9" items={["Wir schauen auf Ihre Situation, nicht auf eine Checkliste.", "Sie erfahren, wo wir Handlungsbedarf sehen.", "Sind Sie gut aufgestellt, sagen wir Ihnen das."]} />
              <figure className="mt-10"><Image src={foto} alt="Petra und Jan Börnigen in der Kanzlei" placeholder="blur" sizes="40vw" className="aspect-[3/2] w-full rounded-[2rem] object-cover object-[28%_50%]" /><figcaption className="mt-3 text-muted">Petra und Jan Börnigen</figcaption></figure>
            </div>
          </div>
          <div><Funnel /><p className="mt-6 text-center text-muted">Lieber telefonisch? <a href={KANZLEI.telefonHref} className="font-semibold whitespace-nowrap text-ink">{KANZLEI.telefon}</a></p></div>
        </div>
      </Container>
    </section>
  );
}
