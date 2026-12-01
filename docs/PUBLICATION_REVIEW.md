# notedbit · Veröffentlichungsprüfung

Stand der V4-Prüfung am 1. Dezember 2026. Die nachfolgenden Prüfungen beziehen sich auf die im Checkout vorhandenen Dateien. Die Freigabe für Bewerbungen setzt die Klärung der Medienrechte und die Fertigstellung der Betreiberseiten voraus.

## Medien und Arbeitsproben

| Arbeitsprobe | Vorhandener Beleg | Noch zu klären |
| --- | --- | --- |
| Automatisierte Videoproduktion | Historische Ausgabe `assets/trending-trove-prototype.mp4` mit Produktbildern, gerenderten englischen Untertiteln und Ton. Das V3-Audit dokumentiert mögliche Motivübereinstimmungen mit der POP-Phone-Galerie bei 00:22, 00:26 und 00:30. Hinzu kommen Bildmaterial zum Haarfänger, zur Kosmetiktuchbox-Hülle und zum USB-C-Spiralkabel. Der Posterframe, die frühere Video-Kachel und der mobile Fallstudienvergleich zeigen Teile desselben Materials. | Quellen, Lizenzen und Freigaben pro Bild und Aufnahme sowie für Skript, Stimme und etwaige Musik. Die Herstellergalerie war im V4-Netzwerk nicht erreichbar. Ein neuer Renderlauf benötigt die Pipeline und rechtlich geeignete Eingaben. [Früherer Befund](PORTFOLIO_FINALISIERUNG_V3.md#rechte-und-betreiberentscheidungen) · [Hersteller-Galerie](https://www.nativeunion.com/products/pop-phone) |
| Horrorvideo | Historischer Ausgabeausschnitt `assets/horror-generated-excerpt.mp4` mit eingeblendetem englischem Text und Ton. Der Posterframe stammt aus der gezeigten Szene. | Originalskript und Modell-/Assetliste mit Lizenzangaben und Freigabe für Bilder, Stimme und die übrige Tonspur. Ein erneuter Batch benötigt den Originalcode und die für diesen Lauf verwendeten Modelle und Eingaben. [Quellenbefund](PORTFOLIO_AUDIT_2026-11-02.md#evidence-and-implementation) |
| Dungeon Crawler | Vorhandene Pixelfiguren und Spielgrafiken unter `games/dungeoncrawler/assets/`, echte Aufnahmen der JavaScript-Adaption und historische Quellendokumentation zur C++-Studienarbeit. | Herkunft und Veröffentlichungsrecht sämtlicher Sprites bestätigen, einschließlich der in Screenshots abgebildeten Grafiken. [Quellenbefund](PROJECT_SOURCE_AUDIT.md#verification-update--2026-11-01) |
| Simulation, Website, Branding | Archivierte Canvas-Aufnahme, historischer Website-Screenshot, vom Betreiber bereitgestellte Website-Illustration, Favicon und Open-Graph-Bild. Die Illustration wurde im früheren Audit mit der bereitgestellten Vorlage abgeglichen. Die Open-Graph-Dateien zeigen die Wortmarke, den Namen und das Profil. | Eigene Urheberschaft oder Freigabe insbesondere für Vorlagen und dargestellte Fremdelemente der Illustration bestätigen. [Quellenbefund](PORTFOLIO_AUDIT_2026-11-02.md#demo-provenance) |
| MemeSmoke | Historische Meilenstein-Screenshots und ein älteres Profilbild im Dateibestand. Screenshots zeigen 10.000 Follower und 5 Millionen Aufrufe. | Plattform- und Bildrechte prüfen, einschließlich des illustrierten Profilbilds. Aktuelle Reichweite lässt sich aus den Screenshots nicht ableiten. |
| Hochschulmaterial und privater Gameserver | RISC-V-Ausschnitt, JavaScript-Adaptionen kleiner Gruppenübungen und Text zum Serverbetrieb. Aktuelle öffentliche Belege liegen in Fallstudien und Demos. | Veröffentlichungsfreigabe für abgegebene Arbeiten, Teamanteile und eventuelle Aufgabenvorlagen prüfen. Für spätere Server-Arbeitsproben sichere bereinigte Beispiele und Lizenzen prüfen. Zugangsdaten, Nutzerprotokolle und Backups bleiben privat. |

Fehlende Lizenzangaben in diesem Checkout lassen eine privat erteilte Freigabe offen. Eine Freigabe sollte die Nutzung auf der eigenen Website sowie im öffentlichen GitHub-Repository abdecken. Für Ersatzmedien pro Datei Quelle, Urheber, Lizenzstand, Bearbeitung und erforderliche Attribution festhalten. Gleiches gilt für daraus erzeugte Poster, Screenshots und Social-Media-Vorschauen.

### Technische Medienprüfung

- Beide MP4s wurden mit `ffprobe` als H.264 mit Stereo-AAC erkannt und mit FFmpeg vollständig dekodiert. Die Metadaten liegen jeweils vor den Mediendaten im Container. Der Produktclip umfasst 62,5 s bei 1080 × 1920 und 6,50 MB, der Horrorausschnitt 42 s bei 540 × 960 und 1,52 MB.
- Unter Chromium 156 wurden beide Fallstudien bei 1440 × 900, 390 × 844 und 844 × 390 geprüft. Player und Poster blieben im sichtbaren Bereich. Die MP4-Anfragen begannen mit der Wiedergabe. Die Position lief bei der lokalen Inline-Wiedergabe vorwärts. In diesen sechs Läufen traten keine Seitenfehler, fehlerhaften HTTP-Antworten oder Drittanbieter-Anfragen auf. Reale iOS-Wiedergabe und die Leistung über eine Mobilfunkverbindung sind offen.
- Die 30 Ausgangs-Rasterbilder aus `assets/`, `games/dungeoncrawler/assets/`, `docs/portfolio-review/` und `docs/portfolio-v3/` waren dekodierbar. Kontaktbögen wurden auf Motive und sichtbare Inhalte geprüft. ImageMagick meldete für die Rasterbilder unter `assets/` keine eingebetteten Bildprofile. Darin liegt keine vollständige Prüfung aller Metadaten, Inhalte oder Rechte.
- Beide Player haben null separate Textspuren. Die eingebrannten Einblendungen und die zweisprachigen Bildbeschreibungen decken den Ton nicht vollständig ab. Lokale automatische Spracherkennung lieferte hörtextnahe Fragmente, verwechselte aber Produktnamen, Fachbegriffe und Dialogteile. Für eine Veröffentlichung werden die Originalskripte, gegebenenfalls SRT/ASS-Ausgaben oder Zeitmarken und eine Freigabe der Texte benötigt. Vor Einbindung die gesprochenen Passagen, Zeitmarken und relevanten Geräusche am MP4 prüfen. Danach die geprüften WebVTT-Spuren in den Fallstudien und weiteren eingebetteten Playern anbieten und die Sprachwahl prüfen.

## Impressum und Datenschutz vorbereiten

Die vorhandenen Footer können nach der Freigabe um die statischen Links **Impressum** und **Datenschutz** ergänzt werden. Die Seiten können das vorhandene Sprachskript, die Navigationsstruktur und die Styles der Fallstudien verwenden. In Unterverzeichnissen müssen die Links auf die beiden Seiten im Wurzelverzeichnis zeigen. Die Links auf Startseite, Archiv, Fallstudien und übrigen öffentlichen Einstiegsseiten prüfen, einschließlich der Fehlerseite und eingebetteter Demos, soweit diese einen Footer haben. Beim Impressum `<meta name="robots" content="noindex">` setzen und die Seite aus der Sitemap lassen. Direktaufrufe bleiben öffentlich erreichbar. Linkziele, DE/EN, Tastaturfokus und Darstellung bei 320 px und 200 Prozent Zoom vor dem Deployment prüfen.

### Noch benötigte Betreiberangaben

- Bestätigte Anbieteridentität und Sitzland, öffentlich nutzbare und bestätigte Impressumsanschrift, erreichbare Kontaktadresse sowie je nach Einordnung weitere Pflichtangaben. Der Name und die bisher verwendete Kontakt-E-Mail sind auf der Website vorhanden. Für Impressum und Datenschutz werden freigegebene Fassungen benötigt. [§ 18 MStV](https://www.gesetze-bayern.de/Content/Document/MStV-18) · [Die Medienanstalten](https://www.die-medienanstalten.de/aufgaben/aufsicht/impressumspflicht/)
- Für den Datenschutzhinweis Zwecke, Rechtsgrundlagen, Empfänger, mögliche Übermittlungen, Speicherdauer oder deren Kriterien sowie für den Betreiber anwendbare Rechte und Beschwerdemöglichkeiten bestätigen. Dazu gehören die konkrete Hosting-Konfiguration und Behandlung eingehender E-Mails. [Art. 13 DSGVO](https://eur-lex.europa.eu/eli/reg/2016/679/oj) · [GitHub-Datenschutzerklärung](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement)

### Datenflüsse der Website

| Vorgang | Technischer Befund für die Betreibertexte |
| --- | --- |
| Aufruf der Seite | GitHub Pages stellt HTML, Skripte und Medien bereit. Der Hoster erhält Website-Anfragen und kann dabei Zugriffsdaten verarbeiten. Welche Daten GitHub in der konkreten Konfiguration protokolliert und wie lange, ist anhand der Anbieterinformationen zu klären. |
| Sprachwahl | `language.js` liest und schreibt `notedbit-language` mit `de` oder `en` im lokalen Speicher der Domain. Archivierte Dateien können frühere Schlüssel lesen. Die Website übermittelt die Sprachpräferenz aus diesem Speicher nicht an einen Dienst. |
| Demos und Medien | MP4s, Poster, Schriften beziehungsweise Systemschrift und das nachgeladene Spiel verwenden lokale Ressourcen. Die aktuelle Oberfläche bindet keine Analyse-Skripte, Werbetracker oder Social-Widgets ein. |
| Externe Profile und Kontakt | GitHub, LinkedIn und Instagram werden durch Aktivieren eines Links aufgerufen. Der `mailto:`-Link öffnet den konfigurierten Mailclient. Separat zu beschreiben ist die Verarbeitung durch den Betreiber, wenn eine Nachricht tatsächlich eingeht. Die Zustellung wurde nicht geprüft. |

## Für eine erneute Quellenprüfung benötigt

Die öffentliche Website enthält die JavaScript-Adaptionen. Das Verzeichnis `/workspace/library-files` und der geteilte Downloadordner enthielten beim V4-Audit keine Quellarchive. Die folgenden Originaldateien sind für native Prüfungen erforderlich. Filtern oder bereinigen vor dem Teilen, insbesondere Zugangsdaten, Nutzerdaten und unveröffentlichte Gruppendateien.

- **Produktvideo:** Python-Projekt `pvg` inklusive Abhängigkeitsliste, Setup- und Renderanleitung, Beispielkonfiguration ohne Secrets, Renderprotokollen, Skripten und freigegebenen Eingabemedien. Angaben zu den tatsächlich verwendeten Qwen- und Kokoro-Versionen, Modellartefakten sowie Linux- und Windows-Setup.
- **Horrorvideo:** Python-Quellen zum Horror Shorts Engine, Tests, Abhängigkeits- und Modellliste, Batch-Protokoll sowie das Skript und die Zeitmarken zum Beispiel vom 24. September 2026.
- **Simulation:** pygame-Quellen, Abhängigkeiten und Startanleitung, reproduzierbare Seeds und Parameter für fehlerhafte Kollisionen oder Physik sowie Aufruf und Beispieldaten für den Videoexport.
- **C++:** Originalarchiv zum Dungeon Crawler samt Build-Anleitung und Sprite-Quellen. `CLionProjects(2).zip` mit Bibliotheksverwaltung und kleinen Übungen, einschließlich geklärter Beiträge in den Gruppenarbeiten. Die private Bibliotheksrekonstruktion separat halten.
- **Rechnerarchitektur:** `TI.zip` mit den nachweislich eigenen Abgaben und dem Freigabestatus der Auszüge.
- **Linux und Gameserver:** Bereinigte Befehlsprotokolle, systemd-Units, Shell-Skripte und Beispielkonfigurationen samt Herkunft und konkreten Einsatzbedingungen. Keine Adresspläne, Schlüssel, privaten Spielerinformationen oder Backup-Inhalte übermitteln.
- **Bewerbungsabgleich und mögliche spätere Portfolio-Projekte:** Aktueller Lebenslauf und relevante LinkedIn-Angaben für einen privaten Abgleich. Für Personal Voice Studio, Homelab, CoFuture und Datenanalyse-Arbeiten erst eigenen Beitrag, belegbare Funktionen, teilbare Quellen oder Arbeitsproben und Veröffentlichungsfreigaben bereitstellen.

## Abnahme vor und nach Veröffentlichung

- Prüfen, dass der GitHub-Pages-Workflow erfolgreich deployt und die Domain `notedbit.com` aus `CNAME` erhalten bleibt.
- Sprachwechsel und Persistenz über Startseite, Archiv und Fallstudien prüfen. Interne Links, Sitemap, Fehlerseite, Archivfilter, Tastaturfokus, eingebettetes Spiel und weitere Demos erneut testen.
- Live die MP4-Player kontrollieren, auch im mobilen Hoch- und Querformat. Bei neuen Untertiteln die wählbaren Spuren und die Synchronität mit Bild und Ton überprüfen.
- Kontakt- und Profilziele prüfen. Projektstatus mit ausgeführtem Testumfang und verfügbaren Quellen abgleichen. Neue Veröffentlichungsrechte anhand der Belege prüfen.

Historische Ergebnisse, einschließlich der früheren Offline-Tests des Horrorprojekts und der C++-Quellenbefunde, stehen im [Quellenaudit](PROJECT_SOURCE_AUDIT.md) und in der [Prüfung vom 2. November 2026](PORTFOLIO_AUDIT_2026-11-02.md). Die damalige separat erstellte Bibliotheksrekonstruktion bleibt ein privater Prüfstand.
