/* SPDX-License-Identifier: Apache-2.0. Generates Optoria's puzzle scenes (English in optoria/scenes,
 * German in optoria/scenes/de). Every puzzle names its sensors; the goals live in
 * src/app/optoria/tasks.js. Each entry also carries a solve() step that moves the free parts to a
 * known solution, so that a browser check can prove the puzzle is unsolved at the start and solvable. */
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { LOCK, FREE, style, circle, drawing, label, wall, rect, mirror, sensor, furniture, target, laser, personSide, personTop, writeScene } from './puzzle-kit.mjs';

const T = (s) => '`' + s + '`';
const apricot = { r: 0.965, g: 0.706, b: 0.561, a: 1 };
const named = (name, o) => ({ ...o, name });
const byName = (objs, name) => objs.find((o) => o.name === name);
const vstrokes = (pts) => pts.map((p) => (typeof p === 'number' ? p : T(p)));

export const puzzles = [];
const add = (id, build, solve, base) => puzzles.push({ id, build, solve, base });

/* NT5 · Brennglas: focus the sunlight on the paper with a lens. */
add('puzzle-burning-glass', (L) => ({
  objs: [
    { type: 'Beam', p1: { x: 120, y: 270 }, p2: { x: 120, y: 430 }, brightness: 0.6, wavelength: 580, ...LOCK },
    label(120, 240, L('Sonnenlicht', 'sunlight'), { size: 16 }),
    sensor('sun', 160, 262, 160, 438),
    named('lens', { type: 'IdealLens', p1: { x: 420, y: 230 }, p2: { x: 420, y: 470 }, focalLength: 200, ...FREE }),
    label(420, 500, L('Lupe (verschiebbar)', 'magnifier (movable)'), { size: 16 }),
    ...target('paper', 900, 350, 10),
    drawing([[880, 320, 880, 380], [880, 320, 940, 320, 940, 380, 880, 380]], style.faint),
    label(910, 410, L('Papier', 'paper'), { size: 16 }),
  ],
}), (o) => { const l = byName(o, 'lens'); l.p1.x = l.p2.x = 700; });

/* NT7 · Lochkarten: line up three cards so that the lamp light reaches the eye. */
const cardModule = { numPoints: 1, params: [], objs: [
  { type: 'Blocker', p1: { x: T('x_1'), y: T('y_1 - 420') }, p2: { x: T('x_1'), y: T('y_1 - 15') } },
  { type: 'Blocker', p1: { x: T('x_1'), y: T('y_1 + 15') }, p2: { x: T('x_1'), y: T('y_1 + 420') } },
  { type: 'Drawing', strokes: [vstrokes(['x_1 - 6', 'y_1 - 15', 'x_1 + 6', 'y_1 - 15']), vstrokes(['x_1 - 6', 'y_1 + 15', 'x_1 + 6', 'y_1 + 15'])], lineStyle: style.target },
] };
add('puzzle-card-holes', (L) => ({
  modules: { card: cardModule },
  objs: [
    wall(100, 160, 1080, 160), wall(100, 540, 1080, 540), wall(100, 160, 100, 540),
    { type: 'PointSource', x: 160, y: 350, brightness: 0.15, wavelength: 580, ...LOCK },
    label(160, 400, L('Lampe', 'lamp'), { size: 16 }),
    named('card1', { type: 'ModuleObj', module: 'card', points: [{ x: 400, y: 290 }], params: {}, ...FREE }),
    named('card2', { type: 'ModuleObj', module: 'card', points: [{ x: 620, y: 410 }], params: {}, ...FREE }),
    named('card3', { type: 'ModuleObj', module: 'card', points: [{ x: 840, y: 320 }], params: {}, ...FREE }),
    ...target('eye', 1020, 350, 14),
    label(1020, 400, L('Auge', 'eye'), { size: 16 }),
    label(590, 130, L('Karten mit Loch: am Loch nach oben oder unten ziehen', 'cards with a hole: drag them up or down by the hole'), { size: 16 }),
  ],
}), (o) => { for (const n of ['card1', 'card2', 'card3']) byName(o, n).points[0].y = 350; }, { rayModeDensity: 2 });

