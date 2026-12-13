<!-- SPDX-License-Identifier: Apache-2.0. Optoria application shell around the Ray Optics Simulation stage. -->
<template>
  <OptoriaHeader v-if="!ui.present" @library="openSheet('library')" />
  <OptoriaPanel @library="openSheet('library')" />
  <OptoriaCapsule v-if="!ui.present" @all="openSheet('tools')" />
  <OptoriaDensity />
  <OptoriaTransform />
  <OptoriaProjects />
  <OptoriaPrint />
  <OptoriaAutosave mode="prompt" />
  <div class="o-notice-region" role="status" aria-live="polite"><p v-if="notice.text" :key="notice.id" class="o-notice">{{ notice.text }}</p></div>
  <OptoriaPresentBar v-if="ui.present" />
  <button v-if="ui.present" class="o-btn o-present-exit" type="button" @click="ui.present = false"><OptoriaIcon name="close" />{{ L('Präsentation beenden', 'End presentation') }}</button>

  <OptoriaLibrary :open="ui.sheet === 'library'" @close="ui.sheet = null" />
  <OptoriaToolSheet :open="ui.sheet === 'tools'" @close="ui.sheet = null" />
  <OptoriaTeacher :open="ui.sheet === 'teacher'" @close="ui.sheet = null" />
  <OptoriaInfo :open="ui.sheet === 'info'" @close="ui.sheet = null" />
  <OptoriaExamples :open="ui.sheet === 'examples'" @close="ui.sheet = null" />
  <OptoriaExamples :open="ui.sheet === 'construction'" only="construction" @close="ui.sheet = null" />
</template>

<script>
import OptoriaHeader from './OptoriaHeader.vue';
import OptoriaPanel from './OptoriaPanel.vue';
import OptoriaCapsule from './OptoriaCapsule.vue';
import OptoriaLibrary from './OptoriaLibrary.vue';
import OptoriaToolSheet from './OptoriaToolSheet.vue';
import OptoriaTeacher from './OptoriaTeacher.vue';
import OptoriaInfo from './OptoriaInfo.vue';
import OptoriaExamples from './OptoriaExamples.vue';
import OptoriaPrint from './OptoriaPrint.vue';
import OptoriaAutosave from './OptoriaAutosave.vue';
import OptoriaProjects from './OptoriaProjects.vue';
import OptoriaTransform from './OptoriaTransform.vue';
import OptoriaDensity from './OptoriaDensity.vue';
import OptoriaIcon from './OptoriaIcon.vue';
import OptoriaPresentBar from './OptoriaPresentBar.vue';
import { ui, t, openSheet, bindEditor } from '../optoria/state.js';
import { tasks } from '../optoria/tasks.js';
import { app } from '../services/app.js';
import { notice, installDownloadNotice } from '../optoria/notice.mjs';

export default {
  name: 'OptoriaShell',
  components: { OptoriaHeader, OptoriaPanel, OptoriaCapsule, OptoriaLibrary, OptoriaToolSheet, OptoriaTeacher, OptoriaInfo, OptoriaExamples, OptoriaDensity, OptoriaPresentBar, OptoriaTransform, OptoriaProjects, OptoriaPrint, OptoriaAutosave, OptoriaIcon },
  data() { return { ui, notice, narrow: false, timer: null, observer: null, mq: null }; },
  watch: {
    'ui.sidebarOpen': 'layout',
    'ui.present'(v) { document.documentElement.classList.toggle('o-present', v); this.layout(); },
    'ui.expert': { immediate: true, handler(v) { document.documentElement.classList.toggle('o-expert', v); } },
  },
  created() {
    if (ui.taskId && !tasks.some(x => x.id === ui.taskId)) ui.taskId = '';
  },
  mounted() {
    document.documentElement.classList.add('optoria');
    this.mq = window.matchMedia('(max-width: 899px)');
    this.mq.addEventListener('change', this.layout);
    this.layout();
    installDownloadNotice(name => t('Gespeichert: „' + name + '“. Du findest die Datei im Ordner „Downloads“.', 'Saved: “' + name + '”. You will find the file in your Downloads folder.'));
    window.addEventListener('keydown', this.onKey, true);
    // The app service starts after the Vue app is mounted; wait for the editor and canvas.
    this.timer = setInterval(() => {
      const stage = document.getElementById('canvasBelowLight');
      if (!stage || !app.editor) return;
      clearInterval(this.timer);
      bindEditor();
      this.observeStage(stage);
    }, 100);
  },
  beforeUnmount() {
    clearInterval(this.timer);
    this.observer?.disconnect();
    this.mq?.removeEventListener('change', this.layout);
    window.removeEventListener('keydown', this.onKey, true);
  },
  methods: {
    L: t,
    openSheet,
    layout() {
      this.narrow = this.mq?.matches;
      const open = ui.sidebarOpen && !ui.present;
      const root = document.documentElement.style;
      root.setProperty('--o-side-w', open && !this.narrow ? '360px' : '0px');
      root.setProperty('--o-sheet-h-open', '46dvh');
      root.setProperty('--o-sheet-h', open && this.narrow ? '46dvh' : '0px');
    },
    /** Use the Kohle backdrop only while the scene keeps the default black background. */
    observeStage(stage) {
      const update = () => {
        const bg = stage.style.backgroundColor;
        document.documentElement.classList.toggle('o-stage-default', !bg || bg === 'rgb(0, 0, 0)');
      };
      this.observer = new MutationObserver(update);
      this.observer.observe(stage, { attributes: true, attributeFilter: ['style'] });
      update();
    },
    onKey(e) {
      if (e.key !== 'Escape') return;
      if (ui.menu) { ui.menu = false; e.stopPropagation(); }
      else if (ui.sheet) { if(ui.sheet==='print') app.editor?.cancelCrop(); ui.sheet = null; e.stopPropagation(); }
      else if (ui.present) { ui.present = false; e.stopPropagation(); }
    },
  },
};
</script>

