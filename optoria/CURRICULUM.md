# Optoria – Abgleich mit dem LehrplanPLUS

Stand 18.12.2026. Zuordnung der 127 Aufgaben zu den Lernbereichen des LehrplanPLUS Gymnasium Bayern, mit der Reihenfolge, in der die Aufgaben in der App erscheinen. Die Zuordnung ist eine didaktische Einschätzung, keine amtliche Zertifizierung.

## Quellen

- NT 5, Lernbereich 1.2 „Themenbereiche und Konzepte“: https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/5/nt_gym
- NT 7, Lernbereich 1.2 „Optische Phänomene“ (ca. 10 Std.): https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/7/nt_gym
- Physik 8, Lernbereich 2 „Optik“: https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/8/physik
- Ergänzende Informationen Physik 8, Unterrichtskonzept Optik: https://www.lehrplanplus.bayern.de/sixcms/media.php/71/LPP-GY-Ph_82-UK%20Optik.pdf
- Physik 12, grundlegendes Anforderungsniveau mit Schwerpunkt Biophysik, Lernbereich 1 „Das Auge“: https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/12/physik/grundlegend-bio
- Physik 11 und Physik 12 (ohne Biophysik) behandeln Licht als Welle bzw. elektromagnetische Welle. Geometrische Optik kommt dort nicht als eigener Lernbereich vor.

Geprüft wurden die Kompetenzerwartungen und Inhalte am 12.12.2026 anhand der Texte auf lehrplanplus.bayern.de. In der Tabelle unten sind sie verkürzt wiedergegeben. Vor einer Freigabe für den Unterricht den Wortlaut auf den Originalseiten gegenlesen, insbesondere Physik 12, der laut LehrplanPLUS überarbeitet wird.

## Was der Lehrplan festlegt und was daraus folgt

| Lernbereich | Kern laut Lehrplan | Folge für Optoria |
| --- | --- | --- |
| NT5 1.2 | Eigenschaften von Licht ermitteln; Inhalte: Lichtzerlegung, Abbilden mit Linsen (verpflichtend), weitere Anwendungen zur Auswahl | Drei Einstiegsaufgaben ohne Fachbegriffe wie Wellenlänge oder Brechungsindex |
| NT7 1.2 | Sehvorgang und Schattenbereiche mit einfachem Modell erklären und skizzieren; Farben und Schatten experimentell erkunden; Sicherheitsempfehlungen für Straßenverkehr und intensive Lichtquellen. Inhalte: geradlinige Ausbreitung, Kern-, Halb- und Übergangsschatten, Farben durch Absorption und Reflexion, Mondphasen, Mond- und Sonnenfinsternis | Lernweg von der Lichtausbreitung über Sehen, Farben und Schatten zu Mond, Finsternissen und Sicherheit |
| Ph8 2 | Vermutungen zu Spiegelbildern und Brechung; Reflexionsgesetz und Bild am Spiegel; Schülerexperiment zur Sammellinse planen; Sammellinse mit Simulationssoftware analysieren, Brechungsgesetz nur halbquantitativ, reelle und virtuelle Bilder; Totalreflexion in Technik und Medizin; Risiken bei Sammellinsen und Laserpointern. Inhalte zusätzlich: Auge, Fehlsichtigkeit, Zerstreuungslinsen | Keine Linsengleichung und kein Brechungsgesetz mit Sinus. Sprache „optisch dichter/dünner“ statt Brechungsindex |
| Ph12 Biophysik 1 | Linsenauge mit geometrischer Optik beschreiben, quantitative Überlegungen zum scharfen Sehen; Sehschwächen im Linse-Schirm-Modell mit der Linsengleichung vergleichen. Inhalte: Linsengleichung, Abbildungsfehler, Akkommodation, Auflösungsvermögen | Hier und nur hier die Rechenaufgaben zu Linsengleichung, Abbildungsmaßstab und Brechkraft |

Das Brechungsgesetz in der Form n₁ sin α = n₂ sin β und die Berechnung des Grenzwinkels fordert der LehrplanPLUS Gymnasium in keinem Lernbereich. Diese 13 Aufgaben stehen in der App deshalb unter „Zusatz · über den Lehrplan hinaus“ und setzen Trigonometrie voraus.

## Aufbau der Lernwege

In der App erscheinen die Aufgaben nach Lernbereich, innerhalb eines Lernbereichs nach Thema und mit fortlaufender Nummer. Die Reihenfolge folgt drei Regeln:

