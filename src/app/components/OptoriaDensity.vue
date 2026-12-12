<!-- SPDX-License-Identifier: Apache-2.0. Optoria ray density slider on the stage, always in reach like the Ray Optics Simulation toolbar slider (same log scale, -3 to 3). -->
<template>
  <div class="o-density" role="group" :aria-label="L('Anzahl der Lichtstrahlen', 'Number of rays')">
    <span class="o-density-label">{{ L('Strahlen', 'Rays') }}</span>
    <button type="button" class="o-density-btn" :aria-label="L('Weniger Strahlen', 'Fewer rays')" @click="density -= 0.1"><OptoriaIcon name="minus" :size="18" /></button>
    <input v-model.number="density" class="o-density-range" type="range" min="-3" max="3" step="0.01" :aria-label="L('Anzahl der Lichtstrahlen', 'Number of rays')" />
    <button type="button" class="o-density-btn" :aria-label="L('Mehr Strahlen', 'More rays')" @click="density += 0.1"><OptoriaIcon name="plus" :size="18" /></button>
  </div>
</template>

<script>
import OptoriaIcon from './OptoriaIcon.vue';
import { reactive } from 'vue';
import { useSceneStore } from '../store/scene';
import { t } from '../optoria/state.js';

export default {
  name: 'OptoriaDensity',
  components: { OptoriaIcon },
  setup() { return { scene: reactive(useSceneStore()) }; },
  computed: {
    key() { return this.scene.mode === 'images' || this.scene.mode === 'observer' ? 'imageModeDensity' : 'rayModeDensity'; },
    density: {
      get() { return Math.log(this.scene[this.key]); },
      set(v) { this.scene[this.key] = Math.exp(Math.min(3, Math.max(-3, v))); },
    },
  },
  methods: { L: t },
};
</script>

<style>
/* Sits on the dark stage, top left, in the quiet stage chrome (same treatment as the presentation exit button) */
.o-density { position: fixed; z-index: 30; top: calc(var(--o-header) + 12px); left: max(12px, env(safe-area-inset-left));
  display: flex; align-items: center; gap: 4px; height: 44px; padding: 0 4px 0 14px; box-sizing: border-box;
  width: min(300px, calc(100% - var(--o-side-w) - 24px));
  background: rgba(46, 42, 40, 0.72); color: #FBF4EC; border: 1px solid rgba(251, 244, 236, 0.16); border-radius: 22px; font-family: var(--o-font); }
html.o-present .o-density { top: max(12px, env(safe-area-inset-top)); }
.o-density-label { font: 500 14px/20px var(--o-font); color: rgba(251, 244, 236, 0.76); margin-right: 4px; }
.o-density-range { flex: 1; min-width: 0; height: 36px; accent-color: #F6B48F; }
.o-density-btn { display: grid; place-items: center; width: 36px; height: 36px; flex-shrink: 0; border: 0; border-radius: 18px; background: transparent; color: inherit;
  cursor: pointer; touch-action: manipulation; transition: background-color var(--o-fast) var(--o-ease); }
.o-density-btn:hover { background: rgba(251, 244, 236, 0.1); }
.o-density-btn:focus-visible, .o-density-range:focus-visible { outline: 2px solid #F6B48F; outline-offset: 2px; }
</style>
