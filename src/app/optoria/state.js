/* SPDX-License-Identifier: Apache-2.0. Optoria shared UI state. */
import { reactive, watch } from 'vue';
import { app } from '../services/app.js';
import CanvasRenderer from '../../core/CanvasRenderer.js';
import { restoreLook } from './live-look.js';
import { createStore, shouldOpenStarterSheet, markStarted } from './autosave.js';

const narrow = () => window.matchMedia('(max-width: 899px)').matches;
const params = new URL(location.href).searchParams;

/** Local autosave: only active after the user agreed (see OptoriaAutosave.vue). */
export const autosaveStore = (() => { try { return createStore(localStorage, sessionStorage); } catch { return createStore({ getItem() { return null; }, setItem() { throw new Error('off'); }, removeItem() {}, key() { return null; }, length: 0 }, { getItem() { return null; }, setItem() {}, removeItem() {} }); } })();
export const autosaveState = reactive({ consent: autosaveStore.consent(), ask: false, offer: false, savedAt: 0, error: false });
/** Studio tabs register here so autosave can read and restore the whole project. */
export const projectBridge = { get: null, restore: null };
const starterSheet = () => { try { return shouldOpenStarterSheet(sessionStorage, autosaveStore); } catch { return true; } };

const workspace = ['studio','lab','learn'].includes(params.get('workspace')) ? params.get('workspace') : 'lab';
export const ui = reactive({
  workspace,
  lang: window.lang === 'en' ? 'en' : 'de',
  /** Right-hand panel (bottom sheet on narrow screens). */
  sidebarOpen: !narrow() || params.has('task'),
  panel: workspace==='learn'||params.has('task')?'task':'view',
  /** Modal sheet: null | 'library' | 'examples' | 'construction' | 'tools' | 'teacher' | 'info' */
  sheet: params.has('task')?null:workspace==='learn'?'library':workspace==='studio'&&starterSheet()?'construction':null,
  menu: false,
  present: false,
  /** Look chosen in the Studio header for this experiment (export profile id, '' = none). Preselected in the export dialog, kept per tab. */
  look: '',
  expert: false,
  taskId: params.get('task') || '',
  /** Task id whose setup should load right away (teacher shortcut from the library). */
  autoload: '',
  /** Task opened from a local file (not part of the built-in library). */
  localTask: null,
  tool: '',
  /** An object is selected / how many objects the scene has (for the stage hint). */
  selected: false,
  objCount: 0,
  canUndo: false,
  canRedo: false,
  completedVersion: 0,
  workResetVersion: 0,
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
    ui.selected = editor.selectedObjIndex >= 0;
    ui.objCount = app.scene?.objs?.length || 0;
  };
  for (const ev of ['newUndoPoint', 'undo', 'redo', 'sceneLoaded', 'newAction', 'selectionChange']) editor.on(ev, sync);
  // A scene was chosen or drawn: the Studio start sheet must not open again after a reload in this session.
  const started = () => { try { if (app.scene?.objs?.length) markStarted(sessionStorage); } catch { /* storage blocked */ } };
  editor.on('newUndoPoint', started); editor.on('sceneLoaded', started);
  sync();
  restoreLook();
  // Smooth dragging: while the pointer moves an object, skip the expensive colour pass (a full-canvas pixel loop per frame, slow on tablets).
  // After the release one full render restores the final colours.
  let down = false, deferred = false;
  const finish = () => {
    down = false;
    if (!deferred) return;
    deferred = false;
    CanvasRenderer.deferColorTransform = false;
    setTimeout(() => app.simulator?.updateSimulation?.(false, false), 30);
  };
  const onStage = e => e.target && e.target.tagName === 'CANVAS' && /^canvas/.test(e.target.id || '');
  window.addEventListener('pointerdown', e => { down = onStage(e); }, true);
  window.addEventListener('pointermove', () => { if (down && !deferred && app.scene?.simulateColors) { deferred = true; CanvasRenderer.deferColorTransform = true; } }, true);
  window.addEventListener('pointerup', finish, true);
  window.addEventListener('pointercancel', finish, true);
}

/**
 * After loading a scene, fit the area it was authored for into the part of the stage
 * that header, panel and tool capsule leave free. Upstream fits it into the whole
 * viewport, anchored top left, which hides it behind the panel on tablets.
 * @param {object} json - The scene data as loaded (needs width, height, scale, origin).
 */
export function centerStageInFreeArea(json) {
  const scene = app.scene;
  if (!scene?.origin || !json?.origin || !json.width || !json.height || !json.scale) return;
  const css = getComputedStyle(document.documentElement);
  const W = window.innerWidth, H = window.innerHeight;
  const narrow = window.matchMedia('(max-width: 899px)').matches;
  const open = !!document.querySelector('.o-panel.is-open');
  const side = open && !narrow ? parseFloat(css.getPropertyValue('--o-side-w')) || 0 : 0;
  const sheet = open && narrow ? H * 0.46 : 0;
  const header = ui.present ? 0 : parseFloat(css.getPropertyValue('--o-header')) || 0;
  const top = header + (document.querySelector('.o-density')?.offsetHeight || 0) + 12;
  const capsule = (document.querySelector('.o-capsule')?.offsetHeight || 0) + 24;
  const fw = Math.max(W - side, 200), fh = Math.max(H - top - sheet - capsule, 160);
  const factor = Math.max(json.width / fw, json.height / fh);
  scene.scale = json.scale / factor;
  scene.origin.x = json.origin.x / factor + (fw - json.width / factor) / 2;
  scene.origin.y = json.origin.y / factor + header + (fh - json.height / factor) / 2 + (top - header);
  app.editor?.emit?.('scaleChange');
  app.simulator?.updateSimulation();
}

export function download(name, blob) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/** Central URL rewriting: keeps the language as the first bare `?de`/`?en` token, applies `mutate` to the other parameters. */
export function buildUrl(mutate, { fresh = false, clearHash = false, lang = ui.lang } = {}) {
  const u = new URL(location.href);
  const p = fresh ? new URLSearchParams() : u.searchParams;
  mutate(p);
  p.delete('de'); p.delete('en'); p.delete('lang');
  if (clearHash) u.hash = '';
  const rest = p.toString();
  u.search = '?' + (lang === 'en' ? 'en' : 'de') + (rest ? '&' + rest : '');
  return u;
}
export function replaceUrl(mutate, opts) { history.replaceState(history.state, '', buildUrl(mutate, opts).href); }
export function switchWorkspace(name){if(!['studio','lab','learn'].includes(name))return;ui.workspace=name;ui.menu=false;ui.present=false;replaceUrl(p=>p.set('workspace',name));if(name==='learn'){showPanel('task');openSheet('library')}else if(name==='studio'){showPanel('view');openSheet('construction')}else{ui.sheet=null;showPanel('view')}}
