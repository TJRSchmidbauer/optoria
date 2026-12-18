# Optoria – Abnahme für den regulären Unterricht (18.12.2026)

Diese Liste unterscheidet automatisierbare Qualitätssicherung von realen Unterrichtsbeobachtungen. Ein bestandener Browser-Test ist keine Schulgerätefreigabe. Die [Produktplanung](PLANUNG.md), [Lehrplanübersicht](CURRICULUM.md) und [Handreichung](../docs/lehrerhandreichung.md) bleiben verbindlich.

## Priorität P0 – Freigabegrundlage

| Paket | Umgesetzt / Nachweis | Noch abnehmen |
|---|---|---|
| Gemeinsame Schulgeräte | Aufgaben und Messwerte ohne ausdrückliche Zustimmung nur flüchtig, getrennt von Projektzustimmung; Löschen setzt aktuelle Aufgaben und Messwerte zurück; Regressionstests | Zwei Benutzer nacheinander auf demselben iPad, kein Einblick in Antworten; Dateiabgabe über ByCS |
| Fortschritt | Erledigt nur mit begonnenem Versuch, eigener Erklärung, korrekter geprüfter Zahl (falls erforderlich) und gelöstem Rätsel (falls erforderlich). Keine Bewertung von Freitext | Schüler verstehen den Unterschied zwischen Bearbeitung und fachlicher Beherrschung |
| Schülerdateien | Export nutzt Importvalidierung, 2-MB-Grenze, keine private Lehrer-Lösung; Rückweisung unzulässiger Elemente | Runde mit zwei Schulgeräten: exportieren, übertragen, öffnen und bearbeiten |
| Offline | Erst nach ausdrücklichem Download; Vollständigkeit geprüft, Versionswechsel erst nach vollständiger Installation und Schließen alter Tabs | Unterbrechung während Neuinstallation/Update, Neustart im Flugmodus; Cache-Verdrängung in iPadOS, Schulfilter |
| Fachlichkeit / Sicherheit | NT5 reale Bildentstehung, NT7 Schatten mit ausgedehnter Quelle, Ph8 Lasersicherheit und quantitativ eindeutiger Linsenversuch (f=10 cm, g=15 cm, b=30 cm); Handreichung und Tabellen aktualisiert | Fachkollegiale Sichtung, Realversuch; keine Beobachtung intensiver Lichtquellen und keine Brennglasversuche als Hausauftrag |
| Anbieter / Lizenz | Regression, Engine-Tests, Lizenzprüfung und Browser-Gate in CI; lokale Ressourcen | Netzprotokoll am Schulstandort und tatsächlich eingesetzte Serverkonfiguration prüfen |

## Priorität P1 – Praxisfreigabe (nach P0)

1. iPad quer und hoch mit Finger/Pencil: Objekt platzieren, verschieben, drehen, numerisch ändern, rückgängig machen, Aufgabenpanel öffnen und exportieren. Keine abgeschnittenen Bedienelemente; Schüler kommen ohne Maus aus.
2. Schulrechner und Beamer: Linsen-/Spiegelszene in unter zwei Minuten aus leerem Studio oder Vorlage öffnen; aus letzter Reihe sichtbare Strahlen und Beschriftungen.
3. Druck: SVG/PNG schwarz-weiß und farbig, Sollmaß 10 cm bei tatsächlichem Ausdruck (100 %, keine automatische Seitenanpassung). Toleranz ±1 mm. Ebenen dürfen den Strahlengang nicht beeinflussen.
4. Eine reguläre Stunde Ph8: Reflexion oder Sammellinse, Vorhersage – Realversuch/Simulation – Erklärung – Sicherung; mindestens 80 % gelangen ohne individuelle technische Hilfe zum Arbeitsauftrag (Vorschlag für Pilotmessung).
5. Wiederholung NT7 (Kern-/Halb-/Übergangsschatten) und NT5 (Linsenbild). Kollegin/Kollege setzt eine Vorlage ohne Einweisung ein und meldet Probleme zurück.
6. Physik-Referenzen A01–A06 aus PLANUNG.md einzeln dokumentieren; alle Rätsel auf ungelösten Ausgang und erreichbares Ziel sowie alternative Lösungen testen. Nicht allein aus Anzahl der Aufgaben auf Lehrplanvollständigkeit schließen.

## Priorität P2 – Ausbau, nicht Freigabeblocker für ausgewählte Stunden

- Mondphasen als wechselnde Beobachterperspektive statt nur Abgrenzung von Finsternissen; weitere fachliche und didaktische Sichtung einzelner Aufgaben.
- Themenpakete statt ausschließlich vollständigem Offline-Download, spezifische Hilfen für Barrierefreiheit, Kontrast und Tastatur; separate Wellenmodelle und weiterführende Optik erst nach Pilot.
- Acht Referenzprojekte vollständig im tatsächlichen Arbeitsablauf abnehmen; interoperable Exporte mit Plotoria/TKS auf Realgeräten prüfen.

## Reproduzierbare technische Prüfung

```sh
node --test optoria/regression.test.mjs optoria/scene-bridge.test.mjs optoria/print.test.mjs optoria/export-profiles.test.mjs optoria/classroom.test.mjs
npm run test:unit
node optoria/check-modification-notices.mjs
npm run build-pages && npm run build-scenes && npm run build-app
node optoria/prepare-preview.mjs
node optoria/browser-check.mjs
```

Der Browser-Gate prüft die gebaute Anwendung (Desktop Chromium, Tablet WebKit quer/hoch, Smartphone Chromium), nicht das physische Gerät. Er prüft u. a. Navigation, Aufgabenstart, Export, Undo, Sprachwechsel, lokale Zustimmung/Löschung, Offline-Start und Projektdateien. Ein erfolgreicher Automatiktest allein gibt weder die ganze Lernwelt noch eine Unterrichtsstunde frei.

**Empfehlung zur Freigabe:** zunächst gezielter Pilot in Ph8 nach den Realgerätetests; anschließend NT7/NT5, danach weitere Jahrgangsstufen. Bei Fehlern (Datenverlust, fachlich falsche Strahlen, blockierte Bedienung) keine allgemeine Freigabe.
