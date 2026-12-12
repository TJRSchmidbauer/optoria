<!-- Modified for Optoria by Tobias Schmidbauer. The original README is kept unchanged in README.upstream.md. -->
# Optoria – Optik-Lernwerkstatt

Optoria ist ein Optik-Simulator für den Physikunterricht am bayerischen Gymnasium. Schülerinnen und Schüler bauen Versuche mit Lichtquellen, Spiegeln, Linsen und Prismen auf und sehen sofort, wie das Licht verläuft. Optoria läuft im Browser, ist für Tablets gemacht und funktioniert auch offline.

Optoria ist eine eigenständige Weiterentwicklung von Ray Optics Simulation (siehe [Herkunft und Lizenz](#herkunft-und-lizenz)). Der Stand ist eine Vorschau und noch nicht für den regulären Unterricht freigegeben.

![Aufgabe „Dispersion“: Weißes Licht wird im Prisma in Farben zerlegt. Rechts die Aufgabe mit den Schritten Vermuten, Versuch und Auswerten](optoria/screenshots/aufgabe.png)

## Inhalt

- [Aufgaben](#aufgaben)
- [Bedienung](#bedienung)
- [Für Lehrkräfte](#für-lehrkräfte)
- [Datenschutz und Offlinebetrieb](#datenschutz-und-offlinebetrieb)
- [Entwicklung](#entwicklung)
- [Herkunft und Lizenz](#herkunft-und-lizenz)

## Aufgaben

Optoria enthält 125 Aufgaben, davon 15 Rätsel, auf Deutsch und Englisch. Sie sind den Lernbereichen des LehrplanPLUS zugeordnet und stehen dort in einer festen Reihenfolge, dem Lernweg:

| Lernweg | Lernbereich | Aufgaben |
| --- | --- | --- |
| Natur und Technik 5 · Licht und Farben | NT5 1.2 | 4 |
| Natur und Technik 7 · Optische Phänomene | NT7 1.2 | 26 |
| Physik 8 · Optik | Ph8 2 | 48 |
| Physik 12 · Biophysik: Das Auge | Ph12 Biophysik 1 | 34 |
| Zusatz · über den Lehrplan hinaus | – | 13 |

Innerhalb eines Lernwegs kommt zuerst das Phänomen, dann die Regel, dann die Übung. In Physik 8 etwa: Spiegel, Brechung, Sammellinse, Auge und Sehhilfen, Totalreflexion. Die Aufgaben sind durchnummeriert und haben eines von drei Niveaus (Grundlagen, Mittel, Vertiefung).

Jede Aufgabe führt in drei Schritten durch den Versuch:

1. **Vermuten:** Bevor der Versuch erscheint, schreiben die Schülerinnen und Schüler auf, was sie erwarten.
2. **Versuch:** Optoria lädt den passenden Aufbau. Ein Arbeitsauftrag sagt, was untersucht werden soll, ein Tipp hilft bei Bedarf weiter. Messwerte lassen sich direkt in eine Tabelle eintragen.
3. **Auswerten:** Die Schülerinnen und Schüler formulieren ihre Antwort. Rechenaufgaben prüft Optoria automatisch. Die Musterlösung lässt sich erst nach einer eigenen Antwort aufklappen.

### Rätsel

Am Ende jedes Lernwegs stehen Rätsel. Hier finden die Schülerinnen und Schüler eine Regel selbst heraus, indem sie auf der Zeichenfläche ein Ziel erreichen. Lichtsensoren in der Szene prüfen das Ziel laufend; ist es erreicht, meldet Optoria „Rätsel gelöst“. Danach geht es wie gewohnt ans Erklären. Die Rätsel ergänzen den Realversuch und ersetzen ihn nicht. Unter **Aufgaben** zeigt der Filter **Rätsel** nur diese Aufgaben.

| Lernweg | Rätsel | Was man herausfindet |
| --- | --- | --- |
| NT5 | Das Brennglas | Brennpunkt und Brennweite |
| NT7 | Durch drei Löcher | Licht breitet sich geradlinig aus |
| NT7 | Schatten für die Schnecke | Kern- und Halbschatten bei zwei Lampen |
| NT7 | Schatten bis zur Tür | Schattenlänge hängt vom Abstand der Lampe ab |
| NT7 | Eine Sonnenfinsternis machen | Kernschatten des Mondes |
| NT7 | Die Farb-Alarmanlage | Farbfilter lassen nur ihre Farbe durch |
| Ph8 | Laser ins Ziel | Einfallswinkel gleich Reflexionswinkel |
| Ph8 | Um zwei Ecken | 45°-Spiegel lenken um 90° um |
| Ph8 | Versteckspiel mit Spiegel | Sehen über den Spiegel, Umkehrbarkeit des Lichtwegs |
| Ph8 | Wie groß muss der Spiegel sein? | halbe Körpergröße, unabhängig vom Abstand |
| Ph8 | Den Fisch anleuchten | Brechung zum Lot hin |
| Ph8 | Mit Glas über die Mauer | Totalreflexion im Prisma |
| Ph8 | Ein scharfes Bild der Kerze | zwei scharfe Linsenstellungen, Linsengleichung |
| Ph8 | Eine Brille für Kurzsichtige | Zerstreuungslinse als Sehhilfe |
| Ph12 | Eine Brille für Weitsichtige | Sammellinse als Sehhilfe |

In den Szenen stehen Personen, Schrank, Sofa, Stein, Laterne, Tür oder Mauer als Hindernisse. Fest stehende Teile sind gesperrt. Verschieben lässt sich nur, was das Rätsel verlangt, und was dazu in der Ablage liegt. Die Szenen sind im Generator `optoria/scenes/make-puzzle-scenes.mjs` beschrieben. Jedes Rätsel hat dort eine hinterlegte Lösung. Vor der Veröffentlichung wurde im Browser geprüft, dass es am Anfang ungelöst und mit dieser Lösung gelöst ist.

| Rätsel in den Aufgaben | Versteckspiel gelöst |
| --- | --- |
| ![Fenster „Aufgaben“ mit dem Filter „Rätsel“](optoria/screenshots/raetsel-bibliothek.png) | ![Versteckspiel: Die Person steht hinter dem Schrank, rechts „Rätsel gelöst“](optoria/screenshots/raetsel-versteckspiel.png) |

Welche Kompetenzerwartung jede einzelne Aufgabe abdeckt und wo es noch Lücken gibt, steht in [optoria/CURRICULUM.md](optoria/CURRICULUM.md).

## Bedienung

Die Oberfläche ist für die Bedienung mit dem Finger ausgelegt und hat drei feste Bereiche:

- **Kopfleiste oben:** Titel der geöffneten Aufgabe, Rückgängig und Wiederholen, das Menü **Datei** (neuer Aufbau, öffnen, speichern, als Bild exportieren, Beispielsammlung), ein Knopf zum Ein- und Ausblenden der Seitenleiste, das Menü **⋯** und der Knopf **Aufgaben**.
- **Werkzeugleiste unten:** Bewegen, Strahl, Bündel, Lampe, Spiegel, Linse, Glas, Schirm und Winkel, dazu Zoom. Unter **Alle** liegen die übrigen Werkzeuge.
- **Regler „Strahlen“ oben links auf der Fläche:** stellt wie im Original die Anzahl der Lichtstrahlen ein, mit Schieberegler und Minus/Plus. Er bleibt auch beim Präsentieren sichtbar.
- **Seitenleiste rechts:** die Bereiche **Aufgabe**, **Messwerte**, **Ansicht** und **Lexikon**.

Die **Beispielsammlung** öffnet die rund 80 Szenen aus der Galerie von Ray Optics Simulation direkt in der App, nach Themen geordnet und mit den Namen ihrer Autorinnen und Autoren. Titel und Beschriftungen der Szenen sind ins Deutsche übersetzt.

Im Versuch sind Licht und Bauteile in Optorias Farben gezeichnet: warmes Licht auf dunkler Fläche, Verlängerungen und virtuelle Bilder in Apricot. Szenen mit eigenem Farbschema behalten es.

**Fertige Aufbauten für den Unterricht:** In **Aufgaben** hat jede Karte rechts unten ein Augensymbol. Ein Tipp darauf lädt den Versuchsaufbau sofort, ohne vorher eine Vermutung zu schreiben. So lässt sich ein Versuch direkt am Beamer zeigen und nur noch im Detail anpassen. In der Aufgabe selbst ist **Versuch laden** jederzeit verfügbar; der Hinweis „erst vermuten, dann laden“ bleibt als Empfehlung stehen.

Auf dem Handy zeigt die Werkzeugleiste die fünf wichtigsten Werkzeuge, die übrigen liegen unter **Alle**.

Um ein Bauteil zu setzen, wählt man ein Werkzeug und tippt oder zieht auf der Fläche. Mit **Bewegen** lassen sich Bauteile verschieben und drehen.

| Aufgaben | Alle Werkzeuge |
| --- | --- |
| ![Fenster „Aufgaben“ mit Suche, Filtern nach Jahrgangsstufe und Niveau und den Aufgaben eines Lernwegs](optoria/screenshots/bibliothek.png) | ![Fenster „Werkzeuge“ mit Lichtquellen, Spiegeln, Gläsern und Linsen, Absorbern und Messwerkzeugen](optoria/screenshots/werkzeuge.png) |

Im Hochformat wird die Seitenleiste zu einem Fenster am unteren Rand. Der Versuch wird automatisch in die freie Fläche darüber eingepasst. Die Oberfläche folgt dem hellen oder dunklen Modus des Geräts.

| Hochformat | Dunkler Modus mit dem Bereich „Ansicht“ |
| --- | --- |
| ![Hochformat: Eine Sammellinse bündelt parallele Strahlen, unten die Aufgabe](optoria/screenshots/hochformat.png) | ![Dunkler Modus: Bildentstehung an einer Linse, rechts die Darstellungsarten und Schalter](optoria/screenshots/dunkel.png) |

Im Menü **⋯** finden sich außerdem:

- **Präsentieren:** blendet alles außer der Versuchsfläche aus, für Beamer und Tafel.
- **Sprache:** Deutsch oder Englisch.
- **Expertenmodus:** schaltet den vollen Funktionsumfang von Ray Optics Simulation frei, zum Beispiel Flächen aus Gleichungen, Gradientenglas, Gitter und die ursprünglichen Einstellungsdialoge.

## Für Lehrkräfte

- **Konstruktionsstrahlen** (Menü **⋯**): zehn Tafelbilder mit nur drei Strahlen zum Rechnen und Abschätzen: Parallelstrahl, Mittelpunktstrahl und Brennpunktstrahl, farbig unterschieden. Dabei sind die Sammellinse mit Gegenstand außerhalb 2F, in 2F und zwischen F und 2F, die Lupe, die Zerstreuungslinse, der Hohlspiegel in drei Lagen, der Wölbspiegel und der ebene Spiegel. Gegenstandsspitze, Linsen- oder Spiegelmitte und F lassen sich ziehen; Strahlen, Bild und die Marken F, F', 2F oder M gehen mit. Ein virtuelles Bild und die rückwärts verlängerten Strahlen erscheinen gestrichelt. Zieht man F auf die andere Seite, wird aus der Sammellinse eine Zerstreuungslinse und aus dem Hohlspiegel ein Wölbspiegel. Die Szenen stehen auch in der Beispielsammlung.

| Auswahl | Lupe mit virtuellem Bild |
| --- | --- |
| ![Fenster „Konstruktionsstrahlen“ mit zehn Szenen für Linsen und Spiegel](optoria/screenshots/konstruktion-auswahl.png) | ![Lupe: Gegenstand innerhalb F, drei Konstruktionsstrahlen und gestrichelt das vergrößerte virtuelle Bild](optoria/screenshots/konstruktion-lupe.png) |

- **Aufgabe erstellen** (Menü **⋯**): einen Versuch auf der Fläche aufbauen, Titel, Frage zur Vermutung, Arbeitsauftrag, Tipp und Musterlösung eintragen und den Aufbau übernehmen. Daraus entstehen zwei Dateien: die Schüleraufgabe zum Verteilen und eine getrennte Lösungsdatei. Ein Arbeitsblatt lässt sich direkt drucken.
- **Aufgaben verteilen:** Schülerinnen und Schüler öffnen eine Aufgabendatei unter **Aufgaben** › **Aufgabendatei öffnen**. Für die eingebauten Aufgaben gibt es in jeder Aufgabe einen Link und einen QR-Code.
- **Lehrerbegleitheft:** Der automatische Build erzeugt ein Begleitheft mit allen Lösungen. Es wird nicht veröffentlicht, sondern liegt nur als Download im jeweiligen GitHub-Actions-Lauf.

Wichtig: Die Musterlösungen der eingebauten Aufgaben stecken im Programmcode und sind damit für Neugierige auffindbar. Die Lösungsdatei selbst erstellter Aufgaben ist kein Zugriffsschutz und gehört nicht in Schülerhand.

## Datenschutz und Offlinebetrieb

- Kein Konto, keine Anmeldung, kein Tracking.
- Optoria lädt nichts von fremden Servern. Schriften, QR-Code-Erzeugung und alle Versuche kommen von derselben Adresse wie die App.
- Antworten und Messwerte bleiben im Browser des Geräts und lassen sich als Datei sichern.
- Optoria lässt sich als App installieren und funktioniert danach ohne Internet.

Die vollständigen Anforderungen stehen in [optoria/REQUIREMENTS.md](optoria/REQUIREMENTS.md).

## Entwicklung

Gebaut und getestet wird mit Node.js 22.

App bauen:

```bash
npm ci
npm run build-pages && npm run build-scenes && npm run build-app
npm install --prefix optoria/qr-build --no-audit --no-fund --ignore-scripts qrcode-generator@1.4.4
node optoria/prepare-preview.mjs
```

Danach liegt die fertige App im Ordner `dist/`, der Simulator unter `dist/simulator/`. Zum Ausprobieren genügt ein einfacher Webserver:

```bash
npx http-server dist
```

Für die Arbeit am Code startet `npm start` den Simulator mit automatischem Neuladen.

Tests:

```bash
node --test optoria/regression.test.mjs
npm test
```

Bei jedem Push auf `master` führt GitHub Actions die Optoria-Tests aus, baut die App und veröffentlicht sie über GitHub Pages.

Wo was liegt:

| Pfad | Inhalt |
| --- | --- |
| `src/app/components/Optoria*.vue` | Oberfläche von Optoria |
| `src/app/optoria/` | Aufgaben, Lexikon, Gestaltung, Schriften |
| `src/core/` | Simulationsengine aus Ray Optics Simulation |
| `optoria/` | Build-Skripte, Tests, Anforderungen, Lehrplanbezug, Lizenzhinweise, Screenshots |

## Herkunft und Lizenz

Optoria baut auf [Ray Optics Simulation](https://github.com/ricktu288/ray-optics) auf, Copyright 2016–2026 The Ray Optics Simulation authors and contributors. Die Weiterentwicklung stammt von Tobias Schmidbauer, mit KI-gestützter Entwicklung. Optoria ist kein offizielles Produkt des Originalprojekts und wird von diesem nicht empfohlen oder unterstützt. „Ray Optics Simulation“ nennt hier nur die Herkunft.

- **Software:** Apache License 2.0, Lizenztext in [LICENSE](LICENSE). Die Copyright- und Lizenzhinweise des Originalprojekts sind erhalten, geänderte Originaldateien tragen einen Änderungshinweis (`Modified for Optoria by Tobias Schmidbauer`). Das Originalprojekt liefert keine NOTICE-Datei.
- **Schriften:** Space Grotesk sowie Atkinson Hyperlegible Next und Mono, SIL Open Font License 1.1. Die Lizenztexte liegen in `src/app/optoria/fonts/`.
- **QR-Code-Erzeugung:** qrcode-generator 1.4.4, MIT-Lizenz.
- **Weitere Bibliotheken:** Die Lizenztexte aller ausgelieferten Pakete stehen in `OPTORIA-THIRD-PARTY-LICENSES.txt` (erzeugt von `optoria/third-party-licenses.mjs`).
- **Einzelheiten:** [optoria/LICENSE-COMPLIANCE.md](optoria/LICENSE-COMPLIANCE.md)

Wer Ray Optics Simulation in einer Arbeit zitiert, nutzt den Zenodo-Eintrag: https://doi.org/10.5281/zenodo.6386611

Die ursprüngliche englische README des Originalprojekts mit Funktionsliste, Entwicklerhinweisen und Zitierregeln liegt unverändert in [README.upstream.md](README.upstream.md).