1. **Erst das Phänomen, dann die Regel.** Der geknickte Stift kommt vor dem Brechungsgesetz, die Lupe vor dem virtuellen Bild.
2. **Erst der Begriff, dann die Übung.** Rechen- und Übungsvarianten stehen hinter der Aufgabe, die den Begriff einführt.
3. **Reihenfolge des Lehrplans.** In Physik 8 also Spiegel, Brechung, Sammellinse, Auge mit Fehlsichtigkeit und Zerstreuungslinse, Totalreflexion. In NT 7 Lichtausbreitung, Sehen, Farben, Schatten, Mond und Finsternisse, Sicherheit. Die Farben folgen direkt auf das Sehen: Wer weiß, dass wir Gegenstände durch zurückgeworfenes Licht sehen, kann fragen, welches Licht ein rotes Papier zurückwirft.

**Rätsel.** Jeder Lernbereich endet mit Rätseln, die dieselben Inhalte als Herausforderung stellen: Die Schülerinnen und Schüler verschieben oder drehen Spiegel, Steine, Filter, Linsen oder sich selbst, bis ein Ziel erreicht ist. Lichtsensoren in der Szene prüfen das Ziel, die App meldet „Rätsel gelöst“. Danach erklären sie, was sie herausgefunden haben, etwa das Reflexionsgesetz oder den Unterschied zwischen Kern- und Halbschatten. Die Rätsel ergänzen den Realversuch und ersetzen ihn nicht.

Die Einordnung bedeutet:
- **Kerninhalt:** deckt eine Kompetenzerwartung oder einen Inhalt des Lernbereichs direkt ab.
- **Unterstützung:** bereitet einen Kerninhalt vor oder vertieft ihn.
- **Erweiterung:** Anwendung über die Mindestanforderung hinaus, etwa optische Geräte.
- **Über den Lehrplan hinaus:** im LehrplanPLUS Gymnasium nicht vorgesehen.

## Lernwege im Einzelnen

Die Tabellen erzeugt `node optoria/curriculum-tables.mjs` aus `src/app/optoria/tasks.js`. Nach Änderungen an den Aufgaben neu erzeugen.

### Natur und Technik 5 · Licht und Farben (NT5 1.2)

| Nr. | Aufgabe | Thema | Niveau | Einordnung | Lehrplanbezug |
| --- | --- | --- | --- | --- | --- |
| 1 | Licht bündeln | Linsen und Abbildung | Grundlagen | Kerninhalt | Inhalt: Abbilden mit Linsen |
| 2 | Ein Bild mit der Linse | Linsen und Abbildung | Grundlagen | Kerninhalt | Inhalt: Abbilden mit Linsen |
| 3 | Licht zerlegen | Farben | Grundlagen | Kerninhalt | Inhalt: Lichtzerlegung |
| 4 | Regenbogen | Farben | Mittel | Erweiterung | Inhalt: Lichtzerlegung |
| 5 | Rätsel: Das Brennglas | Linsen und Abbildung | Grundlagen | Kerninhalt | Inhalt: Abbilden mit Linsen |

### Natur und Technik 7 · Optische Phänomene (NT7 1.2)

