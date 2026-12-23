# Website Börnigen & Partners

Neue Kanzlei-Website als eigene Next.js-App. Die Landingpage im Hauptverzeichnis dieses Repos ist davon unabhängig.

## Lokal starten

```bash
npm install
npm run dev
```

## Veröffentlichen (Vercel)

1. Neues Vercel-Projekt mit diesem Repo anlegen, **Root Directory: `website`**.
2. Umgebungsvariablen aus `.env.example` setzen.
3. Alle drei Formulare einmal echt testen. Ohne `RESEND_API_KEY` melden sie bewusst einen Fehler statt „gesendet“.
4. Domain umstellen, danach `NEXT_PUBLIC_INDEX=true` setzen und neu deployen.

Weiterleitungen der alten Adressen stehen in `next.config.ts`.

## Inhalte pflegen

| Was | Wo |
| --- | --- |
| Adresse, Telefon, Links | `src/lib/site.ts` |
| Leistungsseiten | `src/lib/services.ts` |
| Stellen (inkl. Google Jobs) | `src/lib/jobs.ts` |
| Steuerwissen | neue `.md`-Datei in `content/steuerwissen/`, Titelgrafik in `src/components/visuals/ArtCover.tsx` |
| Teamportraits | `src/assets/team/` und `src/lib/team.ts` |
| Fotos | gleichnamige Datei in `src/assets/fotos/` ersetzen |
| Fragen im Erstgespräch | `src/lib/funnel.ts` |

Steuerartikel haben ein Feld `updated`. Bei jeder Rechtsänderung prüfen und Datum anpassen.

## Prüfen

Bei laufendem Server (`npm run build && npm start`), benötigt Playwright:

```bash
npm run og
npm run check
```

`og` erzeugt die Vorschaubilder neu (nach Änderung einer Überschrift), `check` prüft alle Seiten auf Fehler, Links, Titel-Längen und Überlauf.

## Gestaltung

Das rote „&“ aus dem Logo zieht sich durch Überschriften (`<Amp>`) und Grafiken (`AmpMark`). Rot gehört nur dem „&“ und den Handlungsaufrufen, Moosgrün ist die zweite Farbe. Nie Text, Logo oder Buttons über Gesichter legen.
