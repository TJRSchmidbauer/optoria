<!-- SPDX-License-Identifier: Apache-2.0. Optoria stage bar: how the light is shown (rays, extensions, images, observer) and how many rays. Always in reach on the stage; the density slider uses the same log scale (-3 to 3) as the Ray Optics Simulation toolbar. -->
<template>
  <div class="o-density" role="group" :aria-label="L('Darstellung auf der Fläche', 'Stage display')" data-testid="stage-bar">
    <div class="o-modes" role="radiogroup" :aria-label="L('Darstellung', 'Display')">
      <button v-for="m in modes" :key="m.id" type="button" role="radio" :data-testid="'mode-' + m.id" :aria-checked="scene.mode === m.id ? 'true' : 'false'" :title="L(m.dde, m.den)" @click="scene.mode = m.id">{{ L(m.de, m.en) }}</button>
    </div>
    <span class="o-density-sep" aria-hidden="true"></span>
    <span class="o-density-label">{{ L('Anzahl', 'Count') }}</span>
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
  data() {
    return { modes: [
      { id: 'rays', de: 'Strahlen', en: 'Rays', dde: 'Lichtwege, wie sie verlaufen', den: 'Light paths as they travel' },
      { id: 'extended', de: 'Verlängert', en: 'Extended', dde: 'Rückwärts verlängert, für virtuelle Bilder', den: 'Extended backwards, for virtual images' },
      { id: 'images', de: 'Bilder', en: 'Images', dde: 'Reelle und virtuelle Bildpunkte', den: 'Real and virtual image points' },
      { id: 'observer', de: 'Beobachter', en: 'Observer', dde: 'Was ein Auge an einer Stelle sieht', den: 'What an eye sees from one place' },
    ] };
  },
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
/* Top left of the stage, in the quiet stage chrome: display mode + ray count. Two rows on narrow screens (--o-vbar-h). */
html.optoria { --o-vbar-h: 44px; }
.o-density { position: fixed; z-index: 32; top: calc(var(--o-stage-top, 56px) + 12px); left: max(12px, env(safe-area-inset-left));
  display: flex; align-items: center; gap: 4px; min-height: 44px; padding: 0 4px 0 4px; box-sizing: border-box;
  max-width: calc(100% - var(--o-side-w) - 24px);
  background: rgba(46, 42, 40, 0.78); color: #FBF4EC; border: 1px solid rgba(251, 244, 236, 0.16); border-radius: 22px; font-family: var(--o-font); }
html.o-present .o-density { display: none; }
.o-modes { display: flex; gap: 2px; min-width: 0; }
.o-modes button { min-height: 36px; padding: 0 12px; border: 0; border-radius: 18px; background: transparent; color: rgba(251, 244, 236, 0.86);
  font: 500 14px/20px var(--o-font); white-space: nowrap; cursor: pointer; touch-action: manipulation; transition: background-color var(--o-fast) var(--o-ease); }
.o-modes button:hover { background: rgba(251, 244, 236, 0.12); }
.o-modes button[aria-checked="true"] { background: #F6B48F; color: #2E2A28; }
.o-modes button:focus-visible { outline: 2px solid #F6B48F; outline-offset: 2px; }
.o-density-sep { width: 1px; height: 24px; margin: 0 6px 0 4px; background: rgba(251, 244, 236, 0.24); flex-shrink: 0; }
.o-density-label { font: 500 14px/20px var(--o-font); color: rgba(251, 244, 236, 0.76); margin-right: 2px; }
.o-density-range { width: 120px; min-width: 0; height: 36px; accent-color: #F6B48F; }
.o-density-btn { display: grid; place-items: center; width: 36px; height: 36px; flex-shrink: 0; border: 0; border-radius: 18px; background: transparent; color: inherit;
  cursor: pointer; touch-action: manipulation; transition: background-color var(--o-fast) var(--o-ease); }
.o-density-btn:hover { background: rgba(251, 244, 236, 0.1); }
.o-density-btn:focus-visible, .o-density-range:focus-visible { outline: 2px solid #F6B48F; outline-offset: 2px; }
@media (max-width: 719px) {
  html.optoria { --o-vbar-h: 96px; }
  .o-density { flex-wrap: wrap; border-radius: 22px; padding: 4px; width: calc(100% - var(--o-side-w) - 24px); }
  .o-modes { width: 100%; overflow-x: auto; scrollbar-width: none; }
  .o-modes button { flex: 1 0 auto; padding: 0 10px; }
  .o-density-sep { display: none; }
  .o-density-range { flex: 1; width: auto; }
}
</style>
