/* SPDX-License-Identifier: Apache-2.0. Optoria puzzles: a puzzle scene holds named light sensors
 * (upstream Detector objects, also inside modules). A task's "puzzle.goals" says which sensor must
 * receive light ("lit"), must stay dark ("dark") or must receive at least a share of the light that a
 * reference sensor measures ("ratio"). The task pane polls the sensors while a puzzle is open. */

const EPS = 1e-6;

/** Sum of absolute detector power per sensor name, including detectors inside modules. */
export function sensorPowers(scene) {
  const out = {};
  const walk = (objs) => {
    for (const o of objs || []) {
      if (!o) continue;
      if (o.constructor?.type === 'Detector' && o.name) out[o.name] = (out[o.name] || 0) + Math.abs(o.power || 0);
      if (Array.isArray(o.objs)) walk(o.objs);
    }
  };
  walk(scene?.objs);
  return out;
}

/** Evaluate the goals of a puzzle against measured sensor powers. Missing sensors count as not met. */
export function evaluateGoals(goals, powers) {
  const results = goals.map((g) => {
    const p = powers[g.sensor];
    if (p === undefined) return { ...g, ok: false };
    if (g.want === 'lit') return { ...g, ok: p > EPS };
    if (g.want === 'dark') return { ...g, ok: p <= EPS };
    if (g.want === 'ratio') {
      const ref = powers[g.ref] || 0;
      return { ...g, ok: ref > EPS && p >= g.min * ref };
    }
    return { ...g, ok: false };
  });
  return { solved: results.length > 0 && results.every((r) => r.ok), results };
}

/* ---------------------------------------------------------------------------------------------
 * Puzzle lock. A puzzle names the parts a student may change ("puzzle.free" in tasks.js) and how:
 *   x | y | xy   move only along that axis (shape, size and every other property stay fixed)
 *   rigid        move and turn, shape and size stay fixed (glass prisms)
 *   geom         move, turn and change length (mirror ends); other properties stay fixed
 *   geomY        like geom, but only vertically (wall mirror)
 *   p2           the first point stays, the second one moves (laser that can only be turned)
 * "bounds" keeps the part inside a range, "labels" lists scene indices of text labels that travel
 * with the part. Everything else in the scene is restored after every change, so delete, duplicate,
 * rotate, property fields, tools and the JSON editor cannot get around the lock. The guard works on
 * the scene model and therefore does not depend on which control triggered the change.
 * --------------------------------------------------------------------------------------------- */

const TOL = 1e-6;
const POINT_KEYS = ['p1', 'p2', 'p3'];

/** Compare two JSON values, numbers with a small tolerance. */
export function closeJson(a, b) {
  if (typeof a === 'number' && typeof b === 'number') return Math.abs(a - b) <= TOL * Math.max(1, Math.abs(a), Math.abs(b));
  if (a === null || b === null || typeof a !== 'object' || typeof b !== 'object') return a === b;
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  const ka = Object.keys(a), kb = Object.keys(b);
  if (ka.length !== kb.length) return false;
  return ka.every((k) => k in b && closeJson(a[k], b[k]));
}

const isPt = (p) => p && typeof p.x === 'number' && typeof p.y === 'number';

/** The coordinate holders of a serialized object, in a fixed order. */
function pointsOf(o) {
  const out = [];
  for (const k of POINT_KEYS) if (isPt(o[k])) out.push(o[k]);
  if (Array.isArray(o.points)) for (const p of o.points) if (isPt(p)) out.push(p);
  if (Array.isArray(o.path)) for (const p of o.path) if (isPt(p)) out.push(p);
  if (!out.length && typeof o.x === 'number' && typeof o.y === 'number') out.push(o);
  return out;
}

const clone = (o) => JSON.parse(JSON.stringify(o));

export function centroid(o) {
  const pts = pointsOf(o);
  if (!pts.length) return { x: 0, y: 0 };
  return { x: pts.reduce((s, p) => s + p.x, 0) / pts.length, y: pts.reduce((s, p) => s + p.y, 0) / pts.length };
}

export function translated(o, dx, dy) {
  const c = clone(o);
  for (const p of pointsOf(c)) { p.x += dx; p.y += dy; }
  return c;
}

/** The object without any coordinates: what must not change for a pure move. */
function withoutPoints(o) {
  const c = clone(o);
  for (const p of pointsOf(c)) { p.x = 0; p.y = 0; }
  return c;
}

const clamp = (v, r) => (r ? Math.min(r[1], Math.max(r[0], v)) : v);

/**
 * Bring a serialized object back inside what its rule allows.
 * @param {object} base - The object as the puzzle starts.
 * @param {object} cur - The object as it is now.
 * @param {object} rule - Entry of puzzle.free.
 * @param {object} [last] - The last allowed state (used when no projection exists).
 * @returns {object} The allowed object (cur itself when nothing had to change).
 */
