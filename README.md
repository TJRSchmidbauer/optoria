<!-- Modified for Optoria by Tobias Schmidbauer. The original README is kept unchanged in README.upstream.md. -->
# Optoria – Optik-Lernwerkstatt

Optoria ist ein Optik-Simulator für den Physikunterricht am bayerischen Gymnasium. Schülerinnen und Schüler bauen Versuche mit Lichtquellen, Spiegeln, Linsen und Prismen auf und sehen sofort, wie das Licht verläuft. Optoria läuft im Browser, ist für Tablets gemacht und funktioniert auch offline.

Optoria ist eine eigenständige Weiterentwicklung von Ray Optics Simulation (siehe [Herkunft und Lizenz](#herkunft-und-lizenz)). Der Stand ist eine Vorschau und noch nicht für den regulären Unterricht freigegeben.

**Ausprobieren:** <https://tjrschmidbauer.github.io/optoria/>, im Browser, ohne Konto und ohne Installation.

**Anleitung für Lehrkräfte:** die [Lehrerhandreichung als PDF](docs/lehrerhandreichung-design.pdf) (gestaltet, zum Lesen und Drucken) oder als [Markdown](docs/lehrerhandreichung.md).
**Freigabestand:** zur [Unterrichtsabnahme](optoria/UNTERRICHTSABNAHME.md) mit konkreten Prüfungen und Pilotkriterien.

![Aufgabe „Dispersion“: Weißes Licht wird im Prisma in Farben zerlegt. Rechts die Aufgabe mit den Schritten Vermuten, Versuch und Auswerten](optoria/screenshots/aufgabe.png)

## Inhalt

- [Loslegen](#loslegen)
- [Aufgaben](#aufgaben)
- [Bedienung](#bedienung)
- [Für Lehrkräfte](#für-lehrkräfte)
- [Datenschutz und Offlinebetrieb](#datenschutz-und-offlinebetrieb)
- [Entwicklung](#entwicklung)
- [Herkunft und Lizenz](#herkunft-und-lizenz)

## Loslegen

Die Startseite bietet drei Einstiege. Alle drei laufen in derselben App und lassen sich oben links jederzeit wechseln.

![Startseite „Konstruieren. Experimentieren. Verstehen.“ mit den drei Einstiegen Lernwelt, Labor und Studio](optoria/screenshots/start.png)

| Bereich | Wofür | Direktlink (Endung der Adresse) |
| --- | --- | --- |
| **Lernwelt** | Aufgaben lösen: nach Jahrgangsstufe und Lernweg, mit Vermuten, Versuch und Auswerten. Der Einstieg für Schülerinnen und Schüler. | `simulator/?de&workspace=learn` |
| **Labor** | Frei experimentieren: Aufbau mit allen Bauteilen, ohne Aufgabe. | `simulator/?de&workspace=lab` |
| **Studio** | Unterricht vorbereiten: Konstruktionsstrahlen, Tafelbilder, Bildexport, Aufgaben erstellen, mehrere Versuche in Tabs. | `simulator/?de&workspace=studio` |

`?de` stellt Deutsch ein, `?en` Englisch. Eine einzelne Aufgabe öffnet `simulator/?de&task=<Kennung>`; diesen Link und einen QR-Code gibt es in jeder Aufgabe.

## Aufgaben

Optoria enthält 127 Aufgaben, davon 15 Rätsel, auf Deutsch und Englisch. Sie sind den Lernbereichen des LehrplanPLUS zugeordnet und stehen dort in einer festen Reihenfolge, dem Lernweg:

| Lernweg | Lernbereich | Aufgaben |
| --- | --- | --- |
| Natur und Technik 5 · Licht und Farben | NT5 1.2 | 5 |
| Natur und Technik 7 · Optische Phänomene | NT7 1.2 | 26 |
| Physik 8 · Optik | Ph8 2 | 49 |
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

Die Oberfläche ist für die Bedienung mit dem Finger ausgelegt. Die Bedienelemente sind mindestens 44 × 44 Pixel groß, die Schrift ist 16 Pixel groß, und alles lässt sich auch mit der Tastatur erreichen.

### Aufbau der Oberfläche

- **Kopfleiste oben:** der Bereichswechsel **Lernwelt | Labor | Studio** mit einer Zeile dazu, was der Bereich ist, Rückgängig und Wiederholen, **Präsentieren**, das Menü **Datei**, der Knopf für die Seitenleiste und das Menü **⋯**. Je nach Bereich kommt dazu: in der Lernwelt der Knopf **Aufgaben**, im Studio **Konstruktion** und **Bild exportieren**. Aufgaben öffnet man im Labor und im Studio über **Datei › Aufgabe öffnen …**.
- **Leiste oben links auf der Fläche:** schaltet um, wie das Licht gezeigt wird (**Strahlen**, **Verlängert**, **Bilder**, **Beobachter**) und stellt mit **Anzahl** die Zahl der Lichtstrahlen ein. Der Knopf **Ansicht** passt die Fläche an das Ausgabegerät an: **Dunkel mit Farblinien**, **Beamer (hell, kräftig)**, **Lehrbuch (weiß)**, **Arbeitsblatt farbig**, **Arbeitsblatt grau** oder **Schwarz-Weiß**, dazu **Linienstärke** (fein, normal, kräftig) und **Beschriftung** (normal, groß, sehr groß). Die Ansicht gilt auch beim Verschieben und Aufbauen, bleibt auf diesem Gerät gespeichert und ändert nur die Anzeige, nicht den Versuch. Die Arbeitsblatt-Ansichten zeigen vorab, wie der Export aussehen wird.
- **Hinweiszeile unten auf der Fläche:** sagt kurz, was mit dem gerade Gewählten möglich ist (antippen, ziehen, drehen). Mit dem ✕ lässt sie sich ausblenden.
- **Werkzeugleiste unten:** Bewegen, Strahl, Bündel, Lampe, Spiegel, Linse, Glas, Schirm und Winkel, dazu Zoom. Unter **Alle** liegen die übrigen Werkzeuge. Auf dem Handy zeigt die Leiste die fünf wichtigsten.
- **Seitenleiste rechts:** nur, was der Bereich braucht. In der Lernwelt **Aufgabe**, **Messwerte**, **Lexikon** und **Ansicht**, im Labor und im Studio **Ansicht**, **Messwerte** und **Lexikon**. Unter **Ansicht** liegen Gitter, Einrasten, Festhalten, Pfeile und Farben. Im Hochformat wird sie zu einem Fenster am unteren Rand, und der Versuch wird automatisch in die freie Fläche darüber eingepasst.

| Aufgaben | Alle Werkzeuge |
| --- | --- |
| ![Fenster „Aufgaben“ mit Suche, Filtern nach Jahrgangsstufe und Niveau und den Aufgaben eines Lernwegs](optoria/screenshots/bibliothek.png) | ![Fenster „Werkzeuge“ mit Lichtquellen, Spiegeln, Gläsern und Linsen, Absorbern und Messwerkzeugen](optoria/screenshots/werkzeuge.png) |

### Ansichten für Bildschirm, Beamer und Arbeitsblatt

Der Knopf **Ansicht** oben links auf der Fläche (in **Präsentieren** der Knopf **Darstellung**) passt die Anzeige an das Ausgabegerät an. Die Ansicht ändert nur die Darstellung, nicht den Versuch, und bleibt auf diesem Gerät gespeichert.

| Ansicht | Gedacht für |
| --- | --- |
| **Dunkel mit Farblinien** | Bildschirm und Tablet, warmes Licht auf dunklem Grund |
| **Beamer (hell, kräftig)** | Beamer im hellen Raum: weißer Grund, kräftige Strahlen |
| **Lehrbuch (weiß)** | Tafelbilder und Folien: weißer Grund, feine klare Farblinien |
| **Arbeitsblatt farbig** | Druck in Farbe |
| **Arbeitsblatt grau** | Druck in Graustufen |
| **Schwarz-Weiß** | Kopierer und Heft: Strahlen unterscheiden sich durch das Linienmuster |

Dazu kommen **Linienstärke** (fein, normal, kräftig) und **Beschriftung** (normal, groß, sehr groß). Der Export übernimmt die gerade gewählte Ansicht.

![Studio in der Ansicht „Lehrbuch“: weißer Grund, drei farbige Konstruktionsstrahlen an der Sammellinse](optoria/screenshots/ansicht-lehrbuch.png)

### Einen Versuch aufbauen

1. **Werkzeug wählen**, zum Beispiel Lampe, Spiegel oder Linse.
2. **Auf der Fläche tippen oder ziehen.** Punktförmige Bauteile entstehen mit einem Tipp. Strahl, Spiegel, Linse und andere Bauteile mit Ausdehnung zieht man von Anfang bis Ende auf.
3. Mit **Bewegen** ein Bauteil antippen. Es lässt sich ziehen, und am Griff **↻** oder mit den Knöpfen **↶ 15°** und **↷ 15°** drehen. Die Pfeilknöpfe schieben es in kleinen Schritten, **Genau** öffnet ein Feld für einen Drehwinkel in Grad.
4. Oben links auf der Fläche die Darstellung wählen und mit **Anzahl** die Zahl der Lichtstrahlen so einstellen, dass der Verlauf gut zu erkennen ist.
5. **Rückgängig** und **Wiederholen** in der Kopfleiste nehmen jeden Schritt zurück, auch nach dem Drehen oder Löschen.
6. In der Seitenleiste unter **Messwerte** lassen sich Werte in eine Tabelle eintragen und als CSV sichern, unter **Ansicht** Gitter und weitere Hilfen schalten, unter **Lexikon** Begriffe nachschlagen.

### Bild exportieren

Im Studio steht **Bild exportieren** in der Kopfleiste, in den anderen Bereichen im Menü **Datei** (**Bild exportieren …**).

- **Schnellexport** ganz oben im Dialog: **Kopieren** legt das Bild als PNG in die Zwischenablage (zum Einfügen in Impress, Word oder mebis), **PNG** und **SVG** laden die Datei sofort herunter. Alles nutzt Ausschnitt, Ansicht und Größe aus dem Dialog, der Dialog bleibt offen. Wer auf der Fläche gerade eine Ansicht eingeschaltet hat (zum Beispiel Lehrbuch), exportiert sie standardmäßig auch.
- **Ausschnitt:** Neben dem freien Rahmen gibt es **Einpassen**, **16:9**, **4:3** und **1:1**. **Größe:** schnelle Größen (Folie 1920 px, Klein 1280 px, Heft 12 cm, Blatt 16 cm, Spalte 8 cm) oder eine eigene Breite in Pixeln oder Zentimetern. Mit ▴ klappt der Dialog ein und gibt die Fläche frei; auf Handy und kleinen Tablets startet er eingeklappt. Liegt der Rahmen unter dem Dialog, erscheint ein Hinweis mit **Rahmen einpassen**.
- Ein weißer Rahmen auf der Fläche legt den Ausschnitt fest; die Ecken lassen sich ziehen. Im Dialog wählt man PNG (für Heft, Folie, Präsentation) oder SVG, den Dateinamen, die Breite in Zentimetern und die Auflösung in dpi. Eine Vorschau zeigt das Ergebnis. Optional gibt es einen transparenten Hintergrund und ein aufklappbares „Maßstab festlegen“, damit ein Ausdruck die Originalgröße trifft.
- **Darstellung für:** Dunkel mit Farblinien (Bildschirm), Beamer (weißer Grund, kräftige Strahlen), Lehrbuch (weißer Grund, feine klare Farblinien), Druck farbig, Graustufen oder Schwarz-Weiß. Im Schwarz-Weiß-Profil unterscheiden sich Strahlen durch das Linienmuster statt durch die Farbe. Die **Strichstärke** (fein, normal, kräftig) lässt sich getrennt wählen. Das Profil steht im Dateinamen (zum Beispiel `Versuch-1-druck.png`). Die Szene auf der Fläche bleibt unverändert; exportiert wird eine Kopie.

![Studio mit Exportdialog: Schnellexport, Rahmen im Format 16:9, Ansicht Lehrbuch](optoria/screenshots/export-schnell.png)

| Druck farbig | Schwarz-Weiß |
| --- | --- |
| ![Exportdialog mit Profil „Druck farbig“](optoria/screenshots/export-profil.png) | ![Exportdialog mit Profil „Schwarz-Weiß“ und gestrichelten Strahlen](optoria/screenshots/export-sw.png) |

![Studio mit Konstruktion, Bild exportieren und Präsentieren in der Kopfleiste und der Darstellungsleiste auf der Fläche](optoria/screenshots/studio-kopf.png)

### Weitere Funktionen

- **Beispielsammlung** (Menü **Datei**): rund 80 Szenen aus der Galerie von Ray Optics Simulation, direkt in der App, nach Themen geordnet und mit den Namen ihrer Autorinnen und Autoren. Titel und Beschriftungen sind ins Deutsche übersetzt.
- **Fertige Aufbauten für den Unterricht:** In **Aufgaben** hat jede Karte rechts unten ein Augensymbol. Ein Tipp darauf lädt den Versuchsaufbau sofort, ohne vorher eine Vermutung zu schreiben. So lässt sich ein Versuch direkt am Beamer zeigen und nur noch im Detail anpassen. In der Aufgabe selbst ist **Versuch laden** jederzeit verfügbar; der Hinweis „erst vermuten, dann laden“ bleibt als Empfehlung stehen.
- **Menü ⋯:**
  - **Präsentieren** (auch als Knopf in der Kopfleiste): blendet alles außer der Versuchsfläche aus, für Beamer und Tafel. Die Leiste unten bietet dieselben Ansichten samt Linienstärke und Beschriftungsgröße, einen **Zeiger** zum Hervorheben und **Zoom** mit „Ansicht zurücksetzen“. Die Darstellung ändert nur die Anzeige, nicht den Versuch. Die Leiste ist beim Start offen und teilt die Ansicht mit dem Knopf **Ansicht** der Fläche. Beim Export blendet Optoria Werkzeugleiste und Hinweise aus, damit der Rahmen frei liegt. **Präsentieren** steht in der Kopfleiste jedes Bereichs. Das Profil für den Export wählt man im Exportdialog; im Studio wird es pro Versuchs-Tab gespeichert.
  - **Aufgabe erstellen** (Studio): siehe [Für Lehrkräfte](#für-lehrkräfte). **Konstruktion** (Konstruktionsstrahlen) hat im Studio einen eigenen Knopf in der Kopfleiste.
  - **Sprache:** Deutsch oder Englisch. Bereich und Aufgabe bleiben beim Umschalten und beim Neuladen erhalten.
  - **Hilfe und Info:** Lizenzen, Herkunft und der Knopf zum [Offlinebetrieb](#datenschutz-und-offlinebetrieb).
  - **Expertenmodus:** schaltet den vollen Funktionsumfang von Ray Optics Simulation frei, zum Beispiel Flächen aus Gleichungen, Gradientenglas, Gitter und die ursprünglichen Einstellungsdialoge.
- **Hell und dunkel:** Die Oberfläche folgt dem Modus des Geräts. Licht und Bauteile sind in Optorias Farben gezeichnet: warmes Licht auf dunkler Fläche, Verlängerungen und virtuelle Bilder in Apricot. Szenen mit eigenem Farbschema behalten es.

| Hochformat | Dunkler Modus mit dem Bereich „Ansicht“ |
| --- | --- |
| ![Hochformat: Eine Sammellinse bündelt parallele Strahlen, unten die Aufgabe](optoria/screenshots/hochformat.png) | ![Dunkler Modus: Eine Sammellinse bündelt Licht, rechts die Darstellungsarten und Schalter](optoria/screenshots/dunkel.png) |

### Tastatur und Barrierefreiheit

- Werkzeugleiste, Darstellungsarten und Reiter sind je ein Tab-Stopp. Darin wechselt man mit den Pfeiltasten, mit **Pos1** und **Ende** springt man an Anfang und Ende.
- **Esc** schließt Fenster und Menüs und gibt den Fokus an den Knopf zurück, der sie geöffnet hat.
- Der Fokus ist immer sichtbar. Texte erreichen mindestens das Kontrastverhältnis 4,5 : 1.
- Alle Symbolknöpfe haben einen Namen für Screenreader. Die Zeichenfläche trägt eine Beschreibung der Szene.
- Wer in den Systemeinstellungen „Bewegung reduzieren“ gewählt hat, bekommt keine Animationen.


## Für Lehrkräfte

- **Konstruktionsstrahlen** (im Studio der Knopf **Konstruktion** in der Kopfleiste, sonst Menü **⋯**): zehn Tafelbilder mit nur drei Strahlen zum Rechnen und Abschätzen: Parallelstrahl, Mittelpunktstrahl und Brennpunktstrahl, farbig unterschieden. Dabei sind die Sammellinse mit Gegenstand außerhalb 2F, in 2F und zwischen F und 2F, die Lupe, die Zerstreuungslinse, der Hohlspiegel in drei Lagen, der Wölbspiegel und der ebene Spiegel. Gegenstandsspitze, Linsen- oder Spiegelmitte und F lassen sich ziehen; Strahlen, Bild und die Marken F, F', 2F oder M gehen mit. Ein virtuelles Bild und die rückwärts verlängerten Strahlen erscheinen gestrichelt. Zieht man F auf die andere Seite, wird aus der Sammellinse eine Zerstreuungslinse und aus dem Hohlspiegel ein Wölbspiegel. Die Szenen stehen auch in der Beispielsammlung.

| Auswahl | Lupe mit virtuellem Bild |
| --- | --- |
| ![Fenster „Konstruktionsstrahlen“ mit zehn Szenen für Linsen und Spiegel](optoria/screenshots/konstruktion-auswahl.png) | ![Lupe: Gegenstand innerhalb F, drei Konstruktionsstrahlen und gestrichelt das vergrößerte virtuelle Bild](optoria/screenshots/konstruktion-lupe.png) |

- **Aufgabe erstellen** (Menü **⋯**): einen Versuch auf der Fläche aufbauen, Titel, Frage zur Vermutung, Arbeitsauftrag, Tipp und Musterlösung eintragen und den Aufbau übernehmen. Daraus entstehen zwei Dateien: die Schüleraufgabe zum Verteilen und eine getrennte Lösungsdatei. Ein Arbeitsblatt lässt sich dort direkt drucken (**Aufgabe erstellen › Arbeitsblatt drucken**), mit der Abbildung des Aufbaus.
- **Aufgaben verteilen:** Schülerinnen und Schüler öffnen eine Aufgabendatei unter **Aufgaben** › **Aufgabendatei öffnen**. Für die eingebauten Aufgaben gibt es in jeder Aufgabe einen Link und einen QR-Code.
- **Lehrerhandreichung:** Eine ausführliche Handreichung mit Einsatzszenarien, Ansichten, Export und Konstruktionsstrahlen gibt es als [gestaltetes PDF](docs/lehrerhandreichung-design.pdf), als [schlichtes PDF](docs/lehrerhandreichung.pdf) und als [Markdown](docs/lehrerhandreichung.md).
- **Lehrerbegleitheft:** Der automatische Build erzeugt ein Begleitheft mit allen Lösungen. Es wird nicht veröffentlicht, sondern liegt nur als Download im jeweiligen GitHub-Actions-Lauf.

Wichtig: Die Musterlösungen der eingebauten Aufgaben stecken im Programmcode und sind damit für Neugierige auffindbar. Die Lösungsdatei selbst erstellter Aufgaben ist kein Zugriffsschutz und gehört nicht in Schülerhand.

## Datenschutz und Offlinebetrieb

- Kein Konto, keine Anmeldung, kein Tracking.
- Optoria lädt nichts von fremden Servern. Schriften, QR-Code-Erzeugung und alle Versuche kommen von derselben Adresse wie die App.
- Antworten und Messwerte bleiben im Browser des Geräts und lassen sich als Datei sichern.
- **Lokal speichern** ist standardmäßig aus. Antworten und Messwerte bleiben ohne ausdrückliche Zustimmung nur bis zum Neuladen im Arbeitsspeicher. Im Labor und Studio fragt Optoria beim ersten Bearbeiten nach, mit zwei gleichwertigen Knöpfen. Nur nach Zustimmung landen Projekte, Antworten und Messwerte im `localStorage` dieses Browsers; beim nächsten Start wird angeboten, den letzten Stand wiederherzustellen. Unter **⋯ › Hilfe und Info** lässt sich die Zustimmung widerrufen und **Lokale Daten löschen** entfernt alles. Es gibt keine Netzanfragen.
- Auf Wunsch lässt sich ein Offline-Paket (ca. 13 MB) laden, auf der Startseite („Für Offline-Nutzung laden“) oder im Simulator unter **⋯** › **Hilfe und Info** › **Offline verfügbar machen**. Danach laufen Lernwelt, Labor, Studio und alle Aufgaben ohne Internet. Ohne ausdrückliche Zustimmung wird nichts vorab geladen, damit kein Datenvolumen verbraucht wird.

Die vollständigen Anforderungen stehen in [optoria/REQUIREMENTS.md](optoria/REQUIREMENTS.md).

## Entwicklung

Gebaut und getestet wird mit Node.js 22.

App bauen:

```bash
npm ci
npm install --prefix optoria/qr-build --no-audit --no-fund --ignore-scripts qrcode-generator@1.4.4
npm run build-pages && npm run build-scenes && npm run build-app
node optoria/third-party-licenses.mjs
node optoria/prepare-preview.mjs
```

Danach liegt die fertige App im Ordner `dist/`, der Simulator unter `dist/simulator/`. Zum Ausprobieren genügt ein einfacher Webserver:

```bash
npx http-server dist
```

Für die Arbeit am Code startet `npm start` den Simulator mit automatischem Neuladen.

Tests:

```bash
node --test optoria/regression.test.mjs optoria/scene-bridge.test.mjs optoria/print.test.mjs   # Optoria
npm run test:unit                                                                              # Simulationsengine (Jest)
node optoria/check-modification-notices.mjs                                                   # Apache-2.0: Änderungshinweise (Vergleich mit dem Branch `original`)
node optoria/browser-check.mjs                                                                # Browser-Abnahme; vorher `npm install --no-save playwright`
```

Bei jedem Push auf `master` führt GitHub Actions die Optoria-Tests, die Jest-Suiten, die Lizenzprüfung und die Browser-Abnahme (Chromium und WebKit, Desktop, Tablet, Handy) aus, baut die App und veröffentlicht sie über GitHub Pages. Schlägt ein Schritt fehl, wird nicht veröffentlicht. Der Workflow läuft auf `ubuntu-24.04`, weil Playwright neuere Ubuntu-Versionen noch nicht unterstützt; wer ihn ändert, lässt das Runner-Image festgelegt.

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

**Bildnachweis:** Die Screenshots in dieser README zeigen die Oberfläche von Optoria. Die Szenen „Licht zerlegen“ (Dispersion, Yi-Ting Tu) und „Licht bündeln“ (Sammellinse, Paul Falstad) stammen aus der Galerie von Ray Optics Simulation und stehen wie diese unter der Apache License 2.0. Rätsel, Konstruktionsstrahlen und Aufgabentexte sind Eigenentwicklungen von Optoria.

Wer Ray Optics Simulation in einer Arbeit zitiert, nutzt den Zenodo-Eintrag: https://doi.org/10.5281/zenodo.6386611

Die ursprüngliche englische README des Originalprojekts mit Funktionsliste, Entwicklerhinweisen und Zitierregeln liegt unverändert in [README.upstream.md](README.upstream.md).
