# License compliance

Optoria is an independent adaptation of Ray Optics Simulation (https://github.com/ricktu288/ray-optics), maintained by Tobias Schmidbauer with AI assistance. Cite upstream https://doi.org/10.5281/zenodo.6386611. Software modifications: Apache-2.0. Preserve root LICENSE and all relevant original copyright, patent, trademark and attribution notices. Every changed upstream source file must carry a prominent modification notice. Root NOTICE was not present when checked on 2026-12-11; check nested notices and distribution assets before release. No claim of upstream endorsement. Do not apply a noncommercial restriction to Apache-licensed code. Educational material licensing remains separate and undecided. Audit dependency licenses, images, translations and fonts; bundle required notices and license texts in distribution. Verify production bundle and source archive before publishing. AI assistance does not establish authorship or override third-party rights.

Release status: third-party audit pending; no claim of completed compliance review.

## QR encoder
The build bundles qrcode-generator 1.4.4 (MIT), retains its source notices and copies its license into dist/thirdparty/optoria/qrcode-LICENSE.txt. Version 1.4.4 ships no LICENSE file, so optoria/qr-license.mjs writes the MIT text from the package metadata and the copyright line in its source header. No runtime external QR service. The dependency is installed during CI, not by students' browsers. Third-party audit for other assets remains pending.

## Fonts
The interface bundles Space Grotesk (copyright The Space Grotesk Project Authors) and Atkinson Hyperlegible Next and Mono (copyright The Atkinson Hyperlegible Next and Mono Project Authors). All three are under the SIL Open Font License 1.1. The woff2 subsets come from the Fontsource 5.3.1 packages and are unmodified. They are in src/app/optoria/fonts next to their OFL texts. The build writes the combined texts to dist/thirdparty/optoria/fonts-OFL.txt and the in-app Info sheet links to them. The fonts are served from the app's own origin; no web font service is contacted.

## Optoria shell (2026-12)
The Optoria shell replaces the upstream toolbar UI. Upstream files changed for it (App.vue, main.js, index.html) carry modification notices. The upstream toolbar stays mounted but hidden because app logic binds to its elements. Simulation code, scene format and upstream license headers are unchanged. The expert mode still exposes the upstream sidebar and settings dialogs.
