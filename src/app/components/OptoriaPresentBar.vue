<!-- SPDX-License-Identifier: Apache-2.0. Presentation bar: look for the projector, label size, pointer, detail zoom. Only while presenting. -->
<template>
  <div class="o-pbar" data-testid="present-bar">
    <button ref="handle" type="button" class="o-pbar-handle" data-testid="present-bar-toggle" :aria-expanded="open ? 'true' : 'false'" aria-controls="o-pbar-body" @click="open = !open">
      <OptoriaIcon name="sliders" />{{ L('Darstellung', 'Display') }}
    </button>
    <div v-show="open" id="o-pbar-body" class="o-pbar-body" role="group" :aria-label="L('Einstellungen für die Präsentation', 'Presentation settings')">
      <div class="o-pbar-row" role="group" :aria-label="L('Darstellung', 'Look')">
        <span class="o-pbar-label">{{ L('Darstellung', 'Look') }}</span>
        <button v-for="l in looks" :key="l.id" type="button" class="o-pbar-btn" :data-testid="'present-look-' + l.id" :aria-pressed="look === l.id ? 'true' : 'false'" @click="setLook(l.id)">{{ L(l.de, l.en) }}</button>
      </div>
      <div class="o-pbar-row" role="group" :aria-label="L('Beschriftungsgröße', 'Label size')">
        <span class="o-pbar-label">{{ L('Beschriftung', 'Labels') }}</span>
        <button type="button" class="o-pbar-btn" data-testid="present-labels-1" :aria-pressed="labels === 1 ? 'true' : 'false'" @click="setLabels(1)">{{ L('Normal', 'Normal') }}</button>
        <button type="button" class="o-pbar-btn" data-testid="present-labels-big" :aria-pressed="labels === 1.5 ? 'true' : 'false'" @click="setLabels(1.5)">{{ L('Groß', 'Large') }}</button>
        <button type="button" class="o-pbar-btn" data-testid="present-labels-huge" :aria-pressed="labels === 2 ? 'true' : 'false'" @click="setLabels(2)">{{ L('Sehr groß', 'Huge') }}</button>
      </div>
      <div class="o-pbar-row" role="group" :aria-label="L('Linienstärke', 'Line weight')">
        <span class="o-pbar-label">{{ L('Linienstärke', 'Line weight') }}</span>
        <button v-for="w in weights" :key="w.id" type="button" class="o-pbar-btn" :data-testid="'present-weight-' + w.id" :aria-pressed="weight === w.id ? 'true' : 'false'" @click="setWeight(w.id)">{{ L(w.de, w.en) }}</button>
      </div>
      <div class="o-pbar-row">
        <span class="o-pbar-label">{{ L('Zeiger', 'Pointer') }}</span>
        <button type="button" class="o-pbar-btn" data-testid="present-pointer" :aria-pressed="pointer ? 'true' : 'false'" @click="pointer = !pointer">{{ pointer ? L('An', 'On') : L('Aus', 'Off') }}</button>
        <span class="o-pbar-label o-pbar-gap">{{ L('Zoom', 'Zoom') }}</span>
        <button type="button" class="o-pbar-btn o-pbar-sq" data-testid="present-zoom-out" :aria-label="L('Verkleinern', 'Zoom out')" :title="L('Verkleinern', 'Zoom out')" @click="zoom(1 / step)"><OptoriaIcon name="minus" /></button>
        <button type="button" class="o-pbar-btn o-pbar-sq" data-testid="present-zoom-in" :aria-label="L('Vergrößern', 'Zoom in')" :title="L('Vergrößern', 'Zoom in')" @click="zoom(step)"><OptoriaIcon name="plus" /></button>
        <button type="button" class="o-pbar-btn" data-testid="present-zoom-reset" @click="reset">{{ L('Ansicht zurücksetzen', 'Reset view') }}</button>
      </div>
    </div>
    <div v-if="pointer" class="o-laser" data-testid="present-laser" :class="{ 'is-hidden': !seen }" :style="{ transform: 'translate(' + x + 'px,' + y + 'px)' }" aria-hidden="true"></div>
  </div>
</template>

<script>
import OptoriaIcon from './OptoriaIcon.vue';
import { ui, t } from '../optoria/state.js';
import { WEIGHTS } from '../optoria/export-profiles.mjs';
import { PRESENT_LOOKS, ZOOM_STEP } from '../optoria/present-look.mjs';
import { look as shared, setLook, controller } from '../optoria/live-look.js';

