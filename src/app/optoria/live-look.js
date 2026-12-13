/* SPDX-License-Identifier: Apache-2.0. Optoria look of the stage for the projector (dark / bright and bold / black and white) and label size.
 * One shared controller, used by the stage bar (while editing) and the presentation bar. The look is only a way of drawing: scene data, undo points and files never contain it (see present-look.mjs). */
import { reactive } from 'vue';
import { app } from '../services/app.js';
import { TextLabel } from '../../core/sceneObjs.js';
import { createPresentLook, PRESENT_LOOKS } from './present-look.mjs';

export const look = reactive({ id: 'dark', labels: 1 });
let ctl = null, ctlScene = null, listening = false;

const mark = () => { for (const l of PRESENT_LOOKS) document.documentElement.classList.toggle('o-pl-' + l.id, look.id === l.id); };

/** The controller belongs to one scene object: after a load that replaced the scene, start a new one and draw the same look again. */
export function controller() {
  if (ctl && ctlScene !== app.scene) { try { ctl.end({ keepView: true }); } catch { /* old scene is gone */ } ctl = null; }
  if (!ctl && app.scene) {
    ctl = createPresentLook(app, TextLabel);
    ctlScene = app.scene;
    if (look.id !== 'dark' || look.labels !== 1) ctl.set(look.id, look.labels);
  }
  if (!listening && app.editor?.on) {
    listening = true;
    const again = () => { controller()?.refresh(); };
    for (const ev of ['undo', 'redo', 'sceneLoaded']) app.editor.on(ev, again);
  }
  return ctl;
}

export function setLook(id, labels = look.labels) {
  look.id = id; look.labels = labels;
  controller()?.set(id, labels);
  mark();
}
