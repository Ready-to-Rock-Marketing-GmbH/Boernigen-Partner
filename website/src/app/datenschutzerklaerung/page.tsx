import type { Metadata } from "next";
import { PageHead } from "@/components/PageHead";
import { Container } from "@/components/ui";
import { meta } from "@/lib/seo";
import { KANZLEI, STANDORTE } from "@/lib/site";

export const metadata: Metadata = meta({ title: "Datenschutzerklärung | Börnigen & Partners Steuerberater", description: "Wie Börnigen & Partners personenbezogene Daten auf dieser Website verarbeitet: Formulare, Einwilligung, Analyse- und Marketingdienste und Ihre Rechte.", path: "/datenschutzerklaerung" });

export default function Page() {
  return (
    <>
      <PageHead crumbs={[["Datenschutzerklärung", "/datenschutzerklaerung"]]} h1="Datenschutz" lead="Hier lesen Sie, welche Daten wir auf dieser Website verarbeiten und wofür. Analyse- und Marketingdienste setzen wir nur ein, wenn Sie vorher eingewilligt haben." />
      <Container className="prose py-14 sm:py-20">
        <h2>1. Verantwortlicher</h2>
        <p>{KANZLEI.firma}<br />{STANDORTE[0].strasse}, {STANDORTE[0].plz} {STANDORTE[0].ort}<br />Telefon: <a href={KANZLEI.telefonHref}>{KANZLEI.telefon}</a><br />E-Mail: <a href={`mailto:${KANZLEI.email}`}>{KANZLEI.email}</a></p>
        <p>Unseren Datenschutzbeauftragten erreichen Sie unter der oben genannten Anschrift und unter <a href="mailto:datenschutz@bup-steuerberater.de">datenschutz@bup-steuerberater.de</a>.</p>
        <h2>2. Aufruf der Website</h2>
        <p>Beim Aufruf überträgt Ihr Browser automatisch technische Daten an den Server: IP-Adresse, Datum und Uhrzeit, aufgerufene Seite, zuvor besuchte Seite, Browser und Betriebssystem. Das ist erforderlich, um die Website auszuliefern sowie ihre Stabilität und Sicherheit zu gewährleisten. Rechtsgrundlage ist Art. 6 Abs. 1 Buchst. f DSGVO. Unser berechtigtes Interesse ist der sichere Betrieb. Wir nutzen die Daten nicht, um Rückschlüsse auf Ihre Person zu ziehen. Protokolldaten werden nach kurzer Zeit automatisch gelöscht.</p>
        <h2>3. Hosting</h2>
        <p>Die Website wird bei der Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA, gehostet. Vercel verarbeitet die unter Ziffer 2 genannten Daten in unserem Auftrag nach Art. 28 DSGVO. Eine Übermittlung in die USA ist möglich. Sie stützt sich auf das EU-US Data Privacy Framework beziehungsweise auf Standardvertragsklauseln.</p>
        <h2>4. Kontaktformular, Anruf und E-Mail</h2>
        <p>Wenn Sie uns schreiben oder anrufen, verarbeiten wir Ihre Angaben, um Ihr Anliegen zu bearbeiten. Rechtsgrundlage ist Art. 6 Abs. 1 Buchst. b DSGVO, soweit es um ein Mandat oder dessen Anbahnung geht, sonst Art. 6 Abs. 1 Buchst. f DSGVO. Haben Sie im Formular eingewilligt, ist zusätzlich Art. 6 Abs. 1 Buchst. a DSGVO Rechtsgrundlage. Wir löschen die Daten, sobald sie nicht mehr benötigt werden und keine Aufbewahrungspflichten bestehen.</p>
        <h2>5. Anfrage für ein Erstgespräch</h2>
        <p>Im Formular fragen wir Umsatzgröße, Rechtsform, Branche, Mitarbeiterzahl, Anlass und Ihre Kontaktdaten ab. So können wir einschätzen, ob wir die passende Kanzlei für Sie sind, und das Gespräch vorbereiten. Rechtsgrundlagen sind Art. 6 Abs. 1 Buchst. a und b DSGVO. Bei der technischen Verarbeitung und Verwaltung der Anfragen unterstützt uns die Ready-to-Rock-Marketing GmbH (Kanzlei Brands) als Auftragsverarbeiter nach Art. 28 DSGVO.</p>
        <h2>6. Bewerbungen</h2>
        <p>Bewerben Sie sich über unser Formular oder per E-Mail, verarbeiten wir Name, Kontaktdaten, Berufserfahrung, Ihre Nachricht und angehängte Unterlagen, um über ein Beschäftigungsverhältnis zu entscheiden. Rechtsgrundlagen sind Art. 6 Abs. 1 Buchst. b DSGVO und § 26 BDSG. Kommt es zu keiner Einstellung, löschen wir die Daten spätestens sechs Monate nach Abschluss des Verfahrens, sofern Sie keiner längeren Speicherung zugestimmt haben.</p>
        <h2>7. Versand der Formulare</h2>
        <p>Für die Zustellung der Formularnachrichten nutzen wir den Dienst Resend der Plus Five Five, Inc., USA, als Auftragsverarbeiter. Übermittlungen in die USA stützen sich auf Standardvertragsklauseln beziehungsweise das EU-US Data Privacy Framework.</p>
        <h2>8. Cookies und Einwilligung</h2>
        <p>Technisch notwendige Speicherungen setzen wir ein, damit die Website funktioniert und wir Ihre Auswahl zur Einwilligung festhalten können. Rechtsgrundlage ist § 25 Abs. 2 TDDDG in Verbindung mit Art. 6 Abs. 1 Buchst. f DSGVO.</p>
        <p>Alle weiteren Cookies und vergleichbaren Techniken, also die unter Ziffer 9 und 10 genannten Dienste, werden erst geladen, wenn Sie im Einwilligungsfenster zugestimmt haben. Rechtsgrundlagen sind § 25 Abs. 1 TDDDG und Art. 6 Abs. 1 Buchst. a DSGVO. Sie können Ihre Einwilligung jederzeit mit Wirkung für die Zukunft widerrufen oder ändern. Lehnen Sie ab, können Sie die Website ohne Einschränkung nutzen.</p>
        <h2>9. Analyse mit Google Analytics</h2>
        <p>Mit Ihrer Einwilligung nutzen wir Google Analytics 4, einen Dienst der Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland. Google Analytics setzt Cookies und erfasst unter anderem aufgerufene Seiten, Verweildauer, ungefähren Standort, Geräte- und Browserdaten sowie Klicks und abgesendete Formulare. IP-Adressen werden nicht dauerhaft gespeichert. Wir sehen daraus, welche Inhalte genutzt werden, und verbessern damit unser Angebot.</p>
        <p>Die Dienste binden wir über den Google Tag Manager ein. Er verwaltet die eingebundenen Dienste und wertet selbst keine Daten aus. Google verarbeitet Daten in unserem Auftrag nach Art. 28 DSGVO. Eine Übermittlung an die Google LLC in den USA ist möglich. Sie stützt sich auf das EU-US Data Privacy Framework beziehungsweise auf Standardvertragsklauseln. Die Daten werden nach 14 Monaten gelöscht.</p>
        <h2>10. Marketing und Erfolgsmessung von Anzeigen</h2>
        <p>Wir schalten Anzeigen bei Google und bei Meta (Facebook und Instagram). Um zu erkennen, ob eine Anzeige zu einer Anfrage geführt hat, und um Anzeigen passender auszuspielen, setzen wir mit Ihrer Einwilligung folgende Dienste ein:</p>
        <ul>
          <li><strong>Google Ads</strong> (Conversion-Messung und Remarketing) der Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland. Haben Sie auf eine unserer Anzeigen geklickt, erkennt Google, ob Sie anschließend zum Beispiel ein Formular abgesendet haben.</li>
          <li><strong>Meta Pixel</strong> der Meta Platforms Ireland Limited, Merrion Road, Dublin 4, D04 X2K5, Irland. Der Dienst erfasst Seitenaufrufe und abgesendete Formulare und ordnet sie, soweit vorhanden, Ihrem Facebook- oder Instagram-Konto zu. Für die Erhebung und Übermittlung der Daten sind wir gemeinsam mit Meta verantwortlich (Art. 26 DSGVO). Die weitere Verarbeitung verantwortet Meta allein.</li>
        </ul>
        <p>Die Anbieter können Daten in die USA übermitteln. Grundlage sind das EU-US Data Privacy Framework beziehungsweise Standardvertragsklauseln. Wir selbst erhalten nur zusammengefasste Auswertungen und können einzelne Besucher nicht identifizieren. Näheres finden Sie in den Datenschutzhinweisen von <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google</a> und <a href="https://www.facebook.com/privacy/policy" target="_blank" rel="noopener noreferrer">Meta</a>.</p>
        <h2>11. Links zu anderen Diensten</h2>
        <p>Wir verlinken auf unsere Profile bei Instagram, Facebook und LinkedIn, auf Google Maps sowie auf unsere Mandantenportale. Es handelt sich um einfache Links, nicht um eingebundene Plugins. Daten werden erst übertragen, wenn Sie einen Link anklicken. Danach gilt die Datenschutzerklärung des jeweiligen Anbieters.</p>
        <h2>12. Weitergabe von Daten</h2>
        <p>Wir geben Daten nur weiter, wenn Sie eingewilligt haben, wenn es für die Erfüllung eines Vertrags nötig ist, wenn wir gesetzlich dazu verpflichtet sind oder wenn es zur Geltendmachung von Rechtsansprüchen erforderlich ist. Unabhängig davon gilt für uns die berufliche Verschwiegenheitspflicht nach § 57 StBerG.</p>
        <h2>13. Ihre Rechte</h2>
        <ul>
          <li>Auskunft über die zu Ihrer Person gespeicherten Daten (Art. 15 DSGVO), soweit die Verschwiegenheitspflicht nach § 83 StBerG dem nicht entgegensteht</li>
          <li>Berichtigung unrichtiger Daten (Art. 16 DSGVO)</li>
          <li>Löschung (Art. 17 DSGVO) und Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
          <li>Datenübertragbarkeit (Art. 20 DSGVO)</li>
          <li>Widerspruch gegen Verarbeitungen auf Grundlage berechtigter Interessen (Art. 21 DSGVO)</li>
          <li>Widerruf einer Einwilligung jederzeit mit Wirkung für die Zukunft (Art. 7 Abs. 3 DSGVO)</li>
        </ul>
        <p>Schreiben Sie uns dafür einfach an <a href="mailto:datenschutz@bup-steuerberater.de">datenschutz@bup-steuerberater.de</a>.</p>
        <p>Außerdem können Sie sich bei einer Aufsichtsbehörde beschweren. Für uns zuständig ist das Bayerische Landesamt für Datenschutzaufsicht, Promenade 18, 91522 Ansbach, <a href="https://www.lda.bayern.de" target="_blank" rel="noopener noreferrer">www.lda.bayern.de</a>.</p>
        <h2>14. Stand</h2>
        <p>Dezember 2026. Wir passen diese Erklärung an, wenn sich die Website oder die Rechtslage ändert.</p>
      </Container>
    </>
  );
}
