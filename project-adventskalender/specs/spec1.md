# Spec 1 — Adventskalender-Quiz: Projekt- und Stack-Wahl

## Meta

- **Nummer:** 1
- **Erstellt:** 2026-12-12
- **Status:** Antworten eingearbeitet
- **Quelle:** `projektbeschreibung/adventskalender-plan.md` (roher Plan)

## Ausgangslage

Erste Grill-Runde des Projekts. Im Repo liegen drei Pläne (`adventskalender-plan.md`,
`sylvester-plan.md`, `tres-plan.md`). Die erste Runde klärt, welcher Plan gehärtet wird und
auf welchem Stack/Kenntnisstand die Umsetzung aufsetzt — beides sind Voraussetzungen für
alle weiteren Entscheidungen.

## Design-Tree dieser Runde

### Q1 — Welches Projekt wird gehärtet?

**Frage:** Adventskalender, Sylvester-Batterie oder tres — oder ein anderes Projekt?

**Empfohlene Antwort:** 🎄 Adventskalender — thematisch passend zum Dezember-Workshop,
ausgewogener Mix aus Logik, Design und Persistenz, Datums-Toggle erlaubt komplette Demo.

**Antwort des Nutzers:** **Adventskalender.**

### Q2 — Stack & Kenntnisstand

**Frage:** HTML/CSS/JS pur, Vite + TypeScript, Angular oder Django?

**Empfohlene Antwort:** HTML/CSS/JS + json-server (kleinster Setup-Aufwand).

**Antwort des Nutzers:** **B — Vite + TypeScript.**

## Beschlüsse

1. Projekthärtung und Umsetzung erfolgen für den **Adventskalender-Plan**
   (`projektbeschreibung/adventskalender-plan.md`).
2. Stack: **Vite + TypeScript** (statt des im Plan bevorzugten HTML/CSS/JS).
   → Der Plan sieht Vite + TS ausdrücklich als zulässige Option vor.
3. Projektordner: `project-adventskalender/`.

> Hinweis: Mit Vite + TS ändern sich einige abhängige Entscheidungen (Datenquelle,
> `DATE_LOCK_ENABLED`-Mechanik, Tests, Projektstruktur). Diese sind Themen der nächsten Runde.

## Frontier / Nächste Runde

Durch die Stack-Wahl sind jetzt entscheidbar:

- **Grid-Anordnung** der Türchen (zufällig vs. geordnet; fix vs. pro Reload) — offene Frage im Plan
- **Belohnung pro Türchen** (Darstellung, Ort, Dauer, Individualität) — offene Frage im Plan
- **Design-Richtung** (Stil, Farbwelt, Stimmung, Referenzen) — offene Frage im Plan
- **Datenquelle** (statisches JSON-Import vs. json-server zur Laufzeit)
- **`DATE_LOCK_ENABLED`-Mechanik** (Konstante vs. Env-Variable, Default)
- **Teststrategie** (Vitest für reine Logik-Module?)
- **Finale am 24.** (Umfang der Animation, Sound, reduced-motion)
- **Epic-Umfang** (Epic 1 + 2 Pflicht, Epic 3 Accounts optional)

## Änderungsprotokoll

| Spec | Inhalt | Status |
|------|--------|--------|
| spec1.md | Projektwahl (Adventskalender) + Stack (Vite + TS) | Antworten eingearbeitet |
