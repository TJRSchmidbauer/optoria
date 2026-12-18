<!-- Optoria – Lehrerhandreichung. Anhang A wird von optoria/build-handreichung-anhang.mjs erzeugt. -->
# Optoria – Lehrerhandreichung

**Optik-Lernwerkstatt für den Physikunterricht am bayerischen Gymnasium**

Stand: 18.12.2026 · Fassung 1.0 für die Fachschaft · Zur Vorschauversion von Optoria

> **Wie diese Handreichung zu lesen ist.** Sie beschreibt, was Optoria kann und wie sich das im Unterricht nutzen lässt. Die Bedienung stützt sich auf den Quelltext und die README der Vorschau. Die Unterrichtsvorschläge sind fachdidaktische Vorschläge, noch nicht in der Klasse erprobt. Was angenommen wurde oder noch fehlt, steht gesammelt im Kapitel [Annahmen, Lücken und offene Fragen](#17-annahmen-lücken-und-offene-fragen). Wer es eilig hat, liest Kapitel 2 („Schnellstart“) und den Anhang B („Checkliste vor der Stunde“). Fertige Stundenverläufe stehen in Anhang D, Technik und Datenschutz für die Schul-IT in Anhang E.

## Inhalt

1. [Überblick: Was Optoria ist und was nicht](#1-überblick-was-optoria-ist-und-was-nicht)
2. [Schnellstart in fünf Minuten](#2-schnellstart-in-fünf-minuten)
3. [Die drei Bereiche: Lernwelt, Labor, Studio](#3-die-drei-bereiche-lernwelt-labor-studio)
4. [Bedienung Schritt für Schritt](#4-bedienung-schritt-für-schritt)
5. [Aufgaben und Lernwege](#5-aufgaben-und-lernwege)
6. [Einsatz im Unterricht nach Jahrgangsstufe und Thema](#6-einsatz-im-unterricht-nach-jahrgangsstufe-und-thema)
7. [Konstruktionsstrahlen: das Tafelbild aus dem Studio](#7-konstruktionsstrahlen-das-tafelbild-aus-dem-studio)
8. [Ansichten und Export: Beamer, Arbeitsblatt, Bildschirm](#8-ansichten-und-export-beamer-arbeitsblatt-bildschirm)
9. [Drei Arbeitsabläufe aus der Praxis](#9-drei-arbeitsabläufe-aus-der-praxis)
10. [Eigene Aufgaben erstellen und verteilen](#10-eigene-aufgaben-erstellen-und-verteilen)
11. [Stundenbausteine und Sozialformen](#11-stundenbausteine-und-sozialformen)
12. [Differenzierung und Leistungsbewertung](#12-differenzierung-und-leistungsbewertung)
13. [Typische Schülerfehler und Fehlvorstellungen](#13-typische-schülerfehler-und-fehlvorstellungen)
14. [Tipps aus dem Betrieb](#14-tipps-aus-dem-betrieb)
15. [Fehlerbehebung](#15-fehlerbehebung)
16. [Datenschutz und Offlinebetrieb](#16-datenschutz-und-offlinebetrieb)
17. [Annahmen, Lücken und offene Fragen](#17-annahmen-lücken-und-offene-fragen)
- [Anhang A: Aufgabenübersicht mit Einstiegsfragen](#anhang-a-aufgabenübersicht-mit-einstiegsfragen)
- [Anhang B: Checkliste vor der Stunde](#anhang-b-checkliste-vor-der-stunde)
- [Anhang C: Kurzreferenz Formeln und Konstruktionsregeln](#anhang-c-kurzreferenz-formeln-und-konstruktionsregeln)
- [Anhang D: Stundenentwürfe](#anhang-d-stundenentwürfe)
- [Anhang E: Hinweise für Fachschaft und Schul-IT](#anhang-e-hinweise-für-fachschaft-und-schul-it)

---

## 1 Überblick: Was Optoria ist und was nicht

Optoria zeichnet den Weg des Lichts durch einen Versuchsaufbau. Man stellt Lichtquellen, Spiegel, Linsen, Prismen, Blenden und Schirme auf eine Fläche, und die Strahlen laufen sofort so, wie es das Reflexions- und Brechungsgesetz verlangt. Alles lässt sich verschieben und drehen, und das Ergebnis ändert sich im selben Moment. Genau darin liegt der Wert für den Unterricht: Der Lichtweg, den man am Realversuch nur ahnt, wird sichtbar und lässt sich beliebig oft variieren.

Optoria läuft im Browser, ist für Tablets und Touchbedienung gebaut, braucht kein Konto und funktioniert nach einmaligem Laden auch ohne Internet. Technisch ist es eine eigenständige Weiterentwicklung von *Ray Optics Simulation* (Apache-2.0); die Herkunft ist in der App unter **⋯ › Hilfe und Info** und in der README ausgewiesen.

### Was Optoria für den Unterricht leistet

| Aufgabe im Unterricht | Was Optoria dafür bietet |
| --- | --- |
| Lichtwege sichtbar machen | Strahlenmodell mit einstellbarer Strahlenzahl, verlängerte Strahlen und virtuelle Bilder gestrichelt |
| Versuche vorbereiten und ergänzen | Aufbau vorab ausprobieren; Messwerte in eine Tabelle übernehmen und als CSV sichern |
| Tafelbild und Heftbild | Konstruktionsstrahlen mit Parallel-, Mittelpunkt- und Brennpunktstrahl, saubere Bildexporte |
| Selbstständiges Erarbeiten | 127 Aufgaben nach LehrplanPLUS mit Vermuten, Versuch, Auswerten, gestuften Hilfen |
| Selbst Aufgaben stellen | Aufgabe erstellen: Aufbau, Fragen, Tipp, Musterlösung, Arbeitsblatt |
| Ausgabe für jedes Medium | Ansichten für Beamer, Bildschirm, Lehrbuch, Arbeitsblatt farbig, grau und Schwarz-Weiß |

### Grenzen des Modells (bitte im Unterricht ansprechen)

- **Geometrische Optik.** Optoria rechnet mit Lichtstrahlen. Beugung, Interferenz, Polarisation und Farbsehen als Wahrnehmung sind im Strahlenmodell nicht darstellbar. In der App ist das dort ausdrücklich Thema (Aufgabe „Grenzen des Augenmodells“).
- **Idealisierte Bauteile.** Linsen und Spiegel sind ideal. Die Aufgaben zu Farbfehler und sphärischer Aberration (Physik 12) arbeiten mit eigenen Szenen, die diese Fehler eigens zeigen.
- **Keine Temperaturen und keine Energiemengen im Alltagssinn.** Beim Brennglas zeigt die Simulation, wo sich die Strahlen treffen, nicht, ob das Papier brennt.
- **Die Simulation ersetzt keinen Realversuch.** Das steht auch in den Aufgaben. Sie bereitet ihn vor, sichert die Vermutung und erklärt danach, was man gesehen hat.

> **Stand: Vorschau.** Die App ist laut README eine Vorschau und noch nicht für den regulären Unterricht freigegeben. Planen Sie deshalb vor dem ersten Einsatz einen Probelauf mit den Geräten der Klasse (siehe Anhang B).

---

## 2 Schnellstart in fünf Minuten

1. **Öffnen.** <https://tjrschmidbauer.github.io/optoria/> im Browser. Kein Konto, keine Installation.
2. **Bereich wählen.** Für Sie: **Studio**. Für Schülerinnen und Schüler: **Lernwelt**.
3. **Versuch zeigen.** Im Studio über **Datei › Aufgabe öffnen …** eine Aufgabe suchen, auf dem Aufgabenkärtchen das Augensymbol antippen: Der Aufbau lädt sofort, ohne Vermutungsschritt.
4. **Für den Beamer umstellen.** Oben links auf der Fläche **Ansicht › Beamer (hell, kräftig)** und, wenn nötig, **Beschriftung** auf „groß“ oder „sehr groß“. Dann **Präsentieren**: Alles außer der Versuchsfläche verschwindet.
5. **Bild für Folie oder Arbeitsblatt.** **Bild exportieren**, dann im Schnellexport **Kopieren** (zum Einfügen in Impress, Word oder mebis) oder **PNG**.

Direktlinks, die man an die Klasse geben oder als QR-Code aufhängen kann (hinter die Adresse der App setzen):

| Ziel | Endung |
| --- | --- |
| Lernwelt (Aufgaben für Schüler) | `simulator/?de&workspace=learn` |
| Labor (freies Experimentieren) | `simulator/?de&workspace=lab` |
| Studio (Vorbereitung) | `simulator/?de&workspace=studio` |
| Genau eine Aufgabe | `simulator/?de&task=<Kennung>` |


![Startseite mit den drei Einstiegen Lernwelt, Labor und Studio](../optoria/screenshots/start.png)

Die Kennung jeder Aufgabe steht in Anhang A. In jeder Aufgabe selbst gibt es außerdem einen Link und einen QR-Code zum Weitergeben.

---

## 3 Die drei Bereiche: Lernwelt, Labor, Studio

Alle drei Bereiche laufen in derselben App und lassen sich oben links wechseln. Eine Aufgabe oder ein Aufbau bleibt beim Wechsel erhalten.

| | **Lernwelt** | **Labor** | **Studio** |
| --- | --- | --- | --- |
| Für wen | Schülerinnen und Schüler | beide | Lehrkräfte |
| Wofür | Aufgaben lösen nach Lernweg | freies Experimentieren mit allen Bauteilen | Unterricht vorbereiten |
| Seitenleiste | Aufgabe · Messwerte · Lexikon · Ansicht | Ansicht · Messwerte · Lexikon | Ansicht · Messwerte · Lexikon |
| Besonders | Vermuten – Versuch – Auswerten, Hilfen, Selbstkontrolle | keine Aufgabe, nichts wird bewertet | Konstruktion, Bild exportieren, Versuchs-Tabs, Aufgabe erstellen |

**Faustregel.** Schüler arbeiten in der Lernwelt, wenn eine Aufgabe geführt werden soll, und im Labor, wenn sie frei ausprobieren dürfen. Sie selbst bereiten im Studio vor und präsentieren im Studio oder in der Lernwelt.

**Versuchs-Tabs im Studio.** Im Studio liegen bis zu 30 Versuche nebeneinander als Tabs (**+** neu, **Duplizieren**, **Schließen**, Umbenennen). Jeder Tab hat einen eigenen Aufbau, eine eigene Ansicht und einen eigenen Rückgängig-Verlauf. So bauen Sie ganze Stunden vorab: ein Tab pro Folie. **Datei** erlaubt, das ganze Projekt als `.optoria`-Datei zu sichern und später zu öffnen.

---

## 4 Bedienung Schritt für Schritt

Die Oberfläche ist für den Finger ausgelegt: Bedienelemente sind mindestens 44 × 44 Pixel groß, alles geht auch mit der Tastatur.

### 4.1 Aufbau der Oberfläche

- **Kopfleiste** (oben): Bereichswechsel, Rückgängig/Wiederholen, **Präsentieren**, **Datei**, **⋯**. Im Studio zusätzlich **Konstruktion** und **Bild exportieren**, in der Lernwelt **Aufgaben**.
- **Leiste oben links auf der Fläche:** wie Licht gezeigt wird (**Strahlen**, **Verlängert**, **Bilder**, **Beobachter**), **Anzahl** der Strahlen und **Ansicht**.
- **Werkzeugleiste unten:** Bewegen, Strahl, Bündel, Lampe, Spiegel, Linse, Glas, Schirm, Winkel und Zoom; unter **Alle** der Rest.
- **Hinweiszeile unten:** sagt, was mit dem Gewählten geht. Mit ✕ ausblendbar.
- **Seitenleiste rechts:** je Bereich unterschiedlich (siehe Kapitel 3). Im Hochformat wird sie zum Fenster am unteren Rand.


![Aufgabe „Dispersion“ mit den Schritten Vermuten, Versuch und Auswerten](../optoria/screenshots/aufgabe.png)

![Das Fenster „Alle Werkzeuge“](../optoria/screenshots/werkzeuge.png)

![Hochformat: Die Seitenleiste wird zum Fenster am unteren Rand](../optoria/screenshots/hochformat.png)

### 4.2 Einen Versuch aufbauen

1. **Werkzeug wählen** (Lampe, Spiegel, Linse …).
2. **Tippen oder ziehen.** Punktförmige Bauteile entstehen mit einem Tipp, Spiegel, Linse und Strahl zieht man von Anfang bis Ende auf.
3. Mit **Bewegen** ein Bauteil antippen und ziehen. Drehen: Griff **↻** oder **↶ 15°** und **↷ 15°**. Pfeilknöpfe schieben in kleinen Schritten. **Genau** öffnet ein Feld für einen Drehwinkel in Grad.
4. **Darstellung wählen** und mit **Anzahl** so viele Strahlen einstellen, dass man den Verlauf erkennt, ohne dass die Fläche zugeht.
5. **Rückgängig** und **Wiederholen** nehmen jeden Schritt zurück.
6. **Messwerte** (Seitenleiste): Werte in eine Tabelle eintragen, als CSV sichern. **Ansicht** (Seitenleiste): Gitter, Einrasten, Festhalten, Pfeile, Farben. **Lexikon**: Begriffe nachschlagen.

> **Tipp für die Stunde.** Das Gitter mit Einrasten (Seitenleiste › Ansicht) macht Winkel- und Abstandsablesungen deutlich einfacher als Freihand. Für Messreihen zur Bildweite schalten Sie es ein, für freies Spielen aus.

### 4.3 Aufgabe bearbeiten (Lernwelt)

Jede Aufgabe läuft in drei Schritten:

1. **Vermuten.** Bevor der Versuch erscheint, schreiben die Schüler auf, was sie erwarten. Das ist didaktisch gewollt: Die Vermutung sichert die Vorstellung, die dann geprüft wird.
2. **Versuch.** Optoria lädt den Aufbau. Arbeitsauftrag, Tipp und Messwerttabelle sind da.
3. **Auswerten.** Antwort formulieren. Rechenaufgaben prüft Optoria automatisch gegen einen Sollwert mit Toleranz. Die Musterlösung klappt erst nach einer eigenen Antwort auf.

**Versuch laden** ist jederzeit möglich, auch ohne Vermutung. Der Hinweis „erst vermuten, dann laden“ bleibt eine Empfehlung, kein Zwang.

### 4.4 Rätsel

Rätsel stehen am Ende jedes Lernwegs (15 Stück). Die Schüler erreichen auf der Fläche ein Ziel (zum Beispiel: Laserstrahl trifft das Ziel). Lichtsensoren in der Szene prüfen laufend; ist das Ziel erreicht, meldet Optoria „Rätsel gelöst“. Danach erklären die Schüler, was sie herausgefunden haben. Fest stehende Teile sind gesperrt, verschiebbar ist nur, was in der Ablage oder im Rätsel vorgesehen ist. Im Fenster **Aufgaben** zeigt der Filter **Rätsel** nur diese Aufgaben.


![Rätsel „Versteckspiel mit Spiegel“, gelöst](../optoria/screenshots/raetsel-versteckspiel.png)

![Das Fenster „Aufgaben“ mit dem Filter „Rätsel“](../optoria/screenshots/raetsel-bibliothek.png)

### 4.5 Tastatur und Zugänglichkeit

Werkzeugleiste, Darstellungsarten und Reiter sind je ein Tab-Stopp, darin wechselt man mit den Pfeiltasten (Pos1 und Ende springen an die Ränder). **Esc** schließt Fenster. Der Fokus ist immer sichtbar, Texte erreichen das Kontrastverhältnis 4,5 : 1, Symbolknöpfe haben Namen für Screenreader, und bei „Bewegung reduzieren“ im Betriebssystem gibt es keine Animationen. Die Schriften (Space Grotesk, Atkinson Hyperlegible) sind lokal gebündelt.

---

## 5 Aufgaben und Lernwege

### 5.1 Überblick

Optoria enthält **127 Aufgaben**, auf Deutsch und Englisch, davon **15 Rätsel** und **63 Rechenaufgaben** mit automatischer Prüfung. Sie sind den Lernbereichen des LehrplanPLUS zugeordnet:

| Lernweg | Lernbereich | Aufgaben | Rechnen |
| --- | --- | --- | --- |
| Natur und Technik 5 · Licht und Farben | NT5 1.2 | 5 | – |
| Natur und Technik 7 · Optische Phänomene | NT7 1.2 | 26 | 7 |
| Physik 8 · Optik | Ph8 2 | 49 | 14 |
| Physik 12 · Biophysik: Das Auge | Ph12 Biophysik 1 | 34 | 29 |
| Zusatz · über den Lehrplan hinaus | – | 13 | 13 |

Die Niveaus: 25 Aufgaben auf **Grundlagen**, 47 auf **Mittel**, 55 auf **Vertiefung**. Das Niveau steht auf der Aufgabenkarte; im Fenster **Aufgaben** lässt sich nach Jahrgangsstufe und Niveau filtern und suchen.

Die Reihenfolge innerhalb eines Lernwegs folgt drei Regeln: erst das Phänomen, dann die Regel; erst der Begriff, dann die Übung; die Reihenfolge des Lehrplans.

> **Wichtig: Ein Teil der Rechenaufgaben sind Varianten.** Titel mit „· 1“, „· 2“ usw. sind Rechenvarianten mit anderen Zahlen derselben Aufgabe. Sie eignen sich als Übungs- oder Hausaufgabenserie, oder um in Nachbarschaft sitzenden Schülern verschiedene Zahlen zu geben. Auch die Rechenvarianten laden dieselbe qualitative Szene; die Zahlen stehen im Aufgabentext, nicht im Versuchsaufbau.


![Das Fenster „Aufgaben“ mit Suche, Filtern nach Jahrgangsstufe und Niveau](../optoria/screenshots/bibliothek.png)

### 5.2 Was zum Lehrplan passt und was nicht

- Die **Linsengleichung** und Rechenaufgaben dazu stehen in **Physik 12 (Biophysik)**, nicht in Physik 8. In Physik 8 arbeiten die Aufgaben qualitativ und mit Je-desto-Aussagen.
- Das **Brechungsgesetz mit Sinus** und der **Grenzwinkel** sind im LehrplanPLUS Gymnasium nicht gefordert. Diese 13 Aufgaben stehen unter **Zusatz** und setzen Trigonometrie voraus. Sie sind etwas für Neigungsgruppen, Seminare oder Begabtenförderung.
- Die Sprache bleibt in Physik 8 bei „optisch dichter/dünner“ statt Brechungsindex.

Die Zuordnung ist eine didaktische Einschätzung, keine amtliche Zertifizierung. Den Wortlaut der Kompetenzerwartungen vor dem Einsatz auf lehrplanplus.bayern.de gegenlesen. Die detaillierte Tabelle liegt in `optoria/CURRICULUM.md`.

### 5.3 Lösungen und Selbstkontrolle

Die Musterlösungen der eingebauten Aufgaben sind im Programmcode enthalten und damit für technisch Neugierige auffindbar. Das ist Lernführung, kein Prüfungszugriffsschutz. Für **Leistungsnachweise** daher eigene Aufgaben stellen (Kapitel 10) oder auf Papier arbeiten.

Die gesammelten Lösungen für Sie liegen im **Lehrerbegleitheft**. Es wird beim automatischen Build erzeugt und nicht öffentlich veröffentlicht, sondern liegt als Download im jeweiligen GitHub-Actions-Lauf (siehe Kapitel 17, Frage zum Zugang).

---

## 6 Einsatz im Unterricht nach Jahrgangsstufe und Thema

Jedes Thema ist gleich aufgebaut: **Lernziele**, **Aufgaben in Optoria**, **Einsatzidee**, **typische Stolpersteine**, **Verbindung zum Realversuch**. Die Zeitangaben sind Schätzwerte für eine 45-Minuten-Stunde. Die Namen der Aufgaben entsprechen der App; Kennungen und Einstiegsfragen stehen in Anhang A.

### 6.1 Natur und Technik 5 · Licht und Farben

**Aufgaben:** Licht bündeln, Ein Bild mit der Linse, Licht zerlegen, Regenbogen, Rätsel „Das Brennglas“.

**Lernziele.** Die Schüler erfahren, dass eine Sammellinse Licht bündelt (Brennpunkt), und dass ein Prisma weißes Licht in Farben zerlegt. Fachbegriffe wie Wellenlänge oder Brechungsindex kommen bewusst nicht vor.

**Einsatzidee (15–20 Minuten, Partnerarbeit).** Zuerst am Realobjekt: Lupe, Papier, Fenster. Dann in der Lernwelt „Licht bündeln“, anschließend das Rätsel „Das Brennglas“. Das Rätsel sichert die Erkenntnis „Der Brennpunkt ist die Stelle, an der sich die Strahlen treffen“ durch Handeln.

**Stolpersteine.** Der Brennpunkt wird als „Mitte der Linse“ oder als „Brennstrahl“ missverstanden. Bei der Farbzerlegung glauben Kinder, das Prisma „färbe“ das Licht ein. Hilfreich ist die Frage: *Woher kommen die Farben, wenn das Licht vorher weiß war?*

**Realversuch.** Prisma und geeignete schwache Lichtquelle; Abbildung mit einem beleuchteten Gegenstand an der optischen Bank. Realaufbau und Sicherheit vorab durch die Lehrkraft prüfen.

### 6.2 Natur und Technik 7 · Optische Phänomene

**Lernziele laut Lehrplan.** Sehvorgang und Schattenbereiche mit einem einfachen Modell der Lichtausbreitung erklären und skizzieren; Farben und Schatten experimentell erkunden; Sicherheitsempfehlungen für Straßenverkehr und intensive Lichtquellen begründen.

#### Licht und Sehen (5 Aufgaben)

*Geradlinige Lichtausbreitung, Lichtquelle oder beleuchteter Körper, Sehen und Lichtweg, Raue Oberflächen, Rätsel „Durch drei Löcher“.*

- **Einsatzidee (Einstieg, 20 Minuten).** Die Vermutung „Wir sehen, weil unsere Augen etwas aussenden“ ausdrücklich abfragen und dann den Lichtweg von der Lampe über den Gegenstand ins Auge zeichnen lassen. Das Rätsel „Durch drei Löcher“ zeigt die geradlinige Ausbreitung durch eigenes Handeln: Die Karten werden am Loch verschoben, bis alle drei Löcher auf der Geraden zwischen Lampe und Auge liegen.
- **Stolpersteine.** Sehstrahl-Vorstellung („das Auge schickt Strahlen aus“); Unterscheidung selbstleuchtend/beleuchtet; „Spiegel ist glatt, Papier ist matt, also reflektiert Papier nicht“. Hier „Raue Oberflächen“: Papier streut das Licht nach allen Seiten (diffuse Reflexion), deshalb sieht man es aus jeder Richtung.

#### Farben (3 Aufgaben und eigene Szene)

*Warum ist rotes Papier rot? Rotes Papier im grünen Licht, Rätsel „Die Farb-Alarmanlage“.*

- **Lernziel.** Farbeindruck entsteht durch Absorption und Reflexion: Rotes Papier wirft hauptsächlich rotes Licht zurück und verschluckt die übrigen Anteile.
- **Einsatzidee (Partnerarbeit, 25 Minuten).** Erst vermuten lassen, wie rotes Papier im grünen Licht aussieht (Schüler sagen oft „rot“ oder „grünlich“), dann die Szene „Farben durch Absorption und Reflexion“ nutzen. Ergebnis: dunkel bis schwarz, weil kein rotes Licht da ist, das zurückgeworfen werden könnte.
- **Hinweis zur Modellgrenze.** Die Szene ist ein Modell mit idealisierten Farbanteilen. Reale Pigmente und Filter sind nicht ideal. Besprechen Sie das ruhig, es ist ein guter Anlass für „Was kann das Modell und was nicht?“
- **Realversuch.** Farbfolien und Farbpapier mit farbigem LED-Licht.

#### Schatten (12 Aufgaben, davon 7 Rechenaufgaben)

*Kern-, Halb- und Übergangsschatten, Lochkamera, Öffnung und Lichtmenge, Bildgröße der Lochkamera (plus 6 Rechenvarianten), Rätsel „Schatten für die Schnecke“ und „Schatten bis zur Tür“.*

- **Lernziele.** Kern-, Halb- und Übergangsschatten bei ausgedehnter oder mehreren Lichtquellen skizzieren und erklären; die Lochkamera als Anwendung der geradlinigen Ausbreitung; Bildgröße über ähnliche Dreiecke (B/G = b/g).
- **Einsatzidee (Doppelstunde).** Stunde 1: Schatten. Mit zwei Lampen im Rätsel „Schatten für die Schnecke“ entsteht der Halbschatten fast von selbst. Stunde 2: Lochkamera als Gruppenarbeit; Rechenvarianten als Differenzierung für Schnelle.
- **Stolpersteine.** Halbschatten als „zweiter, hellerer Schatten“ gesehen; Verwechslung Bild/Schatten bei der Lochkamera; umgekehrtes Bild wird für einen Fehler gehalten; Rechenaufgabe mit falscher Zuordnung der Längen (Gegenstandsweite g ist der Abstand zum Loch, nicht zum Schirm).
- **Realversuch.** Taschenlampe, Pappe mit Loch, Pergamentpapier. Die Simulation liefert Zahlen, der Realversuch das Staunen.

#### Mond und Finsternisse (4 Aufgaben)

*Sonnenfinsternis, Mondfinsternis abgrenzen, Mondphasen sind keine Finsternisse, Rätsel „Eine Sonnenfinsternis machen“.*

- **Lernziele.** Mondphasen (Beleuchtung der Mondhälfte aus wechselnder Richtung) und Finsternisse (Schatten) unterscheiden; Sonnenfinsternis bei Neumond, Mondfinsternis bei Vollmond.
- **Stolperstein Nummer eins:** „Mondphasen entstehen durch den Erdschatten.“ Die Aufgabe „Mondphasen sind keine Finsternisse“ ist genau darauf angelegt. Lassen Sie zuerst vermuten, bevor der Versuch lädt.
- **Zeit.** 20–30 Minuten; gut als Wiederholungsstation.

#### Sicherheit (2 Aufgaben)

*Reflektoren im Straßenverkehr, Sicher mit Lichtquellen.* Kurze Aufgaben (je 10 Minuten), geeignet als Einstieg in eine Gesprächsrunde über Laserpointer, Blenden, Sichtbarkeit im Straßenverkehr.

### 6.3 Physik 8 · Optik

**Reihenfolge laut Lehrplan und in der App:** Spiegel, Brechung, Sammellinse, Auge und Sehhilfen, Totalreflexion.

#### Reflexion und Spiegel (20 Aufgaben, davon 13 Rechenaufgaben)

*Reflexion am Spiegel, Reflexionswinkel, Winkel zur Spiegeloberfläche, Virtuelles Spiegelbild, Zwei Spiegel, Mehrfachreflexion; Rätsel „Laser ins Ziel“, „Um zwei Ecken“, „Versteckspiel mit Spiegel“, „Wie groß muss der Spiegel sein?“.*

- **Lernziele.** Reflexionsgesetz (Einfallswinkel = Reflexionswinkel, beide zum **Lot** gemessen); Bildentstehung am ebenen Spiegel (virtuelles, gleich großes, seitenvertauschtes Bild, Bildabstand = Gegenstandsabstand); Umkehrbarkeit des Lichtwegs.
- **Einsatzidee (Erarbeitung, 45 Minuten).** (1) Vermutung: Was passiert mit dem Strahl am Spiegel? (2) „Reflexion am Spiegel“: Lot einblenden, Winkel ablesen, Tabelle füllen. (3) Merksatz im Heft. (4) Rätsel „Laser ins Ziel“ als Anwendung; schnelle Gruppen weiter zu „Um zwei Ecken“ (zwei 45°-Spiegel lenken um 90° um).
- **Das Rätsel „Wie groß muss der Spiegel sein?“** zeigt, dass die nötige Spiegelhöhe die halbe Körpergröße ist und nicht vom Abstand abhängt. Verblüffend für fast alle; sehr gut als Diskussionsanlass.
- **Stolpersteine.** Winkel zur Spiegeloberfläche statt zum Lot gemessen (dafür gibt es die Serie „Winkel zur Spiegeloberfläche“ / „Winkel zur Oberfläche“); „Das Spiegelbild ist hinter dem Spiegel“ als reale Aussage statt „es sieht so aus“; Seitenvertauschung verwechselt mit „auf dem Kopf“.
- **Realversuch.** Optische Scheibe oder Laser mit Spiegel; für den Spiegel-Größe-Versuch ein Wandspiegel und Klebeband am Spiegelrand.

#### Brechung (6 Aufgaben)

*Geknickter Stift, Brechung, Scheinbare Tiefe, Prisma, Strahl ablenken; Rätsel „Den Fisch anleuchten“.*

- **Lernziele.** Beim Übergang in ein optisch dichteres Medium wird das Licht **zum Lot hin** gebrochen, beim Übergang in ein dünneres vom Lot weg. Halbquantitativ (Je-desto), ohne Sinus.
- **Einsatzidee (35 Minuten).** Mit dem Phänomen „geknickter Stift im Wasserglas“ einsteigen (real, Dauer 3 Minuten), Vermutung sichern, dann „Brechung“ in der Simulation. Das Rätsel „Den Fisch anleuchten“ verlangt, mit dem Laser nicht auf den scheinbaren, sondern auf den wirklichen Fisch zu zielen.
- **Stolpersteine.** „Das Licht wird im Wasser langsamer, also wird es zur Wand gebrochen“ (Lot und Grenzfläche vermischt); Zeichnen des gebrochenen Strahls zur falschen Seite des Lots; Scheinbare Tiefe: der Fisch scheint höher zu liegen, weil das Auge die Strahlen rückwärts geradlinig verlängert.

#### Sammellinse und Bilder (11 Aufgaben)

*Sammellinse, Bildentstehung, Lupe verstehen, Virtuelles Bild, Versuchsplanung zur Bildweite, Modell und Realexperiment, Gefahren einer Sammellinse, Kamera und Schärfe, Mikroskop: Zwischenbild, Kepler-Fernrohr; Rätsel „Ein scharfes Bild der Kerze“.*

- **Lernziele.** Brennpunkt, Brennweite; Bild von Gegenständen verschiedener Entfernung (reell oder virtuell, vergrößert oder verkleinert, aufrecht oder umgekehrt); Planung eines Schülerexperiments zur Abbildung; Risiken beim Umgang mit Linsen.
- **Einsatzidee (Doppelstunde).** Stunde 1: Konstruktion am Tafelbild mit dem **Studio** (Kapitel 7) und danach die Lernwelt-Aufgaben „Sammellinse“ und „Bildentstehung“. Stunde 2: Realexperiment an der optischen Bank, parallel dazu die Simulation als Kontrolle („Modell und Realexperiment“: Wo weicht die Simulation vom Realversuch ab?). Das Rätsel „Ein scharfes Bild der Kerze“ zeigt, dass es **zwei** Linsenstellungen mit scharfem Bild gibt.
- **Stolpersteine.** Bild und Gegenstand verwechselt; „das Bild ist auf der Linse“; „virtuelle Bilder sind nicht da“ (sie sind für das Auge da, nur nicht auf einem Schirm aufzufangen); das Bild bei g < f soll auf dem Schirm sichtbar sein.
- **Sicherheit.** „Gefahren einer Sammellinse“ ernst nehmen: Brennglaseffekt, nie in die Sonne schauen.

#### Auge und Sehhilfen (7 Aufgaben)

*Auge und Netzhaut, Akkommodation, Zerstreuungslinse, Sammel- und Zerstreuungslinse vergleichen, Kurzsichtigkeit, Weitsichtigkeit; Rätsel „Eine Brille für Kurzsichtige“.*

- **Lernziele.** Auge als optisches System, Akkommodation, Kurz- und Weitsichtigkeit und ihre Korrektur (Zerstreuungslinse bei Kurzsichtigkeit, Sammellinse bei Weitsichtigkeit).
- **Einsatzidee (Erarbeitung mit Partner, 30 Minuten).** „Kurzsichtigkeit“ und „Weitsichtigkeit“ im Wechsel in der Lernwelt bearbeiten lassen, danach mit dem Rätsel eine Brille bauen.
- **Stolpersteine.** Kurzsichtigkeit als „zu kurzes Auge“ gemerkt (richtig: das Auge ist zu lang bzw. die Brechkraft zu hoch, das Bild entsteht vor der Netzhaut); Verwechslung, welche Linse welche Sehschwäche korrigiert; Akkommodation als Bewegung des Auges statt Formänderung der Linse.

#### Totalreflexion (4 Aufgaben)

*Totalreflexion, Die verschwindende Katze, Lichtleiter in der Technik; Rätsel „Mit Glas über die Mauer“.*

- **Lernziele.** Totalreflexion beim Übergang in ein optisch dünneres Medium bei großem Einfallswinkel; Anwendungen (Lichtleiter, Endoskop, Prismenspiegel).
- **Einsatzidee (30 Minuten).** Erst „Totalreflexion“, dann „Lichtleiter in der Technik“; das Rätsel „Mit Glas über die Mauer“ nutzt ein Prisma zum Umlenken.
- **Stolperstein.** Totalreflexion „gibt es im Glas, wenn man fest genug hineinleuchtet“; wichtig ist, dass das Licht aus dem dichteren Medium kommt.

### 6.4 Physik 12 · Biophysik: Das Auge

**Lernziele laut Lehrplan.** Das Linsenauge mit Modellen der geometrischen Optik beschreiben und quantitative Überlegungen zum scharfen Sehen anstellen; Sehschwächen im Linse-Schirm-Modell mit Vorhersagen der Linsengleichung vergleichen.

**Aufgaben (34, davon 29 Rechenaufgaben).** Bildweite berechnen, Brennweite bestimmen, Abbildungsmaßstab, Brechkraft einer Linse, Farbfehler, Sphärische Aberration, Grenzen des Augenmodells, Augenmodell kritisch beurteilen, Rätsel „Eine Brille für Weitsichtige“.

- **Einsatzidee.** Die Simulation liefert den Aufbau, die Rechnung machen die Schüler. Sie vergleichen den **berechneten** Wert mit dem **gemessenen** (Bildweite am Schirm). Das ist der eigentliche Lerngewinn: Vorhersage und Messung bestätigen oder widerlegen einander, mit Diskussion von Messfehlern.
- **Schwerpunkt Rechnen.** 1/f = 1/g + 1/b; Abbildungsmaßstab B/G = b/g; Brechkraft D = 1/f in Dioptrien (dpt). Die Rechenaufgaben prüft Optoria gegen einen Sollwert mit Toleranz; ob der Rechenweg stimmt, sieht die App nicht. Lassen Sie den Rechenweg ins Heft schreiben.
- **Differenzierung.** Die Varianten („Bildweite · 1 … 8“, „Brechkraft · 1 … 6“ usw.) eignen sich als Übungsserien in verschiedenen Zahlen.
- **Stolpersteine.** Vorzeichen bei Zerstreuungslinsen (f < 0); Einheiten (cm statt m bei der Brechkraft); b als Abstand zur **Linse**, nicht zum Gegenstand; die Szene ist qualitativ, Maßangaben gelten nur im Aufgabentext (Kapitel 5.1).
- **Modellkritik.** „Grenzen des Augenmodells“ und „Augenmodell kritisch beurteilen“ sind für Leistungskurs-ähnliche Diskussionen gedacht (Auflösungsvermögen, Farbsehen, Beugung sind im Strahlenmodell nicht darstellbar).

### 6.5 Zusatz · über den Lehrplan hinaus

**Aufgaben (13).** Brechungswinkel berechnen (plus 6 Varianten), Grenzwinkel berechnen (plus 5 Varianten).

Sie rechnen mit n₁ sin α = n₂ sin β und sin α_g = n₂/n₁ und setzen Trigonometrie voraus. Sinnvoll in Neigungsgruppen, Seminaren, bei Interesse in Jahrgangsstufe 10 oder 11. Referenzwerte: Übergang Luft → Glas (n = 1,5) bei 45° Einfallswinkel liefert 28,13°; der Grenzwinkel Glas → Luft liegt bei etwa 41,8°.

---

## 7 Konstruktionsstrahlen: das Tafelbild aus dem Studio

Im Studio öffnet der Knopf **Konstruktion** (oder **⋯ › Konstruktionsstrahlen**) zehn fertige Konstruktionen mit nur drei ausgezeichneten Strahlen. Sie sind für das Tafelbild und für Rechenaufgaben gedacht, nicht für Simulationen mit vielen Strahlen.

### 7.1 Die zehn Szenen

| Szene | Gegenstandslage | Bild |
| --- | --- | --- |
| Sammellinse, weit | g > 2f | reell, umgekehrt, verkleinert |
| Sammellinse, 2F | g = 2f | reell, umgekehrt, gleich groß |
| Sammellinse, nah | f < g < 2f | reell, umgekehrt, vergrößert |
| Lupe | g < f | virtuell, aufrecht, vergrößert |
| Zerstreuungslinse | beliebig | virtuell, aufrecht, verkleinert |
| Hohlspiegel, weit | g > 2f | reell, umgekehrt, verkleinert |
| Hohlspiegel, nah | f < g < 2f | reell, umgekehrt, vergrößert |
| Hohlspiegel, virtuell | g < f | virtuell, aufrecht, vergrößert |
| Wölbspiegel | beliebig | virtuell, aufrecht, verkleinert |
| Ebener Spiegel | beliebig | virtuell, aufrecht, gleich groß |

Die Szenen stehen auch in der Beispielsammlung (**Datei**). Die Szenen heißen im Auswahlfenster zum Beispiel „Hohlspiegel: Gegenstand jenseits von C“ (C = 2f) oder „Wölbspiegel: virtuelles Bild“.


![Auswahlfenster „Konstruktionsstrahlen“](../optoria/screenshots/konstruktion-auswahl.png)

![Lupe: Gegenstand innerhalb F, gestrichelt das virtuelle Bild](../optoria/screenshots/konstruktion-lupe.png)

### 7.2 Die drei Strahlen (Sammellinse)

- **Parallelstrahl:** kommt parallel zur optischen Achse, geht nach der Linse durch den **hinteren Brennpunkt F'**.
- **Mittelpunktstrahl:** geht durch die Linsenmitte und wird nicht abgelenkt.
- **Brennpunktstrahl:** geht durch den **vorderen Brennpunkt F**, verläuft nach der Linse parallel zur Achse.

Die Strahlen sind in Optoria farblich unterschieden. Schnittpunkt der drei Strahlen (oder ihrer rückwärtigen Verlängerungen) ist der Bildpunkt. **Virtuelle Bilder und rückwärts verlängerte Strahlen** erscheinen gestrichelt.

### 7.3 Bedienen und variieren

Ziehbar sind die **Gegenstandsspitze**, die **Linsen- oder Spiegelmitte** und **F**. Strahlen, Bild und die Marken F, F', 2F oder M laufen mit. Zieht man **F auf die andere Seite**, wird aus der Sammellinse eine Zerstreuungslinse und aus dem Hohlspiegel ein Wölbspiegel. So lassen sich alle Fälle an einer einzigen Szene zeigen: Gegenstand langsam an die Linse heranschieben und beobachten, wie das Bild „durch die Unendlichkeit“ ins Virtuelle springt.

### 7.4 Didaktischer Wert und Vorsicht

- **Beamer-Tipp:** Konstruktion in der Ansicht **Beamer** oder **Lehrbuch** zeigen und mit dem **Zeiger** der Präsentationsleiste einzelne Strahlen hervorheben.
- **Gegenstand schieben als Merkhilfe.** Beim Verschieben von g sehen die Schüler Bildweite und Bildgröße mitwandern. Fragen Sie vorher: *Wo wird das Bild sein? Größer oder kleiner?*
- **Vorsicht bei Hohlspiegeln.** Die Konstruktion mit drei Strahlen gilt für achsennahe Strahlen. Bei großen Öffnungswinkeln entstehen Abbildungsfehler, die die Szene bewusst nicht zeigt.

---

## 8 Ansichten und Export: Beamer, Arbeitsblatt, Bildschirm

Die **Ansicht** ändert nur, wie der Versuch angezeigt wird, nicht den Versuch selbst. Sie gilt auch beim Verschieben, bleibt auf dem Gerät gespeichert und ist im Studio pro Versuchs-Tab hinterlegt.

### 8.1 Welche Ansicht für welchen Zweck

| Ansicht | Aussehen | Wofür |
| --- | --- | --- |
| **Dunkel mit Farblinien** | dunkler Grund, warme Strahlen | Bildschirm, Tablet, dunkler Raum |
| **Beamer (hell, kräftig)** | weißer Grund, kräftige Strahlen | Beamer, hell erleuchteter Raum |
| **Lehrbuch (weiß)** | weißer Grund, feine, klare Farblinien | Folie, Hefteintrag, Präsentation |
| **Arbeitsblatt farbig** | wie Druck, farbig | Farbdruck |
| **Arbeitsblatt grau** | Graustufen | Schwarz-Weiß-Kopierer |
| **Schwarz-Weiß** | Strahlen durch Linienmuster unterscheidbar (gestrichelt, gepunktet …) | Kopie, Farbenblindheit, Klassenarbeit |

Dazu die Einstellungen **Linienstärke** (fein, normal, kräftig) und **Beschriftung** (normal, groß, sehr groß). Für den Beamer in der letzten Reihe: kräftig und sehr groß.

> **Tipp.** Schwarz-Weiß ist nicht nur fürs Kopieren gut, sondern auch **barrierefrei**: Die Strahlen unterscheiden sich durch Linienmuster, nicht allein durch Farbe. Das hilft Schülern mit Farbsehschwäche.


![Ansicht Lehrbuch (weiß)](../optoria/screenshots/ansicht-lehrbuch.png)

![Dunkel mit Farblinien](../optoria/screenshots/dunkel.png)

### 8.2 Präsentieren

**Präsentieren** (Kopfleiste) blendet alles außer der Versuchsfläche aus. Die Leiste unten bietet dieselben Ansichten samt Linienstärke und Beschriftung, einen **Zeiger** zum Hervorheben und **Zoom** mit „Ansicht zurücksetzen“. Die Darstellung ändert nur die Anzeige.


![Präsentieren mit Beamer-Ansicht](../optoria/screenshots/praesentation.png)

![Präsentieren in Schwarz-Weiß](../optoria/screenshots/praesentation-sw.png)

![Studio mit Konstruktion, Bild exportieren und Präsentieren in der Kopfleiste](../optoria/screenshots/studio-kopf.png)

### 8.3 Bild exportieren

Im Studio steht **Bild exportieren** in der Kopfleiste, sonst im Menü **Datei**.

- **Schnellexport** (oben im Dialog): **Kopieren** legt das Bild als PNG in die Zwischenablage (für Impress, Word, mebis), **PNG** und **SVG** laden sofort herunter. Der Dialog bleibt offen.
- **Ausschnitt:** freier Rahmen (Ecken ziehbar), **Einpassen**, **16:9**, **4:3**, **1:1**.
- **Größe:** Folie 1920 px, Klein 1280 px, Heft 12 cm, Blatt 16 cm, Spalte 8 cm, oder eigene Breite in Pixeln oder Zentimetern. Dazu Auflösung (dpi), optional transparenter Hintergrund und „Maßstab festlegen“ für maßhaltigen Ausdruck.
- **Darstellung für:** Dunkel, Beamer, Lehrbuch, Druck farbig, Graustufen, Schwarz-Weiß; **Strichstärke** getrennt wählbar. Das Profil steht im Dateinamen (zum Beispiel `Versuch-1-druck.png`).
- Die Szene auf der Fläche bleibt unverändert, exportiert wird eine Kopie.


![Exportdialog mit Schnellexport, Rahmen 16:9, Ansicht Lehrbuch](../optoria/screenshots/export-schnell.png)

![Exportprofil „Druck farbig“](../optoria/screenshots/export-profil.png)

![Exportprofil „Schwarz-Weiß“ mit gestrichelten Strahlen](../optoria/screenshots/export-sw.png)

**PNG oder SVG?** PNG für Folien, Arbeitsblätter und Heft. SVG, wenn die Grafik in Impress, Word oder einem Grafikprogramm weiterbearbeitet oder beliebig vergrößert werden soll.

> **Hinweis zu Maßen.** Ein Ausdruck in Originalgröße (zum Beispiel für eine Messaufgabe mit Lineal) braucht „Maßstab festlegen“. Die Abnahme mit einer realen 10-cm-Kontrollstrecke ist laut Planung noch offen (Kapitel 17).

---

## 9 Drei Arbeitsabläufe aus der Praxis

### 9.1 Tafelbild

*Ziel: Ein Bild für die Tafel oder das Heft, sauber, mit Konstruktionsstrahlen.*

1. Im Studio **Konstruktion** öffnen und die passende Szene wählen (zum Beispiel „Sammellinse, Gegenstand zwischen F und 2F“).
2. Gegenstand, Brennweite und Linsenposition nach Ihren Vorgaben ziehen.
3. Ansicht **Lehrbuch (weiß)** wählen, **Beschriftung** groß.
4. **Bild exportieren**, Rahmen aufziehen, **Heft 12 cm** oder **Blatt 16 cm**, **Kopieren**, in Impress einfügen. Alternativ ausdrucken oder als Tafelvorlage abzeichnen lassen.
5. In der Stunde: Beamer-Ansicht, **Präsentieren**, Zeiger, Gegenstand live verschieben.

*Zeit für die Vorbereitung: etwa 5 Minuten je Bild, sobald man sich eingearbeitet hat.*

### 9.2 Beamer-Stunde

*Ziel: Ein Versuch live am Beamer, mit Schülerfragen.*

1. **Vorher.** Im Studio je Versuch einen Tab anlegen (Reihenfolge der Stunde). Pro Tab Ansicht **Beamer** und passende Beschriftung einstellen. Projekt als `.optoria`-Datei sichern (**Datei**), damit der Stand auch auf dem Schulrechner verfügbar ist.
2. **Raum.** Helle Räume: Beamer-Ansicht (weiß, kräftig). Dunkle Räume oder Tablet am Display: **Dunkel mit Farblinien**.
3. **Ablauf.** Erst Frage stellen, Vermutung per Handzeichen oder auf Zettel sichern, dann den Versuch zeigen. Strahlenzahl so wählen, dass die Strahlen zählbar bleiben.
4. **Zeiger und Zoom** in der Präsentationsleiste nutzen. Zum Zurücksetzen „Ansicht zurücksetzen“.
5. **Rückgängig** ist Ihr Freund: Bauteil verschieben, Wirkung zeigen, zurück.

### 9.3 Arbeitsblatt

*Ziel: Ein Blatt, auf dem die Schüler mit dem Bild arbeiten.*

**Variante A, Bild exportieren.** Versuch bauen, Ansicht **Arbeitsblatt farbig**, **grau** oder **Schwarz-Weiß** wählen (die Fläche zeigt vorab, wie der Export aussieht), PNG exportieren, in Ihr Textverarbeitungsprogramm einfügen und eigene Aufgaben schreiben.

**Variante B, Arbeitsblatt drucken.** **Aufgabe erstellen › Arbeitsblatt drucken**: Optoria erzeugt ein Blatt mit der Abbildung des Aufbaus und Ihren Texten.

*Hinweise.* Für Kopien ist **Schwarz-Weiß** am sichersten. Wenn die Schüler selbst einzeichnen sollen, den Versuch „unvollständig“ exportieren (zum Beispiel ohne Bildpfeil oder ohne Strahlen) und das Fehlende auf dem Blatt ergänzen lassen. Optoria versteht sich bewusst nicht als Textverarbeitung: Es liefert Grafiken, das Layout des Blattes bleibt bei Ihnen.

---

## 10 Eigene Aufgaben erstellen und verteilen

Für alles, was nicht unter den 127 eingebauten Aufgaben ist, gibt es im Studio **⋯ › Aufgabe erstellen**.

1. **Versuch aufbauen** auf der Fläche.
2. **Texte eintragen:** Titel, Frage zur Vermutung, Arbeitsauftrag, Tipp, Musterlösung.
3. **Aufbau übernehmen** (und bei Änderungen „Erneut übernehmen“).
4. **Zwei Dateien speichern:** **Schüleraufgabe** (zum Verteilen) und **Lösungsdatei** (nur für Sie).
5. Optional **Arbeitsblatt drucken**.

**Verteilen.** Schüler öffnen die Schüleraufgabe in der Lernwelt unter **Aufgaben › Aufgabendatei öffnen**. Wie die Datei zur Klasse kommt (mebis, ByCS, Schulserver, USB), entscheiden Sie. Die Schüleraufgabe enthält keine privaten Lösungsdaten.

> **Die Lösungsdatei ist kein Zugriffsschutz.** Geben Sie sie nicht in Schülerhand. Wer sie hat, kann sie lesen.

**Eigene Aufgaben für Leistungsnachweise.** Die eingebauten Aufgaben sind öffentlich einsehbar und für benotete Prüfungen ungeeignet (Kapitel 5.3). Eigene Aufgaben mit eigenem Aufbau und eigenen Zahlen sind besser.

---

## 11 Stundenbausteine und Sozialformen

### 11.1 Bausteine

| Baustein | Dauer | Inhalt | Bereich |
| --- | --- | --- | --- |
| Blitzeinstieg | 2–5 min | Frage am Beamer, Vermutung per Handzeichen, Versuch zeigen | Studio, Beamer |
| Demonstration | 5–10 min | Lehrerexperiment als Simulation, Schüler beschreiben | Studio, Präsentieren |
| Erarbeitung zu zweit | 15–25 min | Aufgabe der Lernwelt, Partner diskutieren Vermutung | Lernwelt |
| Rätselstation | 10–15 min | Rätsel lösen, Erkenntnis aufschreiben | Lernwelt |
| Freies Experimentieren | 10–20 min | Aufbau mit Auftrag („Baue ein Periskop“) | Labor |
| Messreihe | 15–20 min | Werte in die Messwerttabelle, CSV, Diagramm im Heft | Labor oder Lernwelt |
| Sicherung | 5–10 min | Merksatz, Heftbild aus dem Export | Studio, Export |
| Wiederholung | 10 min | Rechenvarianten mit anderen Zahlen | Lernwelt |

### 11.2 Drei Beispielverläufe

**Reflexionsgesetz (45 min, Ph8).** 5 min Einstieg: Laserpunkt am Spiegel real. 5 min Vermutung („Wie lenkt ein Spiegel den Strahl ab?“). 15 min Lernwelt „Reflexion am Spiegel“ zu zweit. 10 min Sicherung: Merksatz, Skizze mit Lot. 10 min Rätsel „Laser ins Ziel“.

**Bildentstehung an der Sammellinse (Doppelstunde, Ph8).** Stunde 1: Konstruktion am Beamer (Studio, drei Strahlen, Gegenstand schieben). Stunde 2: Realexperiment an der optischen Bank in Gruppen, Messwerte in die Tabelle, Abgleich mit der Simulation („Modell und Realexperiment“).

**Sehfehler (45 min, Ph8).** 5 min Frage: „Warum tragen manche eine Brille?“ 15 min „Kurzsichtigkeit“ und „Weitsichtigkeit“ in der Lernwelt (Hälfte der Klasse jeweils). 10 min Austausch im Pärchen (Kurzsichtigen-Experte erklärt dem Weitsichtigen-Experten). 10 min Rätsel „Eine Brille für Kurzsichtige“. 5 min Sicherung.

### 11.3 Gerätemanagement

- **Ein Gerät pro Zweiergruppe** reicht für die meisten Aufgaben und fördert das Gespräch.
- **Tablets quer** aufstellen; im Hochformat wird die Seitenleiste zum Fenster am unteren Rand und der Aufbau schrumpft.
- **Handys** funktionieren für Lernwelt und Labor, aber die Fläche ist klein. Für die Messwerttabelle ist das Tablet angenehmer.
- Geben Sie Direktlink oder QR-Code an der Tafel aus, statt die Adresse diktieren zu lassen.

---

## 12 Differenzierung und Leistungsbewertung

**Nach Niveau.** Jede Aufgabe hat eines von drei Niveaus (Grundlagen, Mittel, Vertiefung). Vorschlag: Alle beginnen auf Grundlagen, wer fertig ist, wechselt auf Mittel; Vertiefung als freiwilliges Plus oder Hausaufgabe.

**Nach Hilfen.** Jede Aufgabe hat einen Tipp, und die Musterlösung öffnet sich erst nach einer eigenen Antwort. Gerade schwächere Schüler profitieren davon, dass sie den Tipp ohne Gesichtsverlust ansehen können.

**Nach Zeit.** Rätsel und Varianten füllen den Leerlauf schneller Gruppen sinnvoll.

**Nach Sprache.** Alle Aufgaben liegen auf Deutsch und Englisch vor, das Umschalten behält Bereich und Aufgabe (**⋯ › Sprache**). Gut für bilinguale Klassen und Förderung von DaZ-Schülern; auch das Lexikon ist zweisprachig.

**Zur Bewertung.** Optoria bewertet nichts und speichert keine Ergebnisse auf einem Server. Was automatisch geprüft wird, sind nur die Rechenaufgaben (Sollwert mit Toleranz); alle anderen Antworten beurteilen Sie selbst. Antworten und Messwerte bleiben im Browser des Geräts und lassen sich als Datei sichern. Für Bewertbares empfehlen sich Heft, Protokoll oder eine Datei-Abgabe, nicht die App selbst.

Mögliche Bewertungskriterien für ein Lernprotokoll aus der Lernwelt: Vermutung nachvollziehbar notiert (auch wenn falsch), Beobachtung korrekt beschrieben, Skizze mit Lot und Winkeln, Erklärung mit Fachbegriffen, Rechenweg bei Zahlen, Reflexion („Was hat mich überrascht?“).

---

## 13 Typische Schülerfehler und Fehlvorstellungen

| Thema | Fehlvorstellung / Fehler | Was hilft |
| --- | --- | --- |
| Sehen | „Das Auge schickt Strahlen aus.“ | Lichtweg Lampe → Gegenstand → Auge zeichnen lassen; Frage: Was sehen wir im ganz dunklen Raum? |
| Quellen | „Der Mond leuchtet.“ | Selbstleuchtend vs. beleuchtet; Aufgabe „Lichtquelle oder beleuchteter Körper“ |
| Farben | „Das Prisma färbt das Licht ein.“ | Vermutung vor Versuch; Frage „Woher kommen die Farben, wenn das Licht vorher weiß war?“; Gegenprobe: Farbiges Licht lässt sich im Prisma nicht weiter zerlegen (Realversuch) |
| Farbpapier | Rotes Papier im grünen Licht bleibt „rot“. | Szene zeigen; Absorption und Reflexion nennen |
| Schatten | Halbschatten als „zweiter Schatten“ | Zweite Lampe ausschalten und wieder einschalten |
| Lochkamera | Bild auf dem Kopf ist ein Fehler. | Randstrahlen skizzieren |
| Mond | Mondphasen entstehen durch den Erdschatten. | Aufgabe „Mondphasen sind keine Finsternisse“ |
| Reflexion | Winkel zur Spiegeloberfläche gemessen | Lot immer einzeichnen; Serie „Winkel zur Oberfläche“ |
| Spiegelbild | „Das Bild ist hinter dem Spiegel.“ | Sprachregel: „Es scheint so“; virtuelles Bild nicht auffangbar |
| Brechung | Strahl wird vom Lot weg gebrochen beim Eintritt ins dichtere Medium | Merkhilfe „dicht → Lot“ nur nach dem Phänomen, nicht auswendig |
| Linse | Bild entsteht auf der Linse; Bild und Gegenstand vertauscht | Schirm verschieben; Bildweite messen |
| Virtuelles Bild | „Virtuell heißt, es ist nicht da.“ | Lupe: Man sieht es, man kann es nur nicht auf dem Schirm auffangen |
| Auge | Kurzsichtig = zu kurzes Auge; Akkommodation = Augapfel bewegt sich | Rätsel „Brille für Kurzsichtige“; Linsenform beim Nahsehen |
| Rechnen | cm statt m bei Brechkraft; Vorzeichen bei f < 0 | Einheit mitschreiben; Rechenvarianten üben |
| Totalreflexion | „Passiert in jedem Glas.“ | Richtung beachten: aus dem dichteren ins dünnere Medium |
| Bedienung | Vermutung weglassen, direkt „Versuch laden“ | Vermutung als Teil des Arbeitsergebnisses einfordern |
| Bedienung | Strahlen zu zahlreich, Bild unübersichtlich | **Anzahl** kleiner stellen |

---

## 14 Tipps aus dem Betrieb

- **Vermutung nie überspringen.** Sie ist das Herzstück der Aufgabe. Ohne sie wird aus dem Versuch ein Spiel.
- **Erst Realversuch, dann Simulation, oder umgekehrt, aber beides.** Die Simulation macht den Lichtweg sichtbar, der Realversuch die Welt glaubwürdig.
- **Strahlenzahl klein halten.** Drei bis fünf Strahlen genügen zum Erklären, viele Strahlen zum Zeigen von Bündeln.
- **Einrasten einschalten** für Messreihen, ausschalten für freies Gestalten.
- **Rückgängig als Lernwerkzeug.** Schüler dürfen ausprobieren, weil jeder Schritt rückgängig gemacht werden kann.
- **Ansicht vor dem Export wählen.** Die Arbeitsblatt-Ansichten zeigen schon auf der Fläche, wie der Export aussieht.
- **Tabs als Foliensatz.** Ein Studio-Projekt pro Unterrichtseinheit, ein Tab pro Versuch, benannt nach der Stunde.
- **Projekt sichern.** Das Studio speichert nur nach Zustimmung lokal. Sichern Sie ein `.optoria`-Projekt zusätzlich über **Datei**.
- **Direktlinks statt Adressen diktieren.** QR-Code an die Wand oder auf das Arbeitsblatt.
- **Kollegen einbinden.** Ein Projekt oder eine Aufgabendatei lässt sich als Datei weitergeben.

---

## 15 Fehlerbehebung

| Problem | Ursache und Lösung |
| --- | --- |
| **Die App lädt nicht** | Adresse prüfen (<https://tjrschmidbauer.github.io/optoria/>). Schulnetz kann GitHub Pages blockieren: dann Offline-Paket zu Hause laden (siehe unten) oder die IT bitten, die Adresse freizugeben. |
| **App ohne Internet nicht verfügbar** | Das Offline-Paket (ca. 13 MB) muss **einmal mit Internet** geladen worden sein: Startseite „Für Offline-Nutzung laden“ oder **⋯ › Hilfe und Info › Offline verfügbar machen**. Ohne ausdrückliche Zustimmung lädt Optoria nichts vor. Danach den Simulator **einmal im Offline-Betrieb testen**, bevor die Stunde beginnt. |
| **Alter Stand trotz Update (Offline-Cache)** | Der Offline-Cache wird beim Update ersetzt, braucht aber einen Neustart. Tab schließen, App neu öffnen (bei Bedarf zweimal). Hilft das nicht: in den Browser-Einstellungen die Websitedaten für die Adresse löschen und das Offline-Paket neu laden. Vorher Projekte als `.optoria`-Datei sichern. |
| **Safari / iPad: Dinge fehlen oder reagieren nicht** | Aktuelles iPadOS und Safari verwenden. Die automatische Abnahme läuft mit Chromium und WebKit auf Desktop-, Tablet- (quer und hoch) und Handy-Größen. Echte iPad-Prüfung mit Pencil und Hochformat ist laut Planung noch offen (Kapitel 17). Wenn die Seitenleiste „klemmt“: Gerät drehen, Seite neu laden. Wenn Safari den lokalen Speicher begrenzt: nach längerer Nichtnutzung kann Safari Websitedaten löschen, deshalb Projekte zusätzlich als Datei sichern. |
| **Kopieren ins Impress/Word funktioniert nicht** | Der Browser braucht Erlaubnis für die Zwischenablage (nur bei sicherer Verbindung). Dann stattdessen **PNG** laden und einfügen. |
| **Export zeigt das falsche Aussehen** | Im Exportdialog „Darstellung für“ prüfen. Der Export nutzt standardmäßig die gerade gewählte Ansicht der Fläche. |
| **Der Exportrahmen verschwindet** | Er liegt unter dem Dialog. Hinweis „Rahmen einpassen“ nutzen oder den Dialog mit ▴ einklappen. |
| **Konstruktion lässt sich nicht öffnen** | Seite neu laden (ein früherer Fehler dieses Knopfs ist in der aktuellen Version behoben, ältere Offline-Stände können ihn noch haben, siehe „Alter Stand“). Tritt es weiter auf: Menü **⋯ › Konstruktionsstrahlen** versuchen und den Fehler melden. |
| **Aufgabe lädt nicht aus Link** | Kennung prüfen (Anhang A). Sprache im Link (`?de`) beachten. |
| **Schülerdatei lässt sich nicht öffnen** | Die Datei muss mit Optoria erzeugt sein. Nur Aufgabendateien über **Aufgaben › Aufgabendatei öffnen** öffnen, Projektdateien (`.optoria`) über **Datei**. |
| **Messwerte sind weg** | Messwerte bleiben nur im Browser des Geräts. Als CSV sichern, bevor man die Seite verlässt oder einen anderen Browser nimmt. |
| **Strahlen sehen „falsch“ aus** | Zuerst Lot, Bezugssystem und Einheiten prüfen, dann die Anzahl der Strahlen. Die Simulation rechnet ideal. |
| **Rätsel meldet nicht „gelöst“** | Prüfen, ob wirklich alle Sensoren getroffen sind und nichts blockiert. Mit Rückgängig zum Anfang zurück. |

---

## 16 Datenschutz und Offlinebetrieb

Das ist für die Elternkommunikation und die Schulleitung nützlich.

- **Kein Konto, keine Anmeldung, kein Tracking.**
- **Keine Fremdserver.** Schriften, QR-Code-Erzeugung und alle Versuche kommen von derselben Adresse wie die App. Es gibt keine Telemetrie.
- **Antworten und Messwerte bleiben im Browser des Geräts** und lassen sich als Datei sichern.
- **Lokal speichern** ist standardmäßig aus. Antworten und Messwerte bleiben ohne ausdrückliche Zustimmung nur bis zum Neuladen im Arbeitsspeicher. Im Labor und Studio fragt Optoria beim ersten Bearbeiten nach (zwei gleichwertige Knöpfe). Nur nach Zustimmung landen Projekte, Antworten und Messwerte im `localStorage` des Browsers. Widerruf und **Lokale Daten löschen** unter **⋯ › Hilfe und Info**.
- **Offline-Paket** auf Wunsch (ca. 13 MB), nichts wird ungefragt vorab geladen.
- Eine restriktive Content-Security-Policy ist gesetzt (in `optoria/REQUIREMENTS.md` beschrieben).

> **Zur Einordnung.** Diese Eigenschaften sind technische Angaben aus der Entwicklung. Eine datenschutzrechtliche Bewertung durch Ihren Datenschutzbeauftragten ersetzen sie nicht. Die Prüfung mit einem Netzwerkmitschnitt vor der Freigabe ist in der Planung als Abnahmepunkt festgehalten.

---


## 17 Annahmen, Lücken und offene Fragen

Die Handreichung wurde aus Code, README und Lehrplanabgleich erstellt, nicht aus Unterrichtserfahrung. Bitte als Fachschaft kritisch lesen und Rückmeldungen sammeln.

### Annahmen

1. **Zielgruppe:** Tobias Schmidbauer und die Fachschaft Physik/NuT am bayerischen Gymnasium; Optoria in der Vorschau, kein Regelbetrieb.
2. **Bedienung** stammt aus README und Quelltext, nicht aus einem frischen Durchlauf auf dem Gerät. Bezeichnungen von Knöpfen (zum Beispiel „Aufgabendatei öffnen“, „Offline verfügbar machen“) sind aus dem Code übernommen; kleine Abweichungen sind möglich.
3. **Zeitangaben, Stundenentwürfe, Realversuche und Merkhilfen** sind Vorschläge und nicht erprobt.
4. **Stolpersteine** stützen sich auf bekannte Befunde der Physikdidaktik und auf die Aufgaben, nicht auf Daten aus der eigenen Klasse.
5. **Lehrplanbezug** folgt `optoria/CURRICULUM.md` (Stand 18.12.2026). Den Wortlaut der Kompetenzerwartungen vor dem Einsatz gegenlesen.
6. **Aufgabenzahlen** (127, davon 15 Rätsel, 63 Rechenaufgaben) stammen aus `src/app/optoria/tasks.js`. Die Übersicht in `optoria/CURRICULUM.md` wurde aktualisiert.
7. **Rechenvarianten** („· Zahl“ im Titel) sind als Varianten derselben Aufgabe mit anderen Zahlen gelesen; nicht jede einzeln geprüft.
8. **Priorität der Jahrgangsstufen:** Es wurde keine festgelegt, deshalb sind alle Lernwege gleichmäßig mit Stundenentwürfen bedient (Anhang D).
9. **Screenshots** stammen aus `optoria/screenshots/` (Stand der README) und können bei neueren Versionen leicht abweichen.

### Lücken

- **Keine fertigen Arbeitsblätter, Tafelbilder oder Lösungsschlüssel.** Die Lösungen aller 127 Aufgaben liefert das Lehrerbegleitheft (Build-Ergebnis).
- **Realversuche** sind genannt, nicht ausgearbeitet (Material, Aufbau, Sicherheit).
- **Wellenoptik** und Jahrgangsstufe 11/12 ohne Biophysik sind nicht Teil von Optoria.
- **Übergangsschatten und Lasersicherheit:** neue bzw. überarbeitete Modellaufgaben sind vorhanden, aber noch nicht im Unterricht abgenommen. Digitale Fotos bleiben Teil der Dokumentation des Realversuchs.
- **Mittelschule, Realschule und andere Länder:** nicht abgedeckt.
- **Barrierefreiheit:** technische Angaben sind aufgeführt, eine Erprobung mit betroffenen Schülerinnen und Schülern gab es noch nicht.

### Noch nicht abgenommen (laut Projektplanung)

Diese Punkte stehen in `optoria/PLANUNG.md` als offene Abnahme und betreffen Aussagen dieser Handreichung:

- echte iPad-Prüfung (Hoch-/Querformat, Pencil, Safari),
- Beamer-Test bei schlechtem Beamer,
- Maßstab: reale 10-cm-Kontrollstrecke im Ausdruck,
- Netzwerkmitschnitt als Beleg für „keine Fremdserver“,
- Kollegentest ohne Anleitung und Unterrichtsstunde mit Schülern,
- unabhängige Prüfung der Physikrechnungen und der Rätsellösungen im Unterrichtseinsatz.

### Offene Fragen für die nächste Fassung

1. Soll die Handreichung zusätzlich in der App verlinkt werden, oder bleibt sie im Repository (`docs/`) beziehungsweise als PDF an die Fachschaft?
2. Wie soll das Lehrerbegleitheft die Kolleginnen und Kollegen erreichen (heute nur als Download aus dem Actions-Lauf)?
3. Welche Rückmeldungen aus dem ersten Unterrichtseinsatz sollen in die Stundenentwürfe einfließen?

---

## Anhang A: Aufgabenübersicht mit Einstiegsfragen

Erzeugt aus `src/app/optoria/tasks.js` mit `node optoria/build-handreichung-anhang.mjs`. Die **Kennung** gehört in den Direktlink: `…/simulator/?de&task=<Kennung>`. Rechenvarianten (Titel mit „· Zahl“) stehen nicht einzeln.

### Natur und Technik 5 · Licht und Farben

5 Aufgaben.

| Nr. | Aufgabe | Niveau | Einstiegsfrage (Vermutung) | Kennung |
| --- | --- | --- | --- | --- |
| 1 | Licht bündeln | Grundlagen | Was passiert mit Sonnenlicht hinter einer Lupe? | `parallel` |
| 2 | Ein Bild mit der Linse | Grundlagen | Kann eine Lupe ein umgekehrtes Bild auf einem Schirm erzeugen? | `nt5-image` |
| 3 | Licht zerlegen | Grundlagen | Was passiert mit weißem Licht, wenn es durch ein Glasprisma geht? | `color` |
| 4 | Regenbogen | Mittel | Wie kann ein Regentropfen Sonnenlicht in Farben zerlegen? | `rainbow` |
| 5 | Rätsel: Das Brennglas | Grundlagen | Wo muss die Lupe stehen, damit das Sonnenlicht das Papier anzünden könnte? | `puzzle-burning-glass` |

### Natur und Technik 7 · Optische Phänomene

26 Aufgaben, davon 6 Rechenvarianten (Titel mit „· Zahl“), die hier nicht einzeln stehen.

| Nr. | Aufgabe | Niveau | Einstiegsfrage (Vermutung) | Kennung |
| --- | --- | --- | --- | --- |
| 1 | Geradlinige Lichtausbreitung | Grundlagen | Wie breitet sich Licht in der Luft aus? | `straight` |
| 2 | Lichtquelle oder beleuchteter Körper | Grundlagen | Leuchtet der Mond selbst? | `source` |
| 3 | Sehen und Lichtweg | Grundlagen | Kann man einen Gegenstand im Dunkeln sehen? | `seeing` |
| 4 | Raue Oberflächen | Mittel | Warum siehst du ein Blatt Papier von überall, dein Spiegelbild aber nur von einer Stelle aus? | `diffuse` |
| 5 | Warum ist rotes Papier rot? | Grundlagen | Weißes Licht fällt auf weißes, rotes und schwarzes Papier. Welche Farbe kommt jeweils beim Auge an? | `colour-paper` |
| 6 | Rotes Papier im grünen Licht | Mittel | Du hältst einen Grünfilter vor die Lampe über dem roten Papier. Welche Farbe hat das Papier dann? | `colour-filter` |
| 7 | Kern-, Halb- und Übergangsschatten | Grundlagen | Warum ist der Schatten eines Körpers nicht überall gleich dunkel? | `shadow2` |
| 8 | Lochkamera | Mittel | Welche Orientierung erwartest du auf dem Schirm? | `camera` |
| 9 | Öffnung und Lichtmenge | Mittel | Was erwartest du bei einer größeren Lochöffnung? | `shadow-design` |
| 10 | Bildgröße der Lochkamera | Vertiefung | Ein 12 cm hoher Gegenstand steht 60 cm vor dem Loch, der Schirm 20 cm dahinter. Wie hoch ist das Bild? | `pinhole-size` |
| 17 | Sonnenfinsternis | Grundlagen | Wo muss der Mond stehen, damit eine Sonnenfinsternis entsteht? | `eclipse` |
| 18 | Mondfinsternis abgrenzen | Mittel | Wie unterscheidet sich die Anordnung bei einer Mondfinsternis? | `moon` |
| 19 | Mondphasen sind keine Finsternisse | Mittel | Warum gibt es nicht bei jedem Halbmond eine Finsternis? | `phases` |
| 20 | Reflektoren im Straßenverkehr | Grundlagen | Warum sind Rückstrahler bei Dunkelheit hilfreich? | `road` |
| 21 | Sicher mit Lichtquellen | Grundlagen | Ist ein schmaler Lichtstrahl immer ungefährlich? | `laser` |
| 22 | Rätsel: Durch drei Löcher | Grundlagen | Die Löcher der drei Karten liegen nicht in einer Reihe. Wie müssen sie liegen, damit das Auge die Lampe sieht? | `puzzle-card-holes` |
| 23 | Rätsel: Schatten für die Schnecke | Grundlagen | Zwei Lampen leuchten. Wo muss der Stein liegen, damit die Schnecke ganz im Dunkeln sitzt? | `puzzle-snail-shadow` |
| 24 | Rätsel: Schatten bis zur Tür | Mittel | Wohin musst du die Laterne stellen, damit der Schatten des Kindes genau bis zur Tür reicht? | `puzzle-lamp-shadow` |
| 25 | Rätsel: Eine Sonnenfinsternis machen | Mittel | Wo muss der Mond stehen, damit es in der Stadt mitten am Tag dunkel wird? | `puzzle-eclipse` |
| 26 | Rätsel: Die Farb-Alarmanlage | Mittel | Der Tresor öffnet sich bei grünem Licht, bei rotem Licht geht der Alarm los. Welchen Filter stellst du in das weiße Licht? | `puzzle-colour-alarm` |

### Physik 8 · Optik

49 Aufgaben, davon 10 Rechenvarianten (Titel mit „· Zahl“), die hier nicht einzeln stehen.

| Nr. | Aufgabe | Niveau | Einstiegsfrage (Vermutung) | Kennung |
| --- | --- | --- | --- | --- |
| 1 | Reflexion am Spiegel | Grundlagen | Welchen Zusammenhang erwartest du zwischen Einfalls- und Reflexionswinkel? | `mirror` |
| 2 | Reflexionswinkel | Grundlagen | Wie groß ist der Reflexionswinkel bei 30° Einfallswinkel? | `angle30` |
| 3 | Winkel zur Spiegeloberfläche | Mittel | Ein Strahl trifft unter 70° zum Lot ein. Welchen Winkel bildet der reflektierte Strahl mit der Spiegeloberfläche? | `angle70` |
| 4 | Virtuelles Spiegelbild | Mittel | Wo liegt das Bild hinter einem ebenen Spiegel? | `mirrorimage` |
| 15 | Zwei Spiegel | Mittel | Wie ändert sich die Richtung nach zwei Reflexionen an parallelen Spiegeln? | `periscope` |
| 16 | Mehrfachreflexion | Vertiefung | Warum können zwei Spiegel mehrere Bilder erzeugen? | `mirror-two` |
| 17 | Geknickter Stift | Grundlagen | Ist der Stift tatsächlich geknickt? | `pencil` |
| 18 | Brechung | Grundlagen | Wird Licht beim Übergang von Luft in Glas zum Lot oder vom Lot weg gebrochen? | `refraction` |
| 19 | Scheinbare Tiefe | Mittel | Erscheint ein Gegenstand unter Wasser näher oder weiter entfernt? | `depth` |
| 20 | Prisma | Mittel | An wie vielen Grenzflächen wird ein hindurchtretender Strahl gebrochen? | `prism` |
| 21 | Strahl ablenken | Mittel | Wie könnte man Licht ohne Spiegel umlenken? | `prism-transfer` |
| 22 | Sammellinse | Grundlagen | Was geschieht mit achsenparallelen Strahlen? | `lens` |
| 23 | Bildentstehung | Mittel | Wie verändert sich das Bild bei einer Änderung der Gegenstandsweite? | `image` |
| 24 | Lupe verstehen | Mittel | Was passiert, wenn der Gegenstand innerhalb der Brennweite steht? | `virtual-lens` |
| 25 | Virtuelles Bild | Mittel | Kann ein virtuelles Bild unmittelbar auf einem Schirm aufgefangen werden? | `virtual` |
| 26 | Versuchsplanung zur Bildweite | Vertiefung | Was passiert mit der Bildweite, wenn die Gegenstandsweite oberhalb der Brennweite größer wird? | `lensplan` |
| 27 | Modell und Realexperiment | Mittel | Welche Aussagen kann ein idealisiertes Strahlenmodell nicht liefern? | `model` |
| 28 | Gefahren einer Sammellinse | Grundlagen | Warum kann eine Sammellinse in Sonnenlicht gefährlich werden? | `safety` |
| 29 | Sicher mit Lasern | Grundlagen | Warum kann auch reflektiertes Laserlicht gefährlich sein? | `ph8-laser-safety` |
| 30 | Kamera und Schärfe | Mittel | Was muss bei einer Änderung der Gegenstandsweite angepasst werden? | `camera2` |
| 31 | Mikroskop: Zwischenbild | Vertiefung | Welche Aufgabe hat das Objektiv? | `microscope` |
| 32 | Kepler-Fernrohr | Vertiefung | Welche Aufgabe haben die beiden Sammellinsen? | `telescope` |
| 33 | Auge und Netzhaut | Grundlagen | Wo muss ein scharfes Bild im Auge entstehen? | `eye` |
| 34 | Akkommodation | Mittel | Warum muss das Auge für nahe Gegenstände stärker brechen? | `accommodation` |
| 35 | Zerstreuungslinse | Mittel | Wo scheinen die austretenden Strahlen ihren Ursprung zu haben? | `diverge` |
| 36 | Sammel- und Zerstreuungslinse vergleichen | Mittel | Wie unterscheiden sich die austretenden Bündel? | `lens-compare` |
| 37 | Kurzsichtigkeit | Mittel | Wo liegt der Fokus eines kurzsichtigen Auges bei einem fernen Gegenstand? | `myopia` |
| 38 | Weitsichtigkeit | Mittel | Wo läge der Fokus eines entspannten weitsichtigen Auges? | `hyperopia` |
| 39 | Totalreflexion | Grundlagen | Unter welchen Bedingungen kann Totalreflexion auftreten? | `tir` |
| 40 | Die verschwindende Katze | Mittel | Eine schwarze Katze ist auf Papier gemalt, ihr Umriss auf die Plastiktüte darüber. Was siehst du, wenn die Tüte unter Wasser liegt? | `bag-underwater` |
| 41 | Lichtleiter in der Technik | Mittel | Warum kann Licht in einem gebogenen Lichtleiter geführt werden? | `fiber` |
| 42 | Rätsel: Laser ins Ziel | Grundlagen | Wie musst du den Spiegel drehen, damit der Laser das Ziel trifft? | `puzzle-laser-target` |
| 43 | Rätsel: Um zwei Ecken | Mittel | Mit zwei Spiegeln soll der Laser durch den Gang ins Ziel. Wie müssen die Spiegel stehen? | `puzzle-around-corner` |
| 44 | Rätsel: Versteckspiel mit Spiegel | Mittel | Hinter dem Schrank bist du sicher – oder verrät dich der Spiegel an der Wand? | `puzzle-hide-and-seek` |
| 45 | Rätsel: Wie groß muss der Spiegel sein? | Vertiefung | Eine 180 cm große Person will sich im Wandspiegel von Kopf bis Fuß sehen. Wie lang muss der Spiegel mindestens sein? | `puzzle-mirror-height` |
| 46 | Rätsel: Den Fisch anleuchten | Grundlagen | Du zielst mit dem Laser genau auf den Fisch. Trifft der Strahl? | `puzzle-fish` |
| 47 | Rätsel: Mit Glas über die Mauer | Mittel | Lässt sich Licht mit Glasprismen umlenken wie mit Spiegeln? | `puzzle-prisms` |
| 48 | Rätsel: Ein scharfes Bild der Kerze | Mittel | Kerze und Schirm stehen 80 cm auseinander. Wo muss die Linse mit f = 15 cm stehen, damit die Flamme scharf auf dem Schirm erscheint? | `puzzle-sharp-image` |
| 49 | Rätsel: Eine Brille für Kurzsichtige | Mittel | Bei diesem kurzsichtigen Auge treffen sich die Strahlen vor der Netzhaut. Welches Brillenglas hilft? | `puzzle-myopia` |

### Physik 12 · Biophysik: Das Auge

34 Aufgaben, davon 26 Rechenvarianten (Titel mit „· Zahl“), die hier nicht einzeln stehen.

| Nr. | Aufgabe | Niveau | Einstiegsfrage (Vermutung) | Kennung |
| --- | --- | --- | --- | --- |
| 1 | Bildweite berechnen | Mittel | Eine ideale Sammellinse hat f=10 cm, g=15 cm. Wo entsteht das Bild? | `lens-b` |
| 16 | Abbildungsmaßstab | Mittel | Ein reelles Bild entsteht bei g=15 cm und b=30 cm. Wie groß ist der Betrag des Abbildungsmaßstabs? | `lens-m` |
| 23 | Farbfehler | Vertiefung | Haben alle Wellenlängen dieselbe Brennweite? | `aberration` |
| 24 | Sphärische Aberration | Vertiefung | Treffen achsenferne und achsennahe Strahlen am gleichen Ort zusammen? | `focus-limit` |
| 25 | Brechkraft einer Linse | Mittel | Welche Brechkraft besitzt eine Sammellinse mit f=25 cm? | `power` |
| 32 | Grenzen des Augenmodells | Vertiefung | Welche Eigenschaften des Auges kann ein Strahlenmodell nicht erklären? | `eyemodel` |
| 33 | Augenmodell kritisch beurteilen | Vertiefung | Ist die Netzhaut mit einem Kamerasensor gleichzusetzen? | `eye-sources` |
| 34 | Rätsel: Eine Brille für Weitsichtige | Mittel | Bei diesem weitsichtigen Auge würden sich die Strahlen erst hinter der Netzhaut treffen. Welches Brillenglas hilft? | `puzzle-hyperopia` |

### Zusatz · über den Lehrplan hinaus

13 Aufgaben, davon 11 Rechenvarianten (Titel mit „· Zahl“), die hier nicht einzeln stehen.

| Nr. | Aufgabe | Niveau | Einstiegsfrage (Vermutung) | Kennung |
| --- | --- | --- | --- | --- |
| 1 | Brechungswinkel berechnen | Vertiefung | Welchen Brechungswinkel erwartest du beim Übergang von Luft (n=1) in Glas (n=1,5) bei 30° Einfall? | `snell30` |
| 8 | Grenzwinkel berechnen | Vertiefung | Wie groß ist der Grenzwinkel für Glas (n=1,5) gegen Luft (n=1)? | `critical` |

---

## Anhang B: Checkliste vor der Stunde

**Eine Woche vorher**

- [ ] Adresse im Schulnetz auf allen vorgesehenen Geräten geöffnet? (GitHub Pages kann gesperrt sein.)
- [ ] Offline-Paket auf den Schulgeräten geladen und **einmal ohne Internet gestartet**?
- [ ] Browser und Betriebssystem aktuell (besonders iPadOS/Safari)?
- [ ] Probelauf mit der Aufgabe, die ich verwenden will: Vermutung, Versuch, Auswertung durchgespielt?

**Am Vortag**

- [ ] Studio-Projekt vorbereitet (ein Tab je Versuch) und als `.optoria`-Datei gesichert?
- [ ] Ansicht je Tab gewählt (Beamer, Lehrbuch, Schwarz-Weiß), Beschriftung groß genug für die letzte Reihe?
- [ ] Bilder für Folie oder Arbeitsblatt exportiert (richtiges Profil im Dateinamen)?
- [ ] Direktlink oder QR-Code zur Aufgabe bereit?
- [ ] Realversuch (falls vorgesehen) aufgebaut und mit der Simulation abgeglichen?
- [ ] Bei benoteter Arbeit: eigene Aufgabe, nicht die eingebaute (Lösungen sind öffentlich einsehbar).

**Im Raum**

- [ ] Beamer-Helligkeit geprüft; zu hell: Beamer-Ansicht, zu dunkel: Dunkel-Ansicht.
- [ ] Geräte quer aufgestellt, Ladestand ok?
- [ ] Ersatzplan, wenn das Netz ausfällt: Offline-Paket oder Heftbild aus dem Export.

**Nach der Stunde**

- [ ] Messwerte gegebenenfalls als CSV gesichert?
- [ ] Heftbild in der Klasse verteilt?
- [ ] Notiert, was nicht funktioniert hat (Rückmeldung an die Entwicklung)?

---

## Anhang C: Kurzreferenz Formeln und Konstruktionsregeln

| Thema | Regel |
| --- | --- |
| Reflexion | Einfallswinkel α = Reflexionswinkel α'; beide gegen das **Lot** gemessen; Strahlen und Lot liegen in einer Ebene |
| Ebener Spiegel | Bildabstand = Gegenstandsabstand; Bild virtuell, aufrecht, gleich groß, seitenvertauscht |
| Spiegelgröße (Körper im Spiegel sehen) | Spiegelhöhe mindestens halbe Körpergröße, unabhängig vom Abstand |
| Brechung (halbquantitativ) | dünner → dichter: zum Lot hin; dichter → dünner: vom Lot weg |
| Brechung (Zusatz) | n₁ sin α = n₂ sin β; Beispiel Luft → Glas (n = 1,5), α = 45°: β ≈ 28,13° |
| Totalreflexion | nur dichter → dünner und für α > α_g; sin α_g = n₂/n₁; Glas (n = 1,5) → Luft: α_g ≈ 41,8° |
| Sammellinse, Strahlen | Parallelstrahl → durch F'; Mittelpunktstrahl ungebrochen; Brennpunktstrahl (durch F) → parallel |
| Linsengleichung | 1/f = 1/g + 1/b (Ph12) |
| Abbildungsmaßstab | B/G = b/g |
| Brechkraft | D = 1/f, Einheit 1 dpt = 1/m; Zerstreuungslinse f < 0 |
| Lochkamera | B/G = b/g (ähnliche Dreiecke), Bild umgekehrt |
| Beispielrechnungen aus der Planung | f = 6 cm, g = 10 cm → b = 15 cm; f = −5 cm, g = 10 cm → b = −10/3 cm (virtuell, vor der Linse) |
| Bildarten (Sammellinse) | g > 2f: reell, verkleinert, umgekehrt; g = 2f: gleich groß; f < g < 2f: vergrößert; g < f: virtuell, aufrecht, vergrößert (Lupe) |
| Finsternisse | Sonnenfinsternis bei Neumond (Mond zwischen Sonne und Erde); Mondfinsternis bei Vollmond (Erde zwischen Sonne und Mond) |

---

*Optoria ist eine eigenständige Weiterentwicklung von Ray Optics Simulation (Apache License 2.0, Copyright 2016–2026 The Ray Optics Simulation authors and contributors). Optoria ist kein offizielles Produkt des Originalprojekts. Herkunft und Lizenzen: siehe README und `optoria/LICENSE-COMPLIANCE.md`. Diese Handreichung: Entwurf, KI-gestützt erstellt.*

## Anhang D: Stundenentwürfe

Dreizehn Entwürfe quer durch alle Lernwege, jeweils für eine Unterrichtsstunde zu 45 Minuten (soweit nicht anders angegeben). Sie sind Vorschläge zum Anpassen, nicht erprobt. Die Aufgaben stehen mit Namen und Kennung, die Hefteinträge sind als Merksatz formuliert. Alle Entwürfe folgen demselben Dreischritt: **Vermuten, Versuch, Sichern**. Wo „Studio“ steht, ist die Lehrkraft am Beamer gemeint, wo „Lernwelt“ steht, arbeiten die Schüler zu zweit am Gerät.

### D1 NT5: Licht bündeln und zerlegen

**Lernziele.** Eine Sammellinse bündelt paralleles Licht in einem Punkt (Brennpunkt). Ein Prisma zerlegt weißes Licht in Farben.
**Material.** Lupe, Prisma, Taschenlampe, Blatt Papier; Geräte für die Lernwelt. **Aufgaben.** `parallel`, `color`, `puzzle-burning-glass`.

| Zeit | Phase | Inhalt | Optoria |
| --- | --- | --- | --- |
| 5 | Einstieg | Lernwelt: Licht bündeln als Demonstration; wie entsteht ein scharfes Bild? Vermutungen sammeln | – |
| 10 | Erarbeitung 1 | „Licht bündeln“ zu zweit; Stelle zeichnen, an der die Strahlen zusammenlaufen | Lernwelt |
| 10 | Erarbeitung 2 | „Licht zerlegen“; Frage: Woher kommen die Farben? | Lernwelt |
| 10 | Anwendung | Rätsel „Das Brennglas“: Lupe so schieben, dass fast alles Licht auf eine kleine Stelle trifft | Lernwelt |
| 10 | Sicherung | Zwei Merksätze, Skizze beider Versuche; Sicherheitsregel nennen | – |

**Hefteintrag.** *Eine Sammellinse lenkt paralleles Licht so ab, dass es sich in einem Punkt trifft: dem Brennpunkt. Ein Prisma zerlegt weißes Licht in Farben.* **Sicherheit:** nie durch Linsen in die Sonne schauen. **Differenzierung.** Schnelle: „Regenbogen“ (Mittel). **Hausaufgabe.** Die Aufgabe „Ein Bild mit der Linse“ in Optoria bearbeiten und die Bildentstehung skizzieren. Keine Experimente mit gebündeltem Sonnenlicht zu Hause.

### D2 NT7: Sehen und Lichtweg

**Lernziele.** Wir sehen Gegenstände, weil Licht von ihnen ins Auge fällt. Selbstleuchtende und beleuchtete Körper unterscheiden. **Aufgaben.** `source`, `seeing`, `diffuse`, `puzzle-card-holes`.

| Zeit | Phase | Inhalt | Optoria |
| --- | --- | --- | --- |
| 5 | Einstieg | Im abgedunkelten Raum: Warum sehen wir die Tafel, aber nicht im ganz dunklen Raum? Vermutung schriftlich | – |
| 10 | Erarbeitung 1 | „Lichtquelle oder beleuchteter Körper“ sortieren | Lernwelt |
| 10 | Erarbeitung 2 | „Sehen und Lichtweg“: Lichtweg Lampe – Gegenstand – Auge zeichnen; Pfeile nur in Lichtrichtung | Lernwelt |
| 10 | Vertiefung | Rätsel „Durch drei Löcher“; Begründung: Licht breitet sich geradlinig aus | Lernwelt |
| 10 | Sicherung | Lichtwegskizze ins Heft; „Raue Oberflächen“ als Impuls (warum sieht man Papier aus allen Richtungen?) | Studio |

**Hefteintrag.** *Wir sehen einen Gegenstand, wenn Licht von ihm in unser Auge gelangt. Selbstleuchtende Körper senden Licht aus, beleuchtete Körper werfen Licht zurück.* **Stolperstein.** Sehstrahl-Vorstellung; die Vermutung am Anfang ausdrücklich zurückholen. **Hausaufgabe.** Fünf Alltagsgegenstände nach Lichtquelle/beleuchtet sortieren.

### D3 NT7: Farben durch Absorption

**Lernziele.** Farbeindruck durch Absorption und Reflexion erklären. **Aufgaben.** `colour-paper`, `colour-filter`, `puzzle-colour-alarm`.

| Zeit | Phase | Inhalt | Optoria |
| --- | --- | --- | --- |
| 5 | Einstieg | Rotes Papier: Wie sieht es im grünen Licht aus? Abstimmung | – |
| 15 | Erarbeitung | „Warum ist rotes Papier rot?“ und „Rotes Papier im grünen Licht“; Szene „Farben durch Absorption und Reflexion“ | Lernwelt |
| 10 | Anwendung | Rätsel „Die Farb-Alarmanlage“: Filter nur ihre Farbe durchlassen | Lernwelt |
| 5 | Modellkritik | Wo stimmt das Modell nicht (reale Pigmente und Filter sind nicht ideal)? | Gespräch |
| 10 | Sicherung | Hefteintrag; Realversuch mit Farbfolien als Kontrolle | – |

**Hefteintrag.** *Ein roter Körper wirft vor allem rotes Licht zurück und absorbiert die übrigen Farben. Im grünen Licht ist kein Rotanteil vorhanden, er erscheint dunkel.* **Hinweis.** Den Modellcharakter der Szene ansprechen, nicht verstecken.

### D4 NT7: Schatten und Halbschatten

**Lernziele.** Kern-, Halb- und Übergangsschatten bei zwei Lichtquellen oder ausgedehnter Quelle skizzieren und erklären. **Aufgaben.** `shadow2`, `puzzle-snail-shadow`, `puzzle-lamp-shadow`.

| Zeit | Phase | Inhalt | Optoria |
| --- | --- | --- | --- |
| 5 | Einstieg | Hand im Licht von zwei Taschenlampen: Wie viele Schatten, wie dunkel? | real |
| 10 | Erarbeitung | „Kern-, Halb- und Übergangsschatten“: Modell mit sieben Lichtpunkten untersuchen; zwei Lampen einzeln nur im Realversuch vergleichen | Lernwelt |
| 15 | Anwendung | Rätsel „Schatten für die Schnecke“ (Stein schieben, Schnecke im Kernschatten, Blume im Licht), danach „Schatten bis zur Tür“ | Lernwelt |
| 10 | Sicherung | Skizze mit Randstrahlen; Begriffe Kern-, Halb- und Übergangsschatten | Studio |
| 5 | Ausblick | Wo begegnet uns das? (Sonnenfinsternis, nächste Stunde) | – |

**Hefteintrag.** *Kernschatten: Von keiner Lichtquelle erreicht. Halbschatten: Von einem Teil der Lichtquelle erreicht.* **Stolperstein.** „Halbschatten ist ein zweiter, schwächerer Schatten.“

### D5 NT7: Lochkamera (Rechnen mit ähnlichen Dreiecken)

**Lernziele.** Bild der Lochkamera erklären und die Bildgröße mit B/G = b/g berechnen. **Aufgaben.** `camera`, `shadow-design`, `pinhole-size`, Varianten `practice-pinhole-1 … 6`.

| Zeit | Phase | Inhalt | Optoria |
| --- | --- | --- | --- |
| 5 | Einstieg | Lochkamera aus Karton mit Pergamentpapier vorführen: Bild steht auf dem Kopf | real |
| 10 | Erarbeitung | „Lochkamera“: Randstrahlen skizzieren; „Öffnung und Lichtmenge“: großes Loch, unscharfes Bild | Lernwelt |
| 15 | Rechnen | „Bildgröße der Lochkamera“ (Beispiel: G = 12 cm, g = 60 cm, b = 20 cm, B = 4 cm); danach Variante pro Tischpaar mit anderen Zahlen | Lernwelt |
| 10 | Sicherung | Rechenweg an der Tafel; Zusammenhang „je näher, desto größer“ | – |
| 5 | Hausaufgabe | Varianten 4 bis 6 | Lernwelt |

**Hefteintrag.** *Strahlensatz: B : G = b : g. Das Bild ist umgekehrt, seitenvertauscht und wird bei größerem Lochabstand zum Gegenstand kleiner.* **Hinweis.** g ist der Abstand Gegenstand–Loch, b der Abstand Loch–Schirm.

### D6 NT7: Sonnenfinsternis, Mondfinsternis, Mondphasen

**Lernziele.** Finsternisse als Schattenphänomen erklären; Mondphasen davon abgrenzen. **Aufgaben.** `eclipse`, `moon`, `phases`, `puzzle-eclipse`.

| Zeit | Phase | Inhalt | Optoria |
| --- | --- | --- | --- |
| 5 | Einstieg | Frage: Warum hat der Mond Phasen? Antworten **ohne Kommentar** sammeln (oft: Erdschatten) | – |
| 15 | Erarbeitung | „Sonnenfinsternis“, danach „Mondfinsternis abgrenzen“ | Lernwelt |
| 10 | Klärung | „Mondphasen sind keine Finsternisse“; Vergleich mit den gesammelten Antworten | Lernwelt |
| 10 | Anwendung | Rätsel „Eine Sonnenfinsternis machen“ | Lernwelt |
| 5 | Sicherung | Zwei Skizzen im Heft, Merksatz | – |

**Hefteintrag.** *Sonnenfinsternis: Der Mond steht zwischen Sonne und Erde (bei Neumond). Mondfinsternis: Die Erde steht zwischen Sonne und Mond (bei Vollmond). Mondphasen entstehen, weil wir von der Erde aus unterschiedlich viel von der beleuchteten Mondhälfte sehen.* **Sicherheit.** Nie ohne Schutzbrille in die Sonne schauen, auch nicht bei Finsternissen.

### D7 Ph8: Reflexionsgesetz

**Lernziele.** Reflexionsgesetz formulieren und anwenden; Winkel zum Lot messen. **Aufgaben.** `mirror`, `angle30`, `angle70`, `puzzle-laser-target`, `puzzle-around-corner`.

| Zeit | Phase | Inhalt | Optoria |
| --- | --- | --- | --- |
| 5 | Einstieg | Laserpunkt oder Taschenlampe mit Spalt auf Spiegel (real). Vermutung: Wohin geht der Strahl? | real |
| 15 | Erarbeitung | „Reflexion am Spiegel“ und „Reflexionswinkel“: Winkel ablesen, Tabelle füllen (Messwerte), Gitter und Einrasten an | Lernwelt |
| 5 | Sicherung | Gemeinsam das Gesetz formulieren, Lot einzeichnen | Studio |
| 10 | Anwendung | Rätsel „Laser ins Ziel“; „Um zwei Ecken“ für Schnelle | Lernwelt |
| 10 | Vertiefung | „Winkel zur Spiegeloberfläche“: Wo liegt der Fehler? | Lernwelt |

**Hefteintrag.** *Reflexionsgesetz: Einfallswinkel = Reflexionswinkel. Beide werden vom Lot aus gemessen. Einfallender Strahl, Lot und reflektierter Strahl liegen in einer Ebene.* **Hausaufgabe.** Reflexionsgesetz anwenden · 1 bis 3.

### D8 Ph8: Spiegelbild und Spiegelgröße

**Lernziele.** Entstehung des virtuellen Bildes am ebenen Spiegel erklären; Spiegelgröße bestimmen. **Aufgaben.** `mirrorimage`, `puzzle-hide-and-seek`, `puzzle-mirror-height`.

| Zeit | Phase | Inhalt | Optoria |
| --- | --- | --- | --- |
| 5 | Einstieg | Vermutung: Wie groß muss ein Spiegel sein, damit man sich ganz sieht? Abstimmung | – |
| 15 | Erarbeitung | „Virtuelles Spiegelbild“: Verlängerte Strahlen (Ansicht **Verlängert**) treffen sich hinter dem Spiegel | Lernwelt |
| 10 | Rätsel | „Versteckspiel mit Spiegel“: Ort finden, an dem die Sucherin einen weder direkt noch im Spiegel sieht; Umkehrbarkeit des Lichtweges | Lernwelt |
| 10 | Rätsel | „Wie groß muss der Spiegel sein?“ | Lernwelt |
| 5 | Sicherung | *Spiegelhöhe = halbe Körpergröße, unabhängig vom Abstand.* Real nachprüfen mit Klebeband auf einem Wandspiegel | – |

**Stolperstein.** „Das Bild ist hinter dem Spiegel“ als Tatsache. Sprachregel: *Es sieht so aus, als ob das Licht von dort käme.*

### D9 Ph8: Brechung

**Lernziele.** Lichtbrechung beim Übergang Luft–Wasser/Glas beschreiben (zum Lot hin, vom Lot weg). **Aufgaben.** `pencil`, `refraction`, `depth`, `puzzle-fish`.

| Zeit | Phase | Inhalt | Optoria |
| --- | --- | --- | --- |
| 5 | Einstieg | Stift im Wasserglas, Vermutung zum „Knick“ | real |
| 15 | Erarbeitung | „Brechung“: Einfallswinkel verändern, Lot einzeichnen, Je-desto-Aussagen | Lernwelt |
| 10 | Vertiefung | „Scheinbare Tiefe“: Strahlen rückwärts verlängern | Lernwelt |
| 10 | Rätsel | „Den Fisch anleuchten“: auf den wirklichen Fisch zielen | Lernwelt |
| 5 | Sicherung | Merksatz mit Skizze | Studio |

**Hefteintrag.** *Beim Übergang in ein optisch dichteres Medium (zum Beispiel Luft → Wasser) wird das Licht zum Lot hin gebrochen, beim Übergang in ein optisch dünneres Medium vom Lot weg.* **Hinweis.** Keine Sinusformel in Ph8; sie steht unter **Zusatz**.

### D10 Ph8: Bildentstehung an der Sammellinse (Doppelstunde)

**Lernziele.** Bild je nach Gegenstandsweite beschreiben (reell/virtuell, vergrößert/verkleinert, aufrecht/umgekehrt); Konstruktion mit drei Strahlen. **Aufgaben.** `lens`, `image`, `virtual`, `model`, `puzzle-sharp-image`; Studio-Konstruktionen.

| Zeit | Phase | Inhalt | Optoria |
| --- | --- | --- | --- |
| 10 | Einstieg | Kerze und Lupe (oder Taschenlampe) auf Schirm; Vermutung zu Bildgröße und Lage | real |
| 20 | Konstruktion | Studio, Szenen „Sammellinse jenseits 2F, in 2F, zwischen F und 2F“: Gegenstand schieben, jeweils zuerst Vorhersage, dann Konstruktion | Studio |
| 15 | Erarbeitung | „Sammellinse“ und „Bildentstehung“ in der Lernwelt, Messwerttabelle | Lernwelt |
| 15 | Realexperiment | Optische Bank in Gruppen, Bildweite am Schirm messen | real |
| 15 | Abgleich | „Modell und Realexperiment“: Wo weicht die Simulation ab? | Lernwelt |
| 15 | Rätsel/Sicherung | „Ein scharfes Bild der Kerze“ (zwei Linsenstellungen); Tabelle der Bildarten ins Heft (Anhang C) | Lernwelt |

**Hinweis.** Die **Lupe** (g < f) als eigener Abschnitt, mit „Virtuelles Bild“ und der Studio-Szene „Lupe“: Das Bild lässt sich nicht auf dem Schirm auffangen, aber sehen.

### D11 Ph8: Auge und Sehhilfen

**Lernziele.** Auge als optisches System; Kurz- und Weitsichtigkeit und ihre Korrektur. **Aufgaben.** `eye`, `accommodation`, `myopia`, `hyperopia`, `puzzle-myopia`.

| Zeit | Phase | Inhalt | Optoria |
| --- | --- | --- | --- |
| 5 | Einstieg | Wer trägt Brille? Warum? Vermutungen | – |
| 10 | Erarbeitung | „Auge und Netzhaut“, „Akkommodation“ | Lernwelt |
| 15 | Partnerpuzzle | Hälfte der Klasse „Kurzsichtigkeit“, Hälfte „Weitsichtigkeit“, anschließend gegenseitig erklären | Lernwelt |
| 10 | Anwendung | Rätsel „Eine Brille für Kurzsichtige“ (Schnelle: „Eine Brille für Weitsichtige“) | Lernwelt |
| 5 | Sicherung | Tabelle: Fehler – Bild liegt – Linse | – |

**Hefteintrag.** *Kurzsichtig: Das Bild entsteht vor der Netzhaut; Korrektur durch eine Zerstreuungslinse. Weitsichtig: Das Bild läge hinter der Netzhaut; Korrektur durch eine Sammellinse.* **Stolperstein.** Akkommodation ist die Formänderung der Augenlinse, keine Bewegung des Augapfels.

### D12 Ph8: Totalreflexion

**Lernziele.** Bedingungen der Totalreflexion; Anwendung im Lichtleiter. **Aufgaben.** `tir`, `fiber`, `puzzle-prisms`, `bag-underwater`.

| Zeit | Phase | Inhalt | Optoria |
| --- | --- | --- | --- |
| 5 | Einstieg | Laser durch Wasserstrahl oder Plexiglasstab: Licht „folgt der Biegung“ | real |
| 15 | Erarbeitung | „Totalreflexion“: Einfallswinkel vergrößern, beobachten, wann der gebrochene Strahl verschwindet | Lernwelt |
| 10 | Anwendung | „Lichtleiter in der Technik“ | Lernwelt |
| 10 | Rätsel | „Mit Glas über die Mauer“ | Lernwelt |
| 5 | Sicherung | Bedingungen im Heft | – |

**Hefteintrag.** *Totalreflexion tritt auf, wenn Licht aus einem optisch dichteren in ein optisch dünneres Medium läuft und der Einfallswinkel größer ist als der Grenzwinkel.* **Vertiefung (Zusatz).** `critical`.

### D13 Ph12 Biophysik: Linsengleichung am Linse-Schirm-Modell

**Lernziele.** Mit 1/f = 1/g + 1/b rechnen, Vorhersage und Messung vergleichen; Abbildungsmaßstab und Brechkraft. **Aufgaben.** `lens-b`, `lens-m`, `power`, Varianten; zur Modellkritik `eyemodel`, `eye-sources`.

| Zeit | Phase | Inhalt | Optoria |
| --- | --- | --- | --- |
| 5 | Wiederholung | Konstruktion am Studio-Tafelbild (g > 2f) | Studio |
| 15 | Erarbeitung | Linsengleichung herleiten oder als Fachmodell einführen, Beispiel f = 10 cm, g = 15 cm: b = 30 cm | Tafel |
| 15 | Vorhersage und Messung | „Bildweite berechnen“, Schirm bis zum Schnittpunkt verschieben; 10 LE entsprechen 1 cm. Bildweite ablesen und Abweichung besprechen | Lernwelt |
| 10 | Anwendung | „Abbildungsmaßstab“, „Brechkraft einer Linse“ mit je einer Variante pro Paar | Lernwelt |

**Hefteintrag.** *1/f = 1/g + 1/b. Abbildungsmaßstab B/G = b/g. Brechkraft D = 1/f in dpt (Zerstreuungslinse: f < 0).* **Folgestunde (Modellkritik).** „Grenzen des Augenmodells“: drei Grenzen des Linse-Schirm-Modells benennen und mit `eye-sources` Quellen kritisch beurteilen.

---

## Anhang E: Hinweise für Fachschaft und Schul-IT

Dieser Anhang richtet sich an Kolleginnen und Kollegen, die Optoria im Fachbereich einsetzen, und an die Schul-IT. Alle Angaben stammen aus der Entwicklungsdokumentation (`README.md`, `optoria/REQUIREMENTS.md`, `optoria/LICENSE-COMPLIANCE.md`); eine Prüfung im eigenen Schulnetz ersetzen sie nicht.

### E1 Technische Voraussetzungen

| Punkt | Angabe |
| --- | --- |
| Zugriff | Webbrowser mit aktuellem Chromium (Chrome, Edge), WebKit (Safari, iPadOS) oder Firefox. Getestet wird automatisch mit Chromium und WebKit |
| Installation | keine; läuft im Browser. Eine Installation als App ist über den Browser möglich (Webmanifest vorhanden) |
| Adresse | <https://tjrschmidbauer.github.io/optoria/> (Testhosting über GitHub Pages; ein eigener Server ist in der Planung vorgesehen) |
| Netz | Nur Zugriff auf diese eine Adresse (HTTPS). Für Offlinebetrieb einmaliger Download von etwa 13 MB |
| Geräte | iPad (quer/hoch), Desktop, Smartphone; Bedienelemente mindestens 44 × 44 Pixel |
| Rechenleistung | Die Berechnung läuft lokal im Browser; es gibt keine Serverberechnung |

**Firewall und Filter.** Für den Betrieb genügt es, die Adresse `tjrschmidbauer.github.io` freizugeben. Zur Laufzeit werden keine weiteren Hosts angesprochen (keine externen Schriften, Skripte, Bibliotheken oder Statistik). Das ist ein Entwicklungsziel und als Abnahmepunkt (Netzwerkmitschnitt) vorgesehen, aber noch nicht abgenommen.

### E2 Datenschutz im Überblick

- Keine Konten, keine Anmeldung, keine Telemetrie.
- Antworten und Messwerte sind ohne Zustimmung nur bis zum Neuladen im Arbeitsspeicher. Dauerhafte lokale Sicherung kann unter Hilfe und Info aktiviert werden. Frühere Zustimmung ausschließlich zur Projektsicherung schaltet Schülerdaten nicht automatisch frei. Widerruf und Löschen unter **⋯ › Hilfe und Info**.
- Die Aufgabenlösungen der eingebauten Aufgaben sind im Programmcode enthalten. Es gibt keine Lehrerdatei mit privaten Daten im öffentlichen Build.
- Von Schülern erzeugte Dateien (Projekt, CSV, Aufgabendateien) enthalten nur das, was sie selbst eingegeben haben.
- Die Content-Security-Policy erlaubt Skripte nur von der eigenen Herkunft (plus ein gehashtes Inline-Skript und `blob:` für Editor-Worker und Bildexport). Details stehen in `optoria/REQUIREMENTS.md`.

**Empfehlung für die Schule.** Datenschutzbeauftragten die README und diesen Anhang vorlegen; die Einschätzung „keine personenbezogenen Daten werden übertragen“ sollte vor dem Einsatz mit einem eigenen Netzwerkmitschnitt (Browser-Entwicklerwerkzeuge, Reiter Netzwerk) bestätigt werden. Das dauert wenige Minuten und liefert einen eigenen Beleg.

### E3 Offlinebetrieb und Updates

1. Einmal mit Internet öffnen, Offline-Paket laden (Startseite „Für Offline-Nutzung laden“ oder **⋯ › Hilfe und Info › Offline verfügbar machen**).
2. Danach laufen Lernwelt, Labor, Studio und alle Aufgaben ohne Netz.
3. Der Cache gehört zur Adresse (Scope) und wird bei einer neuen Version ersetzt. Bei einer vorhandenen Offlineinstallation wird die neue Version erst nach abgeschlossenem Paketdownload aktiviert. Bei einem Fehler bleibt die alte Version verfügbar. Vor einem Update Dateien sichern und offene Arbeiten abschließen.
4. Vor dem Löschen von Browserdaten Projekte als `.optoria`-Datei sichern.

**Für den Schulrechner mit Profilbereinigung** (Browserdaten werden beim Abmelden gelöscht): Projekte und Messwerte als Datei auf dem Schulserver sichern und das Offline-Paket nach jeder Bereinigung neu laden, oder ein Browserprofil ohne Bereinigung nutzen.

### E4 Verteilung im Kollegium

- **Link oder QR-Code** auf die App oder eine einzelne Aufgabe (`simulator/?de&task=<Kennung>`).
- **Projektdateien** (`.optoria`) und **Aufgabendateien** lassen sich über mebis, ByCS oder den Schulserver teilen.
- **Lizenz.** Optoria steht unter Apache-2.0 und baut auf Ray Optics Simulation auf. Weitergabe und eigene Anpassungen sind erlaubt; die Hinweise zur Herkunft müssen erhalten bleiben (`optoria/LICENSE-COMPLIANCE.md`). Der Hinweis zur Quelle gehört auch auf weitergegebene Bilder, wenn sie fremde Beispielszenen der Galerie zeigen.
- **Schulträgerschaft.** Optoria ist ein privates Entwicklungsprojekt von Tobias Schmidbauer, keine offizielle Schul-Software.

### E5 Rückmeldungen

Fehler und Wünsche bitte direkt an den Entwickler melden (GitHub Issues sind derzeit deaktiviert). Hilfreich sind: Gerät und Browser, Bereich (Lernwelt, Labor, Studio), Aufgabenkennung, was erwartet wurde und was passierte, gegebenenfalls ein Screenshot.

