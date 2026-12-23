export const LEISTUNGEN_NAV = [
  { href: "/leistungen/steuerliche-gestaltung-holding", t: "Gestaltung & Holding", d: "Struktur, Geschäftsführergehalt, Rechtsform" },
  { href: "/leistungen/lohn-hr", t: "Lohn & HR", d: "Personio, HRworks und DATEV verbunden" },
  { href: "/leistungen/finanzbuchhaltung", t: "Finanzbuchhaltung", d: "Digitale Belege, aktuelle Zahlen" },
  { href: "/leistungen/jahresabschluss-steuererklaerung", t: "Jahresabschluss & Steuern", d: "Abschluss, Erklärungen, Bescheidprüfung" },
  { href: "/leistungen/cfo-service", t: "CFO-Service", d: "Finanzplanung, Liquidität, Entscheidungen" },
  { href: "/leistungen/unternehmensbewertung-nachfolge", t: "Bewertung & Nachfolge", d: "Kaufen, verkaufen, übergeben" },
  { href: "/leistungen/gmbh-gruendung", t: "GmbH-Gründung", d: "Von der Idee bis zur ersten Lohnabrechnung" },
  { href: "/steuerberater-wechseln", t: "Steuerberater wechseln", d: "Wir übernehmen den Umzug" },
] as const;

export const MAIN_NAV = [
  { href: "/kanzlei", t: "Kanzlei" },
  { href: "/steuerwissen", t: "Steuerwissen" },
  { href: "/karriere", t: "Karriere" },
  { href: "/kontakt", t: "Kontakt" },
] as const;

/** Leistungen nach Anlass sortiert: So findet man sich in acht Angeboten sofort zurecht. */
export const LEISTUNGEN_GROUPS = [
  { t: "Jeden Monat", d: "Damit der Alltag läuft.", items: ["/leistungen/finanzbuchhaltung", "/leistungen/lohn-hr", "/leistungen/jahresabschluss-steuererklaerung"] },
  { t: "Mit Blick nach vorn", d: "Damit Entscheidungen sitzen.", items: ["/leistungen/steuerliche-gestaltung-holding", "/leistungen/cfo-service"] },
  { t: "Wenn sich etwas ändert", d: "Gründen, wechseln, übergeben.", items: ["/leistungen/gmbh-gruendung", "/steuerberater-wechseln", "/leistungen/unternehmensbewertung-nachfolge"] },
] as const;
