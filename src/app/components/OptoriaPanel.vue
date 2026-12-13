<!-- SPDX-License-Identifier: Apache-2.0. Optoria side panel: docked on the right in landscape, a bottom sheet in portrait. -->
<template>
  <aside class="o-panel" :class="{ 'is-open': open }" :aria-hidden="open ? null : 'true'" :aria-label="L('Seitenleiste', 'Side panel')">
    <div class="o-panel-head">
      <button class="o-panel-grip" type="button" :title="L('Leiste schließen', 'Close panel')" :aria-label="L('Leiste schließen', 'Close panel')" @click="close"><span></span></button>
      <div class="o-seg" role="tablist" :aria-label="L('Bereiche', 'Sections')">
        <button v-for="p in shown" :key="p.id" type="button" role="tab" :aria-selected="panel === p.id" @click="panel = p.id">{{ L(p.de, p.en) }}</button>
      </div>
    </div>
    <div class="o-panel-body">
      <OptoriaTaskPane v-if="panel === 'task'" @library="$emit('library')" />
      <OptoriaMeasurements v-else-if="panel === 'measure'" />
      <OptoriaViewPane v-else-if="panel === 'view'" />
      <OptoriaGlossary v-else />
    </div>
  </aside>
</template>

<script>
import OptoriaTaskPane from './OptoriaTaskPane.vue';
import OptoriaMeasurements from './OptoriaMeasurements.vue';
import OptoriaViewPane from './OptoriaViewPane.vue';
import OptoriaGlossary from './OptoriaGlossary.vue';
import { ui, t } from '../optoria/state.js';

export default {
  name: 'OptoriaPanel',
  components: { OptoriaTaskPane, OptoriaMeasurements, OptoriaViewPane, OptoriaGlossary },
  emits: ['library'],
  data() {
    return { panes: [
      { id: 'task', de: 'Aufgabe', en: 'Task' },
      { id: 'measure', de: 'Messwerte', en: 'Data' },
      { id: 'view', de: 'Ansicht', en: 'View' },
      { id: 'glossary', de: 'Lexikon', en: 'Glossary' },
    ] };
  },
  computed: {
    /** Only what the current area needs: the task tab belongs to the Lernwelt (or an opened task); Lab and Studio start with the view. */
    shown() {
      const has = ui.workspace === 'learn' || !!ui.taskId || !!ui.localTask;
      const order = has ? ['task', 'measure', 'glossary', 'view'] : ['view', 'measure', 'glossary'];
      return order.map(id => this.panes.find(p => p.id === id));
    },
    open() { return ui.sidebarOpen && !ui.present; },
    panel: { get() { return ui.panel; }, set(v) { ui.panel = v; } },
  },
  watch: { shown(list) { if (!list.some(p => p.id === ui.panel)) ui.panel = list[0].id; } },
  methods: { L: t, close() { ui.sidebarOpen = false; } },
};
</script>

<style>
.o-panel { position: fixed; z-index: 25; top: var(--o-header); right: 0; bottom: 0; width: 360px; box-sizing: border-box; display: flex; flex-direction: column;
  background: var(--o-bg); color: var(--o-text); border-left: 1px solid var(--o-line);
  transform: translateX(100%); visibility: hidden; transition: transform var(--o-slow) var(--o-ease), visibility 0s linear var(--o-slow); }
.o-panel.is-open { transform: none; visibility: visible; transition: transform var(--o-slow) var(--o-ease); }
.o-panel-head { padding: 12px 16px; border-bottom: 1px solid var(--o-line); }
.o-panel-grip { display: none; }
.o-panel-body { flex: 1; overflow-y: auto; overscroll-behavior: contain; -webkit-overflow-scrolling: touch; padding: 16px 16px calc(24px + env(safe-area-inset-bottom)); }
.o-panel-body p { margin: 0 0 12px; font-size: 16px; line-height: 24px; }

@media (max-width: 899px) {
  .o-panel { top: auto; left: 0; width: auto; height: var(--o-sheet-h-open); border-left: 0; border-top: 1px solid var(--o-line);
    border-radius: var(--o-r-xl) var(--o-r-xl) 0 0; box-shadow: var(--o-shadow-sheet); transform: translateY(100%); }
  .o-panel-head { padding-top: 4px; }
  .o-panel-grip { display: flex; justify-content: center; align-items: center; width: 100%; height: 44px; margin-bottom: 0; padding: 0; border: 0; background: transparent; cursor: pointer; }
  .o-panel-grip span { width: 40px; height: 4px; border-radius: 2px; background: var(--o-text-3); }
}
@media (prefers-reduced-motion: reduce) { .o-panel, .o-panel.is-open { transition: none; } }
</style>
