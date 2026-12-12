<!-- SPDX-License-Identifier: Apache-2.0. Optoria example gallery: opens the bundled gallery scenes inside the app. -->
<template>
  <OptoriaSheet :open="open" :title="only ? L('Konstruktionsstrahlen', 'Construction rays') : L('Beispielsammlung', 'Example gallery')" @close="$emit('close')">
    <template #meta>{{ count }} {{ L('Szenen', 'scenes') }}</template>
    <template v-if="!only" #toolbar>
      <label class="o-lib-search">
        <OptoriaIcon name="search" />
        <input v-model="query" class="o-field" type="search" :placeholder="L('Suchen', 'Search')" :aria-label="L('Beispiele suchen', 'Search examples')" />
      </label>
    </template>

    <p v-if="only" class="o-ex-intro">{{ L('Wenige Strahlen zum Rechnen und Abschätzen: Parallelstrahl, Mittelpunktstrahl und Brennpunktstrahl. Gegenstandsspitze, Linsen- oder Spiegelmitte und F lassen sich ziehen, Bild und Strahlen gehen mit. Gestrichelt: virtuelles Bild und rückwärts verlängerte Strahlen.', 'Few rays for calculating and estimating: parallel ray, central ray and focal ray. Drag the object tip, the lens or mirror centre and F; image and rays follow. Dashed: virtual image and rays extended backwards.') }}</p>
    <p v-if="error" class="o-lib-error" role="alert">{{ error }}</p>
    <p v-if="!groups.length" class="o-lib-empty">{{ L('Keine passenden Beispiele', 'No matching examples') }}</p>
    <section v-for="g in groups" :key="g.id" class="o-lib-group o-ex-group">
      <header class="o-lib-group-head">
        <OptoriaDiagram :kind="g.name[2]" />
        <h4>{{ g.name[i] }}</h4>
        <span class="o-meta">{{ g.items.length }}</span>
      </header>
      <div class="o-lib-grid">
        <button v-for="item in g.items" :key="item.id" type="button" class="o-lib-card o-card" :aria-busy="loading === item.id ? 'true' : null" :disabled="!!loading" @click="choose(item.id)">
          <span class="o-lib-title">{{ item.title[i] }}</span>
          <span class="o-meta o-ex-by">{{ item.contributors.join(', ') }}</span>
        </button>
      </div>
    </section>
    <p v-if="!only" class="o-meta o-ex-note">{{ L('Die Szenen stammen aus der Galerie von Ray Optics Simulation (Apache-2.0). Namen nennen die Autorinnen und Autoren.', 'Scenes from the Ray Optics Simulation gallery (Apache-2.0). Names credit their authors.') }}</p>
  </OptoriaSheet>
</template>

<script>
import OptoriaSheet from './OptoriaSheet.vue';
import OptoriaIcon from './OptoriaIcon.vue';
import OptoriaDiagram from './OptoriaDiagram.vue';
import { exampleCategories } from '../optoria/examples.js';
import { ui, t, centerStageInFreeArea } from '../optoria/state.js';
import { app } from '../services/app.js';

export default {
  name: 'OptoriaExamples',
  components: { OptoriaSheet, OptoriaIcon, OptoriaDiagram },
  props: { open: Boolean, only: { type: String, default: '' } },
  emits: ['close'],
  data() { return { query: '', loading: '', error: '' }; },
  computed: {
    i() { return ui.lang === 'en' ? 1 : 0; },
    count() { return this.groups.reduce((n, c) => n + c.items.length, 0); },
    groups() {
      const q = this.query.trim().toLocaleLowerCase(ui.lang);
      return exampleCategories
        .filter(c => !this.only || c.id === this.only)
        .map(c => ({ ...c, items: c.items.filter(x => !q || (x.title[0] + ' ' + x.title[1]).toLocaleLowerCase(ui.lang).includes(q)) }))
        .filter(c => c.items.length);
    },
  },
  methods: {
    L: t,
    async choose(id) {
      this.error = '';
      this.loading = id;
      try {
        const json = await app.loadOptoriaScene(id, ui.lang);
        ui.localTask = null;
        ui.taskId = '';
        const u = new URL(location.href);
        u.searchParams.delete('task');
        history.replaceState(history.state, '', u.href);
        this.$emit('close');
        centerStageInFreeArea(json);
      } catch {
        this.error = t('Diese Szene ließ sich nicht laden', 'This scene could not be loaded');
      } finally {
        this.loading = '';
      }
    },
  },
};
</script>

<style>
.o-ex-intro { margin: 16px 0 0; max-width: 640px; color: var(--o-text-2); line-height: 24px; }
.o-ex-group:first-of-type { margin-top: 16px; }
.o-ex-group .o-lib-group-head .o-meta { margin-left: auto; font-variant-numeric: tabular-nums; }
.o-ex-group .o-lib-card { min-height: 80px; }
.o-ex-group .o-lib-card[aria-busy="true"] { border-color: var(--o-accent); }
.o-ex-group .o-lib-card:disabled { cursor: progress; }
.o-ex-by { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.o-ex-note { margin: 32px 0 8px; }
</style>