| Nr. | Aufgabe | Thema | Niveau | Einordnung | Lehrplanbezug |
| --- | --- | --- | --- | --- | --- |
| 1 | Geradlinige Lichtausbreitung | Licht und Lichtquellen | Grundlagen | Kerninhalt | Inhalt: geradlinige Ausbreitung des Lichts |
| 2 | Lichtquelle oder beleuchteter Körper | Licht und Lichtquellen | Grundlagen | Kerninhalt | KE: Sehvorgang mit einfachem Modell der Lichtausbreitung erklären |
| 3 | Sehen und Lichtweg | Sehen | Grundlagen | Kerninhalt | KE: Sehvorgang mit einfachem Modell der Lichtausbreitung erklären |
| 4 | Raue Oberflächen | Sehen | Mittel | Kerninhalt | KE: Sehvorgang mit einfachem Modell der Lichtausbreitung erklären |
| 5 | Warum ist rotes Papier rot? | Farben | Grundlagen | Kerninhalt | Inhalt: Farben durch Absorption und Reflexion; Kompetenzerwartung: Farben erkunden |
| 6 | Rotes Papier im grünen Licht | Farben | Mittel | Kerninhalt | Inhalt: Farben durch Absorption und Reflexion; Kompetenzerwartung: Farben erkunden |
| 7 | Kern-, Halb- und Übergangsschatten | Schatten | Grundlagen | Kerninhalt | KE: Entstehung von Schattenbereichen erklären und skizzieren; Inhalt: Kern-, Halb- und Übergangsschatten |
| 8 | Lochkamera | Schatten | Mittel | Erweiterung | KE: Phänomene zu Schatten experimentell erkunden, Vermutungen formulieren (Anwendung geradlinige Ausbreitung) |
| 9 | Öffnung und Lichtmenge | Schatten | Mittel | Erweiterung | KE: Phänomene zu Schatten experimentell erkunden, Vermutungen formulieren (Anwendung geradlinige Ausbreitung) |
| 10 | Bildgröße der Lochkamera | Schatten | Vertiefung | Erweiterung | KE: Phänomene zu Schatten experimentell erkunden, Vermutungen formulieren (Anwendung geradlinige Ausbreitung) |
| 11 | Lochkamera: Bildgröße · 1 | Schatten | Vertiefung | Erweiterung | KE: Phänomene zu Schatten experimentell erkunden, Vermutungen formulieren (Anwendung geradlinige Ausbreitung) |
| 12 | Lochkamera: Bildgröße · 2 | Schatten | Vertiefung | Erweiterung | KE: Phänomene zu Schatten experimentell erkunden, Vermutungen formulieren (Anwendung geradlinige Ausbreitung) |
| 13 | Lochkamera: Bildgröße · 3 | Schatten | Vertiefung | Erweiterung | KE: Phänomene zu Schatten experimentell erkunden, Vermutungen formulieren (Anwendung geradlinige Ausbreitung) |
| 14 | Lochkamera: Bildgröße · 4 | Schatten | Vertiefung | Erweiterung | KE: Phänomene zu Schatten experimentell erkunden, Vermutungen formulieren (Anwendung geradlinige Ausbreitung) |
| 15 | Lochkamera: Bildgröße · 5 | Schatten | Vertiefung | Erweiterung | KE: Phänomene zu Schatten experimentell erkunden, Vermutungen formulieren (Anwendung geradlinige Ausbreitung) |
| 16 | Lochkamera: Bildgröße · 6 | Schatten | Vertiefung | Erweiterung | KE: Phänomene zu Schatten experimentell erkunden, Vermutungen formulieren (Anwendung geradlinige Ausbreitung) |
| 17 | Sonnenfinsternis | Mond und Finsternisse | Grundlagen | Kerninhalt | Inhalt: Mondphasen, Mond- und Sonnenfinsternis |
| 18 | Mondfinsternis abgrenzen | Mond und Finsternisse | Mittel | Kerninhalt | Inhalt: Mondphasen, Mond- und Sonnenfinsternis |
| 19 | Mondphasen sind keine Finsternisse | Mond und Finsternisse | Mittel | Kerninhalt | Inhalt: Mondphasen, Mond- und Sonnenfinsternis |
| 20 | Reflektoren im Straßenverkehr | Sicherheit | Grundlagen | Kerninhalt | KE: physikalische Aspekte in Sicherheitsempfehlungen (Straßenverkehr, intensive Lichtquellen) |
| 21 | Sicher mit Lichtquellen | Sicherheit | Grundlagen | Kerninhalt | KE: physikalische Aspekte in Sicherheitsempfehlungen (Straßenverkehr, intensive Lichtquellen) |
| 22 | Rätsel: Durch drei Löcher | Licht und Lichtquellen | Grundlagen | Kerninhalt | Inhalt: geradlinige Ausbreitung des Lichts |
| 23 | Rätsel: Schatten für die Schnecke | Schatten | Grundlagen | Kerninhalt | KE: Entstehung von Schattenbereichen erklären und skizzieren; Inhalt: Kern-, Halb- und Übergangsschatten |
| 24 | Rätsel: Schatten bis zur Tür | Schatten | Mittel | Kerninhalt | KE: Entstehung von Schattenbereichen erklären und skizzieren; Inhalt: Kern-, Halb- und Übergangsschatten |
| 25 | Rätsel: Eine Sonnenfinsternis machen | Mond und Finsternisse | Mittel | Kerninhalt | Inhalt: Mondphasen, Mond- und Sonnenfinsternis |
| 26 | Rätsel: Die Farb-Alarmanlage | Farben | Mittel | Kerninhalt | Inhalt: Farben durch Absorption und Reflexion; Kompetenzerwartung: Farben erkunden |

### Physik 8 · Optik (Ph8 2)

