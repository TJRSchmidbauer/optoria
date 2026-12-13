/* SPDX-License-Identifier: Apache-2.0. Export profiles: the picture looks different for screen, projector, colour print, grayscale print and black and white.
 *
 * STABLE INTERFACE (used by the export dialog and by the follow-up package "Beamer/Präsentieren"):
 *
 *   PROFILES                 Array of { id, short, de, en, descDe, descEn }. ids: 'screen' | 'beamer' | 'textbook' | 'print-color' | 'grayscale' | 'bw'.
 *   WEIGHTS                  Array of { id: 'fine' | 'normal' | 'bold', factor, de, en } for the line weight option.
 *   profileById(id)          Entry of PROFILES (unknown id -> 'screen').
 *   profileSuffix(id)        Short suffix for file names: schirm, beamer, druck, grau, sw.
 *   luminance(r, g, b)       Rec. 709 luma of 0..1 values (0..1 result).
 *   inkColor(id, [r,g,b])    Maps a colour the simulation draws as light on dark to { r, g, b, a } (0..1): the ink on white paper.
 *   applyProfile(app, id, opts) -> restore()
 *                            Changes how the LIVE scene is drawn (theme colours, line scale, label size, ray dashes) for as long as you
 *                            do not call restore(). Does not touch undo history, hasUnsavedChange, scene.toJSON() or the saved file:
 *                            restore() puts back exactly the previous values (deep copy of the theme, lengthScale, font sizes) and redraws.
 *                            opts: { weight: 'fine'|'normal'|'bold', labelScale: number (0.5..3), redraw: boolean (default true) }.
 *   buildExportProfile(id, opts)
 *                            Object for Editor.exportPrint(crop, { profile }) : { id, background, prepareJson, prepareScene, mapLayer, finishSvg }.
 *                            The export works on a private copy of the scene, so nothing in the open project changes at all.
 *
 * What the profiles do (Linienstärke is the factor on the ray width at 1x, i.e. in scene units; it scales with the export resolution):
 *   screen       as on screen, dark background.
 *   beamer       white background, saturated ray colours, lines 3 px, labels at least 24 px, strong contrast.
 *   textbook     white background, saturated but dark ray colours, fine lines (1.2 px), nothing enlarged: the clean figure of a school textbook.
 *   print-color  white background, dark muted colours, medium lines, glass nearly without fill (little ink).
 *   grayscale    like print-color, every colour mapped through its luminance to gray (R = G = B), glass light gray.
 *   bw           black on white, no fills, text black. Rays are told apart by line pattern by their colour (wavelength):
 *                red/orange solid, yellow/green dashed, cyan/blue dotted, violet dash-dot. Needs the small hook
 *                getThemeRayDash(type, wavelength) in src/core (theme.colorRay.dashRanges); without it all rays would be solid.
 * Pure functions, no DOM needed (the canvas part only runs where a canvas exists). */

export const PROFILES = [
  { id: 'screen', short: 'schirm', de: 'Dunkel mit Farblinien', en: 'Dark with colour lines', descDe: 'Wie auf dem Bildschirm: schwarzer Hintergrund, leuchtende Farblinien.', descEn: 'As on screen: black background, glowing colour lines.' },
  { id: 'beamer', short: 'beamer', de: 'Beamer', en: 'Projector', descDe: 'Weißer Hintergrund, kräftige Farben, dicke Linien und große Beschriftung. Auch aus dem hinteren Raum lesbar.', descEn: 'White background, strong colours, thick lines and large labels. Readable from the back of the room.' },
  { id: 'textbook', short: 'buch', de: 'Lehrbuch', en: 'Textbook', descDe: 'Weißer Hintergrund, klare Farblinien, feine Striche wie in einem Schulbuch. Gläser zart getönt.', descEn: 'White background, clear coloured lines, fine strokes like a school textbook. Glass lightly tinted.' },
  { id: 'print-color', short: 'druck', de: 'Druck farbig', en: 'Colour print', descDe: 'Weißer Hintergrund, dunkle gedeckte Farben, mittlere Linien. Spart Tinte.', descEn: 'White background, dark muted colours, medium lines. Saves ink.' },
  { id: 'grayscale', short: 'grau', de: 'Graustufen', en: 'Grayscale', descDe: 'Wie Druck farbig, aber alle Farben als Grautöne. Gläser hellgrau.', descEn: 'Like colour print, but all colours as shades of gray. Glass light gray.' },
  { id: 'bw', short: 'sw', de: 'Schwarz-Weiß', en: 'Black and white', descDe: 'Schwarz auf Weiß ohne Flächen. Strahlen unterscheiden sich durch das Linienmuster.', descEn: 'Black on white without fills. Rays differ by line pattern.' },
];