export default {
  name: 'OptoriaPresentBar',
  components: { OptoriaIcon },
  data() { return { open: true, pointer: false, x: -100, y: -100, seen: false, looks: PRESENT_LOOKS, step: ZOOM_STEP }; },
  computed: { look() { return shared.id; }, labels() { return shared.labels; }, weight() { return shared.weight; }, weights() { return WEIGHTS; } },
  mounted() {
    controller();
    window.addEventListener('pointermove', this.move, true);
    window.addEventListener('pointerdown', this.move, true);
    window.addEventListener('pointerup', this.up, true);
    window.addEventListener('pointercancel', this.up, true);
  },
  beforeUnmount() {
    window.removeEventListener('pointermove', this.move, true);
    window.removeEventListener('pointerdown', this.move, true);
    window.removeEventListener('pointerup', this.up, true);
    window.removeEventListener('pointercancel', this.up, true);
  },
  methods: {
    L: t,
    setLook(id) { setLook(id); },
    setLabels(v) { setLook(shared.id, v); },
    setWeight(v) { setLook(shared.id, shared.labels, v); },
    zoom(f) { controller()?.zoom(f); },
    reset() { controller()?.resetView(); },
    move(e) { if (!this.pointer) return; this.x = e.clientX; this.y = e.clientY; this.seen = true; },
    /** Mouse and pen keep the dot at the last place, a finger only shows it while it touches. */
    up(e) { if (e.pointerType === 'touch') this.seen = false; },
  },
};
</script>

<style>
.o-pbar { position: fixed; z-index: 50; left: max(12px, env(safe-area-inset-left)); bottom: max(12px, env(safe-area-inset-bottom)); display: flex; flex-direction: column-reverse; align-items: flex-start; gap: 8px; font-family: var(--o-font); pointer-events: none; }
.o-pbar-handle, .o-pbar-body { pointer-events: auto; }
.o-pbar-defs { position: absolute; width: 0; height: 0; overflow: hidden; }
html.o-pl-beamer :is(#canvasLight, #canvasLightWebGL, #canvasLightWebGPU) { filter: url(#o-pl-beamer); }
html.o-pl-textbook :is(#canvasLight, #canvasLightWebGL, #canvasLightWebGPU) { filter: url(#o-pl-textbook); }
html.o-pl-print :is(#canvasLight, #canvasLightWebGL, #canvasLightWebGPU) { filter: url(#o-pl-print); }
html.o-pl-gray :is(#canvasLight, #canvasLightWebGL, #canvasLightWebGPU) { filter: url(#o-pl-gray); }
html.o-pl-bw :is(#canvasLight, #canvasLightWebGL, #canvasLightWebGPU) { filter: url(#o-pl-bw); }
.o-pbar-handle { display: inline-flex; align-items: center; gap: 8px; min-height: 44px; padding: 0 16px; border: 1px solid rgba(251, 244, 236, 0.16); border-radius: 8px; background: rgba(46, 42, 40, 0.72); color: #FBF4EC; font: 500 16px/24px var(--o-font); cursor: pointer; touch-action: manipulation; }
.o-pbar-handle .o-icon { color: inherit; }
.o-pbar-handle[aria-expanded="true"] { background: rgba(46, 42, 40, 0.94); }
.o-pbar-body { box-sizing: border-box; max-width: calc(100vw - 24px); padding: 12px; border: 1px solid rgba(251, 244, 236, 0.16); border-radius: 12px; background: rgba(46, 42, 40, 0.94); color: #FBF4EC; display: flex; flex-direction: column; gap: 8px; }
.o-pbar-row { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.o-pbar-label { min-width: 92px; font: 500 14px/20px var(--o-font); color: rgba(251, 244, 236, 0.86); }
.o-pbar-gap { min-width: 0; margin-left: 8px; }
.o-pbar-btn { display: inline-flex; align-items: center; justify-content: center; min-height: 44px; min-width: 44px; padding: 0 14px; border: 1px solid rgba(251, 244, 236, 0.3); border-radius: 8px; background: transparent; color: #FBF4EC; font: 500 16px/24px var(--o-font); cursor: pointer; touch-action: manipulation; }
.o-pbar-btn .o-icon { color: inherit; }
.o-pbar-btn:hover { background: rgba(251, 244, 236, 0.1); }
.o-pbar-btn[aria-pressed="true"] { background: #F6B48F; border-color: #F6B48F; color: #2E2A28; }
.o-pbar-handle:focus-visible, .o-pbar-btn:focus-visible { outline: 2px solid #F6B48F; outline-offset: 2px; }
/* Laser pointer: a big red dot with a white and a black ring, readable on white and on dark. Flat, no shadow. */
.o-laser { position: fixed; z-index: 90; left: -24px; top: -24px; width: 48px; height: 48px; box-sizing: border-box; border-radius: 50%; background: #FF1A1A; border: 5px solid #FFFFFF; outline: 3px solid #000000; pointer-events: none; will-change: transform; }
.o-laser.is-hidden { display: none; }
@media (max-width: 519px) { .o-pbar-label { min-width: 100%; } .o-pbar-gap { margin-left: 0; } }
</style>
