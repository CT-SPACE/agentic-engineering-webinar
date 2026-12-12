# Spec 3 — Coding-Challenges, Datenquelle, Tests, Toggle, Design

## Meta

- **Nummer:** 3
- **Erstellt:** 2026-12-12
- **Status:** Antworten eingearbeitet (letzte offene Punkte an Spec 4 übergeben)
- **Quelle:** `project-adventskalender/specs/spec2.md`

## Ausgangslage

Spec 2 hat Grid (gemischt, fixiert), helles Schnee-Design, Sternenregen-Finale, Epic 1 + 2
sowie „keinen UI-Schalter" festgelegt und fünf Folgeentscheidungen offen gelassen
(Coding-Challenges, Datenquelle, Tests, Toggle-Aktivierung, Design-Details).

## Design-Tree dieser Runde

### Q11 — Coding-Challenges: wie integrieren?

**Optionen:** (a) eigene lokale Coding-Mini-Games, (b) Codewars-Metadaten per API,
(c) Link-out zu externen Anbietern, (d) echte Ausführung/Bewertung mit Backend + Sandbox.

**Faktenlage:** LeetCode hat keine offizielle API; das undokumentierte GraphQL-Endpoint
liefert keinen CORS-Header, Browser-`fetch` scheitert, ToS verbieten übermäßige Last.
Codewars API v1 ist öffentlich (ohne Key), CORS-Angaben widersprüchlich, liefert aber nur
Kata-Metadaten — keinen Judge. Echte Bewertung von Code erfordert Server + Sandbox.

**Empfehlung:** (a) — eigene lokale Coding-Challenges als neuer Typ `code` in 2–3 Türchen;
(c) optionaler Link ohne Fortschrittsbedingung.

**Antwort des Nutzers:** **wie empfohlen (a).**

### Q12 — Datenquelle & Schema

**Fakt:** `backend/db.json` ist leer (`{}`) und laut README nur ein Platzhalter.

**Empfehlung:** 24 Aufgaben dort anlegen (`{ "questions": [...] }`), statisch und typisiert
in die Vite-App importieren; `json-server` bleibt optionales Bearbeitungswerkzeug.

**Antwort des Nutzers:** **Ja, wie empfohlen.**

### Q13 — Playwright-Umfang

**Empfehlung:** Playwright-E2E deckt die Akzeptanzkriterien ab; Logik bleibt in DOM-freien
TS-Modulen; keine zusätzliche Vitest-Suite.

**Antwort des Nutzers:** **Ja, wie empfohlen.**

### Q14 — Datums-Toggle per Console

**Empfehlung:** `DATE_LOCK_ENABLED = false` in `src/config.ts`, Override aus
`localStorage` beim Start (`localStorage.setItem('dateLock','1'); location.reload()`),
README-Dokumentation, kein UI-Schalter.

**Antwort des Nutzers:** **Ja, wie empfohlen.**

### Q15 — Design-Details im hellen Theme

**Empfehlung:** Eisweiß/`#f4f8fb`-Hintergrund, weiße Karten, dunkler Fließtext (`#2b3a4a`),
Eisblau/Silber als Akzente, Gold sparsam mit dunkler Schrift; Schneefall dezent,
`prefers-reduced-motion` → statisch; Kontrast ≥ 4.5:1.

**Antwort des Nutzers:** **Ja, wie empfohlen.**

## Beschlüsse

1. **Coding-Challenges:** eigener Aufgabentyp `code` mit lokal ausgewerteten Mini-Challenges
   (kein externer API-Call, keine Code-Ausführung). 2–3 Türchen nutzen diesen Typ.
2. **Daten:** `backend/db.json` ist die einzige Datenquelle (Struktur `{ "questions": [...] }`),
   wird statisch/typisiert imported. Die 24 Inhalte werden redaktionell angelegt.
3. **Tests:** Playwright-E2E gegen die Akzeptanzkriterien; keine parallele Vitest-Suite.
   Architektur-Regel „Logik in DOM-freien Modulen" bleibt bestehen.
4. **Datumslogik:** Konstante `DATE_LOCK_ENABLED` in `src/config.ts`, Override über
   `localStorage`-Key `dateLock`, Aktivierung per Console + Reload, dokumentiert im README.
5. **Design:** helles, kühles, reduziertes Schnee-Theme mit garantiertem Kontrast;
   Bewegung respektiert `prefers-reduced-motion`.

## Frontier / Nächste Runde

- **Belohnungs-Darstellung** (aus Q4 noch offen)
- **Verteilung der Aufgabentypen** über die 24 Türchen
- **Formate der `code`-Challenges** (Parsons / Lücke füllen / Bug finden)
- **`speedclick`-Barrierefreiheit** (Alternative bei Zeitdruck)
- **Zustand nach dem Finale** (Wiederholen, Reset, Verlassen)
- **Playwright-Browser-Download** (Netzwerkfreigabe in der Sandbox)

## Änderungsprotokoll

| Spec | Inhalt | Status |
|------|--------|--------|
| spec1.md | Projektwahl (Adventskalender) + Stack (Vite + TS) | Antworten eingearbeitet |
| spec2.md | Grid, Design, Finale, Epic-Umfang, Folgepunkte | Antworten eingearbeitet |
| spec3.md | Coding-Challenges, Daten, Tests, Toggle, Design-Details | Antworten eingearbeitet |
