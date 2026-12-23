"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ERSTGESPRAECH } from "@/lib/site";

const HIDE = ["/erstgespraech", "/kontakt", "/impressum", "/datenschutzerklaerung", "/mandanten"];

/** Mobiler CTA am unteren Rand. Verschwindet, sobald ein anderer CTA, ein Formular oder der Footer im Bild ist. */
export function StickyCta() {
  const path = usePathname();
  const [show, setShow] = useState(false);
  const off = HIDE.some((h) => path.startsWith(h));
  const job = path.startsWith("/karriere");
  const lp = path === "/steuerberater-wechseln" || path.startsWith("/leistungen/");

  useEffect(() => {
    if (off) return;
    const visible = new Set<Element>();
    const update = () => setShow(window.scrollY > 500 && visible.size === 0);
    const io = new IntersectionObserver((es) => {
      for (const e of es) if (e.isIntersecting) visible.add(e.target); else visible.delete(e.target);
      update();
    });
    document.querySelectorAll(`main a[href="${ERSTGESPRAECH}"], main a[href="#bewerben"], main a[href="#anfrage"], main form, footer, [data-cta]`).forEach((el) => io.observe(el));
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", update);
    };
  }, [path, off]);

  if (off) return null;
  return (
    <div inert={!show} className={`pointer-events-none fixed inset-x-0 bottom-0 z-40 px-5 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-[translate,opacity,visibility] duration-300 ease-out-expo md:hidden ${show ? "" : "invisible translate-y-6 opacity-0"}`}>
      <Link href={job ? (path === "/karriere" ? "#stellen" : "#bewerben") : lp ? "#anfrage" : ERSTGESPRAECH} className="pointer-events-auto flex min-h-13 items-center justify-center rounded-full bg-red font-semibold text-white shadow-[0_10px_30px_-8px_rgb(0_0_0/0.45)] ring-1 ring-white/25">
        {job ? (path === "/karriere" ? "Offene Stellen ansehen" : "Jetzt bewerben") : "Kostenloses Erstgespräch"}
      </Link>
    </div>
  );
}
