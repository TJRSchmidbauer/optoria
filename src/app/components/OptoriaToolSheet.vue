<!-- SPDX-License-Identifier: Apache-2.0. Optoria tool palette: every Ray Optics Simulation object type, grouped for students. -->
<template>
  <OptoriaSheet :open="open" :title="L('Werkzeuge', 'Tools')" @close="$emit('close')">
    <template #meta>{{ count }} {{ L('Werkzeuge', 'tools') }}</template>
    <section v-for="g in visibleGroups" :key="g.id" class="o-tools-group">
      <h3 class="o-group-title">{{ g.title }}</h3>
      <div class="o-tools-grid">
        <button v-for="tool in g.tools" :key="tool.id" type="button" class="o-tools-item" :aria-pressed="active === tool.id" @click="pick(tool.id)">
          <OptoriaIcon :name="tool.icon" />
          <span>{{ title(tool) }}</span>
        </button>
      </div>
    </section>
    <label class="o-tools-expert o-card o-row">
      <span>
        <strong>{{ L('Erweiterte Werkzeuge', 'Advanced tools') }}</strong>
        <span class="o-meta">{{ L('Gleichungen, Gradientenglas, Gitter, freie Flächen', 'Equations, gradient glass, gratings, custom surfaces') }}</span>
      </span>
      <input v-model="expert" class="o-switch" type="checkbox" />
    </label>
  </OptoriaSheet>
</template>

<script>
import i18next from 'i18next';
import OptoriaSheet from './OptoriaSheet.vue';
import OptoriaIcon from './OptoriaIcon.vue';
import { ui, t, chooseTool } from '../optoria/state.js';

const groups = [
  { id: 'lightSource', de: 'Lichtquellen', en: 'Light sources', tools: [
    { id: 'SingleRay', icon: 'ray' }, { id: 'Beam', icon: 'beam' },
    { id: 'PointSource', icon: 'point', de: 'Punktquelle, rundum', en: 'Point source, all round' }, { id: 'AngleSource', icon: 'point', de: 'Punktquelle mit Winkel', en: 'Point source with angle' }] },
  { id: 'mirror', de: 'Spiegel', en: 'Mirrors', tools: [
    { id: 'Mirror', icon: 'mirror' }, { id: 'ArcMirror', icon: 'mirror' }, { id: 'ParabolicMirror', icon: 'mirror', expert: true },
    { id: 'IdealMirror', icon: 'mirror', expert: true }, { id: 'BeamSplitter', icon: 'mirror', expert: true },
    { id: 'CustomMirror', icon: 'mirror', expert: true }, { id: 'ParamMirror', icon: 'mirror', expert: true },
    { id: 'CurveMirror', icon: 'mirror', expert: true }, { id: 'ConcaveDiffractionGrating', icon: 'mirror', expert: true }] },
  { id: 'glass', de: 'Gläser und Linsen', en: 'Glass and lenses', tools: [
    { id: 'IdealLens', icon: 'lens' }, { id: 'SphericalLens', icon: 'lens' }, { id: 'PlaneGlass', icon: 'glass' },
    { id: 'CircleGlass', icon: 'glass' }, { id: 'Glass', icon: 'glass' },
    { id: 'CustomGlass', icon: 'glass', expert: true }, { id: 'ParamGlass', icon: 'glass', expert: true }, { id: 'CurveGlass', icon: 'glass', expert: true, de: 'Bézierkurven' },
    { id: 'CircleGrinGlass', icon: 'glass', expert: true, de: 'Gradientenglas, Kreis' }, { id: 'GrinGlass', icon: 'glass', expert: true, de: 'Gradientenglas, Polygon' },
    { id: 'ParamGrinGlass', icon: 'glass', expert: true, de: 'Gradientenglas, Parameterkurve' }, { id: 'CurveGrinGlass', icon: 'glass', expert: true, de: 'Gradientenglas, Bézierkurven' }] },
  { id: 'blocker', de: 'Absorber und Blenden', en: 'Blockers and apertures', tools: [
    { id: 'Blocker', icon: 'blocker' }, { id: 'CircleBlocker', icon: 'blocker' }, { id: 'Aperture', icon: 'blocker', de: 'Blende' },
    { id: 'DiffractionGrating', icon: 'blocker', expert: true, de: 'Beugungsgitter' }] },
  { id: 'other', de: 'Messen und Beschriften', en: 'Measure and annotate', tools: [
    { id: 'Ruler', icon: 'ruler' }, { id: 'Protractor', icon: 'protractor' }, { id: 'Detector', icon: 'detector' },
    { id: 'TextLabel', icon: 'text' }, { id: 'LineArrow', icon: 'arrow', de: 'Linie oder Pfeil' }, { id: 'Drawing', icon: 'expert', de: 'Freihand zeichnen', en: 'Freehand drawing' },
    { id: 'CustomSurface', icon: 'expert', expert: true, de: 'Eigene Fläche, Linie' }, { id: 'CustomArcSurface', icon: 'expert', expert: true, de: 'Eigene Fläche, Bogen' },
    { id: 'CustomParamSurface', icon: 'expert', expert: true, de: 'Eigene Fläche, Parameterkurve' }, { id: 'CustomCurveSurface', icon: 'expert', expert: true, de: 'Eigene Fläche, Bézierkurven' }] },
];

