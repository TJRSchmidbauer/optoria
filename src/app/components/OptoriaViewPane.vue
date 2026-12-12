<!-- SPDX-License-Identifier: Apache-2.0. Optoria view settings, bound to the Ray Optics Simulation scene store. -->
<template>
  <div class="o-view">
    <h3 class="o-label">{{ L('Darstellung', 'Display') }}</h3>
    <div class="o-view-modes" role="radiogroup" :aria-label="L('Darstellung', 'Display')">
      <button v-for="m in modes" :key="m.id" type="button" role="radio" class="o-view-mode" :aria-checked="scene.mode === m.id" @click="scene.mode = m.id">
        <strong>{{ L(m.de, m.en) }}</strong>
        <span class="o-meta">{{ L(m.dde, m.den) }}</span>
      </button>
    </div>

    <h3 class="o-label o-view-gap">{{ L('Strahldichte', 'Ray density') }}</h3>
    <div class="o-view-density">
      <button class="o-btn is-tinted is-icon" type="button" :aria-label="L('Weniger Strahlen', 'Fewer rays')" @click="density -= 0.25"><OptoriaIcon name="minus" /></button>
      <input v-model.number="density" class="o-range" type="range" min="-3" max="3" step="0.01" :aria-label="L('Strahldichte', 'Ray density')" />
      <button class="o-btn is-tinted is-icon" type="button" :aria-label="L('Mehr Strahlen', 'More rays')" @click="density += 0.25"><OptoriaIcon name="plus" /></button>
    </div>

    <div class="o-view-list o-card">
      <label v-for="opt in toggles" :key="opt.key" class="o-row">
        <span>{{ L(opt.de, opt.en) }}</span>
        <input v-model="scene[opt.key]" class="o-switch" type="checkbox" />
      </label>
    </div>

    <template v-if="expert">
      <h3 class="o-label o-view-gap">{{ L('Für Fortgeschrittene', 'Advanced') }}</h3>
      <div class="o-view-list o-card">
        <button v-for="m in modals" :key="m.id" class="o-row o-view-link" type="button" @click="openModal(m.id)">
          <span>{{ L(m.de, m.en) }}</span><OptoriaIcon name="chevron" :size="18" />
        </button>
        <label class="o-row">
          <span>{{ L('Szenencode (JSON) anzeigen', 'Show scene code (JSON)') }}</span>
          <input v-model="prefs.showSidebar" class="o-switch" type="checkbox" />
        </label>
      </div>
    </template>
  </div>
</template>

<script>
import * as bootstrap from 'bootstrap';
import OptoriaIcon from './OptoriaIcon.vue';
import { reactive } from 'vue';
import { useSceneStore } from '../store/scene';
import { usePreferencesStore } from '../store/preferences';
import { ui, t } from '../optoria/state.js';

export default {
  name: 'OptoriaViewPane',
  components: { OptoriaIcon },
  setup() { return { scene: reactive(useSceneStore()), prefs: reactive(usePreferencesStore()) }; },
  data() {
    return {
      modes: [
        { id: 'rays', de: 'Strahlen', en: 'Rays', dde: 'Lichtwege, wie sie verlaufen', den: 'Light paths as they travel' },
        { id: 'extended', de: 'Mit Verlängerungen', en: 'With extensions', dde: 'Rückwärts verlängert, für virtuelle Bilder', den: 'Extended backwards, for virtual images' },
        { id: 'images', de: 'Bilder', en: 'Images', dde: 'Reelle und virtuelle Bildpunkte', den: 'Real and virtual image points' },
        { id: 'observer', de: 'Beobachter', en: 'Observer', dde: 'Was ein Auge an einer Stelle sieht', den: 'What an eye sees from one place' },
      ],
      toggles: [
        { key: 'showGrid', de: 'Gitter', en: 'Grid' },
        { key: 'snapToGrid', de: 'Am Gitter einrasten', en: 'Snap to grid' },
        { key: 'lockObjs', de: 'Bauteile festhalten', en: 'Lock objects' },
        { key: 'showRayArrows', de: 'Pfeile auf Strahlen', en: 'Arrows on rays' },
        { key: 'simulateColors', de: 'Farben simulieren', en: 'Simulate colours' },
      ],
      modals: [
        { id: 'colorModeModal', de: 'Farbdarstellung', en: 'Colour rendering' },
        { id: 'themeModal', de: 'Farben der Szene', en: 'Scene colours' },
        { id: 'simulationEngineModal', de: 'Rechenverfahren', en: 'Simulation engine' },
      ],
    };
  },
  computed: {
    expert() { return ui.expert; },
    densityKey() { return this.scene.mode === 'images' || this.scene.mode === 'observer' ? 'imageModeDensity' : 'rayModeDensity'; },
    density: {
      get() { return Math.log(this.scene[this.densityKey]); },
      set(v) { this.scene[this.densityKey] = Math.exp(Math.min(3, Math.max(-3, v))); },
    },
  },
  methods: {
    L: t,
    openModal(id) {
      const el = document.getElementById(id);
      if (el) bootstrap.Modal.getOrCreateInstance(el).show();
    },
  },
};
</script>

<style>
.o-view-modes { display: flex; flex-direction: column; gap: 4px; }
.o-view-mode { display: flex; flex-direction: column; align-items: flex-start; gap: 2px; min-height: 56px; padding: 8px 12px; border: 1px solid var(--o-line);
  border-radius: var(--o-r-md); background: var(--o-surface); color: var(--o-text); text-align: left; cursor: pointer; touch-action: manipulation;
  transition: background-color var(--o-fast) var(--o-ease), border-color var(--o-fast) var(--o-ease); }
.o-view-mode strong { font: 500 15px/20px var(--o-font); }
.o-view-mode[aria-checked="true"] { border-color: var(--o-accent); background: var(--o-accent-tint); }
.o-view-mode:focus-visible { outline: 2px solid var(--o-accent); outline-offset: 2px; }
.o-view .o-view-gap { margin-top: 24px; }
.o-view-density { display: flex; align-items: center; gap: 12px; }
.o-range { flex: 1; height: 44px; accent-color: #E8836B; }
.o-view-list { margin-top: 24px; overflow: hidden; }
.o-view-list .o-row { justify-content: space-between; min-height: 52px; border-bottom: 1px solid var(--o-line); font: 400 15px/20px var(--o-font); cursor: pointer; }
.o-view-list .o-row:last-child { border-bottom: 0; }
.o-view-link { width: 100%; border: 0; background: transparent; color: var(--o-text); text-align: left; }
.o-view-link .o-icon { color: var(--o-text-3); }
</style>
