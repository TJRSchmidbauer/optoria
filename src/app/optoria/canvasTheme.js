/* SPDX-License-Identifier: Apache-2.0. Optoria colours for the simulation canvas.
 * Replaces the upstream default theme at startup, before the first scene exists.
 * Scenes that bring their own theme keep it. The background stays black because
 * colour simulation mixes light additively; the Kohle backdrop is drawn by CSS. */
import Scene from '../../core/Scene.js';

const c = (r, g, b, a) => (a === undefined ? { r, g, b } : { r, g, b, a });
const light = c(1, 0.86, 0.62);        // warm light, the brightest thing on the stage
const apricot = c(1, 0.6, 0.46);       // extensions and virtual images
const cream = c(0.98, 0.96, 0.93);
const ash = c(0.46, 0.43, 0.41);
const sky = c(0.56, 0.74, 1);
const font = "'Atkinson Hyperlegible Next', system-ui, sans-serif";

const optoriaTheme = {
  ray: { color: light },
  extendedRay: { color: apricot },
  forwardExtendedRay: { color: ash },
  observedRay: { color: sky },
  realImage: { color: light },
  virtualImage: { color: apricot },
  virtualObject: { color: ash },
  grid: { color: c(0.98, 0.96, 0.93, 0.14) },
  observer: { color: sky },
  sourcePoint: { color: c(0.96, 0.71, 0.56, 1) },
  directionPoint: { color: c(0.96, 0.71, 0.56, 1) },
  centerPoint: { color: c(0.96, 0.71, 0.56, 1) },
  lightSource: { color: c(1, 0.86, 0.62, 1) },
  beamShield: { color: c(0.6, 0.56, 0.53, 1) },
  colorSourceCenter: { color: c(0.98, 0.96, 0.93, 1) },
  mirror: { color: c(0.88, 0.85, 0.81, 1), width: 1.5 },
  beamSplitter: { color: c(0.62, 0.7, 0.82, 1), width: 1.5 },
  idealCurveCenter: { color: c(0.98, 0.96, 0.93, 1) },
  idealCurveArrow: { color: c(0.96, 0.71, 0.56, 1) },
  glass: { color: cream },
  blocker: { color: c(0.62, 0.5, 0.44, 1) },
  diffractionGrating: { color: c(0.76, 0.6, 0.5, 1) },
  detector: { color: c(0.72, 0.68, 0.64, 1) },
  detectorText: { color: c(0.85, 0.82, 0.78, 1), font },
  irradMapBorder: { color: c(0.98, 0.96, 0.93, 1) },
  ruler: { color: c(0.72, 0.68, 0.64, 1) },
  rulerText: { color: c(0.85, 0.82, 0.78, 1), font },
  decoration: { color: c(0.98, 0.96, 0.93, 1) },
  handlePoint: { color: c(0.6, 0.56, 0.53, 1) },
  handleArrow: { color: c(0.98, 0.96, 0.93, 1) },
  customSurface: { color: c(0.8, 0.7, 0.98, 1) }
};

const theme = Scene.serializableDefaults.theme;
for (const [key, value] of Object.entries(optoriaTheme)) Object.assign(theme[key], value);

// Hover highlight: Apricot instead of cyan, on both backgrounds.
Object.defineProperty(Scene.prototype, 'highlightColor', {
  configurable: true,
  get() { return this.isBackgroundLight ? { r: 0.63, g: 0.31, b: 0.17, a: 1 } : { r: 0.96, g: 0.71, b: 0.56, a: 1 }; }
});
Object.defineProperty(Scene.prototype, 'highlightColorCss', {
  configurable: true,
  get() { return this.isBackgroundLight ? 'rgb(160, 80, 44)' : 'rgb(246, 180, 143)'; }
});
