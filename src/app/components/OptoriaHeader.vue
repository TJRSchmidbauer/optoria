<!-- SPDX-License-Identifier: Apache-2.0. Optoria header: brand, context, history, file and the one primary action. Replaces the Ray Optics Simulation toolbar. -->
<template>
  <header class="o-header">
    <div class="o-brand">
      <span class="o-wordmark" role="img" aria-label="ts. Optoria">ts<span class="o-wordmark-dot">.</span><span class="o-wordmark-name"> Optoria</span></span>
      <div class="o-wseg" role="radiogroup" data-testid="workspace" :aria-label="L('Arbeitsbereich', 'Workspace')">
        <button v-for="w in spaces" :key="w.id" type="button" role="radio" :data-ws="w.id" :aria-checked="ui.workspace === w.id ? 'true' : 'false'" :title="L(w.dde, w.den)" @click="changeWorkspace(w.id)">{{ L(w.de, w.en) }}</button>
      </div>
      <select class="o-workspace" data-testid="workspace" :value="ui.workspace" :title="L('Arbeitsbereich', 'Workspace')" :aria-label="L('Arbeitsbereich', 'Workspace')" @change="changeWorkspace($event.target.value)"><option v-for="w in spaces" :key="w.id" :value="w.id">{{ L(w.de, w.en) }}</option></select>
    </div>
    <button v-if="context" class="o-context" type="button" :title="context" @click="showTask">{{ context }}</button>
    <span v-else class="o-context-spacer"><span class="o-purpose" :class="{ 'is-studio': ui.workspace === 'studio' }">{{ L(space.dde, space.den) }}</span></span>

    <div class="o-header-actions">
      <button class="o-btn is-icon" data-testid="undo" type="button" :disabled="!ui.canUndo" :title="L('Rückgängig (Strg+Z)', 'Undo (Ctrl+Z)')" :aria-label="L('Rückgängig', 'Undo')" @click="undo"><OptoriaIcon name="undo" /></button>
      <button class="o-btn is-icon" data-testid="redo" type="button" :disabled="!ui.canRedo" :title="L('Wiederholen (Strg+Y)', 'Redo (Ctrl+Y)')" :aria-label="L('Wiederholen', 'Redo')" @click="redo"><OptoriaIcon name="redo" /></button>
      <span class="o-header-sep" aria-hidden="true"></span>
      <template v-if="ui.workspace === 'studio'">
        <button class="o-btn" data-testid="studio-construction" type="button" :title="L('Konstruktionsstrahlen', 'Construction rays')" :aria-label="L('Konstruktionsstrahlen', 'Construction rays')" @click="openSheet('construction')"><OptoriaIcon name="lens" /><span class="o-hide-mid">{{ L('Konstruktion', 'Construction') }}</span></button>
        <button class="o-btn" data-testid="studio-export" type="button" :title="L('Bild exportieren', 'Export image')" :aria-label="L('Bild exportieren', 'Export image')" @click="openExport()"><OptoriaIcon name="image" /><span class="o-hide-mid">{{ L('Bild exportieren', 'Export image') }}</span></button>
      </template>
      <button class="o-btn" data-testid="present" type="button" :title="L('Präsentieren: Beamer-Darstellung, Zeiger, Zoom', 'Present: projector look, pointer, zoom')" :aria-label="L('Präsentieren', 'Present')" @click="ui.present = true"><OptoriaIcon name="present" /><span class="o-hide-mid">{{ L('Präsentieren', 'Present') }}</span></button>
      <span class="o-header-sep" aria-hidden="true"></span>
      <button ref="file" data-testid="menu-file" class="o-btn" type="button" :title="L('Datei', 'File')" :aria-label="L('Datei', 'File')" :aria-expanded="ui.menu === 'file'" aria-haspopup="menu" @click="toggleMenu('file')"><OptoriaIcon name="folder" /><span class="o-hide-narrow">{{ L('Datei', 'File') }}</span></button>
      <button class="o-btn is-icon" type="button" :aria-pressed="ui.sidebarOpen ? 'true' : 'false'" :title="L('Seitenleiste', 'Side panel')" :aria-label="L('Seitenleiste', 'Side panel')" @click="ui.sidebarOpen = !ui.sidebarOpen"><OptoriaIcon name="panel" /></button>
      <button ref="more" data-testid="menu-more" class="o-btn is-icon" type="button" :aria-expanded="ui.menu === 'more'" aria-haspopup="menu" :title="L('Mehr', 'More')" :aria-label="L('Mehr', 'More')" @click="toggleMenu('more')"><OptoriaIcon name="more" /></button>
      <button v-if="ui.workspace === 'learn'" class="o-btn is-filled o-header-tasks" data-testid="tasks" type="button" :title="L('Aufgaben', 'Tasks')" :aria-label="L('Aufgaben', 'Tasks')" @click="$emit('library')"><OptoriaIcon name="library" /><span class="o-hide-phone">{{ L('Aufgaben', 'Tasks') }}</span></button>
    </div>
  </header>
  <OptoriaMenu :open="ui.menu === 'file'" :items="fileItems" :right="fileRight" @close="ui.menu = false" />
  <OptoriaMenu :open="ui.menu === 'more'" :items="moreItems" :right="moreRight" @close="ui.menu = false" />
