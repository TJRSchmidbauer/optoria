<!-- SPDX-License-Identifier: Apache-2.0. Optoria task library: search, grade and level filter, local task files. -->
<template>
  <OptoriaSheet :open="open" :title="L('Aufgaben', 'Tasks')" @close="$emit('close')">
    <template #meta>{{ done }} / {{ tasks.length }} {{ L('bearbeitet', 'done') }}</template>
    <template #toolbar>
      <label class="o-lib-search">
        <OptoriaIcon name="search" />
        <input v-model="query" class="o-field" type="search" :placeholder="L('Suchen', 'Search')" :aria-label="L('Aufgaben suchen', 'Search tasks')" />
      </label>
      <div class="o-lib-filters">
        <div class="o-seg" role="radiogroup" :aria-label="L('Jahrgangsstufe', 'Grade')">
          <button v-for="g in grades" :key="g" type="button" role="radio" :aria-checked="grade === g" @click="grade = g">{{ g ? g : L('Alle', 'All') }}</button>
        </div>
        <div class="o-seg" role="radiogroup" :aria-label="L('Niveau', 'Level')">
          <button v-for="n in [0, 1, 2, 3]" :key="n" type="button" role="radio" :aria-checked="level === n" @click="level = n">{{ n ? levels[n - 1] : L('Jedes Niveau', 'Any level') }}</button>
        </div>
      </div>
    </template>

    <div class="o-lib-file o-card">
      <OptoriaIcon name="file" />
      <div>
        <strong>{{ L('Aufgabendatei öffnen', 'Open task file') }}</strong>
        <span class="o-meta">{{ L('Von der Lehrkraft erstellt, bleibt auf diesem Gerät', 'Made by your teacher, stays on this device') }}</span>
      </div>
      <button class="o-btn is-tinted" type="button" @click="$refs.file.click()">{{ L('Datei wählen', 'Choose file') }}</button>
      <input ref="file" type="file" accept=".json,application/json" hidden @change="readFile" />
    </div>
    <p v-if="fileError" class="o-lib-error" role="alert">{{ fileError }}</p>

    <p v-if="!groups.length" class="o-lib-empty">{{ L('Keine passenden Aufgaben', 'No matching tasks') }}</p>
    <section v-for="g in groups" :key="g.topic" class="o-lib-group">
      <header class="o-lib-group-head">
        <OptoriaDiagram :topic="g.topic" />
        <h3>{{ g.name }}</h3>
        <span class="o-meta">{{ g.items.length }}</span>
      </header>
      <div class="o-lib-grid">
        <button v-for="item in g.items" :key="item.id" type="button" class="o-lib-card o-card" :aria-current="item.id === current ? 'true' : null" @click="choose(item.id)">
          <span class="o-lib-title">{{ item[lang].title }}</span>
          <span class="o-lib-foot">
            <span class="o-meta">{{ L('Jgst.', 'Grade') }} {{ item.curriculum.grade }} · {{ levels[item.level - 1] }}</span>
            <span v-if="doneIds.has(item.id)" class="o-lib-done" :title="L('bearbeitet', 'done')"><OptoriaIcon name="check" :size="14" /></span>
          </span>
        </button>
      </div>
    </section>
  </OptoriaSheet>
</template>

<script>
import OptoriaSheet from './OptoriaSheet.vue';
import OptoriaIcon from './OptoriaIcon.vue';
import OptoriaDiagram from './OptoriaDiagram.vue';
import { tasks } from '../optoria/tasks.js';
import { validateTask } from '../optoria/task-import.mjs';
import { ui, t, showPanel } from '../optoria/state.js';
import { isDone, topicNames, topicOrder, levelNames } from '../optoria/progress.js';