| Nr. | Aufgabe | Thema | Niveau | Einordnung | Lehrplanbezug |
| --- | --- | --- | --- | --- | --- |
| 1 | Reflexion am Spiegel | Reflexion | Grundlagen | Kerninhalt | KE: Bildentstehung am Spiegel mit Modell der Lichtausbreitung und Reflexionsgesetz erklären |
| 2 | Reflexionswinkel | Reflexion | Grundlagen | Kerninhalt | KE: Bildentstehung am Spiegel mit Modell der Lichtausbreitung und Reflexionsgesetz erklären |
| 3 | Winkel zur Spiegeloberfläche | Reflexion | Mittel | Kerninhalt | KE: Bildentstehung am Spiegel mit Modell der Lichtausbreitung und Reflexionsgesetz erklären |
| 4 | Virtuelles Spiegelbild | Reflexion | Mittel | Kerninhalt | KE: Bildentstehung am Spiegel mit Modell der Lichtausbreitung und Reflexionsgesetz erklären |
| 5 | Reflexionsgesetz anwenden · 1 | Reflexion | Mittel | Kerninhalt | KE: Bildentstehung am Spiegel mit Modell der Lichtausbreitung und Reflexionsgesetz erklären |
| 6 | Reflexionsgesetz anwenden · 2 | Reflexion | Mittel | Kerninhalt | KE: Bildentstehung am Spiegel mit Modell der Lichtausbreitung und Reflexionsgesetz erklären |
| 7 | Reflexionsgesetz anwenden · 3 | Reflexion | Mittel | Kerninhalt | KE: Bildentstehung am Spiegel mit Modell der Lichtausbreitung und Reflexionsgesetz erklären |
| 8 | Reflexionsgesetz anwenden · 4 | Reflexion | Mittel | Kerninhalt | KE: Bildentstehung am Spiegel mit Modell der Lichtausbreitung und Reflexionsgesetz erklären |
| 9 | Reflexionsgesetz anwenden · 5 | Reflexion | Mittel | Kerninhalt | KE: Bildentstehung am Spiegel mit Modell der Lichtausbreitung und Reflexionsgesetz erklären |
| 10 | Winkel zur Oberfläche · 1 | Reflexion | Mittel | Kerninhalt | KE: Bildentstehung am Spiegel mit Modell der Lichtausbreitung und Reflexionsgesetz erklären |
| 11 | Winkel zur Oberfläche · 2 | Reflexion | Mittel | Kerninhalt | KE: Bildentstehung am Spiegel mit Modell der Lichtausbreitung und Reflexionsgesetz erklären |
| 12 | Winkel zur Oberfläche · 3 | Reflexion | Mittel | Kerninhalt | KE: Bildentstehung am Spiegel mit Modell der Lichtausbreitung und Reflexionsgesetz erklären |
| 13 | Winkel zur Oberfläche · 4 | Reflexion | Mittel | Kerninhalt | KE: Bildentstehung am Spiegel mit Modell der Lichtausbreitung und Reflexionsgesetz erklären |
| 14 | Winkel zur Oberfläche · 5 | Reflexion | Mittel | Kerninhalt | KE: Bildentstehung am Spiegel mit Modell der Lichtausbreitung und Reflexionsgesetz erklären |
| 15 | Zwei Spiegel | Reflexion | Mittel | Erweiterung | KE: Reflexionsgesetz anwenden (Erweiterung: Spiegelsysteme) |
| 16 | Mehrfachreflexion | Reflexion | Vertiefung | Erweiterung | KE: Reflexionsgesetz anwenden (Erweiterung: Spiegelsysteme) |
| 17 | Geknickter Stift | Brechung | Grundlagen | Kerninhalt | KE: Vermutungen und Erklärungsansätze zu optischen Phänomenen (Spiegelbilder, Brechung) |
| 18 | Brechung | Brechung | Grundlagen | Kerninhalt | KE: halbquantitative Aussagen zum Brechungsgesetz |
| 19 | Scheinbare Tiefe | Brechung | Mittel | Kerninhalt | KE: Vermutungen und Erklärungsansätze zu optischen Phänomenen (Spiegelbilder, Brechung) |
| 20 | Prisma | Brechung | Mittel | Erweiterung | KE: halbquantitative Aussagen zum Brechungsgesetz (Erweiterung: Prisma) |
| 21 | Strahl ablenken | Brechung | Mittel | Erweiterung | KE: halbquantitative Aussagen zum Brechungsgesetz (Erweiterung: Prisma) |
| 22 | Sammellinse | Linsen und Abbildung | Grundlagen | Kerninhalt | KE: Lichtausbreitung an der Sammellinse mit Simulationssoftware analysieren; reelle und virtuelle Bilder |
| 23 | Bildentstehung | Linsen und Abbildung | Mittel | Kerninhalt | KE: Lichtausbreitung an der Sammellinse mit Simulationssoftware analysieren; reelle und virtuelle Bilder |
| 24 | Lupe verstehen | Linsen und Abbildung | Mittel | Kerninhalt | KE: Lichtausbreitung an der Sammellinse mit Simulationssoftware analysieren; reelle und virtuelle Bilder |
| 25 | Virtuelles Bild | Linsen und Abbildung | Mittel | Kerninhalt | KE: Lichtausbreitung an der Sammellinse mit Simulationssoftware analysieren; reelle und virtuelle Bilder |
| 26 | Versuchsplanung zur Bildweite | Linsen und Abbildung | Vertiefung | Kerninhalt | KE: Schülerexperiment zur Abbildung mit Sammellinse planen und dokumentieren, halbquantitative Je-desto-Aussagen |
| 27 | Modell und Realexperiment | Linsen und Abbildung | Mittel | Kerninhalt | KE: Lichtausbreitung an der Sammellinse mit Simulationssoftware analysieren; reelle und virtuelle Bilder |
| 28 | Gefahren einer Sammellinse | Linsen und Abbildung | Grundlagen | Kerninhalt | KE: Risiken beim Umgang mit Sammellinsen benennen, Sicherheitshinweise reflektieren |
| 29 | Sicher mit Lasern | Sicherheit | Grundlagen | Kerninhalt | KE: Risiken intensiver Lichtquellen und optischer Geräte benennen und Sicherheitshinweise reflektieren |
| 30 | Kamera und Schärfe | Linsen und Abbildung | Mittel | Erweiterung | KE: reelle und virtuelle Bilder bei Sammellinsen (Erweiterung: optische Geräte) |
| 31 | Mikroskop: Zwischenbild | Linsen und Abbildung | Vertiefung | Erweiterung | KE: reelle und virtuelle Bilder bei Sammellinsen (Erweiterung: optische Geräte) |
| 32 | Kepler-Fernrohr | Linsen und Abbildung | Vertiefung | Erweiterung | KE: reelle und virtuelle Bilder bei Sammellinsen (Erweiterung: optische Geräte) |
| 33 | Auge und Netzhaut | Auge und Sehhilfen | Grundlagen | Kerninhalt | Inhalt: Auge, Fehlsichtigkeit, Zerstreuungslinsen |
| 34 | Akkommodation | Auge und Sehhilfen | Mittel | Unterstützung | Inhalt: Auge, Fehlsichtigkeit, Zerstreuungslinsen |
| 35 | Zerstreuungslinse | Auge und Sehhilfen | Mittel | Kerninhalt | Inhalt: Auge, Fehlsichtigkeit, Zerstreuungslinsen |
| 36 | Sammel- und Zerstreuungslinse vergleichen | Auge und Sehhilfen | Mittel | Kerninhalt | Inhalt: Auge, Fehlsichtigkeit, Zerstreuungslinsen |
| 37 | Kurzsichtigkeit | Auge und Sehhilfen | Mittel | Kerninhalt | Inhalt: Auge, Fehlsichtigkeit, Zerstreuungslinsen |
| 38 | Weitsichtigkeit | Auge und Sehhilfen | Mittel | Kerninhalt | Inhalt: Auge, Fehlsichtigkeit, Zerstreuungslinsen |
| 39 | Totalreflexion | Totalreflexion | Grundlagen | Kerninhalt | KE: technische Anwendungen der Totalreflexion beschreiben (Medizin, Nachrichtentechnik); Inhalt: Lichtleiter |
| 40 | Die verschwindende Katze | Totalreflexion | Mittel | Erweiterung | KE: Vermutungen und Erklärungsansätze zu optischen Phänomenen; Inhalt: Totalreflexion (Alltagsphänomen) |
| 41 | Lichtleiter in der Technik | Totalreflexion | Mittel | Kerninhalt | KE: technische Anwendungen der Totalreflexion beschreiben (Medizin, Nachrichtentechnik); Inhalt: Lichtleiter |
| 42 | Rätsel: Laser ins Ziel | Reflexion | Grundlagen | Kerninhalt | KE: Bildentstehung am Spiegel mit Modell der Lichtausbreitung und Reflexionsgesetz erklären |
| 43 | Rätsel: Um zwei Ecken | Reflexion | Mittel | Kerninhalt | KE: Bildentstehung am Spiegel mit Modell der Lichtausbreitung und Reflexionsgesetz erklären |
| 44 | Rätsel: Versteckspiel mit Spiegel | Reflexion | Mittel | Kerninhalt | KE: Bildentstehung am Spiegel mit Modell der Lichtausbreitung und Reflexionsgesetz erklären |
| 45 | Rätsel: Wie groß muss der Spiegel sein? | Reflexion | Vertiefung | Erweiterung | KE: Bildentstehung am Spiegel mit Modell der Lichtausbreitung und Reflexionsgesetz erklären |
| 46 | Rätsel: Den Fisch anleuchten | Brechung | Grundlagen | Kerninhalt | KE: Vermutungen und Erklärungsansätze zu optischen Phänomenen (Spiegelbilder, Brechung) |
| 47 | Rätsel: Mit Glas über die Mauer | Totalreflexion | Mittel | Kerninhalt | KE: technische Anwendungen der Totalreflexion beschreiben (Medizin, Nachrichtentechnik); Inhalt: Lichtleiter |
| 48 | Rätsel: Ein scharfes Bild der Kerze | Linsen und Abbildung | Mittel | Kerninhalt | KE: Lichtausbreitung an der Sammellinse mit Simulationssoftware analysieren; reelle und virtuelle Bilder |
| 49 | Rätsel: Eine Brille für Kurzsichtige | Auge und Sehhilfen | Mittel | Kerninhalt | Inhalt: Auge, Fehlsichtigkeit, Zerstreuungslinsen |

