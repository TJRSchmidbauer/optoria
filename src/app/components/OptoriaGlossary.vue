<!-- SPDX-License-Identifier: Apache-2.0. Optoria glossary: original bilingual entries with ray diagrams. -->
<template>
  <div class="o-glossary">
    <label class="o-lib-search">
      <OptoriaIcon name="search" />
      <input v-model="query" class="o-field" type="search" :placeholder="L('Begriff suchen', 'Search terms')" :aria-label="L('Begriff suchen', 'Search terms')" />
    </label>
    <p class="o-meta o-glossary-count">{{ filtered.length }} {{ L('von', 'of') }} {{ glossary.length }}</p>
    <article v-for="item in filtered" :key="item.de.term" class="o-glossary-item">
      <OptoriaDiagram :kind="item.diagram" />
      <div>
        <h3>{{ item[lang].term }}</h3>
        <p>{{ item[lang].definition }}</p>
      </div>
    </article>
  </div>
</template>

<script>
import OptoriaIcon from './OptoriaIcon.vue';
import OptoriaDiagram from './OptoriaDiagram.vue';
import { glossary } from '../optoria/glossary.js';
import { ui, t } from '../optoria/state.js';

export default {
  name: 'OptoriaGlossary',
  components: { OptoriaIcon, OptoriaDiagram },
  data() { return { glossary, query: '' }; },
  computed: {
    lang() { return ui.lang; },
    filtered() {
      const q = this.query.trim().toLocaleLowerCase(this.lang);
      return glossary
        .filter(x => (x[this.lang].term + ' ' + x[this.lang].definition).toLocaleLowerCase(this.lang).includes(q))
        .sort((a, b) => a[this.lang].term.localeCompare(b[this.lang].term, this.lang));
    },
  },
  methods: { L: t },
};
</script>

<style>
.o-glossary-count { margin: 8px 0 4px !important; }
.o-glossary-item { display: grid; grid-template-columns: 96px 1fr; gap: 12px; align-items: start; padding: 12px 0; border-top: 1px solid var(--o-line); }
.o-glossary-item .o-diagram { padding: 4px; box-sizing: border-box; border-radius: var(--o-r-sm); background: var(--o-surface); border: 1px solid var(--o-line); }
.o-glossary-item h3 { margin: 0 0 4px; font: 500 16px/22px var(--o-font); }
.o-glossary-item p { margin: 0 !important; font-size: 15px !important; line-height: 22px !important; color: var(--o-text-2); }
</style>