export default {
  name: 'OptoriaLibrary',
  components: { OptoriaSheet, OptoriaIcon, OptoriaDiagram },
  props: { open: Boolean },
  emits: ['close'],
  data() { return { tasks, query: '', grade: 0, level: 0, grades: [0, 5, 7, 8, 12], fileError: '' }; },
  computed: {
    lang() { return ui.lang; },
    levels() { return levelNames[ui.lang]; },
    current() { return ui.taskId; },
    doneIds() { void ui.completedVersion; void this.open; return new Set(tasks.filter(x => isDone(x.id)).map(x => x.id)); },
    done() { return this.doneIds.size; },
    groups() {
      const q = this.query.trim().toLocaleLowerCase(this.lang);
      const hit = x => (!this.grade || x.curriculum.grade === this.grade) && (!this.level || x.level === this.level)
        && (!q || (x[this.lang].title + ' ' + x[this.lang].activity).toLocaleLowerCase(this.lang).includes(q));
      const i = this.lang === 'en' ? 1 : 0;
      return topicOrder
        .map(topic => ({ topic, name: topicNames[topic][i], items: tasks.filter(x => x.curriculum.topic === topic && hit(x)).sort((a, b) => a.curriculum.grade - b.curriculum.grade || a.level - b.level) }))
        .filter(g => g.items.length);
    },
  },
  methods: {
    L: t,
    choose(id) {
      ui.localTask = null;
      ui.taskId = id;
      const u = new URL(location.href);
      u.searchParams.set('task', id);
      history.replaceState(history.state, '', u.href);
      showPanel('task');
      this.$emit('close');
    },
    async readFile(e) {
      this.fileError = '';
      try {
        const file = e.target.files[0];
        if (!file) return;
        if (file.size > 2000000) throw Error('size');
        ui.localTask = validateTask(JSON.parse(await file.text()));
        ui.taskId = '';
        showPanel('task');
        this.$emit('close');
      } catch {
        this.fileError = t('Diese Datei ist keine gültige Optoria-Aufgabe', 'This file is not a valid Optoria task');
      } finally {
        e.target.value = '';
      }
    },
  },
};
</script>

<style>
.o-lib-search { position: relative; display: block; }
.o-lib-search .o-icon { position: absolute; left: 12px; top: 12px; color: var(--o-text-3); pointer-events: none; }
.o-lib-search .o-field { padding-left: 40px; }
.o-lib-filters { display: flex; flex-wrap: wrap; gap: 12px; }
.o-lib-filters .o-seg { flex: 0 1 auto; }
.o-lib-file { display: flex; align-items: center; gap: 12px; margin-top: 16px; padding: 12px 12px 12px 16px; }
.o-lib-file > .o-icon { color: var(--o-text-2); flex-shrink: 0; }
.o-lib-file div { flex: 1; display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.o-lib-file strong { font: 500 15px/20px var(--o-font); }
.o-lib-error { margin: 8px 0 0; color: var(--o-negative); font-size: 14px; }
.o-lib-empty { margin: 32px 0; text-align: center; color: var(--o-text-2); }
.o-lib-group { margin-top: 32px; }
.o-lib-group-head { display: flex; align-items: center; gap: 12px; margin-bottom: 12px; }
.o-lib-group-head .o-diagram { width: 72px; flex-shrink: 0; padding: 4px; box-sizing: border-box; border-radius: var(--o-r-sm); background: var(--o-canvas);
  --o-text-3: rgba(251, 244, 236, 0.4); --o-ray: #F6B48F; --o-glass: rgba(246, 180, 143, 0.18); }
.o-lib-group-head h3 { margin: 0; font: 500 18px/24px var(--o-display); }
.o-lib-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(208px, 1fr)); gap: 8px; }
.o-lib-card { display: flex; flex-direction: column; justify-content: space-between; gap: 12px; min-height: 96px; padding: 12px 16px;
  text-align: left; color: var(--o-text); cursor: pointer; touch-action: manipulation;
  transition: border-color var(--o-fast) var(--o-ease), transform var(--o-fast) var(--o-ease); }
.o-lib-card:hover { border-color: var(--o-text-3); }
.o-lib-card:active { transform: scale(0.98); }
.o-lib-card:focus-visible { outline: 2px solid var(--o-accent); outline-offset: 2px; }
.o-lib-card[aria-current="true"] { border-color: var(--o-accent); box-shadow: inset 0 0 0 1px var(--o-accent); }
.o-lib-title { font: 500 16px/22px var(--o-font); }
.o-lib-foot { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.o-lib-done { display: grid; place-items: center; width: 22px; height: 22px; border-radius: 11px; background: var(--o-accent); color: var(--o-bg); flex-shrink: 0; }
@media (max-width: 699px) { .o-lib-grid { grid-template-columns: 1fr 1fr; } .o-lib-filters .o-seg { flex: 1 1 100%; overflow-x: auto; } }
</style>
