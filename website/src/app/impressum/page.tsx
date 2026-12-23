import type { Metadata } from "next";
import { PageHead } from "@/components/PageHead";
import { Container } from "@/components/ui";
import { meta } from "@/lib/seo";
import { KANZLEI, STANDORTE } from "@/lib/site";

export const metadata: Metadata = meta({ title: "Impressum | Börnigen & Partners Steuerberater", description: "Anbieterkennzeichnung, berufsrechtliche Angaben und Kontakt der Börnigen & Partners Steuerberatungsgesellschaft mbH in Unterföhring bei München.", path: "/impressum" });

export default function Page() {
  return (
    <>
      <PageHead crumbs={[["Impressum", "/impressum"]]} h1="Impressum" lead="Angaben gemäß § 5 DDG." />
      <Container className="prose py-14 sm:py-20">
        <h2>Anbieter</h2>
        <p>{KANZLEI.firma}<br />{STANDORTE[0].strasse}<br />{STANDORTE[0].plz} {STANDORTE[0].ort}</p>
        <p>Weiteres Büro:<br />{STANDORTE[1].strasse}<br />{STANDORTE[1].plz} {STANDORTE[1].ort}</p>
        <p>Telefon: <a href={KANZLEI.telefonHref}>{KANZLEI.telefon}</a><br />E-Mail: <a href={`mailto:${KANZLEI.email}`}>{KANZLEI.email}</a></p>
        <h2>Vertretung und Register</h2>
        <p>Geschäftsführende Partner: Jan Börnigen, Petra Börnigen<br />Registergericht: Amtsgericht München<br />Registernummer: HRB 215426<br />Steuernummer: 143/121/50612</p>
        <h2>Berufsrechtliche Angaben</h2>
        <p>Jan Börnigen, Diplom-Kaufmann, Steuerberater<br />Petra Börnigen, Diplom-Kauffrau, Steuerberaterin</p>
        <p>Die gesetzliche Berufsbezeichnung „Steuerberater“ beziehungsweise „Steuerberaterin“ wurde in der Bundesrepublik Deutschland verliehen. Beide sind Mitglied der Steuerberaterkammer München.</p>
        <p>Zuständige Aufsichtsbehörde:<br />Steuerberaterkammer München, Körperschaft des öffentlichen Rechts<br />Nederlinger Straße 9, 80638 München<br />Telefon 089 157902-0<br />E-Mail: info@stbk-muc.de<br /><a href="https://www.stbk-muc.de" target="_blank" rel="noopener noreferrer">www.stbk-muc.de</a></p>
        <p>Es gelten folgende berufsrechtliche Regelungen:</p>
        <ul><li>Steuerberatungsgesetz (StBerG)</li><li>Durchführungsverordnung zum Steuerberatungsgesetz (DVStB)</li><li>Steuerberatervergütungsverordnung (StBVV)</li><li>Berufsordnung der Bundessteuerberaterkammer (BOStB)</li></ul>
        <p>Die Regelungen sind über die <a href="https://www.bstbk.de" target="_blank" rel="noopener noreferrer">Bundessteuerberaterkammer</a> und die Steuerberaterkammer München einsehbar.</p>
        <h2>Verantwortlich für den Inhalt</h2>
        <p>Jan Börnigen, Anschrift wie oben.</p>
        <h2>Hinweis zu den Inhalten</h2>
        <p>Die Informationen auf dieser Website sind allgemeiner Art. Sie ersetzen keine steuerliche oder rechtliche Beratung im Einzelfall. Für Inhalte verlinkter externer Seiten sind deren Betreiber verantwortlich.</p>
        <h2>Bildnachweis</h2>
        <p>Fotos: Börnigen & Partners. Logos und Siegel gehören den jeweiligen Rechteinhabern.</p>
      </Container>
    </>
  );
}
