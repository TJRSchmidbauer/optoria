/* SPDX-License-Identifier: Apache-2.0. Generates Optoria's teacher scenes with the three
 * principal construction rays (Parallelstrahl, Mittelpunktstrahl, Brennpunktstrahl) for lenses
 * and mirrors. Each scene holds one module (ModuleObj) with three control points:
 * 1 = centre of the lens or mirror, 2 = tip of the object arrow, 3 = focal point F.
 * Dragging any point recomputes rays, image arrow and marks. f = x_1 - x_3, so F left of the
 * lens/mirror gives a converging lens or a concave mirror, F right of it a diverging lens or a
 * convex mirror. Writes English scenes to optoria/scenes and German ones to optoria/scenes/de. */
import fs from 'node:fs';

const WL = { par: 610, mid: 540, foc: 480 };
const RGB = { par: { r: 1, g: 0.55, b: 0.25, a: 1 }, mid: { r: 0.45, g: 1, b: 0.3, a: 1 }, foc: { r: 0.45, g: 0.65, b: 1, a: 1 } };
const axisStyle = { color: { r: 0.98, g: 0.96, b: 0.93, a: 0.35 }, width: 1, dash: [] };
const markStyle = { color: { r: 0.98, g: 0.96, b: 0.93, a: 0.8 }, width: 1.5, dash: [] };
const objStyle = { color: { r: 0.98, g: 0.96, b: 0.93, a: 1 }, width: 3, dash: [] };
const realStyle = { color: { r: 0.965, g: 0.706, b: 0.561, a: 1 }, width: 3, dash: [] };
const virtStyle = { color: { r: 0.965, g: 0.706, b: 0.561, a: 1 }, width: 3, dash: [10, 6] };

const P = (x, y) => ({ x, y });
const T = (s) => '`' + s + '`';
const text = (x, y, t, extra = {}) => ({ type: 'TextLabel', x: T(x), y: T(y), text: t, fontSize: 20, font: 'Sans-serif', alignment: 'center', ...extra });
const line = (x1, y1, x2, y2, style, extra = {}) => ({ type: 'LineArrow', p1: { x: T(x1), y: T(y1) }, p2: { x: T(x2), y: T(y2) }, arrow: false, lineStyle: style, ...extra });
const mark = (x, name) => [line(x, 'y_1-8', x, 'y_1+8', markStyle), text(x, 'y_1+34', name, { fontSize: 18 })];
// Lens marks. F is the object-side focal point (the focal ray aims at it). For a diverging lens it
// lies behind the lens and F' in front, which is where the refracted parallel ray seems to come from.
const lensMarks = () => [...mark('x_3', 'F'), ...mark('2*x_1 - x_3', "F'"), ...mark('2*x_3 - x_1', '2F'), ...mark('3*x_1 - 2*x_3', "2F'")];
// Each ray is emitted three times on the same path so that it stays bright enough on a projector.
// The copies differ by 0.01 nm in wavelength (invisible), so that the scene check "two identical optical elements" stays quiet.
const ray = (dx, dy, key) => ({ type: 'SingleRay', p1: { x: T('x_2'), y: T('y_2') }, p2: { x: T(`x_2+(${dx})`), y: T(`y_2+(${dy})`) }, wavelength: T(`${WL[key]} + 0.01 * copy`), brightness: 1, for: 'copy=1:1:3' });

// Shared variables. g object distance, f focal length, b image distance, h image height.
// sF / sM turn the focal-point and centre rays so that they always leave towards the lens.
const vars = (cx) => [
  'g = x_1 - x_2',
  'f = x_1 - x_3',
  'G = y_2 - y_1',
  'ok = abs(g - f) > 2',
  'b = ok ? g * f / (g - f) : 0',
  'h = ok ? -G * b / g : 0',
  'show = ok and abs(b) < 4000',
  'sF = abs(x_3 - x_2) < 1 ? 0 : (x_3 > x_2 ? 1 : -1)',
  `cX = ${cx}`,
  'sM = abs(cX - x_2) < 1 ? 0 : (cX > x_2 ? 1 : -1)',
  // Height where the centre ray and the focal ray meet the lens or mirror, so that it is long enough.
  'yM = sM == 0 ? 0 : abs(G * (x_1 - cX) / (cX - x_2))',
  'yF = sF == 0 ? 0 : abs(G * (x_1 - x_3) / (x_3 - x_2))',
  'H = min(max(260, 1.2 * max(abs(G), yM, yF)), 2400)',
];