export const WEIGHTS = [
  { id: 'fine', factor: 0.65, de: 'Fein', en: 'Fine' },
  { id: 'normal', factor: 1, de: 'Normal', en: 'Normal' },
  { id: 'bold', factor: 1.7, de: 'Kräftig', en: 'Bold' },
];

/** Saved choice of look (per experiment tab) -> a valid profile id, or '' if there is none or it is unknown (older files, damaged files). */
export const sanitizeLook = v => (typeof v === 'string' && PROFILES.some(p => p.id === v) ? v : '');
export const profileById = id => PROFILES.find(p => p.id === id) || PROFILES[0];
export const profileSuffix = id => profileById(id).short;
export const luminance = (r, g, b) => 0.2126 * r + 0.7152 * g + 0.0722 * b;

/** Numbers behind each profile. ls: line scale (rays), obj: resulting width factor of object lines (lineStyle, theme widths), minFont: smallest label size at 1x. */
const SPEC = {
  screen: { light: false, ls: 1, obj: 1, minFont: 0 },
  beamer: { light: true, ls: 3, obj: 2, minFont: 24, sat: 1, colorL: 0.4, neutralL: 0.06, cut: 0, gain: 1.4, svgMin: 0.25 },
  textbook: { light: true, ls: 1.2, obj: 1, minFont: 0, sat: 1, colorL: 0.5, neutralL: 0.1, cut: 0.02, gain: 1.5, svgMin: 0.2 },
  'print-color': { light: true, ls: 1.5, obj: 1.2, minFont: 0, sat: 0.8, colorL: 0.3, neutralL: 0.12, cut: 0.1, gain: 1.35, svgMin: 0.15 },
  grayscale: { light: true, ls: 1.5, obj: 1.2, minFont: 0, sat: 0.8, colorL: 0.3, neutralL: 0.1, cut: 0, gain: 1.2, svgMin: 0.15, gray: true },
  bw: { light: true, ls: 1.6, obj: 1.4, minFont: 0, bw: true, cut: 0.3, svgMin: 0.06 },
};
const specOf = id => SPEC[id] || SPEC.screen;
const clamp = (v, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
const weightFactor = opts => (WEIGHTS.find(w => w.id === (opts && opts.weight)) || WEIGHTS[1]).factor;
const labelFactor = opts => clamp(Number(opts && opts.labelScale) || 1, 0.5, 3);

function hslToRgb(h, s, l) {
  const a = s * Math.min(l, 1 - l);
  const f = n => { const k = (n + h / 30) % 12; return l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)); };
  return [f(0), f(8), f(4)];
}
function hueOf(r, g, b) {
  const m = Math.max(r, g, b), d = m - Math.min(r, g, b);
  if (!d) return 0;
  const h = m === r ? ((g - b) / d) % 6 : m === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return (h * 60 + 360) % 360;
}

/**
 * Colour the simulation draws as light on dark (r, g, b in 0..1, the brightest channel is the amount of light) -> ink on white paper.
 * kind 'svg' keeps faint strokes visible, because vector files do not add light up. Returns { r, g, b, a } (0..1).
 */