/* NT7 · Schnecke: put the stone so that the snail is in the core shadow and the flower still gets light. */
const ground = 600;
const lampSide = (x, y, L) => [drawing([circle(x, y, 14), [x - 10, y - 18, x + 10, y - 18]], style.faint), { type: 'PointSource', x, y, brightness: 0.15, wavelength: 580, ...LOCK }, label(x, y - 30, L('Lampe', 'lamp'), { size: 16 })];
const snailDraw = (x) => drawing([circle(x + 4, ground - 14, 12, 16), [x - 22, ground - 2, x + 22, ground - 2], [x - 16, ground - 2, x - 22, ground - 16]], style.outline);
const flowerDraw = (x) => drawing([[x, ground, x, ground - 40], circle(x, ground - 48, 8, 12), [x, ground - 20, x + 10, ground - 28]], style.outline);
add('puzzle-snail-shadow', (L) => ({
  objs: [
    wall(80, ground, 1120, ground),
    ...lampSide(400, 150, L), ...lampSide(800, 150, L),
    named('stone', { type: 'CircleBlocker', p1: { x: 200, y: 470 }, p2: { x: 250, y: 470 }, ...FREE }),
    label(200, 545, L('Stein (verschiebbar)', 'stone (movable)'), { size: 16 }),
    snailDraw(600), sensor('snail', 585, ground - 3, 615, ground - 3), label(600, ground + 28, L('Schnecke', 'snail'), { size: 16 }),
    flowerDraw(720), sensor('flower', 708, ground - 3, 732, ground - 3), label(720, ground + 28, L('Blume', 'flower'), { size: 16 }),
  ],
}), (o) => { const s = byName(o, 'stone'); s.p1 = { x: 600, y: 500 }; s.p2 = { x: 650, y: 500 }; }, { rayModeDensity: 1 });

/* NT7 · Schatten bis zur Tür: move the street lamp until the child's shadow ends between door and gnome. */
const lampModule = { numPoints: 1, params: [], objs: [
  { type: 'Drawing', strokes: [vstrokes(['x_1', 'y_1', 'x_1', 'y_1 - 430']), vstrokes(['x_1 - 18', 'y_1 - 430', 'x_1 + 18', 'y_1 - 430']), vstrokes(['x_1 - 14', 'y_1', 'x_1 + 14', 'y_1'])], lineStyle: style.outline },
  { type: 'PointSource', x: T('x_1'), y: T('y_1 - 440'), brightness: 0.15, wavelength: 580 },
] };
add('puzzle-lamp-shadow', (L) => {
  const child = personSide(500, ground, 200, -1);
  return {
    modules: { lamp: lampModule },
    objs: [
      wall(60, ground, 1140, ground),
      named('lamp', { type: 'ModuleObj', module: 'lamp', points: [{ x: 300, y: ground }], params: {}, ...FREE }),
      label(300, ground + 28, L('Laterne (verschiebbar)', 'street lamp (movable)'), { size: 16 }),
      drawing(child.strokes), wall(500, ground - 200, 500, ground), label(500, ground + 28, L('Kind', 'child'), { size: 16 }),
      drawing([[760, ground, 760, ground - 170, 800, ground - 170, 800, ground]], style.faint), sensor('door', 762, ground - 3, 792, ground - 3), label(780, ground + 28, L('Tür', 'door'), { size: 16 }),
      drawing([[840, ground, 848, ground - 30, 856, ground], circle(848, ground - 36, 6, 10)], style.outline), sensor('gnome', 836, ground - 3, 860, ground - 3), label(848, ground + 28, L('Zwerg', 'gnome'), { size: 16 }),
    ],
  };
}, (o) => { byName(o, 'lamp').points[0].x = 125; }, { rayModeDensity: 1 });

