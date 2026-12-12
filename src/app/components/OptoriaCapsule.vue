<!-- SPDX-License-Identifier: Apache-2.0. Optoria tool capsule: the most used tools at thumb reach, the rest one tap away. -->
<template>
  <div class="o-capsule" role="group" :aria-label="L('Werkzeugleiste', 'Toolbar')">
    <div class="o-capsule-tools" role="radiogroup" :aria-label="L('Werkzeug', 'Tool')">
      <button v-for="tool in tools" :key="tool.id" :data-testid="'tool-' + tool.id" type="button" role="radio" :class="{ 'o-cap-extra': tool.extra }" :aria-checked="active === tool.id ? 'true' : 'false'" :disabled="!!ui.puzzleLock && tool.id !== ''" :title="L(tool.de, tool.en)" @click="pick(tool.id)">
        <OptoriaIcon :name="tool.icon" />
        <span>{{ L(tool.de, tool.en) }}</span>
      </button>
      <button type="button" :aria-pressed="otherActive ? 'true' : 'false'" aria-haspopup="dialog" :disabled="!!ui.puzzleLock" :title="L('Alle Werkzeuge', 'All tools')" @click="$emit('all')">
        <OptoriaIcon name="tools" />
        <span>{{ otherActive ? otherLabel : L('Alle', 'All') }}</span>
      </button>
    </div>
    <span class="o-capsule-sep" aria-hidden="true"></span>
    <button type="button" class="o-capsule-icon" :title="L('Verkleinern', 'Zoom out')" :aria-label="L('Verkleinern', 'Zoom out')" @click="zoom(1 / 1.25)"><OptoriaIcon name="minus" /></button>
    <button type="button" class="o-capsule-icon" :title="L('Vergrößern', 'Zoom in')" :aria-label="L('Vergrößern', 'Zoom in')" @click="zoom(1.25)"><OptoriaIcon name="plus" /></button>
  </div>
</template>

<script>
import i18next from 'i18next';
import OptoriaIcon from './OptoriaIcon.vue';
import { ui, t, chooseTool } from '../optoria/state.js';
import { reactive } from 'vue';
import { useSceneStore } from '../store/scene';

const tools = [
  { id: '', icon: 'move', de: 'Bewegen', en: 'Move' },
  { id: 'SingleRay', icon: 'ray', de: 'Strahl', en: 'Ray' },
  { id: 'Beam', extra: true, icon: 'beam', de: 'Bündel', en: 'Beam' },
  { id: 'PointSource', icon: 'point', de: 'Lampe', en: 'Lamp' },
  { id: 'Mirror', icon: 'mirror', de: 'Spiegel', en: 'Mirror' },
  { id: 'IdealLens', icon: 'lens', de: 'Linse', en: 'Lens' },
  { id: 'PlaneGlass', extra: true, icon: 'glass', de: 'Glas', en: 'Glass' },
  { id: 'Blocker', extra: true, icon: 'blocker', de: 'Schirm', en: 'Screen' },
  { id: 'Protractor', extra: true, icon: 'protractor', de: 'Winkel', en: 'Angle' },
];

export default {
  name: 'OptoriaCapsule',
  components: { OptoriaIcon },
  emits: ['all'],
  setup() { return { scene: reactive(useSceneStore()) }; },
  data() { return { tools, ui }; },
  computed: {
    active() { return ui.tool; },
    otherActive() { const phone = window.matchMedia?.('(max-width: 519px)').matches; return !!ui.tool && !tools.some(x => x.id === ui.tool && !(phone && x.extra)); },
    otherLabel() {
      const key = 'main:tools.' + (ui.tool === 'AngleSource' ? 'PointSource' : ui.tool) + '.title';
      const label = i18next.exists(key) ? i18next.t(key) : ui.tool;
      return label.length > 12 ? label.slice(0, 11) + '…' : label;
    },
  },
  methods: {
    L: t,
    pick(id) { chooseTool(id); },
    zoom(f) { this.scene.zoom = Math.min(50, Math.max(0.05, this.scene.zoom * f)); },
  },
};
</script>

<style>
.o-capsule { position: fixed; z-index: 30; left: calc((100% - var(--o-side-w)) / 2); bottom: calc(16px + var(--o-sheet-h, 0px) + env(safe-area-inset-bottom));
  transform: translateX(-50%); display: flex; align-items: center; gap: 4px; max-width: calc(100% - var(--o-side-w) - 24px); padding: 4px;
  background: var(--o-bg); color: var(--o-text); border: 1px solid var(--o-line); border-radius: var(--o-r-xl); box-shadow: var(--o-shadow-float);
  transition: bottom var(--o-slow) var(--o-ease); }
.o-capsule-tools { display: flex; gap: 2px; overflow-x: auto; scrollbar-width: none; }
.o-capsule-tools::-webkit-scrollbar { display: none; }
.o-capsule-tools button, .o-capsule-icon { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; flex-shrink: 0;
  min-width: 64px; height: 56px; padding: 0 4px; border: 0; border-radius: 16px; background: transparent; color: var(--o-text-2);
  font: 500 14px/16px var(--o-font); cursor: pointer; touch-action: manipulation;
  transition: background-color var(--o-fast) var(--o-ease), color var(--o-fast) var(--o-ease), transform var(--o-fast) var(--o-ease); }
.o-capsule-icon { min-width: 48px; }
.o-capsule-tools button:hover, .o-capsule-icon:hover { background: var(--o-fill); color: var(--o-text); }
.o-capsule-tools button:active, .o-capsule-icon:active { transform: scale(0.96); }
.o-capsule-tools button[aria-checked="true"], .o-capsule-tools button[aria-pressed="true"] { background: var(--o-accent-fill); color: var(--o-on-accent); }
.o-capsule-tools button:focus-visible, .o-capsule-icon:focus-visible { outline: 2px solid var(--o-accent); outline-offset: -2px; }
.o-capsule-tools button:disabled { opacity: 0.4; cursor: not-allowed; }
.o-capsule-sep { width: 1px; height: 32px; margin: 0 4px; background: var(--o-line); flex-shrink: 0; }
@media (max-width: 699px) {
  .o-capsule-tools button { min-width: 52px; }
  .o-capsule-icon { display: none; }
  .o-capsule-sep { display: none; }
}
/* Phones: the five core tools and "Alle"; the rest stay one tap away in the tool sheet */
@media (max-width: 519px) {
  .o-capsule-tools button.o-cap-extra { display: none; }
  .o-capsule-tools button { min-width: 56px; padding: 0 2px; font-size: 13px; }
}
</style>
