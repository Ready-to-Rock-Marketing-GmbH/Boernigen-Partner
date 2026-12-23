import Link from "next/link";
import { LEISTUNGEN_NAV } from "@/lib/nav";
import { KANZLEI, STANDORTE } from "@/lib/site";
import { Container } from "./ui";

const a = "inline-block py-2 transition-colors hover:text-white sm:py-1";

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
          </div>
          <div>
            <h2 className="font-semibold text-white">Leistungen</h2>
            <ul className="mt-3">{LEISTUNGEN_NAV.map((n) => <li key={n.href}><Link href={n.href} className={a}>{n.t}</Link></li>)}</ul>
          </div>
          <div>
            <h2 className="font-semibold text-white">Kanzlei</h2>
            <ul className="mt-3">
              {[["/kanzlei", "Über uns"], ["/karriere", "Karriere"], ["/steuerwissen", "Steuerwissen"], ["/mandanten", "Für Mandanten"], ["/kontakt", "Kontakt"], ["/erstgespraech", "Erstgespräch"]].map(([h, t]) => <li key={h}><Link href={h} className={a}>{t}</Link></li>)}
              {[[KANZLEI.instagram, "Instagram"], [KANZLEI.linkedin, "LinkedIn"], [KANZLEI.facebook, "Facebook"]].map(([h, t]) => <li key={h}><a href={h} target="_blank" rel="noopener noreferrer" className={a}>{t}</a></li>)}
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
            <span className="py-1">Marketing &amp; Webdesign by <a href="https://www.kanzlei-brands.de/" target="_blank" rel="noopener" className="underline underline-offset-4 hover:text-white">Kanzlei Brands</a></span>
          </p>
        </div>
      </Container>
    </footer>
  );
}
