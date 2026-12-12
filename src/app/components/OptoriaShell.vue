<!-- SPDX-License-Identifier: Apache-2.0. Optoria application shell around the Ray Optics Simulation stage. -->
<template>
  <OptoriaHeader v-if="!ui.present" @library="openSheet('library')" />
  <OptoriaPanel @library="openSheet('library')" />
  <OptoriaCapsule v-if="!ui.present" @all="openSheet('tools')" />
  <OptoriaDensity />
  <OptoriaTransform />
  <OptoriaProjects />
  <OptoriaPrint />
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
import OptoriaProjects from './OptoriaProjects.vue';
import OptoriaTransform from './OptoriaTransform.vue';
import OptoriaDensity from './OptoriaDensity.vue';
import OptoriaIcon from './OptoriaIcon.vue';
import { ui, t, openSheet, bindEditor } from '../optoria/state.js';
import { tasks } from '../optoria/tasks.js';
import { app } from '../services/app.js';

export default {
  name: 'OptoriaShell',
  components: { OptoriaHeader, OptoriaPanel, OptoriaCapsule, OptoriaLibrary, OptoriaToolSheet, OptoriaTeacher, OptoriaInfo, OptoriaExamples, OptoriaDensity, OptoriaTransform, OptoriaProjects, OptoriaPrint, OptoriaIcon },
  data() { return { ui, narrow: false, timer: null, observer: null, mq: null }; },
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
.o-btn.o-present-exit:hover { background: rgba(46, 42, 40, 0.9); }
.o-btn.o-present-exit .o-icon { color: inherit; }
</style>
