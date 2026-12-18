<!-- SPDX-License-Identifier: Apache-2.0. Optoria: optional local autosave. Off until the user agrees. Nothing leaves the device. -->
<template>
  <div v-if="mode === 'prompt' && (s.ask || s.offer) && !ui.sheet && !ui.present" class="o-autosave" role="region" :aria-label="L('Lokales Speichern', 'Local saving')">
    <template v-if="s.offer">
      <p class="o-autosave-text"><strong>{{ L('Letzten Stand wiederherstellen?', 'Restore the last state?') }}</strong> {{ L('Auf diesem Gerät liegt ein gesicherter Stand' + when + '.', 'A saved state' + when + ' is stored on this device.') }}</p>
      <div class="o-autosave-actions">
        <button class="o-btn o-autosave-btn" type="button" data-testid="autosave-discard" @click="discard">{{ L('Verwerfen', 'Discard') }}</button>
        <button class="o-btn o-autosave-btn" type="button" data-testid="autosave-restore" @click="restore">{{ L('Wiederherstellen', 'Restore') }}</button>
      </div>
    </template>
    <template v-else>
      <p class="o-autosave-text"><strong>{{ L('Arbeit lokal sichern?', 'Save your work locally?') }}</strong> {{ L('Optoria kann Projekte, Antworten und Messwerte in diesem Browser sichern, damit er nach dem Neuladen noch da ist. Die Daten bleiben auf diesem Gerät. Du kannst sie jederzeit unter ⋯ › Hilfe und Info löschen.', 'Optoria can keep projects, answers and measurements in this browser so it survives a reload. The data stays on this device. You can delete it any time under ⋯ › Help and info.') }}</p>
      <div class="o-autosave-actions">
        <button class="o-btn o-autosave-btn" type="button" data-testid="autosave-no" @click="decide(false)">{{ L('Nicht speichern', 'Do not save') }}</button>
        <button class="o-btn o-autosave-btn" type="button" data-testid="autosave-yes" @click="decide(true)">{{ L('Lokal speichern', 'Save locally') }}</button>
      </div>
    </template>
  </div>

  <section v-else-if="mode === 'section'" class="o-autosave-section">
    <h3 class="o-group-title">{{ L('Lokal speichern', 'Local saving') }}</h3>
    <p>{{ L('Nach Zustimmung sichert Optoria Projekte, Antworten und Messwerte lokal. Ohne Zustimmung bleiben Antworten und Messwerte nur bis zum Neuladen im Arbeitsspeicher. Eigene Aufgabendateien werden nicht automatisch gesichert. Es gibt keine Anfragen ins Netz und kein Konto. Wer das Gerät mitbenutzt, kann den Stand sehen. Auf geteilten Geräten besser aus lassen.', 'With consent Optoria stores projects, answers and measurements locally. Without consent answers and measurements stay in memory until reload. Imported tasks are not saved automatically. No network requests, no account. Anyone sharing this device could see the saved state, so leave it off on shared devices.') }}</p>
    <div class="o-autosave-actions">
      <button v-if="s.consent !== 'on' || !workEnabled" class="o-btn o-autosave-btn" type="button" data-testid="autosave-enable" @click="decide(true)">{{ L('Lokal speichern', 'Save locally') }}</button>
      <button v-else class="o-btn o-autosave-btn" type="button" data-testid="autosave-disable" @click="decide(false)">{{ L('Nicht mehr speichern', 'Stop saving') }}</button>
      <button class="o-btn o-autosave-btn" type="button" data-testid="autosave-delete" @click="wipe">{{ L('Lokale Daten löschen', 'Delete local data') }}</button>
    </div>
    <p class="o-meta" role="status" data-testid="autosave-status">{{ status }}</p>
  </section>
</template>

<script>
import { ui, t, autosaveStore as store, autosaveState as s, projectBridge } from '../optoria/state.js';
import { app } from '../services/app.js';
import { notify } from '../optoria/notice.mjs';
import { hasContent } from '../optoria/autosave.js';

let started = false;
let dirty = false;
let timer = null;

function currentProject() {
  if (ui.workspace === 'studio' && projectBridge.get) {
    const p = projectBridge.get();
    return p && { workspace: 'studio', ...p };
  }
  if (!app.scene || !app.editor) return null;
  return { workspace: ui.workspace, active: 0, tabs: [{ title: '', scene: JSON.parse(app.scene.toJSON()) }] };
}

function saveNow() {
  clearTimeout(timer);
  if (ui.workspace === 'learn' || s.consent !== 'on' || s.offer || !dirty) return;
  const p = currentProject();
  if (!p) return;
  const r = store.save(p);
  s.error = r === 'failed';
  if (r === 'saved') s.savedAt = Date.now();
}

