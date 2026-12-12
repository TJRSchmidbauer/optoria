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