<style>
.o-btn.o-present-exit { position: fixed; z-index: 50; top: max(12px, env(safe-area-inset-top)); right: 12px; background: rgba(46, 42, 40, 0.72); color: #FBF4EC; border: 1px solid rgba(251, 244, 236, 0.16); }
html.o-present .o-autosave { display: none; }   /* no question on the projector; it comes back after the presentation */
.o-btn.o-present-exit:hover { background: rgba(46, 42, 40, 0.9); }
.o-btn.o-present-exit .o-icon { color: inherit; }

/* Layout variables shared by stage overlays: top of the stage (below header and Studio tabs) */
html.optoria { --o-stage-top: 56px; }
html.optoria:has(.o-project-tabs) { --o-stage-top: 110px; }

/* Object property bar (the "popover" with focal length, duplicate, delete): never over the ray pill.
   Narrow and medium screens: below the pill. Wide screens: next to it. Always inside the stage, left of the docked panel. */
html.optoria .obj-bar { align-self: center !important; transform: translateX(calc(var(--o-side-w) / -2)) !important;
  margin: calc(var(--o-stage-top) - 56px + 64px) auto 0 !important; max-width: calc(100% - var(--o-side-w) - 24px) !important; }
@media (min-width: 1380px) {
  html.optoria .obj-bar { align-self: flex-start !important; transform: none !important; margin: calc(var(--o-stage-top) - 56px + 12px) 0 0 324px !important; max-width: calc(100% - var(--o-side-w) - 336px) !important; }
}
html.optoria .o-density { z-index: 32; }

.o-notice-region { position: fixed; z-index: 70; left: 50%; transform: translateX(-50%); bottom: calc(104px + env(safe-area-inset-bottom)); width: max-content; max-width: calc(100vw - 24px); pointer-events: none; }
.o-notice { margin: 0; padding: 12px 16px; border-radius: 12px; background: #2E2A28; color: #FBF4EC; border: 1px solid rgba(251, 244, 236, 0.24); font: 400 15px/22px var(--o-font); }

#o-worksheet { display: none; }
@media print {
  html.o-printing body > *:not(#o-worksheet) { display: none !important; }
  html.o-printing, html.o-printing body { background: #fff !important; overflow: visible !important; height: auto !important; }
  html.o-printing #o-worksheet { display: block; color: #000; font: 12pt/1.5 'Atkinson Hyperlegible', system-ui, sans-serif; }
  #o-worksheet h1 { font: 500 20pt/1.2 'Space Grotesk', system-ui, sans-serif; margin: 0 0 8pt; }
  #o-worksheet .o-ws-meta { margin: 0 0 12pt; }
  #o-worksheet img { display: block; width: 100%; max-height: 11cm; object-fit: contain; margin: 0 0 12pt; border: 1px solid #999; }
  #o-worksheet img.is-light { filter: invert(1) hue-rotate(180deg); }
  #o-worksheet p { margin: 8pt 0 0; }
  #o-worksheet .o-ws-line { border-bottom: 1px solid #888; height: 22pt; margin: 0; }
}
</style>