function resetUndoBase() {
  const e = app.editor, json = app.scene.toJSON();
  e.undoData = [json]; e.undoIndex = e.undoLBound = e.undoUBound = 0; e.lastActionJson = json; e.lastActionTime = 0;
  ui.canUndo = false; ui.canRedo = false;
}

export default {
  name: 'OptoriaAutosave',
  props: { mode: { type: String, default: 'prompt' } },
  data() { return { s, ui }; },
  computed: {
    workEnabled() { void ui.completedVersion; return s.consent === 'on' && store.workConsent(); },
    when() {
      const p = store.load(ui.workspace);
      if (!p?.savedAt) return '';
      const d = new Date(p.savedAt).toLocaleString(ui.lang === 'en' ? 'en-GB' : 'de-DE', { dateStyle: 'short', timeStyle: 'short' });
      return t(' vom ' + d, ' from ' + d);
    },
    status() {
      if (s.error) return t('Speichern hat nicht geklappt (Speicher voll oder blockiert).', 'Saving failed (storage full or blocked).');
      if (s.consent !== 'on') return t('Lokales Speichern ist aus. Antworten und Messwerte werden nicht dauerhaft gespeichert.', 'Local saving is off. Answers and measurements are not stored persistently.');
      return s.savedAt ? t('Lokales Speichern ist an. Zuletzt gesichert um ', 'Local saving is on. Last saved at ') + new Date(s.savedAt).toLocaleTimeString(ui.lang === 'en' ? 'en-GB' : 'de-DE', { timeStyle: 'short' }) + '.' : t('Lokales Speichern ist an. Gesichert wird bei der nächsten Änderung.', 'Local saving is on. The next change will be saved.');
    },
  },
  mounted() {
    if (this.mode !== 'prompt' || started) return;
    started = true;
    if (ui.workspace === 'learn') return;
    const wait = setInterval(() => {
      if (!app.editor || !app.scene || !document.getElementById('canvasBelowLight')) return;
      clearInterval(wait);
      this.attach();
    }, 150);
  },
  methods: {
    L: t,
    attach() {
      const saved = s.consent === 'on' ? store.load(ui.workspace) : null;
      if (saved && hasContent(saved) && !ui.taskId && !ui.localTask) s.offer = true;
      app.editor.on('newUndoPoint', () => {
        if (s.offer) return;
        dirty = true;
        if (s.consent === 'unset' && !app.editor.isConstructing) s.ask = true;
        if (s.consent === 'on') { clearTimeout(timer); timer = setTimeout(saveNow, 800); }
      });
      addEventListener('pagehide', saveNow);
      document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') saveNow(); });
    },
    decide(on) {
      s.ask = false;
      if (on) {
        if (!store.setConsent(true)) { s.error = true; return; }
        s.consent = 'on'; s.error = false; ui.completedVersion++;
        dirty = true; saveNow();
      } else {
        store.setConsent(false); // also removes any saved data
        s.consent = 'off'; s.savedAt = 0; s.error = false; ui.completedVersion++;
      }
    },
    wipe() {
      if (!confirm(t('Alle gespeicherten Projekte, Antworten und Messwerte auf diesem Gerät löschen?', 'Delete all saved projects, answers and measurements on this device?'))) return;
      store.setConsent(false);
      store.clear();
      ui.workResetVersion++; ui.completedVersion++;
      s.consent = 'off'; s.offer = false; s.ask = false; s.savedAt = 0; s.error = false;
      dirty = false; clearTimeout(timer);
      notify(t('Lokale Daten gelöscht.', 'Local data deleted.'));
    },
    discard() { store.clearData(ui.workspace); s.offer = false; },
    restore() {
      const p = store.load(ui.workspace);
      s.offer = false;
      if (!p) return;
      ui.taskId = ''; ui.localTask = null;
      if (ui.workspace === 'studio' && projectBridge.restore) projectBridge.restore(p);
      else { app.loadOptoriaLocalScene(p.tabs[0].scene); resetUndoBase(); app.setHasUnsavedChange?.(true); }
      dirty = true;
    },
  },
};
</script>

<style>
.o-autosave { position: fixed; z-index: 60; left: 0; right: 0; margin: 0 auto; bottom: calc(104px + env(safe-area-inset-bottom)); width: min(560px, calc(100vw - 24px)); box-sizing: border-box;
  padding: 16px; border-radius: 12px; background: var(--o-bg); color: var(--o-text); border: 1px solid var(--o-line); }
.o-autosave-text { margin: 0 0 12px; font: 400 16px/24px var(--o-font); }
.o-autosave-actions { display: flex; flex-wrap: wrap; gap: 8px; }
.o-btn.o-autosave-btn { flex: 1 1 140px; border-color: var(--o-text); background: var(--o-surface); }
.o-autosave-section p { margin: 0 0 12px; line-height: 24px; color: var(--o-text-2); }
</style>
