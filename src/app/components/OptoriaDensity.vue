<!-- SPDX-License-Identifier: Apache-2.0. Optoria stage bar: how the light is shown (rays, extensions, images, observer) and how many rays. Always in reach on the stage; the density slider uses the same log scale (-3 to 3) as the Ray Optics Simulation toolbar. -->
<template>
  <div class="o-density" role="group" :aria-label="L('Darstellung auf der Fläche', 'Stage display')" data-testid="stage-bar">
    <div class="o-sb-row">
      <div class="o-modes" role="radiogroup" :aria-label="L('Darstellung', 'Display')">
        <button v-for="m in modes" :key="m.id" type="button" role="radio" :data-testid="'mode-' + m.id" :aria-checked="scene.mode === m.id ? 'true' : 'false'" :title="L(m.dde, m.den)" @click="scene.mode = m.id">{{ L(m.de, m.en) }}</button>
      </div>
      <button ref="lookBtn" type="button" class="o-look-btn" data-testid="look-btn" aria-haspopup="menu" :aria-expanded="menu ? 'true' : 'false'" :title="L('Ansicht für den Beamer: hell, kräftig, Schwarz-Weiß, große Beschriftung', 'Projector look: bright, bold, black and white, large labels')" @click="menu = !menu">
        <OptoriaIcon name="present" :size="18" /><span>{{ L(lookLabel.de, lookLabel.en) }}</span>
      </button>
    </div>
    <span class="o-density-sep" aria-hidden="true"></span>
    <div class="o-sb-dens">
      <span class="o-density-label">{{ L('Anzahl', 'Count') }}</span>
      <button type="button" class="o-density-btn" :aria-label="L('Weniger Strahlen', 'Fewer rays')" @click="density -= 0.1"><OptoriaIcon name="minus" :size="18" /></button>
      <input v-model.number="density" class="o-density-range" type="range" min="-3" max="3" step="0.01" :aria-label="L('Anzahl der Lichtstrahlen', 'Number of rays')" />
      <button type="button" class="o-density-btn" :aria-label="L('Mehr Strahlen', 'More rays')" @click="density += 0.1"><OptoriaIcon name="plus" :size="18" /></button>
    </div>
    <div v-if="menu" class="o-look-menu" role="menu" data-testid="look-menu" @keydown.esc.stop="menu = false">
      <p class="o-look-h">{{ L('Ansicht für', 'Look for') }}</p>
      <button v-for="l in looks" :key="l.id" type="button" role="menuitemradio" class="o-look-item" :data-testid="'look-' + l.id" :aria-checked="look.id === l.id ? 'true' : 'false'" @click="setLook(l.id)">
        <span class="o-look-dot" :class="'is-' + l.id" aria-hidden="true"></span><span class="o-look-txt">{{ L(l.de, l.en) }}<small>{{ L(l.dde, l.den) }}</small></span>
      </button>
      <p class="o-look-h">{{ L('Linienstärke', 'Line weight') }}</p>
      <div class="o-look-seg" role="group" :aria-label="L('Linienstärke', 'Line weight')">
        <button v-for="w in weights" :key="w.id" type="button" :data-testid="'weight-' + w.id" :aria-pressed="look.weight === w.id ? 'true' : 'false'" @click="setLook(look.id, look.labels, w.id)">{{ L(w.de, w.en) }}</button>
      </div>
      <p class="o-look-h">{{ L('Beschriftung', 'Labels') }}</p>
      <div class="o-look-seg" role="group" :aria-label="L('Größe der Beschriftung', 'Label size')">
        <button v-for="z in sizes" :key="z.v" type="button" :data-testid="'labels-' + z.v" :aria-pressed="look.labels === z.v ? 'true' : 'false'" @click="setLook(look.id, z.v)">{{ L(z.de, z.en) }}</button>
      </div>
    </div>
  </div>
    <!-- Light on dark -> ink on white for the live ray layers (the export does the same pixel by pixel in export-profiles.mjs).
         Rays are stored as bright colour with a small alpha: darken and saturate the colour, push the alpha up so every ray reads as a clear line. -->
    <svg class="o-pbar-defs" width="0" height="0" aria-hidden="true" focusable="false">
      <filter id="o-pl-beamer" color-interpolation-filters="sRGB" x="0" y="0" width="100%" height="100%">
        <feComponentTransfer><feFuncR type="gamma" amplitude="0.28" exponent="3" offset="0" /><feFuncG type="gamma" amplitude="0.28" exponent="3" offset="0" /><feFuncB type="gamma" amplitude="0.28" exponent="3" offset="0" /><feFuncA type="linear" slope="12" intercept="0" /></feComponentTransfer>
      </filter>
      <filter id="o-pl-textbook" color-interpolation-filters="sRGB" x="0" y="0" width="100%" height="100%">
        <feComponentTransfer><feFuncR type="gamma" amplitude="0.72" exponent="1.7" offset="0" /><feFuncG type="gamma" amplitude="0.72" exponent="1.7" offset="0" /><feFuncB type="gamma" amplitude="0.72" exponent="1.7" offset="0" /><feFuncA type="linear" slope="10" intercept="0" /></feComponentTransfer>
      </filter>
      <filter id="o-pl-print" color-interpolation-filters="sRGB" x="0" y="0" width="100%" height="100%">
        <feComponentTransfer><feFuncR type="gamma" amplitude="0.36" exponent="2.6" offset="0" /><feFuncG type="gamma" amplitude="0.36" exponent="2.6" offset="0" /><feFuncB type="gamma" amplitude="0.36" exponent="2.6" offset="0" /><feFuncA type="linear" slope="9" intercept="0" /></feComponentTransfer>
      </filter>
      <filter id="o-pl-gray" color-interpolation-filters="sRGB" x="0" y="0" width="100%" height="100%">
        <feColorMatrix type="saturate" values="0" />
        <feComponentTransfer><feFuncR type="gamma" amplitude="0.3" exponent="2.6" offset="0" /><feFuncG type="gamma" amplitude="0.3" exponent="2.6" offset="0" /><feFuncB type="gamma" amplitude="0.3" exponent="2.6" offset="0" /><feFuncA type="linear" slope="9" intercept="0" /></feComponentTransfer>
      </filter>
      <filter id="o-pl-bw" color-interpolation-filters="sRGB" x="0" y="0" width="100%" height="100%">
        <feComponentTransfer><feFuncR type="linear" slope="0" intercept="0" /><feFuncG type="linear" slope="0" intercept="0" /><feFuncB type="linear" slope="0" intercept="0" /><feFuncA type="linear" slope="14" intercept="0" /></feComponentTransfer>
      </filter>
    </svg>