### Physik 12 · Biophysik: Das Auge (Ph12 Biophysik 1)

| Nr. | Aufgabe | Thema | Niveau | Einordnung | Lehrplanbezug |
| --- | --- | --- | --- | --- | --- |
| 1 | Bildweite berechnen | Linsen und Abbildung | Mittel | Kerninhalt | KE: quantitative Überlegungen zum scharfen Sehen; Inhalt: Linsengleichung |
| 2 | Bildweite · 1 | Linsen und Abbildung | Vertiefung | Kerninhalt | KE: quantitative Überlegungen zum scharfen Sehen; Inhalt: Linsengleichung |
| 3 | Bildweite · 2 | Linsen und Abbildung | Vertiefung | Kerninhalt | KE: quantitative Überlegungen zum scharfen Sehen; Inhalt: Linsengleichung |
| 4 | Bildweite · 3 | Linsen und Abbildung | Vertiefung | Kerninhalt | KE: quantitative Überlegungen zum scharfen Sehen; Inhalt: Linsengleichung |
| 5 | Bildweite · 4 | Linsen und Abbildung | Vertiefung | Kerninhalt | KE: quantitative Überlegungen zum scharfen Sehen; Inhalt: Linsengleichung |
| 6 | Bildweite · 5 | Linsen und Abbildung | Vertiefung | Kerninhalt | KE: quantitative Überlegungen zum scharfen Sehen; Inhalt: Linsengleichung |
| 7 | Bildweite · 6 | Linsen und Abbildung | Vertiefung | Kerninhalt | KE: quantitative Überlegungen zum scharfen Sehen; Inhalt: Linsengleichung |
| 8 | Bildweite · 7 | Linsen und Abbildung | Vertiefung | Kerninhalt | KE: quantitative Überlegungen zum scharfen Sehen; Inhalt: Linsengleichung |
| 9 | Bildweite · 8 | Linsen und Abbildung | Vertiefung | Kerninhalt | KE: quantitative Überlegungen zum scharfen Sehen; Inhalt: Linsengleichung |
| 10 | Brennweite bestimmen · 1 | Linsen und Abbildung | Vertiefung | Kerninhalt | KE: quantitative Überlegungen zum scharfen Sehen; Inhalt: Linsengleichung |
| 11 | Brennweite bestimmen · 2 | Linsen und Abbildung | Vertiefung | Kerninhalt | KE: quantitative Überlegungen zum scharfen Sehen; Inhalt: Linsengleichung |
| 12 | Brennweite bestimmen · 3 | Linsen und Abbildung | Vertiefung | Kerninhalt | KE: quantitative Überlegungen zum scharfen Sehen; Inhalt: Linsengleichung |
| 13 | Brennweite bestimmen · 4 | Linsen und Abbildung | Vertiefung | Kerninhalt | KE: quantitative Überlegungen zum scharfen Sehen; Inhalt: Linsengleichung |
| 14 | Brennweite bestimmen · 5 | Linsen und Abbildung | Vertiefung | Kerninhalt | KE: quantitative Überlegungen zum scharfen Sehen; Inhalt: Linsengleichung |
| 15 | Brennweite bestimmen · 6 | Linsen und Abbildung | Vertiefung | Kerninhalt | KE: quantitative Überlegungen zum scharfen Sehen; Inhalt: Linsengleichung |
| 16 | Abbildungsmaßstab | Linsen und Abbildung | Mittel | Kerninhalt | KE: quantitative Überlegungen zum scharfen Sehen; Inhalt: Linsengleichung |
| 17 | Abbildungsmaßstab · 1 | Linsen und Abbildung | Vertiefung | Kerninhalt | KE: quantitative Überlegungen zum scharfen Sehen; Inhalt: Linsengleichung |
| 18 | Abbildungsmaßstab · 2 | Linsen und Abbildung | Vertiefung | Kerninhalt | KE: quantitative Überlegungen zum scharfen Sehen; Inhalt: Linsengleichung |
| 19 | Abbildungsmaßstab · 3 | Linsen und Abbildung | Vertiefung | Kerninhalt | KE: quantitative Überlegungen zum scharfen Sehen; Inhalt: Linsengleichung |
| 20 | Abbildungsmaßstab · 4 | Linsen und Abbildung | Vertiefung | Kerninhalt | KE: quantitative Überlegungen zum scharfen Sehen; Inhalt: Linsengleichung |
| 21 | Abbildungsmaßstab · 5 | Linsen und Abbildung | Vertiefung | Kerninhalt | KE: quantitative Überlegungen zum scharfen Sehen; Inhalt: Linsengleichung |
| 22 | Abbildungsmaßstab · 6 | Linsen und Abbildung | Vertiefung | Kerninhalt | KE: quantitative Überlegungen zum scharfen Sehen; Inhalt: Linsengleichung |
| 23 | Farbfehler | Linsen und Abbildung | Vertiefung | Kerninhalt | Inhalt: Abbildungsfehler |
| 24 | Sphärische Aberration | Linsen und Abbildung | Vertiefung | Kerninhalt | Inhalt: Abbildungsfehler |
| 25 | Brechkraft einer Linse | Auge und Sehhilfen | Mittel | Kerninhalt | KE: Sehschwächen im Linse-Schirm-Modell, Vergleich mit Vorhersagen der Linsengleichung |
| 26 | Brechkraft · 1 | Auge und Sehhilfen | Vertiefung | Kerninhalt | KE: Sehschwächen im Linse-Schirm-Modell, Vergleich mit Vorhersagen der Linsengleichung |
| 27 | Brechkraft · 2 | Auge und Sehhilfen | Vertiefung | Kerninhalt | KE: Sehschwächen im Linse-Schirm-Modell, Vergleich mit Vorhersagen der Linsengleichung |
| 28 | Brechkraft · 3 | Auge und Sehhilfen | Vertiefung | Kerninhalt | KE: Sehschwächen im Linse-Schirm-Modell, Vergleich mit Vorhersagen der Linsengleichung |
| 29 | Brechkraft · 4 | Auge und Sehhilfen | Vertiefung | Kerninhalt | KE: Sehschwächen im Linse-Schirm-Modell, Vergleich mit Vorhersagen der Linsengleichung |
| 30 | Brechkraft · 5 | Auge und Sehhilfen | Vertiefung | Kerninhalt | KE: Sehschwächen im Linse-Schirm-Modell, Vergleich mit Vorhersagen der Linsengleichung |
| 31 | Brechkraft · 6 | Auge und Sehhilfen | Vertiefung | Kerninhalt | KE: Sehschwächen im Linse-Schirm-Modell, Vergleich mit Vorhersagen der Linsengleichung |
| 32 | Grenzen des Augenmodells | Auge und Sehhilfen | Vertiefung | Kerninhalt | KE: Linsenauge mit Modell der geometrischen Optik beschreiben; Grenzen der Sehleistung (Auflösungsvermögen) |
| 33 | Augenmodell kritisch beurteilen | Auge und Sehhilfen | Vertiefung | Unterstützung | KE: Linsenauge mit Modell der geometrischen Optik beschreiben; Grenzen der Sehleistung (Auflösungsvermögen) |
| 34 | Rätsel: Eine Brille für Weitsichtige | Auge und Sehhilfen | Mittel | Kerninhalt | KE: Sehschwächen im Linse-Schirm-Modell, Vergleich mit Vorhersagen der Linsengleichung |

