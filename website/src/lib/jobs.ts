export type Job = {
  slug: string;
  title: string;
  short: string;
  seo: { title: string; description: string };
  hook: string;
  facts: { umfang: string; ort: string; start: string };
  employmentType: string[];
  posted: string;
  tasks: string[];
  profile: string[];
  offer: string[];
  salary?: { min: number; max: number; unit: "HOUR" | "YEAR"; text: string };
};

const ORT = "Unterföhring, Haar oder Homeoffice";

/** Offene Stellen. Besetzt? Eintrag löschen, die Seite und das Google-Jobs-Markup verschwinden automatisch. */
export const JOBS: Job[] = [
  {
    slug: "bilanzbuchhalter-steuerfachwirt",
    title: "Erfahrener Bilanzbuchhalter oder Steuerfachwirt (m/w/d)",
    short: "Bilanzbuchhalter oder Steuerfachwirt",
    seo: { title: "Bilanzbuchhalter / Steuerfachwirt (m/w/d) bei München", description: "Anspruchsvolle Finanzbuchhaltung, eigene Mandate und Aussicht auf die Teamleitung. 30 Tage Urlaub, Homeoffice, keine Kernarbeitszeit. Jetzt bewerben." },
    hook: "Du kannst mehr als buchen. Hier baust du mit auf und kannst die Teamleitung Buchhaltung übernehmen.",
    facts: { umfang: "Voll- oder Teilzeit, auch 4 Tage", ort: ORT, start: "Nach Absprache" },
    employmentType: ["FULL_TIME", "PART_TIME"],
    posted: "2026-12-23",
    tasks: ["Anspruchsvolle Finanzbuchhaltungen, abgestimmt direkt mit den Mandanten", "Individuelle Auswertungen und Reportings, die Unternehmern wirklich helfen", "Digitale Vorsysteme einrichten und verbessern", "Erster Ansprechpartner für deine Mandanten sein", "Fristen im Blick behalten"],
    profile: ["Abschluss als Bilanzbuchhalter, Steuerfachwirt oder vergleichbar", "Rund sieben Jahre Berufserfahrung, davon mehrere in einer Steuerkanzlei", "Sicher in DATEV und MS Office", "Lust, Verantwortung zu übernehmen und Kollegen mitzunehmen"],
    offer: ["Perspektive auf die Teamleitung Buchhaltung", "Volle Kostenübernahme und Freistellung für Weiterbildung", "30 Tage Urlaub, keine Kernarbeitszeit, Homeoffice", "Firmenwagen möglich", "Einarbeitung mit festem Paten"],
  },
  {
    slug: "steuerberater",
    title: "Steuerberater (m/w/d)",
    short: "Steuerberater",
    seo: { title: "Steuerberater (m/w/d) in Unterföhring bei München", description: "Beraten statt verwalten: eigene Mandate, digitale Abläufe und direkte Zusammenarbeit mit den Partnern. Voll- oder Teilzeit, mobil möglich." },
    hook: "Beratung ist bei uns der Hauptteil der Arbeit. Nicht das, was am Freitagabend übrig bleibt.",
    facts: { umfang: "Voll- oder Teilzeit", ort: ORT, start: "Nach Absprache" },
    employmentType: ["FULL_TIME", "PART_TIME"],
    posted: "2026-12-23",
    tasks: ["Mandanten steuerlich und in ihren Abläufen beraten", "Jahresabschlüsse und Steuererklärungen verantworten", "Gestaltungen mit den Partnern entwickeln", "KI und neue Werkzeuge in den Kanzleialltag bringen"],
    profile: ["Bestelltes Steuerberaterexamen und fundierte Erfahrung mit Abschlüssen", "Freude am direkten Kontakt mit Unternehmern", "Neugier auf digitale Werkzeuge und KI", "Selbstständige, zuverlässige Arbeitsweise"],
    offer: ["Leistungsgerechte Bezahlung und Beteiligung am Erfolg", "Firmenwagen oder Jobrad auf Wunsch", "Arbeitsort frei wählbar, auch mobil", "Betriebliche Altersvorsorge, Jobticket, Sachbezug", "Flache Hierarchie, kurze Wege zu Petra und Jan"],
  },
  {
    slug: "steuerfachangestellter",
    title: "Steuerfachangestellter (m/w/d)",
    short: "Steuerfachangestellter",
    seo: { title: "Steuerfachangestellter (m/w/d) in Unterföhring", description: "Papierlos arbeiten, Mandanten kompetent beraten, flexibel bleiben: Steuerfachangestellter in Voll- oder Teilzeit in Unterföhring bei München." },
    hook: "Keine Lust mehr auf Pendelordner? Wir haben sie abgeschafft.",
    facts: { umfang: "Voll- oder Teilzeit", ort: ORT, start: "Nach Absprache" },
    employmentType: ["FULL_TIME", "PART_TIME"],
    posted: "2026-12-23",
    tasks: ["Digitale Finanz- und Lohnbuchhaltungen betreuen", "Bei Jahresabschlüssen und Steuererklärungen mitarbeiten", "Fragen der Mandanten verständlich beantworten", "Abläufe hinterfragen und besser machen"],
    profile: ["Ausbildung als Steuerfachangestellter oder vergleichbar", "Fundierte Erfahrung in Finanz- oder Lohnbuchhaltung", "Selbstständig, zuverlässig und wissbegierig", "Spaß an digitalen Werkzeugen"],
    offer: ["Papierloses Büro mit moderner Technik", "Mobil arbeiten statt im Stau stehen", "Fiat 500e Cabrio als Poolfahrzeug, auch am Wochenende", "Betriebliche Altersvorsorge, Jobticket, Sachbezug", "Unterstützung auf dem Weg zum Fachwirt"],
  },
  {
    slug: "lohnbuchhalter",
    title: "Lohnbuchhalter (m/w/d)",
    short: "Lohnbuchhalter",
    seo: { title: "Lohnbuchhalter (m/w/d) mit Remote-Möglichkeit bei München", description: "Lohn- und Gehaltsabrechnung mit DATEV und Personio, Beratung der Mandanten, Remote möglich. 30 Tage Urlaub, 40.000 bis 60.000 € im Jahr." },
    hook: "Lohn mit DATEV und Personio. Von dort, wo du gut arbeitest.",
    facts: { umfang: "Voll- oder Teilzeit", ort: ORT, start: "Nach Absprache" },
    employmentType: ["FULL_TIME", "PART_TIME"],
    posted: "2026-12-23",
    tasks: ["Lohn- und Gehaltsabrechnungen mit DATEV und Personio erstellen", "Mandanten rund um Lohn, Gehalt und Gehaltsoptimierung beraten", "Lohnprüfungen sicher und strukturiert begleiten", "Schnittstellen zu Personio oder HRworks einrichten und pflegen"],
    profile: ["Erfahrung in der Lohnbuchhaltung", "Vertraut mit DATEV, am besten LODAS", "Fachassistent Lohn und Gehalt ist von Vorteil, aber kein Muss", "Eigenständig, strukturiert und gern im Austausch mit Mandanten"],
    offer: ["Remote-Arbeit möglich", "30 Tage Urlaub", "Gleitzeit mit Kernarbeitszeit von 9:30 bis 15:00 Uhr", "Fort- und Weiterbildung", "Teamevents und ein Team, das zusammenhält"],
    salary: { min: 40000, max: 60000, unit: "YEAR", text: "40.000 bis 60.000 € im Jahr" },
  },
  {
    slug: "werkstudent",
    title: "Werkstudent BWL, Steuern oder Wirtschaftsinformatik (m/w/d)",
    short: "Werkstudent",
    seo: { title: "Werkstudent Steuern oder Wirtschaftsinformatik (m/w/d)", description: "18 Euro pro Stunde, eigene KI-Projekte und echte Mandantenarbeit: Werkstudent in einer digitalen Steuerkanzlei in Unterföhring bei München." },
    hook: "Baue KI-Agenten, die am Montag jemand benutzt. Und lerne, wie Unternehmen wirklich funktionieren.",
    facts: { umfang: "Teilzeit neben dem Studium", ort: ORT, start: "Nach Absprache" },
    employmentType: ["PART_TIME"],
    posted: "2026-12-23",
    tasks: ["Eigene KI-Agenten bauen und Abläufe automatisieren", "Digitale Buchhaltungen und Beratungsprojekte unterstützen", "Prozesse bei Mandanten und in der Kanzlei verbessern", "Bei IT-Fragen aushelfen"],
    profile: ["Studium in BWL, Steuern, Wirtschaftsinformatik oder Ähnlichem", "Sicher in Excel, PowerPoint und Teams", "Begeisterung für Technik und neue Lösungen", "Offen, zuverlässig, gut im Team"],
    offer: ["18 € pro Stunde", "Flexible Zeiten rund um deine Prüfungen", "Raum für eigene Ideen", "Höhenverstellbarer Schreibtisch und Homeoffice"],
    salary: { min: 18, max: 18, unit: "HOUR", text: "18 € pro Stunde" },
  },
  {
    slug: "duales-studium",
    title: "Duales Studium Steuern und BWL (m/w/d)",
    short: "Duales Studium",
    seo: { title: "Duales Studium Steuerberatung (m/w/d) bei München", description: "Dual studieren mit FOM oder IU und in einer digitalen Steuerkanzlei arbeiten: Praxis ab dem ersten Tag in Unterföhring bei München." },
    hook: "Vormittags Theorie, nachmittags echte Unternehmen. Wir haben schon mehrere Studenten bis zum Abschluss begleitet.",
    facts: { umfang: "Studium und Praxis kombiniert", ort: ORT, start: "Zum Semesterstart" },
    employmentType: ["PART_TIME", "INTERN"],
    posted: "2026-12-23",
    tasks: ["Theorie aus dem Studium direkt anwenden", "Buchhaltung, Lohn und Abschluss Schritt für Schritt lernen", "Mit Mandanten sprechen, sobald du so weit bist", "Digitale Projekte begleiten"],
    profile: ["Abitur oder Fachabitur", "Spaß an Zahlen und an IT", "Neugier und Eigenständigkeit", "Keine Lust auf Aktenordner"],
    offer: ["Zusammenarbeit mit FOM und IU, etwa Steuerrecht oder Accounting und Controlling", "Feste Ansprechpartner, die Zeit für Fragen haben", "Laptop und mobiles Arbeiten", "Fiat 500e Cabrio am Wochenende"],
  },
];
export const job = (slug: string) => JOBS.find((j) => j.slug === slug);
