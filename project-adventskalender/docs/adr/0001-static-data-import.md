# 0001 - Statischer Import der Fragen aus backend/db.json

## Status
Akzeptiert

## Kontext
Die Fragen sollen laut Spec in `backend/db.json` liegen (eine Datei als Single Source of
Truth). Gleichzeitig ist der Stack Vite + TypeScript, und das Spiel soll ohne laufenden
Zusatzprozess funktionieren. Alternativen waren: json-server zur Laufzeit abfragen oder
die Daten im Projektordner duplizieren.

## Entscheidung
`backend/db.json` wird zur Build-Zeit statisch nach `src/data.ts` importiert
(`resolveJsonModule`) und im Code typisiert. Vite erlaubt dafür per `server.fs.allow`
den Zugriff eine Ebene über dem Projekt-Root. json-server bleibt optionales Werkzeug zum
Bearbeiten der Daten, ist aber keine Laufzeit-Abhängigkeit der App.

## Konsequenzen
- Positiv: kein zweiter Prozess, keine CORS-Fragen, offline lauffähig, typisierte Daten.
- Positiv: eine Datei für Spiel und Fake-API, keine Duplikate.
- Negativ: Änderungen an den Fragen erfordern einen Reload/Neubau (kein Live-Update).
- Negativ: Der Importpfad `../../backend/db.json` ist bewusst außerhalb des Vite-Roots und
  muss in `vite.config.ts` freigegeben bleiben.