### Zusatz · über den Lehrplan hinaus

| Nr. | Aufgabe | Thema | Niveau | Einordnung | Lehrplanbezug |
| --- | --- | --- | --- | --- | --- |
| 1 | Brechungswinkel berechnen | Brechung | Vertiefung | Über den Lehrplan hinaus | Über den Lehrplan hinaus: Brechungsgesetz mit Sinus ist im LehrplanPLUS Gymnasium nicht gefordert (Ph8 nur halbquantitativ); setzt Trigonometrie voraus |
| 2 | Brechungswinkel · 1 | Brechung | Vertiefung | Über den Lehrplan hinaus | Über den Lehrplan hinaus: Brechungsgesetz mit Sinus ist im LehrplanPLUS Gymnasium nicht gefordert (Ph8 nur halbquantitativ); setzt Trigonometrie voraus |
| 3 | Brechungswinkel · 2 | Brechung | Vertiefung | Über den Lehrplan hinaus | Über den Lehrplan hinaus: Brechungsgesetz mit Sinus ist im LehrplanPLUS Gymnasium nicht gefordert (Ph8 nur halbquantitativ); setzt Trigonometrie voraus |
| 4 | Brechungswinkel · 3 | Brechung | Vertiefung | Über den Lehrplan hinaus | Über den Lehrplan hinaus: Brechungsgesetz mit Sinus ist im LehrplanPLUS Gymnasium nicht gefordert (Ph8 nur halbquantitativ); setzt Trigonometrie voraus |
| 5 | Brechungswinkel · 4 | Brechung | Vertiefung | Über den Lehrplan hinaus | Über den Lehrplan hinaus: Brechungsgesetz mit Sinus ist im LehrplanPLUS Gymnasium nicht gefordert (Ph8 nur halbquantitativ); setzt Trigonometrie voraus |
| 6 | Brechungswinkel · 5 | Brechung | Vertiefung | Über den Lehrplan hinaus | Über den Lehrplan hinaus: Brechungsgesetz mit Sinus ist im LehrplanPLUS Gymnasium nicht gefordert (Ph8 nur halbquantitativ); setzt Trigonometrie voraus |
| 7 | Brechungswinkel · 6 | Brechung | Vertiefung | Über den Lehrplan hinaus | Über den Lehrplan hinaus: Brechungsgesetz mit Sinus ist im LehrplanPLUS Gymnasium nicht gefordert (Ph8 nur halbquantitativ); setzt Trigonometrie voraus |
| 8 | Grenzwinkel berechnen | Totalreflexion | Vertiefung | Über den Lehrplan hinaus | Über den Lehrplan hinaus: Brechungsgesetz mit Sinus ist im LehrplanPLUS Gymnasium nicht gefordert (Ph8 nur halbquantitativ); setzt Trigonometrie voraus |
| 9 | Grenzwinkel · 1 | Totalreflexion | Vertiefung | Über den Lehrplan hinaus | Über den Lehrplan hinaus: Brechungsgesetz mit Sinus ist im LehrplanPLUS Gymnasium nicht gefordert (Ph8 nur halbquantitativ); setzt Trigonometrie voraus |
| 10 | Grenzwinkel · 2 | Totalreflexion | Vertiefung | Über den Lehrplan hinaus | Über den Lehrplan hinaus: Brechungsgesetz mit Sinus ist im LehrplanPLUS Gymnasium nicht gefordert (Ph8 nur halbquantitativ); setzt Trigonometrie voraus |
| 11 | Grenzwinkel · 3 | Totalreflexion | Vertiefung | Über den Lehrplan hinaus | Über den Lehrplan hinaus: Brechungsgesetz mit Sinus ist im LehrplanPLUS Gymnasium nicht gefordert (Ph8 nur halbquantitativ); setzt Trigonometrie voraus |
| 12 | Grenzwinkel · 4 | Totalreflexion | Vertiefung | Über den Lehrplan hinaus | Über den Lehrplan hinaus: Brechungsgesetz mit Sinus ist im LehrplanPLUS Gymnasium nicht gefordert (Ph8 nur halbquantitativ); setzt Trigonometrie voraus |
| 13 | Grenzwinkel · 5 | Totalreflexion | Vertiefung | Über den Lehrplan hinaus | Über den Lehrplan hinaus: Brechungsgesetz mit Sinus ist im LehrplanPLUS Gymnasium nicht gefordert (Ph8 nur halbquantitativ); setzt Trigonometrie voraus |

