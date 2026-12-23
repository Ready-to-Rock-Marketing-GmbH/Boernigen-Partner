import type { QA } from "@/components/Faq";

export type Visual = "dividend" | "payroll" | "bookflow" | "deadlines" | "whatif" | "valuation" | "founding";

export type Service = {
  slug: string;
  name: string;
  seo: { title: string; description: string };
  h1: string;
  lead: string;
  /** Ein Satz, der die Leistung eindeutig definiert – auch für KI-Suchen zitierbar. */
  answer: string;
  visual: Visual;
  visualHead: { t: string; s: string };
  /** Alltag vorher → nachher */
  shift: { from: string; to: string }[];
  scope: { t: string; d: string }[];
  fit: { yes: string[]; no: string };
  faq: QA[];
  articles: string[];
  next: string[];
  cta: string;
};

export const SERVICES: Service[] = [
  {
    slug: "steuerliche-gestaltung-holding",
    name: "Steuerliche Gestaltung & Holding",
    seo: {
      title: "Holding & Steuergestaltung für GmbH | Steuerberater München",
      description: "Holding, Geschäftsführergehalt, Rechtsform: Wir prüfen, welche Struktur zu Ihrem Unternehmen passt, und setzen sie um. Kostenloses Erstgespräch in München.",
    },
    h1: "Struktur & Spielraum.",
    lead: "Die meisten Unternehmen wachsen schneller als ihre Struktur. Wir prüfen, ob Rechtsform, Geschäftsführergehalt und Beteiligungen noch zu dem passen, was Sie vorhaben.",
    answer: "Steuerliche Gestaltung heißt, Entscheidungen so zu treffen, dass ihre steuerlichen Folgen vorher bekannt sind: bei Rechtsform, Holding, Vergütung, Investition und Verkauf.",
    visual: "dividend",
    visualHead: { t: "Wohin mit dem Gewinn?", s: "Eine Frage, zwei Wege. Das Gesetz behandelt eine Ausschüttung an Sie privat ganz anders als eine an Ihre Holding." },
    shift: [
      { from: "Von der Kanzlei kommt nichts", to: "Vorschläge liegen im Herbst auf dem Tisch" },
      { from: "Holding? Hat ein Bekannter auch", to: "Eine Rechnung, ob sie sich für Sie lohnt" },
      { from: "Geschäftsführergehalt nach Gefühl", to: "Vergütung mit Vergleichswerten und Beschluss" },
    ],
    scope: [
      { t: "Holdingstruktur", d: "Prüfung, Aufbau und laufende Betreuung, auch wenn Ihre GmbH schon besteht." },
      { t: "Geschäftsführervergütung", d: "Gehalt, Tantieme, Pension und Firmenwagen: angemessen und sauber dokumentiert." },
      { t: "Rechtsformwechsel", d: "Vom Einzelunternehmen in die GmbH, von der GmbH in die Gruppe." },
      { t: "Investitionen", d: "Zeitpunkt, Abschreibung und Finanzierung so geplant, dass sie zusammenpassen." },
      { t: "Verlustvorträge", d: "Alte Verluste nutzen und beim Gesellschafterwechsel nicht versehentlich verlieren." },
      { t: "Vermögen im Unternehmen", d: "Immobilien, Beteiligungen und Rücklagen vom operativen Risiko trennen." },
    ],
    fit: {
      yes: ["Ihre GmbH macht mehr Gewinn, als Sie privat brauchen", "Sie planen Beteiligungen, Immobilien oder ein zweites Geschäft", "Sie denken über Verkauf oder Nachfolge nach"],
      no: "Brauchen Sie den gesamten Gewinn privat, bringt eine Holding oft mehr Aufwand als Nutzen. Dann sagen wir Ihnen das auch.",
    },
    faq: [
      { q: "Ab wann lohnt sich eine Holding?", a: "Entscheidend ist nicht der Umsatz, sondern ob Gewinne dauerhaft im Unternehmen bleiben oder weiter investiert werden sollen. Dann kann eine Holding sinnvoll sein. Dagegen stehen laufende Kosten für eine zweite Gesellschaft mit eigenem Jahresabschluss." },
      { q: "Kann ich eine Holding nachträglich gründen?", a: "Ja. Häufig werden die Anteile an der bestehenden GmbH in eine neue Holding eingebracht. Unter bestimmten Voraussetzungen geht das ohne Aufdeckung stiller Reserven. Danach gelten Sperrfristen, zum Beispiel sieben Jahre bei einem späteren Verkauf." },
      { q: "Wie hoch darf mein Geschäftsführergehalt sein?", a: "So hoch, wie es auch ein fremder Geschäftsführer in einem vergleichbaren Unternehmen bekäme. Liegt es darüber, droht eine verdeckte Gewinnausschüttung. Wichtig sind klare Vereinbarungen im Voraus und ein Vergleich mit Branchenwerten." },
      { q: "Ist das alles legal?", a: "Ja. Wir nutzen Wahlrechte und Strukturen, die das Gesetz ausdrücklich vorsieht, und dokumentieren jeden Schritt nachvollziehbar." },
    ],
    articles: ["holding-gmbh-wann-sinnvoll", "geschaeftsfuehrergehalt-gmbh", "verlustvortrag-gmbh-nutzen"],
    next: ["cfo-service", "unternehmensbewertung-nachfolge"],
    cta: "Passt Ihre Struktur & Ihr Plan zusammen?",
  },
  {
    slug: "lohn-hr",
    name: "Lohn & HR",
    seo: {
      title: "Lohnabrechnung mit Personio & DATEV | Steuerberater München",
      description: "Lohnabrechnung ohne Excel und E-Mail-Listen: Wir verbinden Personio oder HRworks mit DATEV. Personio Expert Partner in Unterföhring bei München.",
    },
    h1: "Lohn & HR in einem Fluss.",
    lead: "Krankmeldung, Gehaltserhöhung, neuer Kollege: Ihr Personalsystem schickt alles direkt an uns. Kein Abtippen, keine Excel-Liste am 20. des Monats.",
    answer: "Börnigen & Partners rechnet Löhne mit DATEV ab und bindet HR-Systeme wie Personio und HRworks an. Die Kanzlei ist Personio Expert Partner und HRworks Partner.",
    visual: "payroll",
    visualHead: { t: "Sie klicken & wir rechnen ab.", s: "Probieren Sie es aus. Wählen Sie ein Ereignis und sehen Sie, was danach passiert." },
    shift: [
      { from: "Excel-Liste per E-Mail", to: "Daten kommen aus dem HR-System" },
      { from: "Rückfragen am Abrechnungstag", to: "Fehlende Angaben fallen vorher auf" },
      { from: "Lohnunterlagen im Ordner", to: "Eine digitale Akte für alles" },
    ],
    scope: [
      { t: "Laufende Abrechnung", d: "Gehälter, Stundenlöhne, Minijobs, Werkstudenten, Geschäftsführer." },
      { t: "Personio und HRworks", d: "Einrichtung der Schnittstelle, Lohnarten, Testabrechnung und Begleitung im Betrieb." },
      { t: "Digitale Lohnakte", d: "Entgeltunterlagen so geführt, wie es die Sozialversicherungsprüfung verlangt." },
      { t: "Gehaltsoptimierung", d: "Jobticket, Sachbezug, Jobrad, betriebliche Altersvorsorge: Was kommt netto wirklich an?" },
      { t: "Prüfungen", d: "Wir begleiten Lohnsteuer-Außenprüfung und Prüfung der Rentenversicherung." },
      { t: "Meldungen und Fristen", d: "Sozialversicherung, Berufsgenossenschaft und Lohnsteuer im Blick." },
    ],
    fit: {
      yes: ["Sie nutzen Personio, HRworks oder möchten damit starten", "Ihr Team wächst, und die Abrechnung hält nicht mehr Schritt", "Sie wollen Steuern und Lohn bei einem Ansprechpartner"],
      no: "Sie möchten Lohnunterlagen dauerhaft auf Papier einreichen? Dann passen wir nicht zusammen.",
    },
    faq: [
      { q: "Welche HR-Systeme binden Sie an?", a: "Schwerpunkt sind Personio, dort sind wir Expert Partner, und HRworks, dort sind wir Partner. Für andere Systeme prüfen wir die Anbindung an DATEV im Einzelfall." },
      { q: "Müssen Lohnunterlagen digital geführt werden?", a: "Ja. Begleitende Entgeltunterlagen sind seit 2022 elektronisch zu führen. Arbeitgeber konnten sich davon befreien lassen. Nach dem im Dezember 2026 beschlossenen Gesetz laufen diese Befreiungen spätestens Ende 2027 aus." },
      { q: "Übernehmen Sie auch nur die Lohnabrechnung?", a: "Das klären wir im Erstgespräch. Am meisten haben Sie davon, wenn Lohn, Buchhaltung und Steuern zusammenlaufen, weil dann niemand Daten doppelt pflegt." },
      { q: "Wann ist ein guter Zeitpunkt für den Wechsel?", a: "Der Jahreswechsel ist am einfachsten, weil die Jahreswerte neu beginnen. Ein Wechsel im laufenden Jahr ist ebenfalls möglich, dann übernehmen wir die bisherigen Lohnkonten." },
    ],
    articles: ["lohn-2027-aenderungen", "digitale-lohnakte-pflicht", "personio-datev-lohnabrechnung"],
    next: ["finanzbuchhaltung", "cfo-service"],
    cta: "Nie wieder Listen & Rückfragen.",
  },
  {
    slug: "finanzbuchhaltung",
    name: "Finanzbuchhaltung",
    seo: {
      title: "Digitale Finanzbuchhaltung mit DATEV | Steuerberater München",
      description: "Belege digital, Bankdaten automatisch, Zahlen jeden Monat aktuell. Finanzbuchhaltung mit DATEV Unternehmen online für Unternehmen im Raum München.",
    },
    h1: "Belege rein & Überblick raus.",
    lead: "Rechnungen, Kontoauszüge und Belege fließen automatisch zu uns. Sie sehen, wo Ihr Unternehmen steht, solange Sie noch etwas ändern können.",
    answer: "Digitale Finanzbuchhaltung bedeutet: Bankumsätze, Rechnungen und Belege laufen elektronisch in DATEV Unternehmen online ein, werden dort gebucht und stehen als aktuelle Auswertung bereit.",
    visual: "bookflow",
    visualHead: { t: "Vier Quellen & ein klares Bild.", s: "Ihre Buchhaltungskraft tippt nicht mehr ab. Sie prüft, mahnt und steuert. Genau dafür haben Sie sie eingestellt." },
    shift: [
      { from: "Ordner zum Steuerberater fahren", to: "Beleg fotografieren, fertig" },
      { from: "BWA kommt, wenn sie nichts mehr nützt", to: "Zahlen jeden Monat aktuell" },
      { from: "Niemand erklärt die Zahlen", to: "Auswertungen, die Sie verstehen" },
    ],
    scope: [
      { t: "Laufende Buchhaltung", d: "Vollständig bei uns oder geteilt mit Ihrem Team, so wie es passt." },
      { t: "E-Rechnung", d: "Empfang, Ausstellung und Archivierung nach den Regeln ab 2027." },
      { t: "Vorsysteme anbinden", d: "Warenwirtschaft, Shop, Kasse oder Rechnungsprogramm liefern direkt nach DATEV." },
      { t: "Auswertungen", d: "BWA, Kostenstellen und eigene Kennzahlen statt Standardausdruck." },
      { t: "Zahlungen und Mahnwesen", d: "Offene Posten im Blick, Überweisungen direkt aus dem Beleg vorbereitet." },
      { t: "Umsatzsteuer", d: "Voranmeldungen, Dauerfristverlängerung und Geschäfte mit dem Ausland." },
    ],
    fit: {
      yes: ["Sie wollen Entscheidungen auf aktuelle Zahlen stützen", "Ihr Team verbringt zu viel Zeit mit Belegen", "Sie arbeiten digital oder sind bereit dazu"],
      no: "Bargeldintensive Betriebe wie Gastronomie, Hotellerie und Glücksspiel betreuen wir nicht.",
    },
    faq: [
      { q: "Muss ich meine Software wechseln?", a: "Meistens nicht. Wir prüfen, ob Ihre Programme eine Schnittstelle zu DATEV haben, und richten sie ein. Erst wenn das nicht geht, sprechen wir über Alternativen." },
      { q: "Was brauche ich für den Start?", a: "Einen Zugang zu DATEV Unternehmen online, die Freigabe Ihrer Bankkonten und eine kurze Einweisung. Um den Rest kümmern wir uns." },
      { q: "Können wir einen Teil selbst buchen?", a: "Ja. Viele Unternehmen erfassen Rechnungen und Zahlungen selbst und überlassen uns Prüfung, Umsatzsteuer und Abschlussbuchungen." },
      { q: "Gilt die E-Rechnungspflicht auch für uns?", a: "Empfangen müssen Unternehmen E-Rechnungen im Inland seit 2025. Ausstellen müssen sie ab 2027 alle mit mehr als 800.000 € Vorjahresumsatz und ab 2028 grundsätzlich alle übrigen, jeweils für Umsätze an andere inländische Unternehmen." },
    ],
    articles: ["e-rechnung-pflicht-2027", "jahresabschluss-fristen-gmbh", "steuern-planen-gmbh-jahresende"],
    next: ["cfo-service", "jahresabschluss-steuererklaerung"],
    cta: "Schluss mit Ordnern & Abtippen.",
  },
  {
    slug: "jahresabschluss-steuererklaerung",
    name: "Jahresabschluss & Steuererklärung",
    seo: {
      title: "Jahresabschluss & Steuererklärung GmbH | Steuerberater München",
      description: "Jahresabschluss, Steuererklärungen und Bescheidprüfung für GmbH und Unternehmer im Raum München. Früh fertig und verständlich erklärt.",
    },
    h1: "Abschluss & Ausblick.",
    lead: "Ein Jahresabschluss ist mehr als Pflicht. Er zeigt, was funktioniert hat, was Ihre Bank sehen will und was wir im nächsten Jahr anders machen.",
    answer: "Der Jahresabschluss einer GmbH besteht mindestens aus Bilanz sowie Gewinn- und Verlustrechnung und bei vielen Gesellschaften einem Anhang. Er ist Grundlage für Steuererklärungen, Bankgespräche und Gewinnverwendung.",
    visual: "deadlines",
    visualHead: { t: "Fristen kennen & früher fertig sein.", s: "Fünf Termine bestimmen den Abschluss einer kleinen GmbH. Wir behalten sie im Blick, damit Sie es nicht müssen." },
    shift: [
      { from: "Der Abschluss kommt kurz vor Fristende", to: "Planbarer Ablauf mit festen Terminen" },
      { from: "Die Nachzahlung kommt überraschend", to: "Sie kennen die Größenordnung vorher" },
      { from: "40 Seiten ohne Erklärung", to: "Ein Gespräch, in dem es Klick macht" },
    ],
    scope: [
      { t: "Jahresabschluss", d: "Bilanz, Gewinn- und Verlustrechnung und Anhang für GmbH, UG, GmbH & Co. KG und Einzelunternehmen." },
      { t: "Steuererklärungen", d: "Körperschaft-, Gewerbe-, Umsatz- und Einkommensteuer aus einer Hand." },
      { t: "Bescheidprüfung", d: "Wir gleichen jeden Bescheid mit der Erklärung ab und legen bei Fehlern Einspruch ein." },
      { t: "Offenlegung", d: "Fristgerechte Übermittlung an das Unternehmensregister, so knapp wie das Gesetz erlaubt." },
      { t: "Bank und Investoren", d: "Unterlagen so aufbereitet, dass Kreditgeber schnell entscheiden können." },
      { t: "Betriebsprüfung", d: "Vorbereitung, Begleitung und Schlussbesprechung mit dem Finanzamt." },
    ],
    fit: {
      yes: ["Sie wollen den Abschluss, bevor er veraltet ist", "Sie brauchen Zahlen für Bank, Gesellschafter oder Investoren", "Sie möchten verstehen, was in Ihrer Bilanz steht"],
      no: "Wer nur eine einzelne private Steuererklärung braucht, ist bei einer kleineren Kanzlei oder einem Lohnsteuerhilfeverein besser aufgehoben.",
    },
    faq: [
      { q: "Bis wann muss der Jahresabschluss einer GmbH fertig sein?", a: "Kleine Kapitalgesellschaften haben für die Aufstellung sechs Monate nach dem Bilanzstichtag Zeit, mittelgroße und große drei Monate. Offengelegt werden muss der Abschluss spätestens nach zwölf Monaten." },
      { q: "Bis wann sind die Steuererklärungen fällig?", a: "Mit Steuerberater endet die Frist grundsätzlich Ende Februar des übernächsten Jahres. Für 2025 ist das wegen des Wochenendes der 1. März 2027, für 2026 der 29. Februar 2028. Das Finanzamt kann Erklärungen aber früher anfordern." },
      { q: "Können Sie einen verspäteten Abschluss aufholen?", a: "In vielen Fällen ja. Sprechen Sie uns früh an, damit wir mit Finanzamt und Unternehmensregister die nächsten Schritte klären können." },
      { q: "Was passiert, wenn der Bescheid falsch ist?", a: "Die Einspruchsfrist beträgt einen Monat. Wir prüfen Bescheide deshalb direkt nach Eingang und melden uns, wenn etwas nicht stimmt." },
    ],
    articles: ["jahresabschluss-fristen-gmbh", "steuern-planen-gmbh-jahresende", "verlustvortrag-gmbh-nutzen"],
    next: ["finanzbuchhaltung", "steuerliche-gestaltung-holding"],
    cta: "Früher fertig & besser vorbereitet.",
  },
  {
    slug: "cfo-service",
    name: "CFO-Service",
    seo: {
      title: "CFO as a Service: externer Finanzchef | München",
      description: "Externer CFO für wachsende Unternehmen: Finanzplanung, Liquidität, Controlling und Sparring bei großen Entscheidungen. Kanzlei bei München.",
    },
    h1: "Finanzchef & Sparringspartner.",
    lead: "Einstellen, investieren, zukaufen? Für solche Fragen haben Konzerne einen CFO. Sie haben uns. Jan Börnigen war selbst Finanzchef einer Konzerneinheit und kennt beide Seiten des Tisches.",
    answer: "CFO as a Service ist ein externer Finanzchef auf Zeit: Er übernimmt Finanzplanung, Liquiditätssteuerung und Controlling für Unternehmen, die noch keinen eigenen CFO brauchen.",
    visual: "whatif",
    visualHead: { t: "Erst rechnen & dann entscheiden.", s: "Schalten Sie ein Szenario dazu und sehen Sie, was mit Ihrer Liquidität passiert. Genau so arbeiten wir mit Ihren echten Zahlen." },
    shift: [
      { from: "Entscheidung aus dem Bauch", to: "Entscheidung mit drei Szenarien" },
      { from: "Blick auf den Kontostand", to: "Liquidität zwölf Monate im Voraus" },
      { from: "Allein vor der Bank", to: "Ein Partner, der ihre Sprache spricht" },
    ],
    scope: [
      { t: "Finanzplanung", d: "Umsatz, Kosten, Steuern und Liquidität in einem Modell, das mit Ihnen wächst." },
      { t: "Controlling", d: "Wenige Kennzahlen, die Ihr Geschäft wirklich erklären, monatlich besprochen." },
      { t: "Liquiditätssteuerung", d: "Engpässe erkennen, solange noch Zeit zum Handeln ist." },
      { t: "Bank und Finanzierung", d: "Unterlagen, Planrechnung und Begleitung im Gespräch." },
      { t: "Investition und Wachstum", d: "Neue Mitarbeiter, Standort oder Maschine: erst durchrechnen, dann unterschreiben." },
      { t: "Zukauf und Verkauf", d: "Zahlen prüfen, Preis einordnen, steuerliche Folgen kennen." },
    ],
    fit: {
      yes: ["Sie beschäftigen etwa 5 bis 50 Mitarbeiter und wachsen", "Große Entscheidungen stehen an", "Sie wünschen sich jemanden, der auch widerspricht"],
      no: "Ein CFO-Service braucht aktuelle Zahlen. Läuft Ihre Buchhaltung noch auf Papier, beginnen wir dort.",
    },
    faq: [
      { q: "Was ist der Unterschied zum Steuerberater?", a: "Der klassische Steuerberater schaut auf das abgelaufene Jahr. Ein CFO schaut nach vorn: Was passiert mit Gewinn, Liquidität und Steuern, wenn Sie diese Entscheidung treffen? Bei uns kommt beides von denselben Menschen." },
      { q: "Ab welcher Größe ist ein externer CFO sinnvoll?", a: "Oft dann, wenn mehrere Entscheidungen im Jahr das ganze Unternehmen betreffen, ein eigener Finanzchef aber noch zu groß wäre. Das ist häufig zwischen 5 und 50 Mitarbeitern der Fall." },
      { q: "Wie oft sprechen wir?", a: "Das legen wir gemeinsam fest. Üblich ist ein fester Termin im Quartal, bei Wachstum oder in engen Phasen auch monatlich." },
      { q: "Arbeiten Sie mit unserer Buchhaltung zusammen?", a: "Ja. Wir ersetzen Ihr Team nicht, sondern geben ihm Struktur und Ihnen den Überblick." },
    ],
    articles: ["steuern-planen-gmbh-jahresende", "unternehmenswert-berechnen", "holding-gmbh-wann-sinnvoll"],
    next: ["finanzbuchhaltung", "unternehmensbewertung-nachfolge"],
    cta: "Eine große Entscheidung & kein Finanzchef?",
  },
  {
    slug: "unternehmensbewertung-nachfolge",
    name: "Unternehmensbewertung & Nachfolge",
    seo: {
      title: "Unternehmensbewertung & Nachfolge | Steuerberater München",
      description: "Unternehmen kaufen, verkaufen oder übergeben: Bewertung, steuerliche Planung und Begleitung durch einen Steuerberater mit M&A-Erfahrung in München.",
    },
    h1: "Lebenswerk & Marktwert.",
    lead: "Sie verkaufen Ihr Unternehmen vermutlich nur einmal. Auf der anderen Seite sitzt oft jemand, der das ständig macht. Jan Börnigen hat das M&A-Geschäft eines Medienkonzerns verantwortet und kennt beide Rollen.",
    answer: "Eine Unternehmensbewertung ermittelt eine nachvollziehbare Wertspanne, meist mit Ertragswert-, DCF- oder Multiplikatorverfahren. Sie ist Grundlage für Kauf, Verkauf, Nachfolge, Erbschaft und Gesellschafterwechsel.",
    visual: "valuation",
    visualHead: { t: "Ein Preis & viele Wahrheiten.", s: "Jedes Verfahren beantwortet eine andere Frage. Wer nur eines kennt, verhandelt im Dunkeln." },
    shift: [
      { from: "Was ist es dir wert?", to: "Eine Spanne mit Begründung" },
      { from: "Steuern erst nach dem Notartermin", to: "Steuerfolgen vor der Unterschrift" },
      { from: "Nachfolge irgendwann", to: "Ein Plan mit Jahreszahlen" },
    ],
    scope: [
      { t: "Unternehmensbewertung", d: "Für Verkauf, Kauf, Schenkung, Erbfall oder Gesellschafterwechsel." },
      { t: "Verkauf vorbereiten", d: "Zahlen bereinigen, Unterlagen ordnen, Struktur prüfen. Am besten Jahre vorher." },
      { t: "Kauf prüfen", d: "Finanzielle und steuerliche Prüfung des Zielunternehmens, bevor Sie sich binden." },
      { t: "Familiennachfolge", d: "Schenkung, Nießbrauch und Betriebsvermögen steuerlich durchdacht." },
      { t: "Verhandlung", d: "Kaufpreisformel, Garantien und Earn-out aus Sicht der Zahlen, gemeinsam mit Ihrem Anwalt." },
      { t: "Nach dem Abschluss", d: "Kaufpreis anlegen, Holding nutzen, Übergang begleiten." },
    ],
    fit: {
      yes: ["Sie möchten in den nächsten Jahren verkaufen oder übergeben", "Sie wollen ein Unternehmen kaufen", "Ein Gesellschafter steigt ein oder aus"],
      no: "Wir vermitteln keine Käufer. Wir sorgen dafür, dass Sie mit den richtigen Zahlen am Tisch sitzen.",
    },
    faq: [
      { q: "Was kostet eine Unternehmensbewertung?", a: "Das hängt von Größe, Zweck und Datenlage ab. Eine grobe Einordnung ist deutlich weniger Aufwand als ein Gutachten für Gericht oder Finanzamt. Sie bekommen vorher ein klares Angebot." },
      { q: "Wann sollte ich mit der Nachfolge beginnen?", a: "So früh wie möglich, gerne fünf Jahre oder mehr vorher. Viele steuerliche Gestaltungen haben Haltefristen, die sonst nicht mehr einzuhalten sind." },
      { q: "Welches Bewertungsverfahren ist das richtige?", a: "Für ertragsstarke Unternehmen sind Ertragswert und DCF üblich, Multiplikatoren dienen als Marktvergleich. Der Substanzwert bildet meist nur die Untergrenze." },
      { q: "Zahle ich beim Verkauf weniger Steuern mit einer Holding?", a: "Verkauft eine Holding ihre GmbH-Anteile, sind 95 % des Gewinns steuerfrei. Das Geld liegt dann in der Holding. Eine kurz vor dem Verkauf gegründete Holding hilft wegen der Sperrfristen meist nicht mehr." },
    ],
    articles: ["unternehmenswert-berechnen", "holding-gmbh-wann-sinnvoll", "verlustvortrag-gmbh-nutzen"],
    next: ["steuerliche-gestaltung-holding", "cfo-service"],
    cta: "Den Wert kennen & in Ruhe verhandeln.",
  },
  {
    slug: "gmbh-gruendung",
    name: "GmbH-Gründung",
    seo: {
      title: "GmbH gründen mit Steuerberater | München & Unterföhring",
      description: "GmbH-Gründung von A bis Z: Struktur, Gesellschaftsvertrag, Finanzamt, Eröffnungsbilanz und erste Lohnabrechnung. Steuerberater bei München.",
    },
    h1: "Gründen & gleich richtig.",
    lead: "Die Gründung dauert Wochen, ihre Folgen begleiten Sie Jahre. Wir sorgen dafür, dass Struktur, Verträge und Steuern vom ersten Tag an zusammenpassen.",
    answer: "Bei einer GmbH-Gründung begleitet der Steuerberater die Wahl der Struktur, die steuerliche Seite des Gesellschaftsvertrags, die Anmeldung beim Finanzamt, die Eröffnungsbilanz und den Start von Buchhaltung und Lohn.",
    visual: "founding",
    visualHead: { t: "Sechs Schritte & klare Zuständigkeit.", s: "Bei jeder Gründung ziehen mehrere an einem Strang. So wissen Sie immer, wer gerade dran ist." },
    shift: [
      { from: "Muster aus dem Internet", to: "Vertrag, der zu den Gesellschaftern passt" },
      { from: "Gründungskosten privat bezahlt", to: "Kosten richtig vereinbart und verbucht" },
      { from: "Holding? Später vielleicht", to: "Von Anfang an mitgedacht" },
    ],
    scope: [
      { t: "Rechtsform und Struktur", d: "GmbH, UG, GmbH & Co. KG oder Holding: die Varianten im direkten Vergleich." },
      { t: "Steuerliche Vertragsprüfung", d: "Gründungskosten, Gewinnverteilung und Abfindung, abgestimmt mit Notar oder Anwalt." },
      { t: "Finanzamt und ELSTER", d: "Fragebogen zur steuerlichen Erfassung, Steuernummer und Umsatzsteuer-ID." },
      { t: "Eröffnungsbilanz", d: "Pflicht zum Start und Grundlage für alles, was folgt." },
      { t: "Geschäftsführergehalt", d: "Von Beginn an vereinbart und angemessen, auch wenn es klein anfängt." },
      { t: "Buchhaltung und Lohn", d: "Digitale Einrichtung, bevor der erste Beleg im Schuhkarton landet." },
    ],
    fit: {
      yes: ["Sie gründen mit einem tragfähigen Geschäftsmodell", "Sie wandeln ein laufendes Einzelunternehmen um", "Sie wollen von Anfang an digital arbeiten"],
      no: "Unser laufendes Angebot richtet sich an Unternehmen ab etwa 500.000 € Umsatz. Bei Neugründungen schauen wir, ob Ihr Plan dorthin führt.",
    },
    faq: [
      { q: "Wie viel Kapital brauche ich für eine GmbH?", a: "Das Stammkapital beträgt mindestens 25.000 €. Für die Anmeldung zum Handelsregister müssen bei einer Bargründung mindestens 12.500 € eingezahlt sein." },
      { q: "GmbH oder UG?", a: "Die UG geht mit weniger Kapital, muss aber jedes Jahr ein Viertel des Gewinns zurücklegen und wirkt auf manche Geschäftspartner weniger stabil. Wer das Kapital hat, fährt mit der GmbH meist besser." },
      { q: "Sollte ich gleich mit einer Holding gründen?", a: "Wenn Sie Gewinne langfristig investieren oder das Unternehmen später verkaufen möchten, ist der Anfang der einfachste Zeitpunkt. Später ist es möglich, aber mit Sperrfristen verbunden." },
      { q: "Wer zahlt die Gründungskosten?", a: "Die GmbH darf sie nur tragen, wenn das im Gesellschaftsvertrag ausdrücklich und mit einem Höchstbetrag geregelt ist. Fehlt die Klausel, droht eine verdeckte Gewinnausschüttung." },
    ],
    articles: ["gmbh-gruenden-steuer-checkliste", "geschaeftsfuehrergehalt-gmbh", "holding-gmbh-wann-sinnvoll"],
    next: ["steuerliche-gestaltung-holding", "lohn-hr"],
    cta: "Gründen Sie & wir halten den Rücken frei.",
  },
];

export const service = (slug: string) => SERVICES.find((s) => s.slug === slug);
