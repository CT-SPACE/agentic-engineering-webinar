# 0003 - Datumsbasierte Freischaltung ohne Reihenfolge

## Status
Akzeptiert (löst die sequenzielle Freischaltung aus Spec 5 ab)

## Kontext
Die gehärtete Spec legte sequenzielle Freischaltung fest: Türchen N erst nach N-1, plus
einen optionalen Datums-Toggle. Beim Review von Epic 1 entschied der Nutzer um: Am
12. Dezember sollen alle Türchen bis zum 12. direkt spielbar sein, in beliebiger
Reihenfolge. Außerdem sollen zukünftige Türchen optisch nicht von spielbaren abweichen –
kein Schloss, keine Ausgrauung, kein Cursor-Hinweis; nur gelöste Türchen heben sich ab.

## Entscheidung
- Die Zahl der spielbaren Türchen ergibt sich aus dem heutigen Datum: im Dezember sind
  Türchen 1 bis `min(Tag, 24)` spielbar, im Januar alle 24, außerhalb der Saison keine.
- Es gibt keine Reihenfolge-Bedingung mehr; jedes spielbare Türchen ist unabhängig lösbar.
- Zukünftige Türchen werden per `disabled` deaktiviert, sehen aber identisch zu
  spielbaren aus (kein Schloss-Icon, keine Dimmung).
- Ein Konsolen-Override `localStorage.unlockAll = "1"` schaltet alle Türchen frei (Demo).
- Ein „Heute"-Badge oder sonstiger Highlight für offene Türchen entfällt.

## Konsequenzen
- Positiv: Der Kalender verhält sich wie ein echter Adventskalender; kein Durchklicken
  aller Vormonate mehr.
- Positiv: Weniger visuelles Rauschen durch 24 unterschiedlich eingefärbte Kacheln.
- Negativ: Spielbare und zukünftige Türchen sind für Sehende nicht unterscheidbar; die
  Information liegt nur im `aria-label` („verriegelt") und im Verhalten (Klick ohne Effekt).
- Negativ: Tests müssen die Systemzeit fixieren (`page.clock.setFixedTime`), damit sie
  unabhängig vom echten Datum laufen.
- Die Nachhol-Logik aus der alten Spec entfällt vollständig (nicht mehr nötig, da alle
  vergangenen Türchen ohnehin offen sind).
