# Spec 6 — Nachträgliche Änderung: Datums-Freischaltung ohne Reihenfolge

## Meta

- **Nummer:** 6
- **Erstellt:** 2026-12-12
- **Status:** Abgeschlossen (Nutzer-Entscheidung nach Epic 1)
- **Quelle:** `project-adventskalender/specs/spec5.md`, Feedback aus dem Epic-1-Review

## Ausgangslage

Spec 5 hatte sequenzielle Freischaltung und einen standardmäßig deaktivierten
Datums-Toggle festgelegt. Beim Review von Epic 1 hat der Nutzer diese Entscheidung
revidiert und zusätzlich das visuelle Verhalten der Türchen geschärft.

## Design-Tree dieser Runde

### Q1 — Freischaltung

**Nutzer:** „Heute ist der 12 – alle freischalten bis zum 12. Türchen. Ohne Reihenfolge."

**Beschluss:** Datumsbasiert statt sequenziell. Im Dezember sind Türchen 1 bis heute
spielbar, jedes unabhängig. Januar: alle Türchen. Außerhalb der Saison: keines.

### Q2 — Highlight für heutige/offene Türchen

**Nutzer:** „Kein Highlight für Tag der dran ist … Nur geöffnete Türchen bekommen ein
anderes Aussehen."

**Beschluss:** Kein „Heute"-Badge, kein Glow für spielbare Türchen. Nur gelöste Türchen
sind optisch markiert (goldener Schneestern).

### Q3 — Zukünftige Türchen

**Nutzer:** „Türchen in der Zukunft werden nicht mit einem Schloss versehen oder kenntlich
gemacht durch ausgrauen. Auch keinen Cursor hinweis."

**Beschluss:** Zukünftige Türchen sind `disabled`, sehen aber identisch zu spielbaren aus:
kein Schloss, kein Grau, kein `not-allowed`-Cursor.

### Q4 — Hintergrund

**Nutzer:** „verändern wir den Hintergrund in einen leichten Hellblauen farbverlauf"

**Beschluss:** Heller, kühl-blauer Verlauf (`#eaf4fd` → `#d6e8f8`) mit weichem weißen
Lichtschein oben.

## Beschlüsse

1. Datumsbasierte Freischaltung ohne Reihenfolge (ersetzt Spec 5, Q22-Kontext und die
   sequenzielle Logik aus Spec 1/2).
2. Nur gelöste Türchen erhalten ein besonderes Aussehen.
3. Zukünftige Türchen ohne Schloss, Grau oder Cursor-Hinweis; deaktiviert.
4. Hellblauer Hintergrundverlauf.
5. Konsolen-Override `unlockAll` für Demos bleibt.

Details und Folgen: `docs/adr/0003-date-based-unlocking.md`.

## Frontier / Nächste Runde

**Leer.** Alle offenen Punkte dieser Änderung sind entschieden.

## Änderungsprotokoll

| Spec | Inhalt | Status |
|------|--------|--------|
| spec1.md | Projektwahl + Stack | Antworten eingearbeitet |
| spec2.md | Grid, Design, Finale, Epics | Antworten eingearbeitet |
| spec3.md | Coding-Challenges, Daten, Tests, Toggle | Antworten eingearbeitet |
| spec4.md | Belohnung, Typenverteilung, Formate | Antworten eingearbeitet |
| spec5.md | Schneestern, Speedclick, Gesamtbild | Abgeschlossen |
| spec6.md | Änderung: Datums-Freischaltung, neutrale Zukunftstürchen, blauer Hintergrund | Abgeschlossen |
