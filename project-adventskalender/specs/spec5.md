# Spec 5 — Abschluss der Härtung: Schneestern-Ablauf & Speedclick

## Meta

- **Nummer:** 5
- **Erstellt:** 2026-12-12
- **Status:** Abgeschlossen
- **Quelle:** `project-adventskalender/specs/spec4.md`

## Ausgangslage

Spec 4 hat alle verbleibenden Themen bis auf zwei Unklarheiten entschieden: den genauen
Ablauf rund um den Schneestern (Q22) und den Standardmodus der Speedclick-Türchen (Q23).

## Design-Tree dieser Runde

### Q22 — Schneestern & Dialog-Ablauf

**Empfehlung:** Beim Lösen verwandelt sich der Aufgabe-Inhalt kurz (1–2 s) in einen
glitzernden Schneestern, dann schließt der Dialog; die Kachel zeigt dauerhaft den Stern.
Erneutes Öffnen: Stern → Klick → ursprünglicher Inhalt. Gilt für alle Türchen.

**Antwort des Nutzers:** **Ja, wie empfohlen.**

### Q23 — Speedclick-Standardmodus

**Empfehlung:** Timer als Standard mit sichtbarem Opt-out „Ohne Zeitdruck spielen".

**Antwort des Nutzers:** **Kein Opt-out — grundsätzlich ohne Timer.**

**Konsequenz:** Die drei `speedclick`-Türchen laufen immer ohne Zeitlimit und sind damit
von vornherein barrierearm. Die Interaktion bleibt: Elemente in der richtigen Reihenfolge
anklicken (Tastatur und Maus). Ein Timer, eine Zeitdruck-Option oder ein Opt-out
entfallen vollständig.

## Beschlüsse

1. **Schneestern:** Jedes gelöste Türchen zeigt dauerhaft einen glitzernden Schneestern.
   Nach dem Lösen bleibt der Stern kurz sichtbar (Übergang ~1–2 s inkl. Belohnung), dann
   schließt der Dialog. Ein erneutes Öffnen eines gelösten Türchens zeigt den Stern;
   Klick darauf schaltet zum ursprünglichen Inhalt (Code bzw. Frage/Antwort) um.
2. **Dialog-Schließen:** nach dem Lösen oder durch Klick außerhalb.
3. **Speedclick:** immer ohne Timer, keine Zeitdruck-Option. Aufgabe = Elemente in
   richtiger Reihenfolge anklicken.
4. Alle übrigen Beschlüsse aus Spec 1–4 bleiben unverändert gültig.

## Frontier / Nächste Runde

**Leer.** Alle Zweige des Design-Baums sind entschieden. Die Härtung ist abgeschlossen;
die Umsetzung kann mit `/implement-spec` beginnen.

## Zusammenfassung der gehärteten Entscheidungen (Gesamtbild)

- **Projekt:** Adventskalender-Quiz, 24 Türchen, weihnachtlich
- **Stack:** Vite + TypeScript, statischer JSON-Import aus `backend/db.json`
- **Layout:** unregelmäßiges Grid, Nummern gemischt und pro Spielstand persistiert,
  aktuelles Türchen hervorgehoben, Türchen 24 größtes
- **Zustände:** verriegelt / offen / gelöst; sequenzielle Freischaltung
- **Datumslogik:** `DATE_LOCK_ENABLED` (Default `false`), Console-Override via
  `localStorage.dateLock`, Nachhol-Logik implementiert
- **Aufgabentypen:** 13× `mc`, 5× `text`, 3× `speedclick` (ohne Timer), 3× `code`
  (Parsons / Lücke / Bug), Türchen 24 = `code`-Finale
- **Belohnung:** `reward`-Text/Emoji, Schneestern-Übergang, Stern als Dauerzustand
- **Persistenz:** `localStorage` (Fortschritt + gemischte Reihenfolge), Reset möglich
- **Finale:** Sternenregen + „Ho Ho Ho!", Overlay mit „Nochmal ansehen" / Reset,
  `prefers-reduced-motion`-Fallback
- **Design:** helles, kühles, reduziertes Schnee-Theme, Kontrast ≥ 4.5:1
- **Tests:** Playwright-E2E gegen die Akzeptanzkriterien; Logik in DOM-freien TS-Modulen
- **Epics:** 1 (Kalender & Quiz-Kern) + 2 (Datumslogik, Mini-Games, Finale); Epic 3 entfällt

## Änderungsprotokoll

| Spec | Inhalt | Status |
|------|--------|--------|
| spec1.md | Projektwahl (Adventskalender) + Stack (Vite + TS) | Antworten eingearbeitet |
| spec2.md | Grid, Design, Finale, Epic-Umfang, Folgepunkte | Antworten eingearbeitet |
| spec3.md | Coding-Challenges, Daten, Tests, Toggle, Design-Details | Antworten eingearbeitet |
| spec4.md | Belohnung, Typenverteilung, Formate, Finale, Playwright-Netz | Antworten eingearbeitet |
| spec5.md | Schneestern-Ablauf, Speedclick ohne Timer, Gesamtbild | Abgeschlossen |
