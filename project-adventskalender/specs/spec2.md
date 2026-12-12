# Spec 2 — Adventskalender: Grid, Belohnung, Design, Daten, Tests

## Meta

- **Nummer:** 2
- **Erstellt:** 2026-12-12
- **Status:** Antworten eingearbeitet (offene Punkte an Spec 3 übergeben)
- **Quelle:** `project-adventskalender/specs/spec1.md`

## Ausgangslage

Spec 1 hat Projekt (Adventskalender) und Stack (Vite + TypeScript) festgelegt. Diese Runde
klärt die im Plan offen gelassenen Gestaltungsfragen sowie die Stack-abhängigen Punkte
(Datenquelle, Toggle-Mechanik, Tests, Epic-Umfang, Finale).

## Design-Tree dieser Runde

### Q3 — Grid-Anordnung der Türchen

**Empfehlung:** Nummern gemischt, einmal pro Spielstand fixiert (im `localStorage`
mitgespeichert), aktuelles Türchen hervorgehoben, Nummern groß lesbar.

**Antwort des Nutzers:** wie empfohlen.

### Q4 — Belohnung pro Türchen → Coding-Challenges?

**Empfehlung:** Individuelle Belohnung (Text + Emoji) im selben Dialog, kein Bildmaterial.

**Antwort des Nutzers:** Statt der einfachen Belohnung sollen **Coding-Challenges**
(z. B. über eine LeetCode-API oder andere Anbieter) integriert werden.

**Status:** offen — Machbarkeit hängt von verfügbaren APIs/Execution-Möglichkeiten ab
(siehe Spec 3, Q11). Die Belohnungsfrage bleibt daneben bestehen (jedes Türchen braucht
weiterhin eine Belohnung), wird aber erst nach der Challenge-Entscheidung final geklärt.

### Q5 — Design-Richtung

**Empfehlung:** „Cozy Nordic Christmas", dunkel/warm.

**Antwort des Nutzers:** **Helle, schneebasierte Oberfläche** mit Schneeflocken und
glitzernden Sternen. Stimmung: **reduziert, kühl, zart.**

### Q6 — Datenquelle

**Empfehlung:** statisches JSON-Import (`src/data/questions.json`, typisiert).

**Antwort des Nutzers:** Das bereits vorbereitete JSON in `backend/db.json` verwenden.

**Status:** teilweise offen — `backend/db.json` ist im Repo **leer** (`{}`, laut README nur
ein Platzhalter). Frage nach der Datenhoheit/Struktur → Spec 3, Q12.

### Q7 — `DATE_LOCK_ENABLED`-Mechanik

**Empfehlung:** typisierte Konstante in `src/config.ts`, optional per `VITE_DATE_LOCK`
überschreibbar, kein UI-Schalter.

**Antwort des Nutzers:** Kein Dev-Schalter in der UI; höchstens per **Console-Befehl**
aktivierbar. (Rückfrage zum Problemverständnis → Spec 3, Q14.)

### Q8 — Teststrategie

**Empfehlung:** reine TS-Logikmodule + Vitest.

**Antwort des Nutzers:** **Playwright** verwenden.

**Status:** offen — Umfang/Verhältnis Playwright zu puren Logikmodulen → Spec 3, Q13.

### Q9 — Finale am 24.

**Empfehlung:** mehrphasige CSS/Canvas-Animation, kein Sound, reduced-motion-fallback.

**Antwort des Nutzers:** **glitzernder Sternenregen + Schriftzug „Ho Ho Ho!"**.

### Q10 — Epic-Umfang

**Empfehlung:** Epic 1 + 2.

**Antwort des Nutzers:** Epic 1 + 2 (Epic 3 Accounts entfällt vorerst).

## Beschlüsse

1. **Grid:** Türchennummern werden gemischt angezeigt; die Mischung wird pro Spielstand
   einmalig erzeugt und persistiert. Das aktuelle Türchen ist klar hervorgehoben.
2. **Design:** helle, schneebasierte Oberfläche, Schneeflocken, glitzernde Sterne;
   reduziert, kühl, zart.
3. **Finale (24.):** glitzernder Sternenregen mit Schriftzug „Ho Ho Ho!".
4. **Epic-Umfang:** Epic 1 und 2 sind Pflicht; Epic 3 (Accounts/Profile) entfällt.
5. **Kein UI-Schalter** für die Datumslogik.

## Frontier / Nächste Runde

- **Coding-Challenges:** LeetCode/Codewars-Machbarkeit, gewünschter Integrationstiefe-Grad
- **Datenhoheit:** Wo liegt die Fragen-Datenquelle, wie sieht das Schema aus?
- **Playwright:** Testumfang und Verhältnis zur Logik-Architektur
- **Datums-Toggle:** konkrete Aktivierungsform per Console
- **Design-Details:** konkrete Farb-/Kontrastentscheidungen im hellen Theme
- **Belohnungs-Darstellung** (nach Klärung der Challenges)

## Änderungsprotokoll

| Spec | Inhalt | Status |
|------|--------|--------|
| spec1.md | Projektwahl (Adventskalender) + Stack (Vite + TS) | Antworten eingearbeitet |
| spec2.md | Grid, Design, Finale, Epic-Umfang, offene Folgepunkte | Antworten eingearbeitet |