/* NT7 · Sonnenfinsternis: move the moon so that the town is in the core shadow. */
const moonModule = { numPoints: 1, params: [], objs: [
  { type: 'CircleBlocker', p1: { x: T('x_1'), y: T('y_1') }, p2: { x: T('x_1 + 36'), y: T('y_1') } },
] };
add('puzzle-eclipse', (L) => ({
  modules: { moon: moonModule },
  objs: [
    drawing([circle(90, 350, 110, 40)], { color: apricot, width: 2, dash: [] }),
    { type: 'PointSource', x: 120, y: 270, brightness: 0.15, wavelength: 580, ...LOCK },
    { type: 'PointSource', x: 120, y: 350, brightness: 0.15, wavelength: 580, ...LOCK },
    { type: 'PointSource', x: 120, y: 430, brightness: 0.15, wavelength: 580, ...LOCK },
    label(90, 500, L('Sonne', 'sun'), { size: 16 }),
    { type: 'CircleBlocker', p1: { x: 1020, y: 350 }, p2: { x: 1140, y: 350 }, ...LOCK },
    label(1020, 500, L('Erde', 'earth'), { size: 16 }),
    sensor('town', 899, 342, 899, 358), drawing([circle(899, 350, 5, 10)], style.target), label(860, 330, L('Stadt', 'town'), { size: 16 }),
    named('moon', { type: 'ModuleObj', module: 'moon', points: [{ x: 520, y: 150 }], params: {}, ...FREE }),
    label(520, 110, L('Mond (verschiebbar)', 'moon (movable)'), { size: 16 }),
    label(600, 640, L('Nicht maßstabsgetreu', 'not to scale'), { size: 14 }),
  ],
}), (o) => { byName(o, 'moon').points[0] = { x: 760, y: 350 }; }, { rayModeDensity: 1.5 });

/* NT7 · Farb-Alarmanlage: put the right colour filter into the white light. */
const filterPiece = (name, x, y, wl, text) => [
  named(name, { type: 'Blocker', p1: { x, y }, p2: { x, y: y + 180 }, filter: true, invert: true, wavelength: wl, bandwidth: 40, ...FREE }),
  label(x, y + 210, text, { size: 16 }),
];
add('puzzle-colour-alarm', (L) => ({
  objs: [
    ...[460, 540, 620].map((w) => ({ type: 'Beam', p1: { x: 140, y: 270 }, p2: { x: 140, y: 430 }, wavelength: w, brightness: 0.6, ...LOCK })),
    label(140, 240, L('weißes Licht', 'white light'), { size: 16 }),
    { type: 'Blocker', p1: { x: 960, y: 280 }, p2: { x: 960, y: 345 }, filter: true, invert: true, wavelength: 540, bandwidth: 40, ...LOCK },
    sensor('safe', 990, 285, 990, 340), label(1060, 318, L('Tresor: grüner Sensor', 'safe: green sensor'), { size: 16, align: 'left', color: { r: 0.45, g: 1, b: 0.3, a: 1 } }),
    { type: 'Blocker', p1: { x: 960, y: 355 }, p2: { x: 960, y: 420 }, filter: true, invert: true, wavelength: 620, bandwidth: 40, ...LOCK },
    sensor('alarm', 990, 360, 990, 415), label(1060, 393, L('Alarm: roter Sensor', 'alarm: red sensor'), { size: 16, align: 'left', color: { r: 1, g: 0.45, b: 0.3, a: 1 } }),
    wall(950, 270, 1010, 270), wall(950, 430, 1010, 430), wall(1010, 270, 1010, 430),
    label(600, 470, L('Ablage: drei Farbfilter', 'tray: three colour filters'), { size: 16 }),
    ...filterPiece('red', 480, 500, 620, L('Rotfilter', 'red filter')),
    ...filterPiece('green', 600, 500, 540, L('Grünfilter', 'green filter')),
    ...filterPiece('blue', 720, 500, 460, L('Blaufilter', 'blue filter')),
  ],
}), (o) => { const g = byName(o, 'green'); g.p1 = { x: 600, y: 260 }; g.p2 = { x: 600, y: 440 }; });

