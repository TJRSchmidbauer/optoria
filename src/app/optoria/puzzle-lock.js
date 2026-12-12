/* SPDX-License-Identifier: Apache-2.0. Optoria puzzle lock, browser part: hooks the guard from puzzle.js
 * into the simulator and editor so that every change to the scene model is checked, whichever control made it. */
import * as sceneObjs from '../../core/sceneObjs.js';
import { createPuzzleGuard } from './puzzle.js';

let active = null;
let busy = false;
const sig = (objs) => objs.map((o) => o.constructor.type + ':' + (o.name || '')).join('|');

function run() {
  if (!active || busy) return;
  busy = true;
  try {
    if (active.scene !== active.app.scene) { active = null; return; }
    active.guard.enforce();
  } finally { busy = false; }
}

/** Make sure the hooks sit on the current simulator and editor (the engine switch replaces the simulator). */
export function hookPuzzleLock(app) {
  const sim = app.simulator, editor = app.editor;
  if (sim && !sim.__optoriaGuard) {
    sim.__optoriaGuard = true;
    const orig = sim.updateSimulation;
    sim.updateSimulation = function (...args) { run(); return orig.apply(this, args); };
  }
  if (editor && !editor.__optoriaGuard) {
    editor.__optoriaGuard = true;
    const orig = editor.onActionComplete;
    editor.onActionComplete = function (...args) { run(); return orig.apply(this, args); };
    // Any scene that does not have the puzzle's parts (another file, example, new scene) ends the lock.
    editor.on('sceneLoaded', () => { if (active && sig(app.scene.objs) !== active.sig) unlockPuzzle(active.ui); });
  }
}

/**
 * Lock the scene that is loaded right now to the parts a puzzle frees.
 * @param {object} app - The app service (scene, editor, simulator).
 * @param {object} ui - Shared Optoria state; ui.puzzleLock tells the interface that tools and transforms are limited.
 * @param {object[]} free - puzzle.free of the task.
 */
export function lockPuzzle(app, ui, free) {
  const scene = app.scene;
  hookPuzzleLock(app);
  const guard = createPuzzleGuard({ scene, editor: app.editor, rebuild: (j) => new sceneObjs[j.type](scene, j) }, free);
  active = { app, ui, scene, guard, sig: sig(scene.objs) };
  ui.puzzleLock = { free: (free || []).map((r) => ({ name: r.name, mode: r.mode })) };
  if (app.editor) app.editor.addingObjType = '';
  ui.tool = '';
}

export function unlockPuzzle(ui) {
  active = null;
  if (ui) ui.puzzleLock = null;
}

export const isPuzzleLocked = () => !!active;
