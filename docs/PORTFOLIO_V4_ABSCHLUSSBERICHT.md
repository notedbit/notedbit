# notedbit V4 · Abschlussbericht

Stand 1. Dezember 2026. Ziel ist ein nachvollziehbares Portfolio für IT-Werkstudentenstellen und Praktika. Die technisch freigabefähigen Änderungen können unabhängig von den offenen Punkten zu Medienrechten, Impressum und Datenschutz genutzt werden.

## Ausgangszustand

Geprüfter Startstand war `44cb032143fc35716c719f5afee9a912db290664` auf `main`. Die Live-Antworten für Startseite, Archiv, Web-Fallstudie, Spiel, Sitemap und robots.txt entsprachen diesem Stand bytegenau. Die Live-Site antwortete bei einem ungültigen Pfad zunächst mit der Standardseite von GitHub Pages.

| Branch oder Vorgang | Befund bei Auftragsbeginn |
| --- | --- |
| `main` | Enthielt PR #1 (`portfolio/bewerbungsreife`), PR #3 (`portfolio/nav-mediaquery-compat-20261121`) und PR #4 (`portfolio/finalisierung-v3`). |
| `portfolio/bedienung-nach-v3` | PR #5, Entwurf bei `6e3f197`. Enthielt Touch-Vollbild, Filter-Reset und Tests. |
| `portfolio/404-fallback-20261121` | PR #6, Entwurf bei `5ce943e`. Enthielt den zweisprachigen 404-Fallback. |
| [Issue #2](https://github.com/notedbit/notedbit/issues/2) | Offen. Enthält Medienrechte, Betreiberangaben, manuelle Barrierefreiheit und Live-Abnahme. |

Die Startseite zeigte den historischen Videoclip vor den heute überprüfbaren Programmen. Im Archiv waren der Rückweg aus leeren Ergebnissen, umgeschriebene Umlaute und Direktlinks verbesserungsfähig. Im Dungeon Crawler konnte Eingabe am Tor mehrere verzögerte Levelwechsel auslösen. Ein Neustart konnte einen alten Wechsel übernehmen. Lieferten alle Generierungsversuche eine blockierte Karte, blieb der Ausgang unerreichbar. Im Canvas-Plinko reflektierte der Stoß gegen Zapfen in der falschen Richtung, und die angezeigten Muldenwerte wichen von der Berechnung ab. Bei beiden Videos fehlen vollständige separate Textspuren.

## Implementierte Verbesserungen

- **Startseite.** Studiengang, Hochschule, IT-Stellenziel, Projekt- und Kontaktlink sind im Einstieg sichtbar. Spiel und öffentlicher Website-Code stehen vor dem historischen Videobeispiel. Die Skills sind mit tatsächlich beschriebenen Aufgaben verbunden. Der kompaktere Einstieg und die vorhandene Farbgebung erhalten die visuelle Identität. EN/DE-Metadaten und die Maße des vorhandenen Open-Graph-Bilds sind gepflegt.
- **Fallstudien.** Neun Seiten auf Deutsch und Englisch konkretisieren Ziel, Umsetzung, Eigenanteil, historische Nachweise und Grenzen. Die C++-Studienseite verlinkt dezent die bereits vorhandenen Browserübungen und nennt Gruppenarbeit und KI-Unterstützung. Beide Videoseiten bieten detailliertere Bildbeschreibungen und weisen am Player auf die Untertitellücke hin.
- **Archiv.** Alle elf Einträge, bestehenden IDs, Kategorien, Ansichten und Demos sind erhalten. In der Gesamtansicht stehen notedbit, Dungeon Crawler, Linux und der Videoprototyp zuerst. Die Suche findet deutsche Umschreibungen wie „Waehrungsumrechnung“, Projektalias und Bindestrichvarianten. Der Reset leert die Filter und fokussiert die Suche. Kategorie- und Projektlinks führen direkt zum Ziel, auch unter der fixierten Kopfzeile. Die Einträge bleiben bei deaktiviertem JavaScript als native aufklappbare Abschnitte bedienbar.
- **Dungeon Crawler.** Ein Tor sperrt weitere Züge bis zum nächsten Level. Ein Neustart bricht den ausstehenden Wechsel ab. Der Generator stellt auch nach Ausschöpfen seiner Versuche einen Weg zum Ausgang her. Im Vollbild bleiben Steuerung und Spielmeldungen sichtbar. [Technische Spieldokumentation](../games/dungeoncrawler/README.md)
- **Simulation und Übungen.** Die archivierte Canvas-Demo reflektiert Kugeln von Zapfen weg, verwendet dieselben Bonuswerte für Anzeige und Berechnung und bietet den Sprachwechsel an. Die C++-Browserübungen funktionierten in den gezielten Tests.
- **Veröffentlichung.** Beide bestehenden MP4s und alle Ausgangsgrafiken blieben unverändert. Für Betreiberseiten sind Zielpfade, Footer-Einbindung, Indexierung und reale Datenflüsse dokumentiert. [Medien- und Veröffentlichungsprüfung](PUBLICATION_REVIEW.md)

**Geänderte Dateien.** Einstieg in `index.html` und `portfolio.css`. Archiv in `archive.js`, `projects/index.html` und `projects/projects.css`. Fallstudien in `projects/{coursework,dungeoncrawler,horror-video-automation,library-management,linux-automation,media-project,python-simulations,trendingtrove,web-development}.html`. Spiel in `games/dungeoncrawler/{README.md,game.css,game.js,index.html}`. Simulation in `demos/simulation/{index.html,demo.css,demo.js}`. Dokumentation und QA in `README.md`, `docs/PUBLICATION_REVIEW.md`, `docs/qa-check.cjs`, `docs/qa-v4-demos.cjs` und den Vergleichsbildern. PR #6 ergänzte separat `404.html`.

## Projektübersicht

| Projekt | Entwicklungsstand, Quellen und V4-Prüfung | Öffentlich und für Bewerbungen verwertbar |
| --- | --- | --- |
| Automatisierte Videoproduktion | Historischer Python-Prototyp mit dokumentiertem Qwen, Kokoro und FFmpeg. MP4 vollständig dekodiert und im Browser abgespielt. Originalpipeline und geeignete Render-Eingaben fehlen. Skriptgenerierung, Synthese, Szenen, Untertitel, Export und Windows/PySide6 wurden in V4 nicht neu ausgeführt. | Fallstudie und historisches Video. Guter Nachweis für die Aufgabenstellung und Pipeline, mit separatem Linux-Befund aus einem anderen Lauf. Quellen, Caption- und Medienfreigabe offen. |
| Dungeon Crawler | Eigenständige C++-Studienarbeit mit AlgoViz, später als JavaScript adaptiert. JS und Sprites im Repo. Originalquellen fehlen. Geprüft wurden Spielstart, Figurenwahl, Bewegung, Kampf, Truhen, Ausgang, Fallback, Neustart, Hoch- und Querformat, Vollbild und Grafikfehler. | Spielbare Browserdemo, Fallstudie und JS-Quelle. Relevante Arbeitsprobe für Zustandslogik, Eingabe und Fehlersuche. Rechte an Spielgrafiken bestätigen. Die Canvas-Spielfläche hat keine gleichwertige nichtvisuelle Bedienung. |
| Python-Simulation | Unvollständiger pygame-Prototyp mit historischen Physik- und Kollisionsproblemen. Native Quellen lagen zur V4-Prüfung nicht vor. Ein erfolgreicher MP4-Export bleibt unbelegt. Die separate Canvas-Adaption enthält drei Modi. V4 prüfte Plinko-Stoß, Status, Sprachwechsel und Neustart der Adaption. | Öffentliche Fallstudie. Archivierte Browserdemo bleibt per Direktaufruf erhalten und aus der Sitemap. Relevanz als Prototyp mit klaren Grenzen. |
| Bibliotheksverwaltung | Historische C++-Studienarbeit. Früher kompiliert, aber leere Befehlsverarbeitung in `Library::processCommand`. Klassenstruktur und Persistenzentwurf dokumentiert. Native Dateien fehlen für V4. Die getrennte Rekonstruktion bleibt privat. | Öffentliche Fallstudie zur Modellierung. Eigenanteil und Freigabe der Originaldateien vor Quellveröffentlichung klären. |
| Horrorvideo-Pipeline | Historischer Python/FFmpeg-Prototyp. Frühere Quellprüfung mit 530 bestandenen Tests und 42 Subtests. Der dokumentierte frühere Batch erzeugte 3 von 12 Videoausgaben. V4 dekodierte und spielte den 42-Sekunden-Ausschnitt ab. Ohne Original und Modelle sind Vollrender, Inferenz und Stapelgrenzen nicht erneut prüfbar. | Fallstudie zur Pipeline und vorhandener Ausschnitt als Ausgabebeleg. Modell-, Bild-, Ton- und Textrechte sowie vollständige Untertitel offen. |
| Linux und Systemautomatisierung | Technische Fallstudie mit dokumentierter Kubuntu-Migration, Boot-/Netzwerkdiagnose, Shell und systemd. Der Checkout enthält keine Originalskripte zur Wiederholung der früheren Maßnahmen. | Öffentliche Fallstudie. Relevanz für Administration und Fehlersuche. Bereinigte Skripte und Units würden einen unabhängigen Nachweis ermöglichen. |
| Privater Gameserverbetrieb | Historische Verwaltung unter Linux mit Konfiguration, Wartung und Sicherungen laut vorhandener Dokumentation. Keine Betriebsumgebung oder freigegebenen Konfigurationen verfügbar. | Im Archiv und der Linux-Fallstudie erhalten. Relevanz für Betrieb und Backups. Eigene Administration ist von der fremden Spielesoftware getrennt beschrieben. |
| MemeSmoke | Historisches Projekt 2020–2025. Vorhandene Screenshots dokumentieren die Meilensteine 10.000 Follower und 5 Millionen Aufrufe für ein Reel. Bilddateien technisch geprüft. | Fallstudie als ergänzende Erfahrung mit Inhalt und Reichweite. Bildrechte offen. Plattform-Profil aus der Cloud nicht verifizierbar. |
| C++-Grundlagen | Historische, teils gemeinschaftliche Übungen. C++-Originale fehlen. Rechner und Bubble Sort sind als spätere JavaScript-Adaption vorhanden. Browserprüfungen deckten Rechenoperationen, Fehlerfälle, negative und doppelte Werte, Tastatur und Sprache ab. | Studienarbeiten im Archiv, bestehende Browseradaption als Kontextlink in der Fallstudie. Gruppenzuordnung vor einer Veröffentlichung von Originalen prüfen. |
| Rechnerarchitektur und Digitaltechnik | Historische Studienarbeiten mit RISC-V-Auszug und dokumentierten digitalen Schaltungen. Öffentliche Darstellung geprüft. `TI.zip` fehlt, daher kein neuer Simulatorlauf. | Akademische Arbeitsprobe über die gemeinsame Fallstudie. Eigenanteile und Nutzungsrechte der Abgaben klären. |
| notedbit | Laufende statische Website. Vollständiger Quellcode für HTML, CSS, JS, Sprachwahl, Archiv und Browserdemos im Checkout. Lokale Regression und Live-Abnahme siehe unten. | Website und GitHub-Repository als Arbeitsprobe für Webentwicklung, Browser-QA und Bereitstellung. |

Die Originaldateien fehlten im bereitgestellten Checkout sowie in den verfügbaren Bibliotheks- und Download-Verzeichnissen. Ältere Befunde bleiben als solche kenntlich. [Quellen- und Herkunftsaudit](PROJECT_SOURCE_AUDIT.md)

## Qualitätssicherung

- **Chromium 156.0.8078.79 und Playwright 1.62.1.** Vollständige lokale Regression mit 15 HTML-Seiten und 234 internen Referenzen, sechs Breiten von 320 bis 1440 px, kurzem Querformat und 100–200 Prozent Browserzoom. Sprachwechsel und Persistenz, Mobilmenü, Sprunglinks, Tastaturfokus, Archiv, beide Videos, Spielmechaniken und Vollbild sowie verzögerte und fehlgeschlagene Sprite-Loads liefen erfolgreich. Die direkte 404-Seite und die Rückkehr zur Startseite sind in QA enthalten.
- **Gezielte Browser-Regression.** `docs/qa-v4-demos.cjs` erzeugt reproduzierbare Karten und prüft Tor, Neustart, erreichbaren Ausgang, Truhen, Kampf und Loot, die Plinko-Kollision sowie die C++-Browserübungen. Die Tests liefen erfolgreich.
- **Firefox ESR 153.8.0.** Eigenständiger WebDriver-BiDi-Test für alle 15 Seiten bei 1440 × 900, 768 × 900, 390 × 844 und 640 × 300 in den verfügbaren Sprachansichten. Titel, Layout, Sprachpersistenz, Archiv, eingebettetes und eigenständiges Spiel sowie die 404-Seite bestanden.
- **WebKitGTK 2.54.3.** WebDriver-Smoke für alle 15 Seiten auf 1440 × 862, 768 × 862, 447 × 806 und 640 × 262 in beiden verfügbaren Sprachansichten. Layout, Sprachpersistenz, Archiv, Spielstart und 404-Seite bestanden. Firefox und WebKitGTK wurden über signierte Debian-Pakete in einem temporären Verzeichnis ausgeführt. Die videogestützten Prüfungen liefen in Chromium. Tests mit Safari auf Apple-Geräten stehen aus.
- **Barrierefreiheit.** axe-core 4.12.0 meldete in der bestehenden Matrix keine Befunde. Tastaturpfade und reduzierte Bewegung wurden zusätzlich geprüft. Ein manueller Screenreader-Durchlauf und Tests auf echten Mobilgeräten bleiben offen. Beide Videos haben keine vollständigen separaten Untertitel.
- **Technische Prüfung.** Nu Html Checker 26.11.28 meldete keine HTML-Fehler. Die informativen Hinweise zu Schrägstrichen an leeren HTML-Elementen blieben bestehen. Sechs CSS-Dateien wurden mit PostCSS geparst. Node-Syntax, zwölf kanonische Sitemap-Ziele, robots.txt, interne Referenzen und `git diff --check` bestanden. Bestehende Grafiken und Videos waren technisch lesbar.
- **Ladeverhalten.** Im lokalen Chromium-Labortest mit fünf Aufrufen der Startseite lag der Median bei 98.434 übertragenen Bytes, 140 ms LCP und CLS 0. Das sind lokale Messungen. Beide MP4s wurden erst zur Wiedergabe angefordert. Die Hauptsuite meldete keine Laufzeit-, Geometrie- oder Drittanbieter-Anfragen beim Laden.

## Vorher und nachher

Die vier Chromium-Aufnahmen zeigen den deutschen Einstieg bei 1440 × 900 und 390 × 844. Bereiche mit noch ungeklärtem Bildmaterial sind in den Vergleichsbildern maskiert.

| Ansicht | V3 | V4 |
| --- | --- | --- |
| Desktop | [Vorher](portfolio-v4/before-desktop.webp) | [Nachher](portfolio-v4/after-desktop.webp) |
| Smartphone | [Vorher](portfolio-v4/before-smartphone.webp) | [Nachher](portfolio-v4/after-smartphone.webp) |

## GitHub und Deployment

- [PR #6](https://github.com/notedbit/notedbit/pull/6) wurde nach HTTP- und Tastaturtests des 404-Fallbacks als `4720945343a0fcf592d39b0ce020603e9e60f895` gemergt. Pages meldete `built`. Ein verschachtelter ungültiger Live-Pfad antwortete mit HTTP 404 und dem bilingualen Inhalt.
- [PR #5](https://github.com/notedbit/notedbit/pull/5) wurde nach vollständiger Chromium-Suite auf dem isolierten PR-Stand als `6517c976a875f193595642ded65f06dab3b87233` gemergt. Pages meldete `built`. Live-Archiv und Spiel entsprachen dem Merge. Desktop- und Mobil-Renderer bestätigten Sprachpersistenz, Archiv-Reset, Spielstart, Touch-Vollbild und 404-Rückkehr. Die veröffentlichten Inhalte wurden per TLS-geprüftem HTTP-Client für Chromium geladen, weil dessen direkter Proxy-Zertifikatspfad in der Cloud fehlschlug.
- [PR #7](https://github.com/notedbit/notedbit/pull/7) übernahm den geprüften V4-Branch `portfolio/v4-bewerbungsreife` bei `d5a44372bfef25f496c9a112d96fbe0afb2e7651` per Squash-Merge als `438d3c188e26dc88162fe65081fca1c4120603c4` auf `main`. GitHub Pages meldete für diesen Commit `built` (Deployment 8196339997). Die Antworten für Startseite, Archiv, beide Video-Fallstudien, Spiel, Archivskript, robots.txt und Sitemap waren bytegleich mit `main`. Die echte verschachtelte 404 lieferte HTTP 404 und den Inhalt aus `404.html`. Auf 1440 × 900 und 390 × 844 bestanden die Live-Abläufe für Einstieg, DE/EN-Persistenz, Archiv, Spiel, beide Videos über die zwei Ansichten verteilt und 404-Rückkehr. [Öffentliche Website](https://notedbit.com/)
- Der Abschlussbericht wird im separaten Branch `portfolio/v4-abschlussbericht` dokumentiert. Die unveränderten technischen Veröffentlichungsdaten sind `CNAME`, die Domain `notedbit.com` und die Pages-Quelle `main` im Wurzelverzeichnis. Die Arbeit veränderte keine Cloud-Einstellung.

## Bewerbungsprofile

Das öffentliche GitHub-Profil führt das Portfolio-Repository. Der GitHub-Link und der Quellpfad im Portfolio sind überprüfbar. Das Profil hat aktuell keine Bio und keinen Website-Eintrag, und das Repository weist in den Metadaten keine Beschreibung oder Website-URL aus. Für den Abgleich eignen sich dieselbe Studiengangsbezeichnung, dieselben Projektnamen und Zeiträume wie auf notedbit sowie `notedbit.com` als Website. Ein vollständiger LinkedIn-Abgleich war wegen gesperrtem Zugriff nicht möglich. Ein aktueller Lebenslauf wurde nicht bereitgestellt.

## Persönlich offene Aufgaben

1. **Quellen bereitstellen und Eigenanteil bestätigen.** Produktvideo- und Horror-Python-Pipelines, pygame-Simulation, C++-Dungeon und `CLionProjects(2).zip`, `TI.zip` sowie bereinigte Linux-/Gameserver-Arbeitsproben privat bereitstellen. Bei Gruppenarbeiten den eigenen Anteil und Freigaben bestätigen. [Konkrete Dateien und Eingaben](PUBLICATION_REVIEW.md#für-eine-erneute-quellenprüfung-benötigt)
2. **Medien freigeben.** Rechte an Herstelleraufnahmen und ihren Ableitungen, Musik, Stimmen, generierten Bildern, Sprites, MemeSmoke-Screenshots und Hochschulauszügen bestätigen oder geeignete Ersatzquellen bereitstellen. Gesprochene Skripte oder vorhandene Caption-Dateien für beide MP4s zur Prüfung bereitstellen. [Material- und Rechteübersicht](PUBLICATION_REVIEW.md#medien-und-arbeitsproben)
3. **Impressum und Datenschutz freigeben.** Die alternative Adresse selbst sichern und bestätigen. Anbieteridentität, Kontaktangaben und freigegebene Betreibertexte bereitstellen. [Erforderliche Betreiberangaben](PUBLICATION_REVIEW.md#noch-benötigte-betreiberangaben)
4. **Privater Profilabgleich bei Bedarf.** Aktuellen privaten CV und relevante LinkedIn-Angaben zugänglich machen. Für spätere optionale Projekte wie Personal Voice Studio, Homelab, CoFuture oder Datenanalyse zunächst Eigenanteil, Arbeitsproben und Veröffentlichungsfreigabe bestätigen.

Nach Erhalt dieser Unterlagen können die ausstehenden nativen Builds und Renderläufe geprüft sowie Textspuren, Medienersatz und die statischen Betreiberseiten umgesetzt werden. [Issue #2](https://github.com/notedbit/notedbit/issues/2) bleibt als Freigabepunkt offen.
