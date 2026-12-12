/* SPDX-License-Identifier: Apache-2.0. Building blocks for Optoria's puzzle scenes: walls, furniture,
 * people, targets and light sensors made from upstream scene objects (Blocker, Mirror, Detector,
 * Drawing, TextLabel, ModuleObj). Fixed parts are locked so that students only move what the puzzle
 * asks for. Sensors are Detector objects with a name; src/app/optoria/puzzle.js reads them. */

export const LOCK = { locked: 'locked' };
export const FREE = { locked: 'unlocked' };
const cream = (a = 1) => ({ r: 0.98, g: 0.96, b: 0.93, a });
const apricot = (a = 1) => ({ r: 0.965, g: 0.706, b: 0.561, a });
export const style = {
  outline: { color: cream(0.75), width: 2, dash: [] },
  faint: { color: cream(0.35), width: 1.5, dash: [] },
  target: { color: apricot(1), width: 2, dash: [] },
  ghost: { color: cream(0.45), width: 1.5, dash: [5, 5] },
};

const round = (v) => Math.round(v * 10) / 10;

export function circle(cx, cy, r, n = 24) {
  const s = [];
  for (let i = 0; i <= n; i++) { const a = (i / n) * 2 * Math.PI; s.push(round(cx + r * Math.cos(a)), round(cy + r * Math.sin(a))); }
  return s;
}

export const drawing = (strokes, lineStyle = style.outline) => ({ type: 'Drawing', strokes, lineStyle, ...LOCK });
export const label = (x, y, text, opts = {}) => ({ type: 'TextLabel', x, y, text, fontSize: opts.size || 18, font: 'Sans-serif', alignment: opts.align || 'center', ...(opts.color ? { fillStyle: { color: opts.color } } : {}), ...LOCK });
export const wall = (x1, y1, x2, y2) => ({ type: 'Blocker', p1: { x: x1, y: y1 }, p2: { x: x2, y: y2 }, ...LOCK });
export const rect = (x, y, w, h) => [wall(x, y, x + w, y), wall(x + w, y, x + w, y + h), wall(x + w, y + h, x, y + h), wall(x, y + h, x, y)];
export const mirror = (x1, y1, x2, y2, free = true) => ({ type: 'Mirror', p1: { x: x1, y: y1 }, p2: { x: x2, y: y2 }, ...(free ? FREE : LOCK) });
export const sensor = (name, x1, y1, x2, y2) => ({ type: 'Detector', name, p1: { x: x1, y: y1 }, p2: { x: x2, y: y2 }, ...LOCK });

/** Furniture seen from above: a box that blocks light, with its name inside. */
export const furniture = (x, y, w, h, name) => [...rect(x, y, w, h), drawing([[x, y, x + w, y + h], [x + w, y, x, y + h]], style.faint), label(x + w / 2, y + h / 2 + 6, name, { size: 16 })];

/** Stone: a round obstacle. */
export const stone = (cx, cy, r, name) => [{ type: 'CircleBlocker', p1: { x: cx, y: cy }, p2: { x: cx + r, y: cy }, ...LOCK }, ...(name ? [label(cx, cy + r + 24, name, { size: 16 })] : [])];

/** Round target with a vertical (or horizontal) sensor across its centre. */
export function target(name, cx, cy, r = 16, horizontal = false, text) {
  return [
    drawing([circle(cx, cy, r), circle(cx, cy, r * 0.5)], style.target),
    horizontal ? sensor(name, cx - r, cy, cx + r, cy) : sensor(name, cx, cy - r, cx, cy + r),
    ...(text ? [label(cx, cy + r + 22, text, { size: 16, color: apricot() })] : []),
  ];
}

/** Laser pointer: a housing and one ray. Direction (dx, dy). */
export function laser(x, y, dx, dy, opts = {}) {
  const len = Math.hypot(dx, dy), ux = dx / len, uy = dy / len, vx = -uy, vy = ux;
  const back = [x - ux * 44, y - uy * 44];
  const box = [[back[0] + vx * 9, back[1] + vy * 9, x + vx * 9, y + vy * 9, x - vx * 9, y - vy * 9, back[0] - vx * 9, back[1] - vy * 9, back[0] + vx * 9, back[1] + vy * 9]];
  return [
    drawing(box, style.outline),
    { type: 'SingleRay', p1: { x, y }, p2: { x: x + ux * 40, y: y + uy * 40 }, wavelength: opts.wavelength || 650, brightness: 1, ...(opts.free ? FREE : LOCK) },
    ...(opts.text ? [label(back[0] + (opts.textDx || 0), back[1] + (opts.textDy ?? 34), opts.text, { size: 16 })] : []),
  ];
}

/** Person seen from the side, standing with the feet at (x, y), height h, facing +1 (right) or -1 (left). */
export function personSide(x, y, h, facing = 1) {
  const head = h * 0.12, neck = y - h + 2 * head, hip = y - h * 0.47, shoulder = neck + h * 0.05;
  const strokes = [
    circle(x, y - h + head, head, 20),
    [x, neck, x, hip],
    [x, hip, x - h * 0.08, y], [x, hip, x + h * 0.08, y],
    [x, shoulder, x + facing * h * 0.1, hip - h * 0.02], [x, shoulder, x - facing * h * 0.06, hip],
  ];
  return { strokes, eye: { x: x + facing * head * 0.55, y: y - h + head * 0.9 }, top: y - h, body: wall(x, y - h, x, y) };
}

/** Person seen from above: shoulders and head. */
export const personTop = (x, y, r = 18) => [circle(x, y, r * 0.55, 16), [x - r, y + r * 0.15, x - r * 0.6, y - r * 0.4, x + r * 0.6, y - r * 0.4, x + r, y + r * 0.15]];

/** Write a scene in both languages. build(L) returns { objs, modules?, extra? }. */
export function writeScene(fs, id, build, base = {}) {
  for (const lang of [0, 1]) {
    const L = (de, en) => [de, en][lang];
    const s = build(L);
    const scene = {
      version: 5,
      ...(s.modules ? { modules: s.modules } : {}),
      objs: s.objs,
      width: 1200, height: 700, origin: { x: 0, y: 0 }, scale: 1,
      simulateColors: true, colorMode: 'linear', rayModeDensity: 0.25,
      theme: { detectorText: { color: { r: 0, g: 0, b: 0, a: 0 } } },
      ...base, ...(s.extra || {}),
    };
    const dir = new URL(lang ? './' : './de/', import.meta.url);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(new URL(id + '.json', dir), JSON.stringify(scene, null, 2) + '\n');
  }
}