export function constrainObject(base, cur, rule, last = base) {
  const mode = rule.mode;
  const bp = pointsOf(base), cp = pointsOf(cur);
  if (cur.type !== base.type || bp.length !== cp.length) return clone(last);
  if (mode === 'x' || mode === 'y' || mode === 'xy') {
    const b = centroid(base), c = centroid(cur);
    let dx = mode === 'y' ? 0 : c.x - b.x, dy = mode === 'x' ? 0 : c.y - b.y;
    if (rule.bounds) { dx = clamp(b.x + dx, rule.bounds.x) - b.x; dy = clamp(b.y + dy, rule.bounds.y) - b.y; }
    const want = translated(base, dx, dy);
    return closeJson(want, cur) ? cur : want;
  }
  // The remaining modes keep every property except the coordinates.
  const fixed = closeJson(withoutPoints(base), withoutPoints(cur));
  if (mode === 'rigid') {
    const d = (pts, i, j) => Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y);
    let rigid = fixed;
    for (let i = 0; rigid && i < bp.length; i++) for (let j = i + 1; j < bp.length; j++) if (Math.abs(d(bp, i, j) - d(cp, i, j)) > 1e-3) { rigid = false; break; }
    return rigid ? cur : clone(last);
  }
  const want = fixed ? clone(cur) : (() => { const w = clone(base); const wp = pointsOf(w); cp.forEach((p, i) => { wp[i].x = p.x; wp[i].y = p.y; }); return w; })();
  const wp = pointsOf(want);
  if (mode === 'geomY') wp.forEach((p, i) => { p.x = bp[i].x; });
  else if (mode === 'p2') { wp[0].x = bp[0].x; wp[0].y = bp[0].y; }
  else if (mode !== 'geom') return clone(last);
  return closeJson(want, cur) ? cur : want;
}

/**
 * Lock a loaded puzzle scene. `host` supplies the live objects so the guard also works in tests:
 * { scene: { objs, modules }, editor?: { addingObjType, isConstructing, selectObj }, rebuild(json) -> object }
 * @returns {{ enforce: () => boolean, base: object[], rules: Map }} enforce() returns true if it repaired something.
 */
export function createPuzzleGuard(host, free) {
  const { scene } = host;
  const base = scene.objs.map((o) => o.serialize());
  const baseModules = JSON.stringify(scene.modules || {});
  const rules = new Map(), follow = new Map();
  for (const r of free || []) {
    const i = base.findIndex((o) => o.name === r.name);
    if (i < 0) continue;
    rules.set(i, r);
    for (const l of r.labels || []) follow.set(l, i);
  }
  let good = base.map(clone);
  const sig = (list) => list.map((o) => o.type + ':' + (o.name || '')).join('|');
  const baseSig = sig(base);

  function enforce() {
    let repaired = false;
    if (host.editor) {
      if (host.editor.addingObjType) { host.editor.addingObjType = ''; repaired = true; }
      if (host.editor.isConstructing) { host.editor.isConstructing = false; repaired = true; }
    }
    if (JSON.stringify(scene.modules || {}) !== baseModules) { scene.modules = JSON.parse(baseModules); repaired = true; }
    // The export frame (CropBox) is a tool, not a part of the puzzle: it may come and go, everything else stays locked.
    const all = scene.objs.map((o) => o.serialize());
    const idx = all.map((_, i) => i).filter((i) => all[i].type !== 'CropBox');
    const crops = scene.objs.filter((_, i) => all[i].type === 'CropBox');
    const cur = idx.map((i) => all[i]);
    if (sig(cur) !== baseSig) {
      // Something was deleted, duplicated or added: put every part back as it was last allowed.
      scene.objs.splice(0, scene.objs.length, ...good.map((j) => host.rebuild(clone(j))), ...crops);
      host.editor?.selectObj?.(-1);
      return true;
    }
    const next = cur.map((c, i) => {
      const rule = rules.get(i);
      if (rule) return constrainObject(base[i], c, rule, good[i]);
      return follow.has(i) || closeJson(c, base[i]) ? c : clone(base[i]);
    });
    for (const [l, owner] of follow) {
      const from = centroid(base[owner]), to = centroid(next[owner]);
      const want = translated(base[l], to.x - from.x, to.y - from.y);
      if (!closeJson(want, next[l])) next[l] = want;
    }
    next.forEach((j, i) => { if (j !== cur[i]) { scene.objs[idx[i]] = host.rebuild(j); repaired = true; } });
    good = next.map(clone);
    return repaired;
  }
  return { enforce, base, rules };
}

/** Reset the undo history so that the scene that was just loaded is the starting point. */
export function resetUndoBase(editor) {
  if (!editor) return;
  const json = editor.scene.toJSON();
  editor.undoData = [json];
  editor.undoIndex = editor.undoLBound = editor.undoUBound = 0;
  editor.lastActionJson = json;
  editor.lastActionTime = 0;
}