## Abdeckung, Lücken und Grenzen

- **NT7, Farben durch Absorption und Reflexion:** Seit der eigenen Szene „Farben durch Absorption und Reflexion“ (`optoria/scenes/`) abgedeckt. Die Szene ist ein Modell: Papier wirft Licht in der Simulation gerichtet zurück, in Wirklichkeit streut es. Ein Realexperiment mit Farbfiltern bleibt sinnvoll.
- **NT7, Übergangsschatten:** in der überarbeiteten Aufgabe „Kern-, Halb- und Übergangsschatten“ mit einer ausgedehnten Modelllichtquelle (sieben diskrete Quellpunkte) behandelt; Realexperiment und Unterrichtsabnahme stehen an.
- **NT7, digitale Fotos als Dokumentation:** liegt beim Realexperiment, nicht in der Simulation.
- **Ph8, Schülerexperiment zur Sammellinse:** Die Simulation unterstützt die Planung („Versuchsplanung zur Bildweite“), ersetzt das Experiment aber nicht.
- **Ph8, Laserpointer:** eigene modellbasierte Aufgabe „Sicher mit Lasern“ vorhanden; Sicherheitsprüfung konkreter Realversuche bleibt Aufgabe der Lehrkraft.
- **Ph12 Biophysik, Auflösungsvermögen und Farbsehen:** Beugung und additive Farbmischung lassen sich mit dem Strahlenmodell nicht darstellen. Die Aufgabe „Grenzen des Augenmodells“ benennt diese Grenze.

Die Simulation ergänzt Schülerexperimente, sie ersetzt sie nicht. Alle Aufgaben vor dem Unterrichtseinsatz mit den tatsächlichen Szenen prüfen. Die App ruft keine Lehrplanseiten ab.