export function inkColor(id, rgb, kind = 'px') {
  const [r, g, b] = rgb.map(v => clamp(Number(v) || 0));
  const sp = specOf(id);
  if (!sp.light) return { r, g, b, a: 1 };
  const m = Math.max(r, g, b);
  if (m <= 0.004) return { r: 0, g: 0, b: 0, a: 0 };
  if (sp.bw) return { r: 0, g: 0, b: 0, a: m >= (kind === 'svg' ? sp.svgMin : sp.cut) ? 1 : 0 };
  const sat = 1 - Math.min(r, g, b) / m;
  const hue = hueOf(r / m, g / m, b / m);
  const base = clamp(m * sp.gain - sp.cut * sp.gain);
  const a = kind === 'svg' ? clamp(Math.max(base, sp.svgMin)) : base;
  let [R, G, B] = hslToRgb(hue, clamp(sat * sp.sat), sp.neutralL + (sp.colorL - sp.neutralL) * sat);
  if (sp.gray) { const v = luminance(R, G, B); R = G = B = v; }
  return { r: R, g: G, b: B, a };
}

/** Line pattern for the black-and-white profile, by wavelength in nm. Units are scene units times the line scale. */
export const BW_DASH_RANGES = [
  { max: 450, dash: [10, 3, 2, 3] },   // violet: dash-dot
  { max: 520, dash: [2, 4] },          // blue, cyan: dotted
  { max: 590, dash: [9, 5] },          // green, yellow: dashed
  { max: Infinity, dash: [] },         // orange, red: solid
];

/* ---------- scene copy: line scale, labels, ray patterns ---------- */

const newFont = (size, sp, labels) => Math.round(Math.max(size * labels, sp.minFont ? sp.minFont * labels : 0) * 10) / 10;

/** JSON of a scene (object, or the text scene.toJSON() returns): label sizes and explicit line widths. Expressions (strings) stay as they are. Returns a modified COPY of the same kind. */
export function transformSceneJson(json, id, opts) {
  if (typeof json === 'string') return JSON.stringify(transformSceneJson(JSON.parse(json), id, opts));
  const sp = specOf(id), labels = labelFactor(opts);
  const objFactor = sp.obj / sp.ls;   // lineStyle widths are drawn times lengthScale
  const copy = typeof structuredClone === 'function' ? structuredClone(json) : JSON.parse(JSON.stringify(json));
  const walk = node => {
    if (Array.isArray(node)) { node.forEach(walk); return; }
    if (!node || typeof node !== 'object') return;
    if (node.type === 'TextLabel' && typeof node.fontSize === 'number') node.fontSize = newFont(node.fontSize, sp, labels);
    for (const key of ['lineStyle', 'strokeStyle']) {
      const s = node[key];
      if (s && typeof s.width === 'number') s.width = Math.round(s.width * objFactor * 100) / 100;
    }
    for (const k of Object.keys(node)) if (node[k] && typeof node[k] === 'object') walk(node[k]);
  };
  walk(copy);
  return copy;
}

/** Style values of the theme and scene for one profile: line scale, ray patterns, glass. Works on any scene-like { theme, lengthScale }. */
export function styleScene(scene, id, opts) {
  const sp = specOf(id), w = weightFactor(opts);
  scene.lengthScale = (scene.lengthScale || 1) * sp.ls * w;
  const th = scene.theme || (scene.theme = {});
  const objFactor = sp.obj / sp.ls;   // theme widths are drawn times lengthScale as well
  for (const key of Object.keys(th)) if (th[key] && typeof th[key].width === 'number' && key !== 'grid') th[key].width *= objFactor;
  if (sp.bw) {
    th.colorRay = { ...(th.colorRay || {}), dash: [], dashRanges: BW_DASH_RANGES };
    th.colorExtendedRay = { ...(th.colorExtendedRay || {}), dash: [4, 4] };
    th.colorForwardExtendedRay = { ...(th.colorForwardExtendedRay || {}), dash: [1, 5] };
    th.extendedRay = { ...(th.extendedRay || {}), dash: [4, 4] };
    th.forwardExtendedRay = { ...(th.forwardExtendedRay || {}), dash: [1, 5] };
  }
}

