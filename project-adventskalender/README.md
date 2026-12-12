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

Für die Demo ist die Datums-Freischaltung **aus** (sequenziell spielbar). Aktivieren im
Browser über die Konsole:

```js
localStorage.setItem("dateLock", "1"); location.reload();
```

Deaktivieren:

```js
localStorage.removeItem("dateLock"); location.reload();
```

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
