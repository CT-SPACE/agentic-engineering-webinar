# 0002 - Playwright mit lokal installiertem Chrome

## Status
Akzeptiert

## Kontext
Die Spec legt Playwright als Testebene fest. In der Workshop-Sandbox lässt sich der von
Playwright heruntergeladene Browser (`chrome-headless-shell`) nicht ausführen
(`spawn UNKNOWN` / `Permission denied`), während das systemweit installierte Chrome und
Edge starten. Zusätzlich laufen dauerhafte Animationen (Stern, Schneefall) dem stabilen
Klicken in Tests entgegen.

## Entscheidung
- Playwright nutzt `channel: "chrome"` statt des heruntergeladenen Chromium.
- Tests laufen mit `reducedMotion: "reduce"`, damit Animationen deterministisch sind.
- `webServer` startet den Vite-Dev-Server auf Port 4173.

## Konsequenzen
- Positiv: Tests laufen in dieser Umgebung zuverlässig und schnell.
- Positiv: Reduzierte Bewegung ist gleichzeitig ein Accessibility-Testpfad.
- Negativ: Auf Rechnern ohne Chrome muss `channel` entfernt oder Chrome installiert werden;
  CI ohne System-Chrome müsste den Playwright-Browser verwenden.