/* ---------- canvas pixels and SVG text ---------- */

/** In black and white a large dim area (the glass fill) becomes an outline with a fine diagonal hatching instead of gray. */
function hatchGlass(data, width, height) {
  const cut = specOf('bw').cut, n = width * height;
  const fill = new Uint8Array(n);
  for (let p = 0; p < n; p++) {
    const i = p * 4;
    if (data[i + 3] > 200) { const m = Math.max(data[i], data[i + 1], data[i + 2]) / 255; if (m > 0.03 && m < cut) fill[p] = 1; }
  }
  const period = Math.max(8, Math.round(width / 80)), thick = Math.max(1, Math.round(period / 6)), d = Math.max(1, Math.round(width / 700));
  const at = (x, y) => (x < 0 || y < 0 || x >= width || y >= height ? 0 : fill[y * width + x]);
  const ink = new Uint8Array(n);
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
    if (!fill[y * width + x]) continue;
    const edge = !at(x - d, y) || !at(x + d, y) || !at(x, y - d) || !at(x, y + d);
    if (edge || (x + y) % period < thick) ink[y * width + x] = 1;
  }
  return { fill, ink };
}

/** RGBA bytes (straight alpha) of a layer drawn as light on dark -> ink with alpha. In place. width/height only for black and white (hatching). */
export function mapPixels(data, id, width, height) {
  const sp = specOf(id);
  if (!sp.light) return data;
  const glass = sp.bw && width && height && data.length === width * height * 4 ? hatchGlass(data, width, height) : null;
  for (let i = 0; i < data.length; i += 4) {
    const alpha = data[i + 3];
    if (!alpha) continue;
    if (glass && glass.fill[i / 4]) {
      data[i] = data[i + 1] = data[i + 2] = 0;
      data[i + 3] = glass.ink[i / 4] ? 255 : 0;
      continue;
    }
    const c = inkColor(id, [data[i] / 255, data[i + 1] / 255, data[i + 2] / 255], 'px');
    data[i] = Math.round(c.r * 255); data[i + 1] = Math.round(c.g * 255); data[i + 2] = Math.round(c.b * 255);
    data[i + 3] = Math.round(alpha * c.a);
  }
  return data;
}

const NAMED = { black: [0, 0, 0], white: [1, 1, 1] };
/** CSS colour text -> [r, g, b, a] in 0..1, or null (none, url(...), unknown). */
export function parseCssColor(text) {
  const s = String(text).trim().toLowerCase();
  if (NAMED[s]) return [...NAMED[s], 1];
  if (s === 'transparent') return [0, 0, 0, 0];
  let m = /^#([0-9a-f]{3,8})$/.exec(s);
  if (m) {
    let h = m[1];
    if (h.length === 3 || h.length === 4) h = [...h].map(c => c + c).join('');
    if (h.length !== 6 && h.length !== 8) return null;
    return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16) / 255).concat(h.length === 8 ? parseInt(h.slice(6, 8), 16) / 255 : 1);
  }
  m = /^rgba?\(([^)]*)\)$/.exec(s);
  if (!m) return null;
  const p = m[1].split(/[\s,/]+/).filter(Boolean).map(v => (v.endsWith('%') ? parseFloat(v) / 100 : parseFloat(v)));
  if (p.length < 3 || p.some(Number.isNaN)) return null;
  const isPercent = m[1].includes('%');
  return [p[0], p[1], p[2]].map(v => clamp(isPercent ? v : v / 255)).concat(p.length > 3 ? clamp(p[3]) : 1);
}

