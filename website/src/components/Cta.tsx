import Image from "next/image";
import { KANZLEI } from "@/lib/site";
import foto from "@/assets/fotos/partner-tisch.jpg";
import { Amp, Button, Container } from "./ui";
import { Reveal } from "./Reveal";

/** Abschluss jeder Seite: Foto und Einladung nebeneinander, nie übereinander. */
export function Cta({ title = "Zwanzig Minuten & Sie wissen mehr.", text = "Im kostenlosen Erstgespräch schauen wir auf Ihre Situation und sagen ehrlich, wo etwas zu holen ist. Sind Sie bereits gut aufgestellt, sagen wir Ihnen auch das." }: { title?: string; text?: string }) {
  return (
    <section className="bg-paper py-18 sm:py-28" data-cta>
      <Container>
        <Reveal className="grid overflow-hidden rounded-[2rem] bg-ink text-white lg:grid-cols-2 lg:rounded-[2.5rem]">
          <div className="order-2 flex flex-col justify-center p-7 py-11 sm:p-14 lg:order-1 lg:py-24">
            <h2 className="headline"><Amp>{title}</Amp></h2>
            <p className="lede mt-6 max-w-lg text-white/70">{text}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button />
              <Button href={KANZLEI.telefonHref} variant="ghostLight" arrow={false} className="whitespace-nowrap">{KANZLEI.telefon}</Button>
            </div>
          </div>
          <div className="relative order-1 aspect-[4/3] lg:order-2 lg:aspect-auto">
            <Image src={foto} alt="Petra und Jan Börnigen am Besprechungstisch in der Kanzlei" fill sizes="(min-width: 1024px) 50vw, 100vw" placeholder="blur" className="object-cover object-[28%_50%]" />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