/* Ph8 · Laser ins Ziel: turn the mirror until the laser hits the target, then measure both angles. */
add('puzzle-laser-target', (L) => ({
  objs: [
    ...laser(200, 560, 400, -200, { text: L('Laser', 'laser') }),
    named('mirror', mirror(560, 320, 640, 400)),
    label(600, 300, L('Spiegel: an einem Ende drehen', 'mirror: turn it by one end'), { size: 16 }),
    ...target('target', 1000, 600, 18, false, L('Ziel', 'target')),
  ],
}), (o) => {
  const m = byName(o, 'mirror'), c = { x: 600, y: 360 };
  const a = [400, -200], b = [1000 - c.x, 600 - c.y];
  const na = Math.hypot(...a), nb = Math.hypot(...b);
  const n = [b[0] / nb - a[0] / na, b[1] / nb - a[1] / na], t = [n[1], -n[0]], tl = Math.hypot(...t);
  m.p1 = { x: c.x - 60 * t[0] / tl, y: c.y - 60 * t[1] / tl }; m.p2 = { x: c.x + 60 * t[0] / tl, y: c.y + 60 * t[1] / tl };
});

/* Ph8 · Um die Ecke: guide the laser through a Z-shaped corridor with two mirrors. */
add('puzzle-around-corner', (L) => ({
  objs: [
    wall(80, 120, 560, 120), wall(80, 220, 460, 220), wall(80, 120, 80, 220),
    wall(560, 120, 560, 460), wall(460, 220, 460, 560),
    wall(560, 460, 1100, 460), wall(460, 560, 1100, 560), wall(1100, 460, 1100, 560),
    ...laser(130, 170, 1, 0),
    ...target('target', 1060, 510, 18, false),
    label(1000, 600, L('Ziel', 'target'), { size: 16 }),
    label(840, 140, L('Ablage: zwei Spiegel', 'tray: two mirrors'), { size: 16 }),
    named('m1', mirror(780, 200, 900, 200)),
    named('m2', mirror(780, 300, 900, 300)),
  ],
}), (o) => {
  Object.assign(byName(o, 'm1'), { p1: { x: 475, y: 135 }, p2: { x: 545, y: 205 } });
  Object.assign(byName(o, 'm2'), { p1: { x: 475, y: 475 }, p2: { x: 545, y: 545 } });
});

/* Ph8 · Versteckspiel: hide so that the seeker can see you neither directly nor in the mirror. */
const hiderModule = { numPoints: 1, params: [], objs: [
  { type: 'PointSource', x: T('x_1'), y: T('y_1'), brightness: 0.15, wavelength: 600 },
  { type: 'Drawing', strokes: [vstrokes(circle(0, 0, 10, 16).map((v, i) => (i % 2 ? `y_1 + ${v}` : `x_1 + ${v}`))), vstrokes(['x_1 - 18', 'y_1 + 3', 'x_1 - 11', 'y_1 - 7', 'x_1 + 11', 'y_1 - 7', 'x_1 + 18', 'y_1 + 3'])], lineStyle: { color: apricot, width: 2, dash: [] } },
] };
add('puzzle-hide-and-seek', (L) => ({
  modules: { hider: hiderModule },
  objs: [
    ...rect(100, 100, 1000, 540),
    { type: 'Mirror', p1: { x: 480, y: 104 }, p2: { x: 760, y: 104 }, ...LOCK },
    label(620, 136, L('Spiegel an der Wand', 'mirror on the wall'), { size: 16 }),
    ...furniture(520, 250, 160, 260, L('Schrank', 'wardrobe')),
    ...furniture(880, 520, 200, 100, L('Sofa', 'sofa')),
    ...furniture(130, 130, 140, 70, L('Regal', 'shelf')),
    drawing(personTop(220, 520)), sensor('seeker', 202, 500, 238, 500), label(220, 570, L('Sucherin', 'seeker'), { size: 16 }),
    named('hider', { type: 'ModuleObj', module: 'hider', points: [{ x: 900, y: 460 }], params: {}, ...FREE }),
    label(980, 420, L('Du (verschiebbar)', 'you (movable)'), { size: 16, color: apricot }),
  ],
}), (o) => { byName(o, 'hider').points[0] = { x: 720, y: 450 }; }, { rayModeDensity: 2 });