const hex2 = v => Math.round(clamp(v) * 255).toString(16).padStart(2, '0');

/** Colour text -> mapped colour text for a vector file. Translucent ink is mixed with white (SVG viewers differ in rgba support). */
export function mapCssColor(id, text) {
  if (!specOf(id).light) return text;
  const c = parseCssColor(text);
  if (!c) return text;
  if (c[3] === 0) return text;
  const ink = inkColor(id, c, 'svg'), a = ink.a * c[3];
  if (a <= 0.004) return 'none';
  const mix = v => 1 - a + v * a;
  return '#' + hex2(mix(ink.r)) + hex2(mix(ink.g)) + hex2(mix(ink.b));
}

const HATCH = '<pattern id="optoria-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="6" stroke="#000000" stroke-width="0.8"/></pattern>';

/** Black and white: translucent area fills (glass) become hatching with an outline. */
function hatchSvgFills(svg) {
  let used = false;
  const out = svg.replace(/<path\b[^>]*>/g, tag => {
    const fill = /\bfill="([^"]*)"/.exec(tag), op = /\bfill-opacity="([^"]*)"/.exec(tag);
    if (!fill || !op || parseFloat(op[1]) > 0.5 || parseFloat(op[1]) <= 0) return tag;
    const c = parseCssColor(fill[1]);
    if (!c || Math.max(c[0], c[1], c[2]) < 0.03) return tag;
    used = true;
    let t = tag.replace(fill[0], 'fill="url(#optoria-hatch)"').replace(op[0], 'fill-opacity="1"');
    t = /\bstroke="none"/.test(t) ? t.replace('stroke="none"', 'stroke="#000000" stroke-width="1"') : t;
    return t;
  });
  if (!used) return svg;
  return /<defs\/>/.test(out) ? out.replace('<defs/>', '<defs>' + HATCH + '</defs>') : out.replace(/<defs>/, '<defs>' + HATCH);
}

/** Maps all fill/stroke colours in the text of an SVG file. */
export function mapSvgColors(svg, id) {
  const sp = specOf(id);
  if (!sp.light) return svg;
  if (sp.bw) svg = hatchSvgFills(String(svg));
  return String(svg).replace(/\b(fill|stroke|stop-color|flood-color)="([^"]*)"/g, (all, attr, value) => {
    const out = mapCssColor(id, value);
    return attr + '="' + out + '"';
  });
}

/** Puts a background rectangle behind the drawing of an SVG file. */
export function addSvgBackground(svg, color, width, height) {
  const tag = /<svg\b[^>]*>/.exec(svg);
  if (!tag) return svg;
  const at = tag.index + tag[0].length;
  return svg.slice(0, at) + '<rect x="0" y="0" width="' + width + '" height="' + height + '" fill="' + color + '"/>' + svg.slice(at);
}

/* ---------- the export profile object for Editor.exportPrint ---------- */

export function buildExportProfile(id, opts = {}) {
  const sp = specOf(id), light = sp.light;
  return {
    id: profileById(id).id,
    background: light ? '#ffffff' : null,
    prepareJson: json => transformSceneJson(json, id, opts),
    prepareScene: scene => { styleScene(scene, id, opts); },
    mapLayer: light ? canvas => {
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      const image = ctx.getImageData(0, 0, canvas.width, canvas.height);
      mapPixels(image.data, id, canvas.width, canvas.height);
      ctx.putImageData(image, 0, 0);
      return canvas;
    } : null,
    finishSvg: light ? (svg, { width, height, transparent }) => {
      const mapped = mapSvgColors(svg, id);
      return transparent ? mapped : addSvgBackground(mapped, '#ffffff', width, height);
    } : null,
  };
}

/* ---------- live scene, temporary ---------- */

