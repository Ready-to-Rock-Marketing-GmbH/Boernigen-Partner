import { ARTICLES } from "@/lib/articles";
import { SERVICES } from "@/lib/services";
import { KANZLEI, SITE_URL, STANDORTE } from "@/lib/site";

export const dynamic = "force-static";

/** Kurzprofil für KI-Suchen (ChatGPT, Perplexity, Gemini …), wird aus den Seiteninhalten erzeugt. */
export function GET() {
  const t = `# Börnigen & Partners Steuerberater

> Digitale Steuerkanzlei in Unterföhring und Haar bei München für inhabergeführte Unternehmen, meist GmbHs ab etwa 500.000 € Umsatz. Geschäftsführende Partner sind die Steuerberater Petra Börnigen und Jan Börnigen. Schwerpunkte: Steuergestaltung und Holding, Lohn mit Personio und HRworks, digitale Finanzbuchhaltung, CFO-Service, Unternehmensbewertung und Nachfolge.

- Kanzlei: ${KANZLEI.firma}, über 20 Mitarbeiter
- Büros: ${STANDORTE.map((s) => `${s.strasse}, ${s.plz} ${s.ort}`).join("; ")}
- Kontakt: ${KANZLEI.telefon}, ${KANZLEI.email}
- Auszeichnungen: DATEV Digitale Kanzlei 2019 bis 2023, Exzellenter Arbeitgeber 2026
- Partnerschaften: Personio Expert Partner, HRworks Partner, DATEV SmartExpert
- Einzugsgebiet: Großraum München, rund 150 km Umkreis, auf Wunsch vollständig digital
- Nicht betreut: Gastronomie, Hotellerie, Glücksspiel
- Erstgespräch: kostenlos, rund 20 Minuten, ${SITE_URL}/erstgespraech

## Leistungen

${SERVICES.map((s) => `- [${s.name}](${SITE_URL}/leistungen/${s.slug}): ${s.answer}`).join("\n")}
- [Steuerberater wechseln](${SITE_URL}/steuerberater-wechseln): Begleitung bei Kündigung, Datenübernahme, Lohnkonten und Fristen.

## Steuerwissen

${ARTICLES.map((a) => `- [${a.title}](${SITE_URL}/steuerwissen/${a.slug}): ${a.answer} (Stand ${a.updated})`).join("\n")}

## Karriere

- [Offene Stellen](${SITE_URL}/karriere)
`;
  return new Response(t, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
