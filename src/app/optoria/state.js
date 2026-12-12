/* SPDX-License-Identifier: Apache-2.0. Optoria shared UI state. */
import { reactive, watch } from 'vue';
import { app } from '../services/app.js';

const narrow = () => window.matchMedia('(max-width: 899px)').matches;
const params = new URL(location.href).searchParams;

export const ui = reactive({
  lang: window.lang === 'en' ? 'en' : 'de',
  /** Right-hand panel (bottom sheet on narrow screens). */
  sidebarOpen: !narrow() || params.has('task'),
  panel: 'task',
  /** Modal sheet: null | 'library' | 'tools' | 'teacher' | 'info' */
  sheet: null,
  menu: false,
  present: false,
  expert: localStorage.getItem('optoria-expert') === '1',
  taskId: params.get('task') || '',
  /** Task opened from a local file (not part of the built-in library). */
  localTask: null,
  tool: '',
  canUndo: false,
  canRedo: false,
  completedVersion: 0,
});

watch(() => ui.expert, v => {
  try { localStorage.setItem('optoria-expert', v ? '1' : '0'); } catch { /* storage unavailable */ }
});

export const t = (de, en) => (ui.lang === 'en' ? en : de);

/** Select an upstream tool without the upstream toolbar UI. Empty id = move view. */
export function chooseTool(id) {
  app.hideWelcome?.();
  if (app.editor) app.editor.addingObjType = id;
  for (const suffix of ['', '_mobile']) {
    const input = document.getElementById('tool_' + id + suffix);
    if (input) input.checked = true;
  }
  ui.tool = id;
}

/** Trigger an action that upstream binds to a (hidden) toolbar control. */
export function clickUpstream(id) {
  const el = document.getElementById(id);
  if (el) el.click();
}

export function openSheet(name) {
  ui.menu = false;
  ui.sheet = name;
}

export function showPanel(name) {
  ui.panel = name;
  ui.sidebarOpen = true;
}

/** Keep undo/redo/tool state in sync with the editor. */
export function bindEditor() {
  const editor = app.editor;
  if (!editor || editor.__optoriaBound) return;
  editor.__optoriaBound = true;
  const sync = () => {
    ui.canUndo = editor.undoIndex !== editor.undoLBound;
    ui.canRedo = editor.undoIndex !== editor.undoUBound;
    ui.tool = editor.addingObjType || '';
  };
  for (const ev of ['newUndoPoint', 'undo', 'redo', 'sceneLoaded', 'newAction', 'selectionChange']) editor.on(ev, sync);
  sync();
}

/** After loading a scene, shift the view so it is centred in the part of the stage the panel leaves free. */
export function centerStageInFreeArea() {
  const scene = app.scene;
  if (!scene?.origin) return;
  const css = getComputedStyle(document.documentElement);
  const side = parseFloat(css.getPropertyValue('--o-side-w')) || 0;
  const sheet = document.querySelector('.o-panel.is-open') && window.matchMedia('(max-width: 899px)').matches
    ? document.querySelector('.o-panel').getBoundingClientRect().height : 0;
  const header = parseFloat(css.getPropertyValue('--o-header')) || 0;
  scene.origin.x -= side / 2;
  scene.origin.y += sheet ? -(sheet - header) / 2 : header / 2;
  app.simulator?.updateSimulation(true, true);
}

export function download(name, blob) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
