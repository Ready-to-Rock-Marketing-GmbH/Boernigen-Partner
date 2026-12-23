"use client";
import { SearchButton } from "./Search";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, LogIn, Menu, Phone, X } from "lucide-react";
import { LEISTUNGEN_NAV, MAIN_NAV } from "@/lib/nav";
import { ERSTGESPRAECH, KANZLEI } from "@/lib/site";
import { Amp, Container } from "./ui";

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false); // Mobilmenü
  const [sub, setSub] = useState(false); // Leistungen im Mobilmenü aufgeklappt
  const [mega, setMega] = useState(false);
  const megaRef = useRef<HTMLDivElement>(null);
  const [lastPath, setLastPath] = useState(path);
  if (path !== lastPath) {
    setLastPath(path);
    setOpen(false);
    setMega(false);
  }

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const wide = matchMedia("(min-width: 1024px)");
    const onWide = () => wide.matches && setOpen(false);
    wide.addEventListener("change", onWide);
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setMega(false);
      }
    };
    const away = (e: PointerEvent) => {
      if (!megaRef.current?.contains(e.target as Node)) setMega(false);
    };
    window.addEventListener("keydown", key);
    window.addEventListener("pointerdown", away);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", key);
      window.removeEventListener("pointerdown", away);
     wide.removeEventListener("change", onWide); };
  }, [open]);

  const active = (href: string) => path === href || path.startsWith(`${href}/`);
  const link = "rounded-full px-2.5 py-2.5 text-[0.95rem] whitespace-nowrap xl:px-4 font-medium transition-colors hover:bg-paper-200";
  const servicesActive = active("/leistungen") || active("/steuerberater-wechseln");

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white">
      <Container className="flex h-18 items-center justify-between gap-4 lg:h-22">
        <Link href="/" aria-label="Börnigen & Partners Steuerberater, Startseite" className="shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.svg" alt="Börnigen & Partners Steuerberater" width={182} height={44} className="h-9 w-auto lg:h-11" />
        </Link>

        <nav aria-label="Hauptnavigation" className="hidden items-center lg:flex">
          <div ref={megaRef} className="relative">
            <button type="button" aria-expanded={mega} aria-controls="menue-leistungen" onClick={() => setMega(!mega)} className={`${link} flex items-center gap-1.5 ${servicesActive ? "text-red-600" : ""}`}>
              Leistungen
              <ChevronDown className={`size-4 transition-transform duration-200 ${mega ? "rotate-180" : ""}`} aria-hidden />
            </button>
            {mega && (
              <div id="menue-leistungen" className="rise absolute top-full left-0 mt-4 w-[44rem] -translate-x-1/3 rounded-3xl bg-white p-3 shadow-[0_30px_80px_-20px_rgba(29,27,28,0.35)] ring-1 ring-line">
                <ul className="grid grid-cols-2 gap-1">
                  {LEISTUNGEN_NAV.map((n) => (
                    <li key={n.href}>
                      <Link href={n.href} onClick={() => setMega(false)} className="block rounded-2xl px-4 py-3.5 transition-colors hover:bg-paper">
                        <span className="block font-semibold tracking-[-0.01em]"><Amp>{n.t}</Amp></span>
                        <span className="mt-0.5 block text-sm text-muted">{n.d}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link href="/leistungen" onClick={() => setMega(false)} className="mt-2 block rounded-2xl bg-paper px-4 py-3.5 text-[0.95rem] font-semibold hover:bg-paper-200">
                  Alle Leistungen im Überblick
                </Link>
              </div>
            )}
          </div>
          {MAIN_NAV.map((n) => (
            <Link key={n.href} href={n.href} aria-current={active(n.href) ? "page" : undefined} className={`${link} ${active(n.href) ? "text-red-600" : ""}`}>
              {n.t}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-0.5 lg:flex xl:gap-2">
          <SearchButton />
          <Link href="/mandanten" className={`${link} flex items-center gap-2`}>
            <LogIn className="size-4 text-red" aria-hidden /> <span className="max-xl:sr-only">Mandanten</span>
          </Link>
          <Link href={ERSTGESPRAECH} className="rounded-full bg-ink px-5 py-3 text-[0.95rem] font-semibold whitespace-nowrap text-white transition-colors hover:bg-red">
            Erstgespräch
          </Link>
        </div>

        <div className="flex items-center gap-1 lg:hidden">
          <SearchButton />
          <a href={KANZLEI.telefonHref} aria-label={`Anrufen: ${KANZLEI.telefon}`} className="flex size-12 items-center justify-center rounded-full">
            <Phone className="size-5.5" aria-hidden />
          </a>
          <button type="button" aria-label={open ? "Menü schließen" : "Menü öffnen"} aria-expanded={open} aria-controls="menue-mobil" onClick={() => setOpen(!open)} className="-mr-3 flex size-12 items-center justify-center rounded-full">
            {open ? <X className="size-6.5" aria-hidden /> : <Menu className="size-6.5" aria-hidden />}
          </button>
        </div>
      </Container>

      {open && (
        <nav id="menue-mobil" aria-label="Mobile Navigation" className="fixed inset-x-0 top-18 bottom-0 overflow-y-auto overscroll-contain border-t border-line bg-white lg:hidden">
          <Container className="flex min-h-full flex-col pt-6 pb-8">
            <ul className="divide-y divide-line border-y border-line">
              <li>
                <button type="button" aria-expanded={sub} aria-controls="menue-leistungen-mobil" onClick={() => setSub(!sub)} className="flex min-h-14 w-full items-center justify-between text-left text-xl font-semibold tracking-[-0.02em]">
                  Leistungen<ChevronDown className={`size-5 transition-transform duration-200 ${sub ? "rotate-180" : ""}`} aria-hidden />
                </button>
                {sub && (
                  <ul id="menue-leistungen-mobil" className="mb-4 border-l-2 border-red pl-4">
                    <li><Link href="/leistungen" className="block py-2 font-semibold">Alle Leistungen</Link></li>
                    {LEISTUNGEN_NAV.map((n) => (
                      <li key={n.href}><Link href={n.href} className="block py-2 text-ink-700"><Amp>{n.t}</Amp></Link></li>
                    ))}
                  </ul>
                )}
              </li>
              {[...MAIN_NAV, { href: "/mandanten", t: "Für Mandanten" }].map((n) => (
                <li key={n.href}><Link href={n.href} className="flex min-h-14 items-center text-xl font-semibold tracking-[-0.02em]">{n.t}</Link></li>
              ))}
            </ul>
            <div className="mt-auto pt-8">
              <Link href={ERSTGESPRAECH} className="flex min-h-14 items-center justify-center rounded-full bg-red text-lg font-semibold text-white">Kostenloses Erstgespräch</Link>
              <a href={KANZLEI.telefonHref} className="mt-3 flex min-h-14 items-center justify-center rounded-full text-lg font-semibold whitespace-nowrap ring-1 ring-ink/20 ring-inset">{KANZLEI.telefon}</a>
            </div>
          </Container>
        </nav>
      )}
    </header>
  );
}