</template>

<script>
import OptoriaIcon from './OptoriaIcon.vue';
import OptoriaMenu from './OptoriaMenu.vue';
import { app } from '../services/app.js';
import { jsonEditorService } from '../services/jsonEditor.js';
import { tasks } from '../optoria/tasks.js';
import { ui, t, showPanel, clickUpstream, openSheet, switchWorkspace, buildUrl } from '../optoria/state.js';
import { installRoving } from '../optoria/roving.js';

export default {
  name: 'OptoriaHeader',
  components: { OptoriaIcon, OptoriaMenu },
  emits: ['library'],
  data() {
    return { ui, fileRight: 12, moreRight: 12, spaces: [
      { id: 'learn', de: 'Lernwelt', en: 'Learning', dde: 'Aufgaben lösen, Schritt für Schritt', den: 'Solve tasks step by step' },
      { id: 'lab', de: 'Labor', en: 'Lab', dde: 'Frei experimentieren', den: 'Experiment freely' },
      { id: 'studio', de: 'Studio', en: 'Studio', dde: 'Unterricht vorbereiten', den: 'Prepare lessons' },
    ] };
  },
  mounted() { installRoving(); },
  watch: {
    // Esc or a pick closes the menu: hand focus back to the button that opened it (unless a sheet takes over).
    'ui.menu'(now, was) {
      if (now || !was) return;
      this.$nextTick(() => {
        const a = document.activeElement;
        if (ui.sheet || (a && a !== document.body && !a.closest('.o-menu-layer'))) return;
        this.$refs[was]?.focus();
      });
    },
  },
  computed: {
    space() { return this.spaces.find(w => w.id === ui.workspace) || this.spaces[1]; },
    context() {
      if (ui.localTask) return ui.localTask.title;
      const entry = tasks.find(x => x.id === ui.taskId);
      return entry ? entry[ui.lang].title : '';
    },
    fileItems() {
      const items = [
        { icon: 'file', label: t('Neuer Aufbau', 'New setup'), action: () => { if (!app.getHasUnsavedChange?.() || confirm(t('Aktuellen Aufbau ersetzen?','Replace current setup?'))) app.reset?.(); } },
        { icon: 'folder', label: t('Öffnen', 'Open'), action: () => document.getElementById('openfile')?.click() },
        { icon: 'save', label: t('Speichern', 'Save'), action: () => clickUpstream('save') },
        { sep: true },
        { id: 'export', icon: 'image', label: t('Bild exportieren …', 'Export image …'), action: () => this.openExport() },
        { icon: 'link', label: t('Link zum Aufbau kopieren', 'Copy link to setup'), action: () => app.getLink?.() },
        { icon: 'library', label: t('Beispielsammlung', 'Example gallery'), action: () => openSheet('examples') },
      ];
      if (ui.workspace !== 'learn') items.splice(5, 0, { icon: 'library', label: t('Aufgabe öffnen …', 'Open a task …'), action: () => openSheet('library') });
      if (ui.expert) items.push({ sep: true }, { icon: 'upload', label: t('Formen importieren', 'Import shapes'), action: () => app.startImportShapes?.() });
      return items;
    },
    moreItems() {
      return [
        { id: 'info', icon: 'help', label: t('Hilfe und Info', 'Help and info'), action: () => openSheet('info') },
        { icon: 'present', label: t('Präsentieren', 'Present'), action: () => { ui.present = true; } },
        ...(ui.workspace === 'studio' ? [{ icon: 'lens', label: t('Konstruktionsstrahlen', 'Construction rays'), action: () => openSheet('construction') }, { icon: 'teacher', label: t('Aufgabe erstellen', 'Create task'), action: () => openSheet('teacher') }] : []),
        { sep: true },
        { id: 'language', icon: 'globe', label: ui.lang === 'en' ? 'Deutsch' : 'English', action: () => this.switchLanguage() },
        { icon: 'expert', label: t('Expertenmodus', 'Expert mode'), toggle: true, value: ui.expert, action: () => { ui.expert = !ui.expert; } },
      ];
    },
  },
  methods: {
    L: t,
    changeWorkspace: switchWorkspace,
    openSheet,
    openExport(look) {
      if (look) ui.look = look;
      ui.menu = false;
      app.editor?.enterCropMode();
      openSheet('print');
    },
    showTask() { showPanel('task'); },
    anchor(ref) { const r = this.$refs[ref]?.getBoundingClientRect(); return r ? Math.max(12, Math.round(window.innerWidth - r.right)) : 12; },
    toggleMenu(name) {
      if (name === 'file') this.fileRight = this.anchor('file');
      else this.moreRight = this.anchor('more');
      ui.menu = ui.menu === name ? false : name;
    },
    undo() { if (jsonEditorService.isSynced || !jsonEditorService.aceEditor) app.editor.undo(); else jsonEditorService.aceEditor.undo(); },
    redo() { if (jsonEditorService.isSynced || !jsonEditorService.aceEditor) app.editor.redo(); else jsonEditorService.aceEditor.redo(); },
    switchLanguage() {
      if(app.getHasUnsavedChange?.() && !confirm(t('Ungesicherte Änderungen gehen beim Sprachwechsel verloren. Fortfahren?','Unsaved changes will be lost when switching languages. Continue?'))) return;
      location.assign(buildUrl(p => p.set('workspace', ui.workspace), { lang: ui.lang === 'en' ? 'de' : 'en' }).href);
    },
  },
};
</script>

