import Link from "next/link";
import { LEISTUNGEN_NAV } from "@/lib/nav";
import { KANZLEI, STANDORTE } from "@/lib/site";
import { Container } from "./ui";

const a = "inline-block py-2 transition-colors hover:text-white sm:py-1";

// Eigene, schlichte Zeichen für die drei Netzwerke (Linien, damit sie zum übrigen Symbolsatz passen)
const SOCIAL = [
  [KANZLEI.instagram, "Instagram", "M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4ZM12 8.2a3.8 3.8 0 1 0 0 7.6 3.8 3.8 0 0 0 0-7.6ZM17.3 6.7h.01"],
  [KANZLEI.linkedin, "LinkedIn", "M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM8 10.5V17M8 7.2h.01M12 17v-6.5M12 13.5a2.5 2.5 0 0 1 5 0V17"],
  [KANZLEI.facebook, "Facebook", "M14.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.4-1.6 1.6-1.6h1.4V4.3c-.6-.1-1.4-.3-2.3-.3-2.4 0-3.7 1.5-3.7 4v2.5H9v3h2.5V21"],
] as const;

export function Footer() {
  return (
    <footer className="bg-ink pt-16 pb-10 text-[0.95rem] leading-relaxed text-white/65 sm:pt-20">
      <Container>
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-[1.5fr_1fr_1fr_1.1fr]">
          <div className="col-span-2 lg:col-span-1">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo-white.svg" alt="Börnigen & Partners Steuerberater" width={190} height={46} className="h-11 w-auto" />
            <p className="mt-6 max-w-xs">Steuerberatung für Unternehmer im Raum München, die wachsen. Digital, schnell und auf Augenhöhe.</p>
            <p className="mt-6">
              <a href={KANZLEI.telefonHref} className="text-xl font-semibold tracking-[-0.02em] whitespace-nowrap text-white">{KANZLEI.telefon}</a><br />
              <a href={`mailto:${KANZLEI.email}`} className={a}>{KANZLEI.email}</a>
            </p>
            <ul className="mt-5 flex gap-2">
              {SOCIAL.map(([h, t, d]) => (
                <li key={t}>
                  <a href={h} target="_blank" rel="noopener noreferrer" aria-label={`${t} (öffnet in neuem Tab)`} className="flex size-11 items-center justify-center rounded-full bg-white/8 text-white transition-colors hover:bg-red">
                    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={d} /></svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-semibold text-white">Leistungen</h2>
            <ul className="mt-3">{LEISTUNGEN_NAV.map((n) => <li key={n.href}><Link href={n.href} className={a}>{n.t}</Link></li>)}</ul>
          </div>
          <div>
            <h2 className="font-semibold text-white">Kanzlei</h2>
            <ul className="mt-3">
              {[["/kanzlei", "Über uns"], ["/karriere", "Karriere"], ["/steuerwissen", "Steuerwissen"], ["/mandanten", "Für Mandanten"], ["/kontakt", "Kontakt"], ["/erstgespraech", "Erstgespräch"]].map(([h, t]) => <li key={h}><Link href={h} className={a}>{t}</Link></li>)}
            </ul>
          </div>
          <div className="col-span-2 grid grid-cols-2 gap-6 lg:col-span-1 lg:grid-cols-1 lg:content-start lg:gap-8">
            {STANDORTE.map((s) => (
              <address key={s.slug} className="not-italic">
                <h2 className="font-semibold text-white">Büro {s.ort}</h2>
                <p className="mt-3">{s.strasse}<br />{s.plz} {s.ort}</p>
                <Link href={`/standorte/${s.slug}`} className={`${a} underline decoration-white/30 underline-offset-4`}>Anfahrt</Link>
              </address>
            ))}
          </div>
        </div>
        <div className="mt-16 flex flex-col gap-4 border-t border-white/12 pt-7 text-sm md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {KANZLEI.firma}</p>
          <p className="flex flex-wrap gap-x-6 gap-y-1">
            <Link href="/impressum" className={a}>Impressum</Link>
            <Link href="/datenschutzerklaerung" className={a}>Datenschutz</Link>
          </p>
        </div>
        {/* Agentur-Vermerk, wie auf allen Kanzlei-Brands-Websites */}
        <a href="https://www.kanzlei-brands.de/" target="_blank" rel="noopener" className="group mt-10 flex items-center justify-center gap-2.5 text-[10px] tracking-[0.1em] text-white/45 uppercase transition-colors hover:text-white sm:gap-6 sm:text-xs sm:tracking-[0.22em]">
          <span aria-hidden className="h-px w-4 shrink-0 bg-current opacity-60 sm:w-10" />
          <span className="whitespace-nowrap">Marketing &amp; Webdesign by <strong className="font-semibold text-white/75 transition-colors group-hover:text-white">Kanzlei Brands</strong></span>
          <span aria-hidden className="h-px w-4 shrink-0 bg-current opacity-60 sm:w-10" />
        </a>
      </Container>
    </footer>
  );
}
