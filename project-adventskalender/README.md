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

## Freischaltung

Die Freischaltung richtet sich nach dem heutigen Datum – ohne feste Reihenfolge:

- **Dezember 1–24:** Alle Türchen bis zum heutigen Tag sind spielbar.
- **Ab dem 25. Dezember / im Januar:** Alle 24 Türchen sind spielbar.
- **Außerhalb der Saison:** Kein Türchen ist spielbar.

Zukünftige Türchen sind deaktiviert, sehen aber genauso aus wie spielbare; nur gelöste
Türchen erhalten einen goldenen Schneestern.

Für Demos lassen sich alle Türchen freischalten:

```js
localStorage.setItem("unlockAll", "1"); location.reload();
localStorage.removeItem("unlockAll"); location.reload();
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