/** One colour the simulation draws as light on dark ({ r, g, b, a } in 0..1, a optional) -> the same colour as ink on white paper, with the alpha mixed in. */
export function inkOnWhite(id, color) {
  if (!specOf(id).light || !color || typeof color.r !== 'number') return color;
  const ink = inkColor(id, [color.r, color.g, color.b], 'svg');
  const a = (typeof color.a === 'number' ? color.a : 1) * ink.a;
  const mix = v => 1 - a + v * a;
  return { ...color, r: mix(ink.r), g: mix(ink.g), b: mix(ink.b), a: 1 };
}

function liveTheme(theme, id) {
  const sp = specOf(id);
  if (!sp.light) return;
  for (const key of Object.keys(theme)) {
    const e = theme[key];
    if (!e || !e.color || typeof e.color.r !== 'number') continue;
    if (key === 'background') { e.color = { r: 1, g: 1, b: 1 }; continue; }
    const ink = inkColor(id, [e.color.r, e.color.g, e.color.b], 'svg');
    const a = (typeof e.color.a === 'number' ? e.color.a : 1) * ink.a;
    const mix = v => 1 - a + v * a;
    e.color = { ...e.color, r: mix(ink.r), g: mix(ink.g), b: mix(ink.b) };
  }
}

function collectTexts(objs, out = []) {
  for (const o of objs || []) {
    if (!o) continue;
    if (o.constructor && o.constructor.type === 'TextLabel' && typeof o.fontSize === 'number') out.push(o);
    if (Array.isArray(o.objs)) collectTexts(o.objs, out);
  }
  return out;
}

/**
 * Change the look of the live scene for one profile. Returns restore(); call it to get exactly the old values back.
 * Only drawing values are touched (theme, lengthScale, label font sizes). No undo entry, no change event.
 */
export function applyProfile(app, id, opts = {}) {
  const scene = app && app.scene;
  if (!scene || !scene.theme) return () => {};
  const sp = specOf(id);
  const clone = v => (typeof structuredClone === 'function' ? structuredClone(v) : JSON.parse(JSON.stringify(v)));
  const saved = { theme: clone(scene.theme), lengthScale: scene.lengthScale };
  const texts = collectTexts(scene.objs).map(o => ({ o, size: o.fontSize }));
  const labels = labelFactor(opts);
  if (id !== 'screen' || opts.weight || opts.labelScale) {
    liveTheme(scene.theme, id);
    styleScene(scene, id, opts);
    for (const t of texts) t.o.fontSize = newFont(t.size, sp, labels);
  }
  // Objects that carry their own colour (e.g. the white object arrow of a construction) were meant for a dark stage: ink them as well.
  const styled = [];
  if (id !== 'screen' || opts.weight || opts.labelScale) {
    const objFactor = sp.obj / sp.ls;   // style widths are drawn times lengthScale (see transformSceneJson)
    const walkStyles = objs => {
      for (const o of objs || []) {
        if (!o) continue;
        for (const k of ['lineStyle', 'strokeStyle']) {
          const st = o[k];
          if (!st || typeof st !== 'object') continue;
          styled.push([st, st.color, st.width]);
          if (sp.light && st.color && typeof st.color.r === 'number') st.color = inkOnWhite(id, st.color);
          if (typeof st.width === 'number') st.width = Math.round(st.width * objFactor * 100) / 100;
        }
        if (Array.isArray(o.objs)) walkStyles(o.objs);
      }
    };
    walkStyles(scene.objs);
  }
  const redraw = () => { if (opts.redraw !== false && app.simulator && typeof app.simulator.updateSimulation === 'function') app.simulator.updateSimulation(true, true); };
  redraw();
  let done = false;
  return function restore() {
    if (done) return;
    done = true;
    for (const k of Object.keys(scene.theme)) delete scene.theme[k];
    Object.assign(scene.theme, saved.theme);
    scene.lengthScale = saved.lengthScale;
    for (const t of texts) t.o.fontSize = t.size;
    for (const [st, c, w] of styled) { st.color = c; st.width = w; }
    redraw();
  };
}
