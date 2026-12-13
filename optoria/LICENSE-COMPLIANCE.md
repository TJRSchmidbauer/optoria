# License compliance

Stand: 2026-12-12. This is a working checklist by the maintainer, not legal advice. Open questions are listed at the end.

Optoria is an independent adaptation of Ray Optics Simulation (https://github.com/ricktu288/ray-optics) by Yi-Ting Tu and contributors, maintained by Tobias Schmidbauer with AI assistance. Cite upstream: https://doi.org/10.5281/zenodo.6386611. Optoria is not an official product of the original project and is not endorsed by it.

## Apache License 2.0, section 4

| Requirement | Status |
| --- | --- |
| 4(a) Give recipients a copy of the license | Root `LICENSE` is byte-identical to upstream (checked against branch `original`). The build publishes it as `dist/LICENSE.txt` (text/plain, displayed in the browser; the bare `dist/LICENSE` that webpack copies is removed because GitHub Pages serves it as a download); the Info panel and the landing page link to it. |
| 4(b) Modified files carry a prominent notice | Every changed upstream file (not `optoria/`, not new Optoria files) starts with `Modified for Optoria by Tobias Schmidbauer`. `node optoria/check-modification-notices.mjs` lists missing ones against `origin/original`; run it before each release. Files without comment syntax are listed below. |
| 4(c) Keep copyright, patent, trademark and attribution notices | Upstream headers (`Copyright ... The Ray Optics Simulation authors and contributors`, license block) are untouched. `README.upstream.md` keeps the original README; `data/contributors.json` and the gallery credits are kept. |
| 4(d) NOTICE file | Upstream has no NOTICE file (`git show original:NOTICE` fails, checked 2026-12-12), so none is shipped. Re-check on every upstream merge. |

Changed upstream files without comment syntax (notice given here):

- `package.json`: name, displayName, description, contributors changed.
- `package-lock.json`: package name changed.
- `src/app/manifest/manifest.json`: name, icons and colours replaced.
- `locales/de/main.json`, `locales/de/simulator.json`, `locales/de/modules.json`, `locales/de/gallery.json`: missing German translations added for Optoria.

## Name and attribution (section 6)

"Ray Optics Simulation" appears only to say where Optoria comes from (README, Info panel, this file). It is not used as product name. `package.json`: `name` and `displayName` are "optoria" and "Optoria"; `author` keeps the original author ("Yi-Ting Tu (original Ray Optics Simulation)"), Optoria's maintainer is listed under `contributors`; the description states that this is a modified version and not an official product. No text implies endorsement by upstream.

## Third-party components in the delivered files

| Component | License | Where the text is delivered |
| --- | --- | --- |
| All packages in the JavaScript bundle and the unbundled copies (jQuery, bootstrap 3 and 5, MathJax, MathQuill, Vue, mathjs, ace, i18next and others, 36 in the current build) | MIT, ISC, BSD-3-Clause, Apache-2.0, MPL-2.0 | `dist/OPTORIA-THIRD-PARTY-LICENSES.txt`, written by `optoria/third-party-licenses.mjs` from the source maps of the production build; webpack additionally writes `simulator/main.js.LICENSE.txt` (banner comments only). |
| Space Grotesk, Atkinson Hyperlegible Next and Mono | SIL OFL 1.1 | `dist/thirdparty/optoria/fonts-OFL.txt` and the `OFL-*.txt` files next to the fonts |
| qrcode-generator 1.4.4 | MIT | `dist/thirdparty/optoria/qrcode-LICENSE.txt`, `dist/QR-LICENSE.txt` |

Build order: `npm run build-app`, then `node optoria/third-party-licenses.mjs`, then `node optoria/prepare-preview.mjs` (its offline step only caches `OPTORIA-*` files that already exist). The workflow call is still to be added by the maintainer when merging. The script stops if a license statement is missing for a package it knows no fallback for; it reads `node_modules`, so it needs the same install as the build.

## QR encoder
The build bundles qrcode-generator 1.4.4 (MIT), retains its source notices and copies its license into dist/thirdparty/optoria/qrcode-LICENSE.txt. Version 1.4.4 ships no LICENSE file, so optoria/qr-license.mjs writes the MIT text from the package metadata and the copyright line in its source header. No runtime external QR service. The dependency is installed during CI, not by students' browsers. Third-party audit for other assets remains pending.

## Fonts
The interface bundles Space Grotesk (copyright The Space Grotesk Project Authors) and Atkinson Hyperlegible Next and Mono (copyright The Atkinson Hyperlegible Next and Mono Project Authors). All three are under the SIL Open Font License 1.1. The woff2 subsets come from the Fontsource 5.3.1 packages and are unmodified. They are in src/app/optoria/fonts next to their OFL texts. The build writes the combined texts to dist/thirdparty/optoria/fonts-OFL.txt and the in-app Info sheet links to them. The fonts are served from the app's own origin; no web font service is contacted.

## Optoria shell (2026-12)
The Optoria shell replaces the upstream toolbar UI. Upstream files changed for it (App.vue, main.js, index.html) carry modification notices. The upstream toolbar stays mounted but hidden because app logic binds to its elements. Simulation code, scene format and upstream license headers are unchanged. The expert mode still exposes the upstream sidebar and settings dialogs.

## Simulation colours and example gallery (2026-12)
src/app/optoria/canvasTheme.js replaces the default values of the upstream scene theme and the hover colour at startup. It does not edit src/core; scenes that carry their own theme keep it, and exported scenes contain only values that differ from Optoria's defaults. The upstream gallery page is no longer opened. The in-app example sheet (src/app/optoria/examples.js, OptoriaExamples.vue) loads the same Apache-2.0 gallery scenes and shows the contributors listed in data/galleryList.json. German titles are Optoria's own translations. optoria/scenes/colours-by-absorption.json is an original Optoria scene, generated by optoria/scenes/make-colour-scene.mjs. German scene labels are Optoria's own translations of locales/en/gallery.json (optoria/locales/de-gallery-labels.json); optoria/build-de-scenes.mjs writes the German copies to dist/de/gallery at build time. The upstream locale files are unchanged.

## Construction-ray scenes (2026-12)
optoria/scenes/construction-*.json (English) and optoria/scenes/de/construction-*.json (German) are original Optoria scenes, generated by optoria/scenes/make-construction-scenes.mjs. They use the upstream module format (ModuleObj) and upstream scene objects without changing src/core. OptoriaExamples.vue shows them in the example gallery and, filtered, in the teachers' sheet "Konstruktionsstrahlen".

## Puzzle scenes (2026-12)
optoria/scenes/puzzle-*.json (English) and optoria/scenes/de/puzzle-*.json (German) are original Optoria scenes, generated by optoria/scenes/make-puzzle-scenes.mjs with the building blocks in optoria/scenes/puzzle-kit.mjs. People, furniture, lamps and targets are drawn with upstream Drawing, Blocker and TextLabel objects; sensors are upstream Detector objects. src/app/optoria/puzzle.js reads their measured power to check the goals. src/core is unchanged.

## App icon (2026-12)
src/app/manifest/optoria.svg and its PNG renderings are original Optoria artwork in the style of the schmidbauer.io brand (Kohle, Creme, Apricot, Ziegelrot; flat, no gradients or shadows), matching the Plotoria icon. The header and the landing page show the tool mark of the brand, "ts." plus the tool name in Space Grotesk 700 with the dot in Ziegelrot, as the Raumplaner does. The upstream icons in img/ are unchanged.

## Open questions (not decided, no legal review)

- Symbola font (`img/Symbola.*`, delivered with MathQuill's CSS, also in upstream): the license of these files is not stated in the MathQuill package and not included in the third-party file. Needs clarification with MathQuill or removal of the font if it is not required.
- MathQuill is MPL-2.0 (fork `ricktu288/mathquill`, pinned commit in `package.json`). Source availability for the delivered MPL files is met only through that public repository; whether a link in the third-party file is enough is not clarified.
- Educational material (tasks, texts, German scene translations): license undecided; until then not released under a free license.
- Name "Optoria": no trademark search done.
- Copyright status of AI-assisted parts: AI assistance does not establish authorship or override third-party rights; the legal treatment is unclear.
- Production bundle and source archive have not been audited as a whole; only the files listed above were checked against the build of 2026-12-12.

## Published website pages (build)
`optoria/prepare-preview.mjs` removes the upstream website pages (home, about, gallery and module index pages, all other website languages) from `dist` because Optoria links to none of them and they pointed to thumbnails that the Pages build does not create. Retained: the Apache-2.0 text (`LICENSE.txt`), all notices, the gallery and module scene files (JSON, with their background images), the German scene translations, all locale files and the simulator. Source files and attribution in the repository are unchanged.