/* Ph8 · Spiegelhöhe: how long must a wall mirror be to see yourself from head to toe? Numeric answer. */
add('puzzle-mirror-height', (L) => {
  const p = personSide(700, ground, 360, 1);
  const ticks = [];
  for (let cm = 0; cm <= 200; cm += 10) ticks.push([900, ground - cm * 2, cm % 50 ? 912 : 920, ground - cm * 2]);
  return {
    objs: [
      wall(60, ground, 1140, ground), wall(902, 100, 902, ground),
      drawing(p.strokes), p.body,
      { type: 'PointSource', x: 704, y: ground - 352, brightness: 0.15, wavelength: 620, ...LOCK },
      { type: 'PointSource', x: 716, y: ground - 4, brightness: 0.15, wavelength: 460, ...LOCK },
      sensor('eye', 716, ground - 330, 716, ground - 316),
      label(560, ground - 330, L('Kopf: rotes Licht', 'head: red light'), { size: 16, color: { r: 1, g: 0.45, b: 0.3, a: 1 } }),
      label(560, ground - 20, L('Füße: blaues Licht', 'feet: blue light'), { size: 16, color: { r: 0.45, g: 0.65, b: 1, a: 1 } }),
      named('mirror', mirror(898, ground - 300, 898, ground - 240)),
      drawing(ticks, style.faint),
      ...[0, 50, 100, 150, 200].map((cm) => label(950, ground - cm * 2 + 6, cm + ' cm', { size: 14, align: 'left' })),
      label(700, ground + 28, L('180 cm groß, Augen auf 165 cm', '180 cm tall, eyes at 165 cm'), { size: 16 }),
    ],
  };
}, (o) => { const m = byName(o, 'mirror'); m.p1.y = ground - 345; m.p2.y = ground - 165; }, { rayModeDensity: 1 });

/* Ph8 · Fisch: aim the laser from the bank so that it reaches the fish under water. */
const N_WATER = 1.33;
add('puzzle-fish', (L) => ({
  objs: [
    { type: 'PlaneGlass', p1: { x: 0, y: 320 }, p2: { x: 1200, y: 320 }, refIndex: N_WATER, ...LOCK },
    label(1080, 350, L('Wasser', 'water'), { size: 16 }),
    drawing([[60, 320, 60, 220, 300, 220, 300, 320]], style.faint), ...((p) => [drawing(p.strokes)])(personSide(150, 220, 120, 1)),
    named('laser', { type: 'SingleRay', p1: { x: 200, y: 160 }, p2: { x: 240, y: 180 }, wavelength: 650, brightness: 1, ...FREE }),
    label(250, 120, L('Laser: am Ende drehen', 'laser: turn it by its end'), { size: 16, align: 'left' }),
    drawing([[680, 560, 700, 545, 730, 545, 750, 560, 730, 575, 700, 575, 680, 560, 665, 548, 665, 572, 680, 560]], style.outline),
    sensor('fish', 715, 543, 715, 577), label(715, 605, L('Fisch', 'fish'), { size: 16 }),
  ],
}), (o) => {
  // Find the point on the surface where the refracted ray reaches the fish, by bisection.
  const P = { x: 200, y: 160 }, F = { x: 715, y: 560 }, Y = 320;
  const miss = (xs) => { const s1 = (xs - P.x) / Math.hypot(xs - P.x, Y - P.y), s2 = s1 / N_WATER; return xs + (F.y - Y) * s2 / Math.sqrt(1 - s2 * s2) - F.x; };
  let a = P.x, b = F.x; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (miss(m) > 0) b = m; else a = m; }
  const l = byName(o, 'laser'), d = Math.hypot(a - P.x, Y - P.y); l.p2 = { x: P.x + 40 * (a - P.x) / d, y: P.y + 40 * (Y - P.y) / d };
});

/* Ph8 · Prismen: get the laser over the wall with two glass prisms (total internal reflection). */
const prism = (name, pts) => named(name, { type: 'Glass', path: pts.map(([x, y]) => ({ x, y, arc: false })), refIndex: 1.5, ...FREE });
add('puzzle-prisms', (L) => ({
  objs: [
    ...laser(150, 500, 1, 0),
    wall(600, 300, 600, 680), drawing([[590, 300, 610, 300]], style.outline), label(600, 270, L('Mauer', 'wall'), { size: 16 }),
    ...target('target', 950, 200, 18, false, L('Ziel', 'target')),
    label(900, 560, L('Ablage: zwei Glasprismen', 'tray: two glass prisms'), { size: 16 }),
    prism('p1', [[760, 590], [860, 590], [760, 690]]),
    prism('p2', [[900, 690], [1000, 690], [1000, 590]]),
  ],
}), (o) => {
  byName(o, 'p1').path = [[300, 450], [400, 450], [300, 550]].map(([x, y]) => ({ x, y, arc: false }));
  byName(o, 'p2').path = [[300, 250], [400, 250], [400, 150]].map(([x, y]) => ({ x, y, arc: false }));
});