<style>
.o-header { position: relative; z-index: 40; flex-shrink: 0; box-sizing: border-box; display: flex; align-items: center; gap: 12px; height: var(--o-header);
  padding: 0 16px; padding-left: max(16px, env(safe-area-inset-left)); padding-right: max(16px, env(safe-area-inset-right));
  background: var(--o-bg); color: var(--o-text); border-bottom: 1px solid var(--o-line); font-family: var(--o-font); }
.o-brand { display: flex; align-items: center; gap: 8px; flex-shrink: 0; }
/* Tool mark of the schmidbauer.io brand, as in the Raumplaner: "ts." plus the tool name in Space Grotesk 700, the dot in Ziegelrot */
.o-wordmark { font: 700 18px/1 var(--o-display); letter-spacing: -0.01em; white-space: nowrap; color: var(--o-text); }
.o-wordmark-dot { color: #E8836B; }
.o-brand-tag { padding-top: 2px; }
.o-context { min-width: 0; max-width: 360px; min-height: 44px; padding: 0 16px; border: 0; border-radius: var(--o-r-sm); background: var(--o-raised);
  color: var(--o-text-2); font: 400 16px/24px var(--o-font); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; cursor: pointer; }
.o-context:hover { color: var(--o-text); }
.o-context:focus-visible { outline: 2px solid var(--o-accent); outline-offset: 2px; }
.o-context-spacer { flex: 1; }
.o-header-actions { display: flex; align-items: center; gap: 4px; margin-left: auto; flex-shrink: 0; }
.o-header-sep { width: 1px; height: 24px; margin: 0 4px; background: var(--o-line); }
.o-header .o-btn[aria-pressed="true"], .o-header .o-btn[aria-expanded="true"]:not(.is-filled) { background: var(--o-raised); }
.o-header .o-btn[aria-pressed="true"] .o-icon { color: var(--o-text); }
@media (max-width: 1199px) { .o-hide-mid { display: none; } }
@media (max-width: 899px) { .o-hide-narrow { display: none; } .o-context { max-width: 200px; } }
@media (max-width: 699px) { .o-brand-tag, .o-context, .o-header-sep { display: none; } .o-header { gap: 4px; } }
@media (max-width: 519px) { .o-header [data-testid=studio-construction], .o-header [data-testid=studio-export], .o-header [data-testid=present] { display: none; } .o-hide-phone { display: none; } .o-header-tasks { min-width: 44px; padding: 0 10px; } .o-header-actions { gap: 0; } }
@media (max-width: 359px) { .o-wordmark-name { display: none; } }
.o-wseg{display:flex;gap:2px;padding:2px;border-radius:12px;background:var(--o-raised)}
.o-wseg button{min-height:44px;min-width:44px;padding:0 14px;border:0;border-radius:10px;background:transparent;color:var(--o-text-2);font:500 15px/20px var(--o-font);cursor:pointer;touch-action:manipulation;white-space:nowrap}
.o-wseg button:hover{color:var(--o-text)}.o-wseg button[aria-checked=true]{background:var(--o-accent-fill);color:var(--o-on-accent)}.o-wseg button:focus-visible{outline:2px solid var(--o-accent);outline-offset:2px}
.o-purpose{color:var(--o-text-3);font:400 14px/20px var(--o-font);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.o-context-spacer{display:flex;align-items:center;min-width:0;flex:1}
.o-workspace{display:none}
@media(max-width:699px){.o-wseg{display:none}.o-workspace{display:block}}
@media(max-width:1099px){.o-purpose{display:none}}@media(max-width:1439px){.o-purpose.is-studio{display:none}}
.o-workspace{min-height:44px;max-width:126px;border:1px solid var(--o-line);border-radius:8px;background:var(--o-bg);color:var(--o-text);font:500 16px var(--o-font);padding:4px 8px;touch-action:manipulation}.o-workspace:focus-visible{outline:2px solid var(--o-accent)}@media(max-width:519px){.o-wordmark-name{display:none}.o-workspace{max-width:104px;font-size:14px;padding:4px}.o-header .o-header-actions{gap:0}.o-header .o-btn{min-width:44px;padding:0 6px}.o-header .o-header-tasks{display:none}}
</style>
