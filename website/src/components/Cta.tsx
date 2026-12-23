import { KANZLEI } from "@/lib/site";
import { PartnerDuo } from "./PartnerDuo";
import { Amp, Button, Container } from "./ui";
import { Reveal } from "./Reveal";

/** Abschluss jeder Seite: Die beiden Partner und die Einladung nebeneinander. */
export function Cta({ title = "Zwanzig Minuten & Sie wissen mehr.", text = "Im kostenlosen Erstgespräch schauen wir auf Ihre Situation und sagen ehrlich, wo etwas zu holen ist. Sind Sie bereits gut aufgestellt, sagen wir Ihnen auch das." }: { title?: string; text?: string }) {
  return (
    <section className="bg-paper py-14 sm:py-20" data-cta>
      <Container>
        <Reveal className="grid overflow-hidden licht rounded-[2rem] bg-ink text-white lg:grid-cols-2 lg:rounded-[2.5rem]">
          <div className="order-2 flex flex-col justify-center p-7 py-11 sm:p-14 lg:order-1 lg:py-24">
            <h2 className="headline"><Amp>{title}</Amp></h2>
            <p className="lede mt-6 max-w-lg text-white/70">{text}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button />
              <Button href={KANZLEI.telefonHref} variant="ghostLight" arrow={false} className="whitespace-nowrap">{KANZLEI.telefon}</Button>
            </div>
          </div>
          <div className="order-1 flex items-center px-7 pt-9 sm:px-14 sm:pt-14 lg:order-2 lg:py-16 lg:pl-0"><PartnerDuo tone="ink" className="mx-auto w-full max-w-md" /></div>
        </Reveal>
      </Container>
    </section>
  );
}
