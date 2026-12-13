/* SPDX-License-Identifier: Apache-2.0. Presentation look: shows the LIVE scene the way the projector needs it, for as long as the presentation lasts.
 *
 * Built on applyProfile (export-profiles.mjs). Nothing of this is part of the project:
 *  - while a look is active, scene.toJSON() answers with the original values, so undo points and saved files never contain the projector look;
 *  - end() puts back theme, line scale, label sizes and the view (scale, origin) exactly as they were before the presentation.
 * Pure logic, the app service is passed in (testable with a stub). */
import { applyProfile, inkOnWhite } from './export-profiles.mjs';

export const PRESENT_LOOKS = [
  { id: 'dark', profile: 'screen', de: 'Dunkel mit Farblinien', en: 'Dark, colour lines', dde: 'Schwarzer Hintergrund, leuchtende Strahlen', den: 'Black background, glowing rays' },
  { id: 'beamer', profile: 'beamer', de: 'Beamer (hell, kräftig)', en: 'Projector (bright, bold)', dde: 'Weiß, dicke Linien, große Schrift', den: 'White, thick lines, large labels' },
  { id: 'textbook', profile: 'textbook', de: 'Lehrbuch (weiß)', en: 'Textbook (white)', dde: 'Weiß, feine klare Farblinien', den: 'White, fine clear colour lines' },
  { id: 'print', profile: 'print-color', de: 'Arbeitsblatt farbig', en: 'Worksheet, colour', dde: 'Weiß, gedeckte Farben, spart Tinte', den: 'White, muted colours, saves ink' },
  { id: 'gray', profile: 'grayscale', de: 'Arbeitsblatt grau', en: 'Worksheet, gray', dde: 'Weiß, alles in Grautönen', den: 'White, all in shades of gray' },
  { id: 'bw', profile: 'bw', de: 'Schwarz-Weiß', en: 'Black and white', dde: 'Nur Schwarz, Strahlen per Linienmuster', den: 'Black only, rays by line pattern' },
];
export const ZOOM_STEP = 1.25, ZOOM_MIN = 0.2, ZOOM_MAX = 12;

const texts = (objs, out = []) => {
  for (const o of objs || []) {
    if (!o) continue;
    if (o.constructor && o.constructor.type === 'TextLabel' && typeof o.fontSize === 'number') out.push(o);
    if (Array.isArray(o.objs)) texts(o.objs, out);
  }
  return out;
};

/**
 * @param {object} app - the app service ({ scene, editor, simulator }).
 * @param {Function} [textClass] - the TextLabel class. With it, label sizes are enlarged only while drawing (size on the screen: at least 24 px, times the
 *   label factor), so the objects, the puzzle lock, undo and files never see a changed size. Without it the sizes of the objects are changed and put back.
 */
