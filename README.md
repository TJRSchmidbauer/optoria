# Optoria – Optik-Lernwerkstatt

Optoria ist ein Optik-Simulator für den Physikunterricht am bayerischen Gymnasium. Schülerinnen und Schüler bauen Versuche mit Lichtquellen, Spiegeln, Linsen und Prismen auf und sehen sofort, wie das Licht läuft. 108 Aufgaben von Jahrgangsstufe 5 bis 12 führen durch die Themen, jeweils in drei Schritten: vermuten, ausprobieren, auswerten.

Optoria ist eine eigenständige Weiterentwicklung von [Ray Optics Simulation](https://github.com/ricktu288/ray-optics) durch Tobias Schmidbauer, mit KI-gestützter Entwicklung. Kein offizielles Produkt des Originalprojekts.

Entwicklungsstand: Vorschau, noch nicht für den regulären Unterricht freigegeben.

![Aufgabe „Dispersion“: weißes Licht wird im Prisma in Farben zerlegt, rechts die Aufgabe mit den Schritten Vermuten, Versuch, Auswerten](optoria/screenshots/aufgabe.png)

## Was Optoria kann

- **Aufgaben mit Lernweg:** 108 zweisprachige Aufgaben zu Licht und Lichtquellen, Schatten, Sehen, Augenschutz, Reflexion, Brechung, Totalreflexion, Linsen und Auge. Jede Aufgabe lädt ihren Versuch, fragt zuerst nach einer Vermutung und gibt die Musterlösung erst nach einer eigenen Antwort frei.
- **Messwerte:** Tabelle pro Aufgabe mit passenden Spalten, Export als CSV.
- **Lexikon:** Fachbegriffe mit kleinen Strahlengängen.
- **Für Lehrkräfte:** eigene Aufgaben aus dem aktuellen Aufbau erstellen, als Datei weitergeben, Arbeitsblatt drucken, Aufgabenlink und QR-Code teilen.
- **Präsentationsmodus** für Beamer und Tafel.
- **Offline und datensparsam:** läuft als installierbare Web-App ohne Konto, ohne Tracking und ohne Anfragen an fremde Server. Antworten bleiben im Browser des Geräts.
- **Expertenmodus:** schaltet den vollen Funktionsumfang von Ray Optics Simulation frei, etwa Gleichungsflächen, Gradientenglas und Gitter.

## Bedienung auf dem Tablet

Die Oberfläche ist für Fingerbedienung gebaut. Oben liegt eine Kopfleiste mit Aufgabentitel, Rückgängig, Datei und dem Knopf **Aufgaben**. Unten schwebt die Werkzeugleiste mit den neun häufigsten Werkzeugen, rechts die Seitenleiste mit Aufgabe, Messwerten, Ansicht und Lexikon.

| Aufgabensammlung | Alle Werkzeuge |
| --- | --- |
| ![Aufgabensammlung mit Suche, Filtern nach Jahrgangsstufe und Niveau und Aufgabenkarten nach Themen](optoria/screenshots/bibliothek.png) | ![Werkzeugübersicht mit Lichtquellen, Spiegeln, Linsen, Absorbern und Messwerkzeugen](optoria/screenshots/werkzeuge.png) |

Im Hochformat wird die Seitenleiste zu einem Fenster, das von unten hereinkommt. Der Versuch wird automatisch in die freie Fläche darüber eingepasst. Die Oberfläche folgt dem hellen oder dunklen Modus des Geräts.

| Hochformat | Dunkler Modus, Ansicht |
| --- | --- |
| ![Hochformat: Sammellinse bündelt parallele Strahlen, unten die Aufgabe](optoria/screenshots/hochformat.png) | ![Dunkler Modus: Bildentstehung an der Linse, rechts die Ansichtsoptionen](optoria/screenshots/dunkel.png) |

## Lokal starten

```bash
npm ci
npm run build-pages && npm run build-scenes && npm run build-app
npm install --prefix optoria/qr-build --no-audit --no-fund --ignore-scripts qrcode-generator@1.4.4
node optoria/prepare-preview.mjs
```

Danach liegt die fertige App in `dist/`, der Simulator unter `dist/simulator/`. Zum Ausprobieren reicht ein beliebiger statischer Webserver, zum Beispiel `npx http-server dist`. Für die Entwicklung startet `npm start` den Simulator mit automatischem Neuladen.

Tests:

```bash
node --test optoria/regression.test.mjs
npm test
```

Bei jedem Push auf `master` baut GitHub Actions die Vorschau und veröffentlicht sie über GitHub Pages. Die Lehrerbegleithefte mit allen Lösungen entstehen dabei als separater Build-Download und werden nicht öffentlich ausgeliefert.

Weitere Unterlagen in [`optoria/`](optoria/): Anforderungen, Lehrplanbezug der Aufgaben und Hinweise zur Lizenzeinhaltung.

## Lizenz und Herkunft

- Software: Apache-2.0, siehe [LICENSE](LICENSE). Die Copyright- und Lizenzhinweise von Ray Optics Simulation bleiben erhalten. Geänderte Originaldateien tragen einen Änderungshinweis.
- Originalprojekt: https://github.com/ricktu288/ray-optics, Zitation: https://doi.org/10.5281/zenodo.6386611
- Schriften: Space Grotesk, Atkinson Hyperlegible Next und Mono unter der SIL Open Font License 1.1, Lizenztexte in `src/app/optoria/fonts/`.
- QR-Code-Erzeugung: qrcode-generator 1.4.4, MIT-Lizenz.
- Details: [optoria/LICENSE-COMPLIANCE.md](optoria/LICENSE-COMPLIANCE.md)

---

## Upstream: Ray Optics Simulation

Der folgende Abschnitt ist die README des Originalprojekts. Die Links darin führen zum Original, nicht zu Optoria.

![Example figure](https://raw.githubusercontent.com/ricktu288/ray-optics/master/src/img/spherical-lens-and-mirror.jpg)

# Ray Optics Simulation
[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.6386611.svg)](https://doi.org/10.5281/zenodo.6386611)
[![translated](https://hosted.weblate.org/widget/ray-optics-simulation/svg-badge.svg)](https://hosted.weblate.org/engage/ray-optics-simulation/)
[![Deploy website](https://github.com/ricktu288/ray-optics/actions/workflows/deploy.yml/badge.svg)](https://github.com/ricktu288/ray-optics/actions/workflows/deploy.yml)
[![Deploy integrations](https://github.com/ricktu288/ray-optics/actions/workflows/deploy-integrations.yml/badge.svg)](https://github.com/ricktu288/ray-optics/actions/workflows/deploy-integrations.yml)

A web app for creating and simulating 2D geometric optical scenes, with a gallery of (interactive) demos.

## Features
- Simulate various light sources: ray, parallel/divergent beam, and point source
- Simulate reflection in linear or curved mirrors, which can be defined by a custom equation
- Simulate beam splitters and dichroic mirrors
- Simulate refraction in linear or curved interfaces, which can be defined by a custom equation
- Simulate ideal lens/mirror, which obey the lens/mirror equation
- Simulate spherical lens defined by front/back focal distances
- Simulate gradient-index material defined by a custom refractive index function
- Simulate mixture of colors, color filtering, and chromatic dispersion
- Simulate diffraction gratings.
- Simulate custom surfaces with ray interaction defined by custom equations
- View extensions of rays to see if they converge to a virtual image
- View real images, virtual images, and virtual objects directly
- View images that can be observed from some given position
- Distance, angular, energy flow, and momentum flow measurements
- Draw irradiance map and export as CSV data
- Import shapes from SVG files as optical components
- Export as SVG diagram
- Create modularized combinations of optical elements with custom parameters.
- Run with high-performance ray tracing engine based on WebGPU. <sup>Beta</sup>
- Use the simulator as a node module in your own project and integrate with other programming languages.

## Links
- [**Launch the Web App**](https://phydemo.app/ray-optics/simulator/)
- [Gallery](https://phydemo.app/ray-optics/gallery/)
- [Documentation](https://phydemo.app/ray-optics/docs/index.html)
- [About](https://phydemo.app/ray-optics/about)
- [Run Locally](https://github.com/ricktu288/ray-optics/blob/master/run-locally/README.md)

If you use an AI agent to create or edit scenes, write optical modules, or call the simulator from a script, point it to the [AI agent guide](ai-tools/README.md).

## Cite this project

If you use this project in your research, please cite it according to the following instruction depending on the version you are using.

If you are using the [online version](https://phydemo.app/ray-optics/simulator/), please check if you are using any beta features (if some are used, a "Beta" icon is shown in the lower left corner of the web app). If no beta features are used, then please cite [the Zenodo record of the latest release](https://doi.org/10.5281/zenodo.6386611) by following the "Citation" or "Export" panel there. If beta features are used, you may either cite as above but with additional comment on the usage of beta features (as the latest release does not include beta features), or directly cite the GitHub repository with access date.

If you are running the project locally, please follow the Zenodo link of the version you are using in the [Releases](https://github.com/ricktu288/ray-optics/releases) page if you downloaded it there. If you are not using a released version (e.g. downloaded from a previous "latest deployment" link or cloned from the repository), you may either cite the Zenodo record corresponding to the most recent parent release of the version you are using with comment on the usage of beta/modified features (if any), or directly cite the GitHub repository with access date.

## Contributing

Contributions are welcome. For the following types of contributions, no (or little) programming knowledge is required:

- New items in the [gallery](https://phydemo.app/ray-optics/gallery/)
- New translations
- New modules (as in Tools -> Other -> Import Modules)

See [CONTRIBUTING.md](https://github.com/ricktu288/ray-optics/blob/master/CONTRIBUTING.md) for the tutorial. Also see the [roadmap](https://github.com/ricktu288/ray-optics/blob/master/ROADMAP.md) for the planned features to avoid duplicate work or conflicts.

For translations, note that this project uses Weblate. Please visit https://hosted.weblate.org/engage/ray-optics-simulation/ to translate.

[![Translation status](https://hosted.weblate.org/widget/ray-optics-simulation/287x66-grey.png)](https://hosted.weblate.org/engage/ray-optics-simulation/)

To contribute code, you need to have some knowledge of JavaScript and module bundling. The code is written in ES6 and bundled with Webpack. The code structure is documented in the [documentation](https://phydemo.app/ray-optics/docs/index.html). See the following section for installation instructions.

## Installation

> [!NOTE]
> The following instructions are for developers. If you just want to use the web app, you can launch it directly from [here](https://phydemo.app/ray-optics/simulator/).
> If you just want to run the project locally, please see [Run Locally](https://github.com/ricktu288/ray-optics/blob/master/run-locally/README.md).

To run the web app locally for development, you need to have Node.js installed. Then, run the following commands in the terminal:
```bash
git clone https://github.com/ricktu288/ray-optics.git
cd ray-optics
npm install --no-optional
npm run start
```
After that, the simulator web app should be running at `http://localhost:8080/simulator/`. Note however that some links and the "import module" window will not work because the other part of the project is not built.

If you want to build the entire project, including the home pages, gallery, modules, documentation, and the node version of the simulator, you can run the following command:
```bash
npm install
npm run build
```
After that, the entire content for the [https://phydemo.app/ray-optics/](https://phydemo.app/ray-optics/) website will be in the `dist` folder. You can again run `npm run start` to run the simulator locally, and now all the links and the "import module" window should work.

If an error occurs during the installation, some common reasons are:
- The version of Node.js is too old. You can update Node.js to version 18 or later.
- Some system dependencies for node-canvas are missing. You can find the instructions for installing the dependencies in the [node-canvas repository](https://github.com/Automattic/node-canvas).

The full build may takes about half an hour to complete due to the generation of the large numbers of images for the gallery.

## Project structure

- `src` contains the source code for the project.
- `data` contains the data for gallery, modules, and the list of contributors.
- `locales` contains the translations for the project in i18next format, managed by Weblate.
- `scripts` contains the scripts for custom build steps.
- `test` contains the automatic tests for the project.
- `integrations` contains the integration tools for the simulator with other programming languages.
- `dist` (generated at build time) contains the built files for the project (the entire content for the [https://phydemo.app/ray-optics](https://phydemo.app/ray-optics) website).
- `dist-node` (generated at build time) contains the built files for the node module version of the simulator, which is required for the image generation, and can also be used in your own project.
- `dist-integrations` (generated at build time) contains the built files for the integration tools.

See the README.md in each directory for more information.

## Development

For development of the web app, you can just use `npm run start`, and the web app will be automatically reloaded when some code for the simulator is modified. However, to rebuild some other part of this project, you need to run the following commands:
```bash
# build home pages, about pages, gallery, and modules pages (not including scenes and image generation).
npm run build-pages

# build the scenes for the gallery and modules pages.
npm run build-scenes

# build the node module version of the simulator, which is required for the image generation.
npm run build-node

# generate images for the gallery, which may take a long time.
npm run build-images

# build the web app version of simulator (unlike npm run start, this command builds the simulator in production mode)
npm run build-app

# build documentation
npm run build-docs
```
Note that `npm run build` is equivalent to running all the above commands.

## Testing

To run the automatic tests,
```bash
npm run test
```
The tests are run automatically when you commit your changes.

The above command will run the following tests:
```bash
npm run test:propertyUtils
npm run test:sceneObjs
npm run test:scenes
```
the first one is unit tests for `src/core/propertyUtils` (formula parsing, key paths, equation conversion, and parametrization helpers).
the second one tests the user creation, dragging, and changing properties for each scene object in the source code.
the third one runs the scene JSONs in `test/scenes/` with the node module version of the simulator, and compares the output of `CropBox`/`Detector` with the corresponding PNG/CSV files.

If you modify the appearance of some objects or rays, the images in `test/scenes/` may need to be updated. Also if you add new scene tests, the corresponding PNG and CSV files nees to be initialized. In these cases, run the following command to regenerate all the PNG/CSV files after you make sure that all the failing tests are due to the changes you made:
```bash
env WRITE_OUTPUT=true npm run test:scenes
```
Please do not run this command if you are not sure that all the failing tests are due to the changes you made, since after running it, all scene tests will pass vacuously.

Currently there is no automatic end-to-end test for the web app. So please manually check that the UI works as expected if you make any changes.

## Use as a Node Module

The simulator can be used as a node module in your own project and integrated with other programming languages.
The easiest way is to use the built [integration tools](https://github.com/ricktu288/ray-optics/tree/dist-integrations). You don't need to clone this repo and build anything, but you still need to have Node.js installed.

For more advanced usage, the node module version of the simulator is built with the following command:
```bash
npm run build-node
```
After that, you can use the simulator in your own project by importing the module:
```javascript
const { Scene, Simulator, sceneObjs, geometry } = require('path/to/ray-optics/dist-node/rayOptics.js');
```

See the [documentation](https://phydemo.app/ray-optics/docs/index.html) for more information about the API. For a usage example, see the [image generation script](https://github.com/ricktu288/ray-optics/blob/master/scripts/buildImages.mjs).

To build the integration tools by yourself, run the following command:
```bash
npm run build-integrations
```

## License

```
Copyright 2016–2026 The Ray Optics Simulation authors and contributors

Licensed under the Apache License, Version 2.0 (the "License");
you may not use this file except in compliance with the License.
You may obtain a copy of the License at

    http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an "AS IS" BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.
```
