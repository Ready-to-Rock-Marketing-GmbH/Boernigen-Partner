import type { Metadata } from "next";
import { Amp, Button, Container } from "@/components/ui";
import { AmpMark } from "@/components/visuals/AmpMark";

export const metadata: Metadata = { title: "Seite nicht gefunden | Börnigen & Partners", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="bg-paper py-20 sm:py-32">
      <Container>
        <AmpMark className="size-24" />
        <h1 className="display-2 mt-8"><Amp>Gesucht & nicht gefunden.</Amp></h1>
        <p className="lede mt-6 max-w-xl text-muted">Diese Seite gibt es nicht oder nicht mehr. Vielleicht hilft einer dieser Wege.</p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row"><Button href="/">Zur Startseite</Button><Button href="/leistungen" variant="ghost" arrow={false}>Leistungen</Button><Button href="/steuerwissen" variant="ghost" arrow={false}>Steuerwissen</Button></div>
      </Container>
    </section>
  );
}