export default {
  name: 'OptoriaToolSheet',
  components: { OptoriaSheet, OptoriaIcon },
  props: { open: Boolean },
  emits: ['close'],
  computed: {
    expert: { get() { return ui.expert; }, set(v) { ui.expert = v; } },
    active() { return ui.tool; },
    visibleGroups() {
      return groups.map(g => ({ id: g.id, title: ui.lang === 'en' ? g.en : g.de, tools: g.tools.filter(x => ui.expert || !x.expert) }));
    },
    count() { return this.visibleGroups.reduce((n, g) => n + g.tools.length, 0); },
  },
  methods: {
    L: t,
    title(tool) {
      if (ui.lang === 'en' && tool.en) return tool.en;
      if (ui.lang !== 'en' && tool.de) return tool.de;
      const key = 'main:tools.' + tool.id + '.title';
      return i18next.exists(key) ? i18next.t(key) : tool.id;
    },
    pick(id) {
      chooseTool(id);
      this.$emit('close');
    },
  },
};
</script>

<style>
.o-tools-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(176px, 1fr)); gap: 8px; }
.o-tools-item { display: flex; align-items: center; gap: 12px; min-height: 52px; padding: 0 12px; border: 1px solid var(--o-line); border-radius: var(--o-r-md);
  background: var(--o-surface); color: var(--o-text); font: 400 15px/20px var(--o-font); text-align: left; cursor: pointer; touch-action: manipulation;
  transition: background-color var(--o-fast) var(--o-ease), border-color var(--o-fast) var(--o-ease), transform var(--o-fast) var(--o-ease); }
.o-tools-item .o-icon { color: var(--o-text-2); flex-shrink: 0; }
.o-tools-item:hover { border-color: var(--o-text-3); }
.o-tools-item:active { transform: scale(0.98); }
.o-tools-item:focus-visible { outline: 2px solid var(--o-accent); outline-offset: 2px; }
.o-tools-item[aria-pressed="true"] { background: var(--o-accent-fill); border-color: transparent; color: var(--o-on-accent); }
.o-tools-item[aria-pressed="true"] .o-icon { color: inherit; }
.o-tools-expert { justify-content: space-between; margin-top: 32px; padding: 12px 16px; cursor: pointer; }
.o-tools-expert > span { display: flex; flex-direction: column; gap: 2px; }
.o-tools-expert strong { font: 500 15px/20px var(--o-font); }
</style>