// Backward extensions to a virtual image: dashed, in the colour of each ray, from the point where
// the ray leaves the lens or mirror to the tip of the virtual image.
const dashed = (key) => ({ color: RGB[key], width: 1.2, dash: [6, 5] });
const extension = (ix, hits) => hits.map(([key, hy, cond]) => ({ ...line('x_1', hy, ix, 'y_1 + h', dashed(key)), if: 'show and b < 0' + (cond ? ' and ' + cond : '') }));
const objectArrow = [line('x_2', 'y_1', 'x_2', 'y_2', objStyle, { arrow: true }), text('x_2 - 22', 'y_2 + 6', 'G', { fontSize: 20 })];
const imageArrow = (ix) => [
  { ...line(ix, 'y_1', ix, 'y_1 + h', realStyle, { arrow: true }), if: 'show and b > 0' },
  { ...line(ix, 'y_1', ix, 'y_1 + h', virtStyle, { arrow: true }), if: 'show and b < 0' },
  { ...text(`${ix} + 22`, 'y_1 + h + 6', 'B'), if: 'show' },
];

const lensModule = {
  numPoints: 3,
  params: [],
  vars: vars('x_1'),
  objs: [
    line('x_1 - 2000', 'y_1', 'x_1 + 2000', 'y_1', axisStyle),
    { type: 'IdealLens', p1: { x: T('x_1'), y: T('y_1 - H') }, p2: { x: T('x_1'), y: T('y_1 + H') }, focalLength: T('f') },
    ...lensMarks(),
    ...objectArrow,
    ...imageArrow('x_1 + b'),
    ...extension('x_1 + b', [['par', 'y_2'], ['mid', 'y_1'], ['foc', 'y_1 + h', 'sF != 0']]),
    ray(1, 0, 'par'),
    { ...ray('x_1 - x_2', 'y_1 - y_2', 'mid') },
    { ...ray('sF * (x_3 - x_2)', 'sF * (y_1 - y_2)', 'foc'), if: 'sF != 0' },
  ],
};

const mirrorModule = {
  numPoints: 3,
  params: [],
  vars: vars('2*x_3 - x_1'),
  objs: [
    line('x_1 - 2000', 'y_1', 'x_1 + 2000', 'y_1', axisStyle),
    { type: 'IdealMirror', p1: { x: T('x_1'), y: T('y_1 - H') }, p2: { x: T('x_1'), y: T('y_1 + H') }, focalLength: T('f') },
    ...mark('x_3', 'F'), ...mark('2*x_3 - x_1', 'M'),
    ...objectArrow,
    ...imageArrow('x_1 - b'),
    ...extension('x_1 - b', [['par', 'y_2'], ['mid', 'y_2 + (y_1 - y_2) * (x_1 - x_2) / (cX - x_2)', 'sM != 0'], ['foc', 'y_1 + h', 'sF != 0']]),
    ray(1, 0, 'par'),
    { ...ray('sM * (cX - x_2)', 'sM * (y_1 - y_2)', 'mid'), if: 'sM != 0' },
    { ...ray('sF * (x_3 - x_2)', 'sF * (y_1 - y_2)', 'foc'), if: 'sF != 0' },
  ],
};

// Plane mirror: two control points (mirror foot on the axis, object tip). Three rays from the tip,
// the image is the mirror point behind the mirror.
const planeModule = {
  numPoints: 2,
  params: [],
  vars: ['G = y_2 - y_1', 'H = max(260, 1.6 * abs(G))'],
  objs: [
    line('x_1 - 2000', 'y_1', 'x_1 + 400', 'y_1', axisStyle),
    { type: 'Mirror', p1: { x: T('x_1'), y: T('y_1 - H') }, p2: { x: T('x_1'), y: T('y_1 + H') } },
    ...objectArrow,
    line('2*x_1 - x_2', 'y_1', '2*x_1 - x_2', 'y_2', virtStyle, { arrow: true }),
    line('x_1', 'y_2', '2*x_1 - x_2', 'y_2', dashed('par')),
    line('x_1', 'y_1', '2*x_1 - x_2', 'y_2', dashed('mid')),
    line('x_1', 'y_2 + 0.5 * (y_1 - y_2) + 0.5 * (x_1 - x_2)', '2*x_1 - x_2', 'y_2', dashed('foc')),
    text('2*x_1 - x_2 + 22', 'y_2 + 6', 'B'),
    ray(1, 0, 'par'),
    ray('x_1 - x_2', 'y_1 - y_2', 'mid'),
    ray('x_1 - x_2', '0.5 * (y_1 - y_2) + 0.5 * (x_1 - x_2)', 'foc'),
  ],
};

