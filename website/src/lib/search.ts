import type { SearchItem } from "@/components/Search";
import { ARTICLES } from "./articles";
import { JOBS } from "./jobs";
import { LEISTUNGEN_NAV } from "./nav";

/** Suchindex: wird beim Bauen der Seite erzeugt, es gibt keinen Suchserver. */
export const SEARCH: SearchItem[] = [
  ...LEISTUNGEN_NAV.map((n) => ({ href: n.href, t: n.t, d: n.d, g: "Leistungen" })),
  ...ARTICLES.map((a) => ({ href: `/steuerwissen/${a.slug}`, t: a.title, d: a.description, g: "Steuerwissen" })),
  ...JOBS.map((j) => ({ href: `/karriere/${j.slug}`, t: j.title, d: j.short, g: "Karriere", k: "job stelle bewerbung" })),
  { href: "/erstgespraech", t: "Kostenloses Erstgespräch", d: "20 Minuten, per Video oder vor Ort", g: "Kontakt", k: "termin beratung anfrage" },
  { href: "/kontakt", t: "Kontakt", d: "Telefon, E-Mail, Anfahrt Unterföhring und Haar", g: "Kontakt", k: "adresse öffnungszeiten" },
  { href: "/kanzlei", t: "Kanzlei", d: "Petra und Jan Börnigen und das Team", g: "Kanzlei", k: "über uns team" },
  { href: "/mandanten", t: "Mandantenbereich", d: "DATEV Unternehmen online und Portal", g: "Mandanten", k: "login anmelden duo" },
  { href: "/karriere", t: "Karriere", d: "Offene Stellen und Bewerbung in zwei Minuten", g: "Karriere", k: "jobs" },
  { href: "/steuerwissen", t: "Steuerwissen", d: "Alle Artikel für Unternehmer", g: "Steuerwissen", k: "blog ratgeber" },
];
