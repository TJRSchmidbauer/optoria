# Optoria – verbindliche Anforderungen

Stand: 2026-12-12. Umsetzungsstand: neue Tablet-Oberfläche (Kopfleiste, Werkzeugkapsel, Seitenleiste mit Aufgabe/Messwerte/Ansicht/Lexikon, Aufgabenbibliothek als Sheet, Schriften lokal gebündelt). Basis: Ray Optics Simulation (Apache-2.0); ursprüngliche Copyright- und Lizenzhinweise erhalten.

## Produkt
- Schülergerechter reduzierter Modus und vollständiger Expertenmodus; gemeinsame Simulationsengine.
- Bayerisches Gymnasium, alle Jahrgangsstufen mit einschlägigen Lehrplanbezügen; 80–120 eigenständig formulierte Aufgaben, drei Niveaus.
- Deutsch und Englisch, vollständige Übersetzung aller Aufgaben, Hilfen und Bedienflächen.
- Vorhersage, Experiment, Auswertung, gestufte Hilfen, Lösungen nach Bearbeitung; automatische Prüfung nur bei fachlich eindeutig auswertbaren Aufgaben.
- Lokaler Lehrermodus, separat verteilte nicht öffentlich bereitgestellte Lehrer-Musterlösungen; kein vorgetäuschter Zugriffsschutz durch UI.
- Visueller Aufgaben- und Versuchseditor; Aufgabenlinks, lokal erzeugte QR-Codes, lokale Dateien; versioniertes Dateiformat.
- Präsentationsmodus, installierbare Offline-PWA, PDF-Arbeitsblätter, Lehrerbegleitheft, Messwerttabellen/CSV, SVG/PNG-Export, illustriertes Lexikon, geführte Einführung; mebis später.

## Gestaltung
Creme #FBF4EC, Kohle #2E2A28, Apricot #F6B48F, Ziegelrot #E8836B, Link #A0502C. Space Grotesk Medium, Atkinson Hyperlegible, lokal gebündelt. 56px Kopfzeile mit ts.-Logo (Punkt Ziegelrot), 8px Raster, keine Schatten/Verläufe, Dunkelmodus. Touchziele mindestens 44 CSS-px, Tastaturbedienung und Alternative zu Drag-and-drop, iPad Safari Hoch-/Querformat.

## Datenschutz (Release-Blocker)
Keine Anfragen an fremde Origins zur Laufzeit, keine Telemetrie, keine Konten, keine externen Fonts/CDNs/APIs, keine Remote-QR- oder PDF-Dienste. Alle Ressourcen lokal; lokale Speicherung mit Export/Löschung. CSP restriktiv, keine Remote-Importe aus untrusted Szenen. Netzwerk-Tests müssen auch Offline, Erststart, Imports, Sprachwechsel, Export und Service Worker abdecken. GitHub Pages nur Testhosting, später eigener Server. Externe Quellenlinks nur bewusst geöffnet, keine automatischen Abrufe. Entwicklungs-/Build-Abhängigkeiten getrennt von Laufzeit betrachten.

## Abnahme
1. Upstream-Physiktests unverändert bestehen; keine geänderten Referenzbilder ohne Prüfung.
2. Vollständige LehrplanPLUS-Matrix mit offiziellen Quellen und Trennung Pflicht/Vertiefung; jede Aufgabe mit Kompetenz, Niveau, Lösung und Versuch.
3. UI-Tests für Touch, Tastatur, Undo, Speicherung, Export und Aufgabenablauf; echte iPad-Prüfung gesondert dokumentieren.
4. Kein fremder Origin im Netzwerkprotokoll; Offline-Neustart nach Installation funktioniert.
5. Lehrerdateien nicht im öffentlichen Schüler-Build; öffentliche Selbstkontrolllösungen sind ausdrücklich davon getrennt.
6. Lizenz, Quellen, Änderungen und Datenschutz dokumentieren.

## Reihenfolge
Architektur-/Upstream-Audit → UI-Shell und Moduswechsel → Datenschutz-Härtung → Versuchsbibliothek → Lernwerkstatt → Editor und Export → PWA/Deployment → Regression und Abnahme.

Status: Anforderungen erfasst; Umsetzung und Tests ausstehend.