/* Ph8 · Scharfes Bild: move the lens until the flame is imaged sharply on the screen. Numeric answer. */
add('puzzle-sharp-image', (L) => {
  const ticks = [], labels = [];
  for (let mm = 0; mm <= 800; mm += 50) { ticks.push([200 + mm, 640, 200 + mm, mm % 100 ? 632 : 626]); if (mm % 100 === 0) labels.push(label(200 + mm, 664, mm / 10 + ' cm', { size: 13 })); }
  return {
    objs: [
      wall(140, 640, 1060, 640), drawing(ticks, style.faint), ...labels,
      drawing([[200, 640, 200, 365], circle(200, 352, 8, 12)], style.outline),
      { type: 'AngleSource', p1: { x: 200, y: 350 }, p2: { x: 240, y: 350 }, brightness: 0.5, emisAngle: 24, wavelength: 580, ...LOCK },
      label(200, 320, L('Kerze', 'candle'), { size: 16 }),
      sensor('source', 226, 330, 226, 370),
      named('lens', { type: 'IdealLens', p1: { x: 600, y: 200 }, p2: { x: 600, y: 500 }, focalLength: 150, ...FREE }),
      label(600, 180, L('Linse f = 15 cm (verschiebbar)', 'lens f = 15 cm (movable)'), { size: 16 }),
      wall(1000, 150, 1000, 560), sensor('image', 997, 342, 997, 358), label(1000, 130, L('Schirm', 'screen'), { size: 16 }),
    ],
  };
}, (o) => { const l = byName(o, 'lens'); l.p1.x = l.p2.x = 400; });

/* Eye: lens, retina, light from far away and two spectacle lenses in a tray. */
const eyePuzzle = (eyeF, glasses, L) => ({
  objs: [
    { type: 'Beam', p1: { x: 120, y: 290 }, p2: { x: 120, y: 410 }, brightness: 0.6, wavelength: 580, ...LOCK },
    label(120, 260, L('Licht von weit weg', 'light from far away'), { size: 16 }),
    sensor('light', 160, 282, 160, 418),
    drawing([circle(800, 350, 100, 48)], style.outline),
    { type: 'IdealLens', p1: { x: 700, y: 290 }, p2: { x: 700, y: 410 }, focalLength: eyeF, ...LOCK },
    label(700, 230, L('Augenlinse', 'eye lens'), { size: 16 }),
    wall(902, 300, 902, 400), sensor('retina', 899, 344, 899, 356), label(960, 470, L('Netzhaut', 'retina'), { size: 16 }),
    label(380, 470, L('Ablage: zwei Brillengläser', 'tray: two spectacle lenses'), { size: 16 }),
    ...glasses.flatMap(([name, f, x, text]) => [
      named(name, { type: 'IdealLens', p1: { x, y: 500 }, p2: { x, y: 640 }, focalLength: f, ...FREE }),
      label(x, 670, text, { size: 16 }),
    ]),
  ],
});
add('puzzle-myopia', (L) => eyePuzzle(160, [['plus', 400, 300, L('Sammellinse', 'converging')], ['minus', -750, 460, L('Zerstreuungslinse', 'diverging')]], L),
  (o) => { const g = byName(o, 'minus'); g.p1 = { x: 650, y: 280 }; g.p2 = { x: 650, y: 420 }; });
add('puzzle-hyperopia', (L) => eyePuzzle(240, [['plus', 1250, 300, L('Sammellinse', 'converging')], ['minus', -750, 460, L('Zerstreuungslinse', 'diverging')]], L),
  (o) => { const g = byName(o, 'plus'); g.p1 = { x: 650, y: 280 }; g.p2 = { x: 650, y: 420 }; });

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  for (const p of puzzles) writeScene(fs, p.id, p.build, p.base);
  console.log('Puzzle scenes:', puzzles.length);
}
