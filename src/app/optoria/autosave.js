/* SPDX-License-Identifier: Apache-2.0. Optoria local autosave: pure logic (no DOM, no Vue).
 * Nothing is stored unless the user agreed. The data never leaves the device. */

import { sanitizeLook } from './export-profiles.mjs';

export const AUTOSAVE_FORMAT = 'optoria-autosave';
export const AUTOSAVE_VERSION = 1;
export const CONSENT_KEY = 'optoria-autosave-consent';
export const WORK_CONSENT_KEY = 'optoria-work-consent';
export const WORK_PREFIXES = ['optoria-task-', 'optoria-measure-'];
export const DATA_PREFIX = 'optoria-autosave:';
export const STARTED_KEY = 'optoria-started';
export const MAX_TABS = 30;
export const MAX_OBJS = 1000;
export const MAX_BYTES = 8000000;

const FORBIDDEN = ['__proto__', 'constructor', 'prototype', 'backgroundImage', 'backgroundImageUrl'];

function inspect(v, depth = 0) {
  if (depth > 50) throw new Error('depth');
  if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) {
    if (FORBIDDEN.includes(k)) throw new Error('property');
    inspect(x, depth + 1);
  }
}

/**
 * Serialize a project for local storage.
 * @param {{workspace: string, active: number, tabs: {title: string, scene: object}[]}} project
 * @param {number} [now] - Timestamp in ms.
 * @returns {string} JSON text with format marker and version field.
 */
export function serializeProject(project, now = Date.now()) {
  const tabs = project.tabs.slice(0, MAX_TABS).map(tab => ({ title: String(tab.title ?? '').slice(0, 100), scene: tab.scene || { version: 5, objs: [] }, ...(sanitizeLook(tab.look) ? { look: tab.look } : {}) }));
  const active = Number.isInteger(project.active) && project.active >= 0 && project.active < tabs.length ? project.active : 0;
  return JSON.stringify({ format: AUTOSAVE_FORMAT, version: AUTOSAVE_VERSION, workspace: project.workspace, savedAt: now, active, tabs });
}

/**
 * Validate stored text. Returns null for anything unknown, newer or damaged, so a bad
 * entry never blocks the app.
 * @returns {{workspace: string, savedAt: number, active: number, tabs: {title: string, scene: object}[]} | null}
 */
export function parseProject(text) {
  try {
    if (typeof text !== 'string' || !text || text.length > MAX_BYTES) return null;
    const p = JSON.parse(text);
    if (!p || p.format !== AUTOSAVE_FORMAT || p.version !== AUTOSAVE_VERSION) return null;
    if (!Array.isArray(p.tabs) || !p.tabs.length || p.tabs.length > MAX_TABS) return null;
    if (!Number.isInteger(p.active) || p.active < 0 || p.active >= p.tabs.length) return null;
    for (const tab of p.tabs) {
      if (typeof tab.title !== 'string' || tab.scene?.version !== 5 || !Array.isArray(tab.scene.objs) || tab.scene.objs.length > MAX_OBJS) return null;
      inspect(tab.scene);
    }
    return { workspace: String(p.workspace), savedAt: Number(p.savedAt) || 0, active: p.active, tabs: p.tabs.map(({ title, scene, look }) => ({ title, scene, look: sanitizeLook(look) })) };
  } catch { return null; }
}

/** True if the project holds at least one object in any tab. */
export function hasContent(project) {
  return !!project?.tabs?.some(tab => tab.scene?.objs?.length);
}

/**
 * Autosave store. `local` holds the consent flag and the data (only after consent),
 * `session` only remembers a refusal until the tab closes.
 * @param {Storage} local
 * @param {Storage} session
 */
export function createStore(local, session) {
  const dataKey = ws => DATA_PREFIX + ws;
  const work = new Map();
  const isWork = key => WORK_PREFIXES.some(prefix => key.startsWith(prefix));
  const store = {
    /** @returns {'on'|'off'|'unset'} */
    consent() {
      try { if (local.getItem(CONSENT_KEY) === 'on') return 'on'; } catch { /* unavailable */ }
      try { if (session.getItem(CONSENT_KEY) === 'off') return 'off'; } catch { /* unavailable */ }
      return 'unset';
    },
    workConsent() { try { return local.getItem(WORK_CONSENT_KEY) === 'on' && store.consent() === 'on'; } catch { return false; } },
    readWork(key) {
      if (!isWork(key)) return null;
      if (work.has(key)) return work.get(key);
      if (!store.workConsent()) return null;
      try { return local.getItem(key); } catch { return null; }
    },
    writeWork(key, text) {
      if (!isWork(key)) return false;
      work.set(key, text);
      if (!store.workConsent()) return true; // memory only, lost on reload
      try { local.setItem(key, text); return true; } catch { return false; }
    },
    setConsent(on) {
      if (on) { try {
        // Old releases persisted task work without separate consent. Never reveal that
        // previous learner's data when a new user opts in on a shared device.
        if (!store.workConsent()) {
          const stale = [];
          for (let i = 0; i < local.length; i++) { const k = local.key(i); if (k && isWork(k)) stale.push(k); }
          stale.forEach(k => local.removeItem(k));
        }
        local.setItem(CONSENT_KEY, 'on'); local.setItem(WORK_CONSENT_KEY, 'on'); session.removeItem(CONSENT_KEY); for (const [k,v] of work) local.setItem(k,v); } catch { return false; } return true; }
      store.clear(false);
      try { session.setItem(CONSENT_KEY, 'off'); } catch { /* unavailable */ }
      return true;
    },
    /** Writes only after consent. Returns 'saved', 'no-consent' or 'failed' (quota, storage blocked). */
    save(project) {
      if (store.consent() !== 'on') return 'no-consent';
      try { local.setItem(dataKey(project.workspace), serializeProject(project)); return 'saved'; } catch { return 'failed'; }
    },
    load(workspace) {
      if (store.consent() !== 'on') return null;
      try { return parseProject(local.getItem(dataKey(workspace))); } catch { return null; }
    },
    has(workspace) { return !!store.load(workspace); },
    /** Deletes all autosave data and the consent flag. */
    clear(clearMemory = true) {
      if (clearMemory) work.clear();
      try {
        const keys = [];
        for (let i = 0; i < local.length; i++) { const k = local.key(i); if (k && (k === CONSENT_KEY || k === WORK_CONSENT_KEY || k.startsWith(DATA_PREFIX) || isWork(k))) keys.push(k); }
        keys.forEach(k => local.removeItem(k));
      } catch { /* unavailable */ }
    },
    clearData(workspace) { try { local.removeItem(dataKey(workspace)); } catch { /* unavailable */ } },
  };
  return store;
}

/**
 * Should the Studio construction sheet open at start? Only for an empty stage when no scene was
 * chosen in this session and nothing is waiting to be restored.
 */
export function shouldOpenStarterSheet(session, store) {
  try { if (session.getItem(STARTED_KEY)) return false; } catch { /* unavailable */ }
  return !store.has('studio');
}

export function markStarted(session) { try { session.setItem(STARTED_KEY, '1'); } catch { /* unavailable */ } }
