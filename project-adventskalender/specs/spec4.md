# Spec 4 — Belohnung, Typenverteilung, Challenge-Formate, Restdetails

## Meta

- **Nummer:** 4
- **Erstellt:** 2026-12-12
- **Status:** Antworten eingearbeitet (zwei Punkte zur Klärung an Spec 5 übergeben)
- **Quelle:** `project-adventskalender/specs/spec3.md`

## Ausgangslage

Spec 3 hat Coding-Challenges (lokal), Datenhoheit (`backend/db.json`), Playwright, die
Toggle-Mechanik und das helle Design festgelegt. Diese Runde klärt die Belohnungsform,
die Typenverteilung, die Challenge-Formate und die restlichen Ablaufdetails.

## Design-Tree dieser Runde

### Q16 — Belohnungs-Darstellung

**Empfehlung:** Belohnungs-Ansicht im selben Dialog, `reward`-Text + Emoji, Button „Weiter".

**Antwort des Nutzers:** Innerhalb des Türchens wird der **Code in einen Schneestern
umgewandelt**; Klick auf den Stern führt **zurück zum Code**.

### Q16b — Ablauf nach dem Lösen

**Empfehlung:** Dialog bleibt offen, „Weiter"-Button.

**Antwort des Nutzers:** Wird das Türchen gelöst **oder außerhalb des Dialogs geklickt**,
**verschwindet der Dialog**.

**Status:** Der genaue Ablauf (wann ist der Stern sichtbar, wenn der Dialog sich schließt?)
muss noch abgeglichen werden → Spec 5, Q22.

### Q17 — Verteilung der Aufgabentypen

**Empfehlung:** 13× `mc`, 5× `text`, 3× `speedclick`, 3× `code`; Türchen 24 = `code`-Finale.

**Antwort des Nutzers:** wie empfohlen.

### Q18 — Formate der `code`-Challenges

**Empfehlung:** Parsons / Lücke füllen / Bug finden, JavaScript-Snippets, deutsche Erklärungen.

**Antwort des Nutzers:** wie empfohlen.

### Q19 — `speedclick`-Barrierefreiheit

**Empfehlung:** fairer Timer + Option „Ohne Zeitdruck spielen".

**Antwort des Nutzers:** „Ohne Zeitdruck spielen."

**Status:** Offen, ob der Timer der Standardmodus mit Opt-out bleibt oder der
zeitlose Modus Standard wird → Spec 5, Q23.

### Q20 — Zustand nach dem Finale

**Empfehlung:** Overlay mit „Nochmal ansehen" + „Fortschritt zurücksetzen", danach
vollständig gelöster Kalender.

**Antwort des Nutzers:** wie empfohlen.

### Q21 — Playwright-Browser-Download

**Empfehlung:** `cdn.playwright.dev` + `playwright.azureedge.net` in
`.claude/settings.json` → `network.allowedDomains` ergänzen.

**Antwort des Nutzers:** wie empfohlen.

## Beschlüsse

1. **Typenverteilung:** 13× `mc`, 5× `text`, 3× `speedclick`, 3× `code`
   (Türchen 24 = `code`-Finale mit anschließendem Sternenregen).
2. **Challenge-Formate:** je ein Parsons-, Lücken- und Bug-Findungs-Türchen; JavaScript,
   deutsche Erklärungen.
3. **Speedclick:** Option „Ohne Zeitdruck spielen" ist Pflichtbestandteil.
4. **Nach dem Finale:** Overlay mit „Nochmal ansehen" und „Fortschritt zurücksetzen";
   danach vollständig gelöster Kalender.
5. **Netzwerkfreigabe:** `.claude/settings.json` wird um die beiden Playwright-CDN-Domains
   ergänzt.
6. **Dialogverhalten:** Schließen erfolgt durch Lösen oder Klick außerhalb.

## Frontier / Nächste Runde

- **Q22:** Schneestern — Geltungsbereich (nur `code` oder alle Türchen) und Verhältnis zum
  Dialog-Schließen
- **Q23:** Speedclick-Standardmodus (Timer mit Opt-out vs. zeitlos als Standard)

## Änderungsprotokoll

| Spec | Inhalt | Status |
|------|--------|--------|
| spec1.md | Projektwahl (Adventskalender) + Stack (Vite + TS) | Antworten eingearbeitet |
| spec2.md | Grid, Design, Finale, Epic-Umfang, Folgepunkte | Antworten eingearbeitet |
| spec3.md | Coding-Challenges, Daten, Tests, Toggle, Design-Details | Antworten eingearbeitet |
| spec4.md | Belohnung, Typenverteilung, Formate, Finale, Playwright-Netz | Antworten eingearbeitet, 2 Punkte offen |
