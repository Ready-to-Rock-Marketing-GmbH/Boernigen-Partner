import { Plus } from "lucide-react";
import { faqLd } from "@/lib/seo";
import { Container, JsonLd } from "./ui";

export type QA = { q: string; a: string };

export function Faq({ items, title = "Kurz gefragt.", tone = "white" }: { items: QA[]; title?: string; tone?: "white" | "paper" }) {
  return (
    <section className={`py-14 sm:py-20 ${tone === "paper" ? "bg-paper" : ""}`}>
      <JsonLd data={faqLd(items)} />
      <Container className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <h2 className="headline lg:sticky lg:top-32 lg:self-start">{title}</h2>
        <div className="divide-y divide-ink/12 border-y border-ink/12">
          {items.map((f) => (
            <details key={f.q} className="group">
              <summary className="flex items-start justify-between gap-6 py-6 text-lg leading-snug font-semibold transition-colors hover:text-red-600 tracking-[-0.015em] sm:text-xl">
                <h3>{f.q}</h3>
                <Plus className="faq-icon mt-0.5 size-6 shrink-0 text-red transition-transform duration-300 ease-out-expo" aria-hidden />
              </summary>
              <p className="max-w-2xl pb-7 text-[1.0625rem] leading-relaxed text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
