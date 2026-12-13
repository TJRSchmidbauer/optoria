/* SPDX-License-Identifier: Apache-2.0. Optoria look of the stage for the projector (dark / bright and bold / black and white) and label size.
 * One shared controller, used by the stage bar (while editing) and the presentation bar. The look is only a way of drawing: scene data, undo points and files never contain it (see present-look.mjs). */
import { reactive } from 'vue';
import { app } from '../services/app.js';
import { TextLabel } from '../../core/sceneObjs.js';
import { createPresentLook, PRESENT_LOOKS } from './present-look.mjs';

const KEY = 'optoria.look';
const saved = (() => { try { const v = JSON.parse(localStorage.getItem(KEY) || 'null'); return v && PRESENT_LOOKS.some(l => l.id === v.id) ? v : null; } catch { return null; } })();
/** The look is a preference of this device (a teacher's laptop at the projector), not part of any project. */
export const look = reactive({ id: saved ? saved.id : 'dark', labels: saved && [1, 1.5, 2].includes(saved.labels) ? saved.labels : 1, weight: saved && ['fine', 'normal', 'bold'].includes(saved.weight) ? saved.weight : 'normal' });
export const isDefault = () => look.id === 'dark' && look.labels === 1 && look.weight === 'normal';
let ctl = null, ctlScene = null, listening = false;

const mark = () => { for (const l of PRESENT_LOOKS) document.documentElement.classList.toggle('o-pl-' + l.id, look.id === l.id); };

/** The controller belongs to one scene object: after a load that replaced the scene, start a new one and draw the same look again. */
export function controller() {
  if (ctl && ctlScene !== app.scene) { try { ctl.end({ keepView: true }); } catch { /* old scene is gone */ } ctl = null; }
  if (!ctl && app.scene) {
    ctl = createPresentLook(app, TextLabel);
    ctlScene = app.scene;
    if (!isDefault()) ctl.set(look.id, look.labels, look.weight);
  }
  if (!listening && app.editor?.on) {
    listening = true;
    const again = () => { controller()?.refresh(); };
    for (const ev of ['undo', 'redo', 'sceneLoaded']) app.editor.on(ev, again);
  }
  return ctl;
}

export function setLook(id = look.id, labels = look.labels, weight = look.weight) {
  look.id = id; look.labels = labels; look.weight = weight;
  controller()?.set(id, labels, weight);
  mark();
  try { if (isDefault()) localStorage.removeItem(KEY); else localStorage.setItem(KEY, JSON.stringify({ id, labels, weight })); } catch { /* storage blocked */ }
}

/** After the editor is ready: draw the look saved on this device. */
export function restoreLook() { if (!isDefault()) { controller(); mark(); } }
