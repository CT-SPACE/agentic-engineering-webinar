# 🎄 Adventskalender

Digitaler Adventskalender mit 24 Türchen: Erst wenn ein Türchen gelöst ist, öffnet sich das
nächste. Fortschritt und Türchen-Reihenfolge bleiben nach dem Reload erhalten.

## Starten

```bash
cd project-adventskalender
npm install        # nur beim ersten Mal
npm run dev        # Dev-Server auf http://localhost:5173
```

Für einen Produktions-Build:

```bash
npm run build
npm run preview
```

## Tests

```bash
npm test           # Playwright, nutzt das lokal installierte Chrome
npm run test:headed
```

## Daten

Die 24 Aufgaben liegen in [`../backend/db.json`](../backend/db.json) (Single Source of
Truth) und werden statisch in die App importiert. Optional lässt sich die Datei auch über
`npm run backend` (Repo-Root) als json-server ausliefern.

## Datums-Logik

Kommt mit Epic 2: `DATE_LOCK_ENABLED` (Default `false`) schaltet dann die datumsbasierte
Freischaltung samt Nachhol-Logik zu; aktivierbar über die Browser-Konsole.
Bis dahin ist der Kalender rein sequenziell spielbar.

## Struktur

```
src/
├── config.ts          # DATE_LOCK_ENABLED, Tage
├── data.ts            # typisierter Import aus backend/db.json
├── types.ts
├── logic/             # DOM-freie Logik (Freischaltung, Antworten, Persistenz)
├── ui/                # Kalender, Dialog, Schneefall
└── styles.css
tests/                 # Playwright-E2E
```