</template>

<script>
import OptoriaIcon from './OptoriaIcon.vue';
import { reactive } from 'vue';
import { useSceneStore } from '../store/scene';
import { t } from '../optoria/state.js';
import { look, setLook } from '../optoria/live-look.js';
import { PRESENT_LOOKS } from '../optoria/present-look.mjs';
import { WEIGHTS } from '../optoria/export-profiles.mjs';

export default {
  name: 'OptoriaDensity',
  components: { OptoriaIcon },
  setup() { return { scene: reactive(useSceneStore()) }; },
  data() {
    return { look, looks: PRESENT_LOOKS, weights: WEIGHTS, sizes: [{ v: 1, de: 'Normal', en: 'Normal' }, { v: 1.5, de: 'Groß', en: 'Large' }, { v: 2, de: 'Sehr groß', en: 'Huge' }], menu: false, modes: [
      { id: 'rays', de: 'Strahlen', en: 'Rays', dde: 'Lichtwege, wie sie verlaufen', den: 'Light paths as they travel' },
      { id: 'extended', de: 'Verlängert', en: 'Extended', dde: 'Rückwärts verlängert, für virtuelle Bilder', den: 'Extended backwards, for virtual images' },
      { id: 'images', de: 'Bilder', en: 'Images', dde: 'Reelle und virtuelle Bildpunkte', den: 'Real and virtual image points' },
      { id: 'observer', de: 'Beobachter', en: 'Observer', dde: 'Was ein Auge an einer Stelle sieht', den: 'What an eye sees from one place' },
    ] };
  },
  mounted() { document.addEventListener('pointerdown', this.away, true); },
  beforeUnmount() { document.removeEventListener('pointerdown', this.away, true); },
  computed: {
    lookLabel() { const short = { dark: ['Dunkel', 'Dark'], beamer: ['Beamer', 'Projector'], textbook: ['Lehrbuch', 'Textbook'], print: ['Arbeitsblatt', 'Worksheet'], gray: ['Grau', 'Gray'], bw: ['Schwarz-Weiß', 'B/W'] }[look.id] || ['Ansicht', 'Look']; return { de: short[0], en: short[1] }; },
    key() { return this.scene.mode === 'images' || this.scene.mode === 'observer' ? 'imageModeDensity' : 'rayModeDensity'; },
    density: {
      get() { return Math.log(this.scene[this.key]); },
      set(v) { this.scene[this.key] = Math.exp(Math.min(3, Math.max(-3, v))); },
    },
  },
  methods: { L: t, setLook(id, labels, weight) { setLook(id, labels, weight); if (labels === undefined && weight === undefined) this.menu = false; }, away(e) { if (this.menu && !e.target.closest?.('.o-look-menu, .o-look-btn')) this.menu = false; } },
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
@media (max-width: 519px) { .o-look-btn span { display: none; } .o-look-btn { padding: 0 10px; } .o-modes button { padding: 0 6px; font-size: 13px; } }
.o-sb-row, .o-sb-dens { display: flex; align-items: center; gap: 4px; min-width: 0; }
.o-look-btn { display: inline-flex; align-items: center; gap: 6px; min-height: 36px; margin-left: 2px; padding: 0 12px; border: 1px solid rgba(251, 244, 236, 0.3); border-radius: 18px; background: transparent; color: #FBF4EC;
  font: 500 14px/20px var(--o-font); cursor: pointer; touch-action: manipulation; white-space: nowrap; }
.o-look-btn .o-icon { color: inherit; }
.o-look-btn:hover, .o-look-btn[aria-expanded="true"] { background: rgba(251, 244, 236, 0.12); }
.o-look-btn:focus-visible, .o-look-item:focus-visible { outline: 2px solid #F6B48F; outline-offset: 2px; }
.o-look-menu { position: absolute; top: calc(100% + 6px); left: 0; z-index: 3; min-width: 280px; padding: 6px; border-radius: 12px; box-sizing: border-box;
  background: rgba(46, 42, 40, 0.96); border: 1px solid rgba(251, 244, 236, 0.2); display: flex; flex-direction: column; gap: 2px; }
.o-look-item { display: flex; align-items: center; gap: 12px; min-height: 48px; padding: 4px 10px; border: 0; border-radius: 8px; background: transparent; color: #FBF4EC; font: 400 15px/20px var(--o-font); text-align: left; cursor: pointer; touch-action: manipulation; }
.o-look-item:hover { background: rgba(251, 244, 236, 0.12); }
.o-look-item[aria-checked="true"] { background: #F6B48F; color: #2E2A28; }
.o-look-dot { display: inline-grid; place-items: center; width: 24px; height: 24px; flex-shrink: 0; border-radius: 6px; border: 1px solid rgba(251, 244, 236, 0.4); font: 700 12px/1 var(--o-font); }
.o-look-dot.is-dark { background: #2E2A28; }
.o-look-dot.is-beamer { background: #FFFFFF; border-color: #2E2A28; }
.o-look-h { margin: 8px 10px 2px; font: 500 13px/18px var(--o-font); color: rgba(251, 244, 236, 0.72); }
.o-look-h:first-child { margin-top: 4px; }
.o-look-seg { display: flex; gap: 4px; padding: 2px 4px 6px; }
.o-look-seg button { flex: 1 1 0; min-height: 44px; padding: 0 6px; border: 1px solid rgba(251, 244, 236, 0.3); border-radius: 8px; background: transparent; color: #FBF4EC; font: 500 14px/20px var(--o-font); cursor: pointer; touch-action: manipulation; }
.o-look-seg button:hover { background: rgba(251, 244, 236, 0.12); }
.o-look-seg button[aria-pressed="true"] { background: #F6B48F; border-color: #F6B48F; color: #2E2A28; }
.o-look-seg button:focus-visible { outline: 2px solid #F6B48F; outline-offset: 2px; }
.o-look-txt { display: flex; flex-direction: column; }
.o-look-txt small { font: 400 12px/16px var(--o-font); opacity: 0.78; }
.o-look-dot.is-textbook { background: #FFFFFF; border: 6px solid #2F5FA8; }
.o-look-dot.is-print { background: #FFFFFF; border: 6px solid #8B3A1E; }
.o-look-dot.is-gray { background: #FFFFFF; border: 6px solid #555555; }
.o-look-dot.is-bw { background: #FFFFFF; border: 6px solid #000000; }
@media (max-width: 1199px) {
  html.optoria { --o-vbar-h: 96px; }
  .o-density { flex-wrap: wrap; padding: 4px; width: calc(100% - var(--o-side-w) - 24px); }
  .o-density-sep { display: none; }
  .o-sb-row { width: 100%; }
  .o-modes { flex: 1; overflow-x: auto; scrollbar-width: none; }
  .o-modes button { flex: 1 0 auto; }
  .o-sb-dens { width: 100%; }
  .o-density-range { flex: 1; width: auto; }
}
</style>