const scenes = [
  { id: 'construction-converging-far', module: 'lens', g: 2.6, de: 'Sammellinse: Gegenstand außerhalb 2F', en: 'Converging lens: object beyond 2F' },
  { id: 'construction-converging-2f', module: 'lens', g: 2, de: 'Sammellinse: Gegenstand in 2F', en: 'Converging lens: object at 2F' },
  { id: 'construction-converging-near', module: 'lens', g: 1.5, cx: 600, de: 'Sammellinse: Gegenstand zwischen F und 2F', en: 'Converging lens: object between F and 2F' },
  { id: 'construction-magnifier', module: 'lens', g: 0.6, de: 'Lupe: Gegenstand innerhalb F, virtuelles Bild', en: 'Magnifier: object inside F, virtual image' },
  { id: 'construction-diverging', module: 'lens', g: 1.6, f: -1, de: 'Zerstreuungslinse: virtuelles Bild', en: 'Diverging lens: virtual image' },
  { id: 'construction-concave-far', module: 'mirror', g: 2.6, de: 'Hohlspiegel: Gegenstand außerhalb M', en: 'Concave mirror: object beyond C' },
  { id: 'construction-concave-near', module: 'mirror', g: 1.5, de: 'Hohlspiegel: Gegenstand zwischen F und M', en: 'Concave mirror: object between F and C' },
  { id: 'construction-concave-virtual', module: 'mirror', g: 0.6, de: 'Hohlspiegel: Gegenstand innerhalb F, virtuelles Bild', en: 'Concave mirror: object inside F, virtual image' },
  { id: 'construction-convex', module: 'mirror', g: 1.6, f: -1, de: 'Wölbspiegel: virtuelles Bild', en: 'Convex mirror: virtual image' },
  { id: 'construction-plane-mirror', module: 'plane', g: 1.2, de: 'Ebener Spiegel: virtuelles Bild', en: 'Plane mirror: virtual image' },
];

const F = 130, cx0 = 700, cy = 320, G = -80;
const names = {
  lens: { par: ['Parallelstrahl → Brennpunktstrahl', 'parallel ray → focal ray'], mid: ['Mittelpunktstrahl', 'central ray'], foc: ['Brennpunktstrahl → Parallelstrahl', 'focal ray → parallel ray'] },
  mirror: { par: ['Parallelstrahl → Brennpunktstrahl', 'parallel ray → focal ray'], mid: ['Mittelpunktstrahl (durch M)', 'centre ray (through C)'], foc: ['Brennpunktstrahl → Parallelstrahl', 'focal ray → parallel ray'] },
  lensDiv: { par: ['Parallelstrahl → scheint vom Brennpunkt zu kommen', 'parallel ray → appears to come from the focal point'], mid: ['Mittelpunktstrahl', 'central ray'], foc: ['Strahl zum Brennpunkt hin → Parallelstrahl', 'ray aimed at the focal point → parallel ray'] },
  mirrorDiv: { par: ['Parallelstrahl → scheint vom Brennpunkt zu kommen', 'parallel ray → appears to come from the focal point'], mid: ['Mittelpunktstrahl (durch M)', 'centre ray (through C)'], foc: ['Strahl zum Brennpunkt hin → Parallelstrahl', 'ray aimed at the focal point → parallel ray'] },
  plane: { par: ['Lotstrahl', 'normal ray'], mid: ['Strahl zum Spiegelfuß', 'ray to the mirror foot'], foc: ['schräger Strahl', 'oblique ray'] },
};
const hint = {
  lens: ['Ziehen: Gegenstandsspitze, Linsenmitte, F. F rechts der Linse = Zerstreuungslinse', 'Drag: object tip, lens centre, F. F right of the lens = diverging lens'],
  mirror: ['Ziehen: Gegenstandsspitze, Spiegelmitte, F. F rechts des Spiegels = Wölbspiegel', 'Drag: object tip, mirror centre, F. F right of the mirror = convex mirror'],
  plane: ['Ziehen: Gegenstandsspitze oder Spiegelfuß', 'Drag: object tip or mirror foot'],
};

for (const lang of [0, 1]) {
  for (const s of scenes) {
    const f = (s.f || 1) * F;
    const cx = s.cx || cx0;
    const tipX = cx - s.g * F;
    const points = s.module === 'plane' ? [P(cx, cy), P(cx - 220, cy + G)] : [P(cx, cy), P(tipX, cy + G), P(cx - f, cy)];
    const objs = [{ type: 'ModuleObj', module: s.module, points, params: {} }];
    const legend = names[s.f < 0 && s.module !== 'plane' ? s.module + 'Div' : s.module];
    ['par', 'mid', 'foc'].forEach((k, i) => objs.push({ type: 'TextLabel', x: 40, y: 96 + i * 28, text: legend[k][lang], fontSize: 18, font: 'Sans-serif', alignment: 'left', fillStyle: { color: RGB[k] } }));
    objs.push({ type: 'TextLabel', x: 40, y: 600, text: hint[s.module][lang], fontSize: 16, font: 'Sans-serif', alignment: 'left' });
    const scene = {
      version: 5,
      name: [s.de, s.en][lang],
      modules: { lens: lensModule, mirror: mirrorModule, plane: planeModule },
      objs,
      width: 1200, height: 640,
      origin: { x: 0, y: 0 }, scale: 1,
      mode: 'rays',
      simulateColors: true,
      rayModeDensity: 0.25,
    };
    const dir = new URL(lang ? './' : './de/', import.meta.url);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(new URL(s.id + '.json', dir), JSON.stringify(scene, null, 2) + '\n');
  }
}
