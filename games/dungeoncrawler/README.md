# Dungeon Crawler

Dieser JavaScript-Dungeon-Crawler ist eine spätere Browseradaption des eigenständig entwickelten C++-Studienprojekts aus dem Wintersemester 2022/23. Er verwendet ausgewählte Spielmechaniken und die archivierten Pixelgrafiken. Das ursprüngliche C++-/AlgoViz-Programm gehört zum historischen Quellarchiv.

## Lokal ausführen

Im Repository-Hauptverzeichnis `python3 -m http.server 8000 --bind 127.0.0.1` starten. Die Demo liegt unter `/games/dungeoncrawler/`. Zum Start Kämpfer oder Magier wählen. Auf dem Spielfeld bewegen die Pfeiltasten die Figur. `T` aktiviert beim Magier die Teleportation für den nächsten Richtungszug, `R` öffnet erneut die Figurenauswahl. Auf schmalen und berührungsgesteuerten Geräten stehen Richtungstasten unter dem Spielfeld zur Verfügung.

## Umsetzung

- `index.html` enthält die Figurenauswahl, Trefferpunkte, Gold, Level und die textliche Rückmeldung. `game.css` ordnet das Canvas und die Bedienelemente im Seitenlayout sowie im Vollbild an.
- `game.js` lädt die Sprites und zeichnet das Spielfeld als 20 × 20 Raster. Die Spiellogik ist rundenbasiert. Ein Zug kann die Figur bewegen, einen Gegner angreifen oder eine Truhe öffnen. Danach folgen Vergiftungsschaden und gegnerische Züge, sofern die Figur das Tor noch nicht erreicht hat.
- Der Generator prüft neu erzeugte Karten per Breitensuche auf einen begehbaren Pfad zum Tor, bevor er Gegner platziert. Haben 120 Versuche keinen Pfad ergeben, legt er einen Durchgang zum Tor an. Nach dem Betreten des Tors bleibt die Richtungssteuerung gesperrt, bis der nächste Level beginnt. Ein Neustart verwirft den ausstehenden Übergang.
- Ein Truhenzug gewährt Gold und Heilung einmalig. Beim Magier kostet ein aktivierter Teleportzug 100 Gold. Fledermäuse können die Spielfigur vergiften.
- Fehler beim Laden von Grafiken erscheinen im Startdialog. Das Spiel bietet dort einen erneuten Ladeversuch. Wenn der Browser die native Vollbildanfrage ablehnt, füllt das Spiel per CSS den sichtbaren Bereich aus.

## Prüfen

Die allgemeine Browserprüfung in `docs/qa-check.cjs` deckt Tastatur, Touch, Vollbild und verzögerte oder fehlgeschlagene Sprite-Anfragen ab. Bei laufendem lokalen Server prüft `NODE_PATH=/workspace/notedbit-qa/node_modules node docs/qa-v4-demos.cjs` zusätzlich kontrollierte Karten mit Levelübergang, Neustart, Truhe und Kampf. Die Tests beziehen sich auf die Browseradaption.

Der Spielstand und die räumliche Orientierung werden im Canvas dargestellt. Ereignismeldungen und Werte sind als Text verfügbar, das Canvas bietet jedoch keine gleichwertige nichtvisuelle Navigation.