export function createPresentLook(app, textClass = null) {
  const scene = app.scene;
  const view = scene ? { scale: scene.scale, origin: { x: scene.origin.x, y: scene.origin.y } } : null;
  let restore = null, current = { look: 'dark', labels: 1, weight: 'normal' }, ownToJSON = false, ownOrig = null;

  const redraw = () => { if (app.simulator && typeof app.simulator.updateSimulation === 'function') app.simulator.updateSimulation(false, true); };
  const apply = () => {
    const spec = PRESENT_LOOKS.find(l => l.id === current.look) || PRESENT_LOOKS[0];
    if (spec.profile === 'screen' && current.labels === 1 && current.weight === 'normal') return null;
    const before = textClass ? texts(app.scene.objs).map(o => [o, o.fontSize]) : [];
    const undo = applyProfile(app, spec.profile, { labelScale: current.labels, weight: current.weight, redraw: false });
    for (const [o, size] of before) o.fontSize = size;   // sizes are applied while drawing instead (see textClass)
    return undo;
  };
  /** Size of a label on the stage: wanted at least 24 px on the screen in a projector look (scene units = px / scale). */
  const fontFor = (size) => {
    const labels = current.labels, spec = PRESENT_LOOKS.find(l => l.id === current.look) || PRESENT_LOOKS[0];
    const minPx = spec.profile === 'screen' && labels === 1 ? 0 : (spec.profile === 'beamer' || spec.profile === 'bw' || labels > 1 ? 24 * labels : 0);
    return Math.max(size * labels, minPx / ((app.scene && app.scene.scale) || 1));
  };
  let origDraw = null;
  const hookText = () => {
    if (!textClass || origDraw) return;
    origDraw = textClass.prototype.draw;
    textClass.prototype.draw = function (...args) {
      if (!restore || (this.scene && this.scene !== app.scene)) return origDraw.apply(this, args);   // private scenes (export, preview) are drawn plain
      const size = this.fontSize, style = this.fillStyle, spec = PRESENT_LOOKS.find(l => l.id === current.look) || PRESENT_LOOKS[0];
      const light = spec.profile !== 'screen', ctx = args[0] && args[0].ctx;
      this.fontSize = fontFor(size);
      const halo = Math.max(2, 0.28 * this.fontSize), recolored = light && style && style.color;
      // A colour set on the label itself (not from the theme) was meant for a dark stage: make it ink.
      if (recolored) this.fillStyle = { ...style, color: inkOnWhite(spec.profile, style.color) };
      // Labels sit on top of dense rays: a white outline keeps them readable.
      const plain = ctx && ctx.fillText;
      if (light && ctx && plain) ctx.fillText = function (text, x, y, ...rest) {
        ctx.save(); ctx.lineJoin = 'round'; ctx.lineWidth = halo; ctx.strokeStyle = '#FFFFFF'; ctx.strokeText(text, x, y); ctx.restore();
        return plain.call(ctx, text, x, y, ...rest);
      };
      try { return origDraw.apply(this, args); } finally { this.fontSize = size; if (recolored) this.fillStyle = style; if (light && ctx && plain) delete ctx.fillText; }
    };
  };
  const unhookText = () => { if (origDraw) { textClass.prototype.draw = origDraw; origDraw = null; } };
  const clear = () => { if (restore) { restore(); restore = null; } };
  /** Without the look, ask for the data: undo points and files stay free of it. */
  const hook = () => {
    if (ownToJSON || !app.scene) return;
    const sc = app.scene, orig = sc.toJSON;
    ownToJSON = true;
    ownOrig = Object.prototype.hasOwnProperty.call(sc, 'toJSON') ? orig : null;
    sc.toJSON = function (...args) {
      if (!restore) return orig.apply(this, args);
      const r = restore; restore = null; r.call(null);
      try { return orig.apply(this, args); } finally { restore = apply(); }
    };
    sc.__optoriaPresentOrig = orig;
  };
  const unhook = () => {
    if (!ownToJSON) return;
    ownToJSON = false;
    const sc = scene;
    if (sc && sc.__optoriaPresentOrig) { if (ownOrig) sc.toJSON = ownOrig; else delete sc.toJSON; delete sc.__optoriaPresentOrig; }
    ownOrig = null;
  };

  return {
    get state() { return { ...current }; },
    set(look, labels = current.labels, weight = current.weight) {
      if (app.scene !== scene) return;
      clear();
      current = { look, labels, weight };
      restore = apply();
      if (restore) { hook(); hookText(); }
      redraw();
    },
    /** The scene was replaced by undo/redo or a load: draw the look again on the new data. */
    refresh() {
      if (app.scene !== scene || !restore) return;
      this.set(current.look, current.labels, current.weight);
    },
    zoom(factor) {
      const sc = app.scene, e = app.editor;
      if (!sc || !e || !e.canvas) return;
      const next = Math.min(view.scale * ZOOM_MAX, Math.max(view.scale * ZOOM_MIN, sc.scale * factor));
      const cx = e.canvas.clientWidth / 2, cy = e.canvas.clientHeight / 2;
      e.setScaleWithCenter(next, cx / sc.scale, cy / sc.scale);
    },
    resetView() {
      const sc = app.scene, e = app.editor;
      if (!sc || !view) return;
      sc.scale = view.scale; sc.origin = { ...view.origin };
      e?.emit?.('scaleChange');
      app.simulator?.updateSimulation?.(false, false);
    },
    /** End of the presentation: everything exactly as before. */
    end(opts = {}) {
      clear();
      unhook();
      unhookText();
      if (app.scene === scene) { if (!opts.keepView) this.resetView(); redraw(); }
      current = { look: 'dark', labels: 1, weight: 'normal' };
    },
  };
}
