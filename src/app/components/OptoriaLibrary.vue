<!-- SPDX-License-Identifier: Apache-2.0. Optoria task library: curriculum units in teaching order, search, level filter, local task files, direct setup loading. -->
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
          <button v-for="g in grades" :key="g.key" type="button" role="radio" :aria-checked="grade === g.key" @click="grade = g.key">{{ g.label }}</button>
        </div>
        <div class="o-seg" role="radiogroup" :aria-label="L('Art', 'Kind')">
          <button v-for="k in kinds" :key="k.key" type="button" role="radio" :aria-checked="kind === k.key" @click="kind = k.key">{{ k.label }}</button>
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
    <section v-for="u in groups" :key="u.key" class="o-lib-unit">
      <header class="o-lib-unit-head">
        <h3>{{ u.name }}</h3>
        <span class="o-meta">{{ u.ref ? u.ref + ' · ' : '' }}{{ u.count }} {{ L('Aufgaben', 'tasks') }}</span>
      </header>
      <div v-for="g in u.sections" :key="g.topic" class="o-lib-group">
        <header class="o-lib-group-head">
          <OptoriaDiagram :topic="g.topic" />
          <h4>{{ g.name }}</h4>
        </header>
        <div class="o-lib-grid">
          <div v-for="item in g.items" :key="item.id" class="o-lib-item">
            <button type="button" class="o-lib-card o-card" data-testid="task-card" :aria-current="item.id === current ? 'true' : null" @click="choose(item.id)">
              <span class="o-lib-title"><span class="o-lib-step">{{ numbers[item.id] }}</span>{{ item[lang].title }}</span>
              <span class="o-lib-foot">
                <span class="o-meta">{{ levels[item.level - 1] }}<template v-if="item.puzzle"> · <span class="o-lib-puzzle"><OptoriaIcon name="puzzle" :size="14" />{{ L('Rätsel', 'Puzzle') }}</span></template></span>
                <span v-if="doneIds.has(item.id)" class="o-lib-done" :title="L('bearbeitet', 'done')"><OptoriaIcon name="check" :size="14" /></span>
              </span>
            </button>
            <button type="button" class="o-lib-show" :title="L('Aufbau sofort zeigen', 'Show setup now')" :aria-label="L('Aufbau sofort zeigen: ', 'Show setup now: ') + item[lang].title" @click="choose(item.id, true)"><OptoriaIcon name="eye" :size="18" /></button>
          </div>
        </div>
      </div>
    </section>
  </OptoriaSheet>
</template>

<script>
import OptoriaSheet from './OptoriaSheet.vue';
import OptoriaIcon from './OptoriaIcon.vue';
import OptoriaDiagram from './OptoriaDiagram.vue';
import { tasks } from '../optoria/tasks.js';
import { parseTaskFile, describeImportError, TaskImportError } from '../optoria/task-import.mjs';
import { ui, t, showPanel, replaceUrl } from '../optoria/state.js';
import { isDone, topicNames, units, levelNames } from '../optoria/progress.js';

export default {
  name: 'OptoriaLibrary',
  components: { OptoriaSheet, OptoriaIcon, OptoriaDiagram },
  props: { open: Boolean },
  emits: ['close'],
  data() { return { tasks, query: '', grade: '', level: 0, kind: '', fileError: '' }; },
  computed: {
    lang() { return ui.lang; },
    levels() { return levelNames[ui.lang]; },
    current() { return ui.taskId; },
    doneIds() { void ui.completedVersion; void this.open; return new Set(tasks.filter(x => isDone(x.id)).map(x => x.id)); },
    done() { return this.doneIds.size; },
    kinds() { return [{ key: '', label: t('Alle Arten', 'All kinds') }, { key: 'puzzle', label: t('Rätsel', 'Puzzles') }]; },
    grades() {
      return [{ key: '', label: t('Alle', 'All') }].concat(units.map(u => ({ key: u.key, label: u.grade ? t('Jgst. ', 'Grade ') + u.grade : t('Zusatz', 'Extra') })));
    },
    /** Task numbers as the unfiltered list shows them: continuous per unit, so a filter or search never renumbers a task. */
    numbers() {
      const out = {};
      for (const u of units) {
        const items = tasks.filter(x => x.curriculum.unit === u.key).sort((a, b) => a.curriculum.order - b.curriculum.order);
        const topics = [];
        for (const x of items) if (!topics.includes(x.curriculum.topic)) topics.push(x.curriculum.topic);
        let n = 0;
        for (const topic of topics) for (const x of items) if (x.curriculum.topic === topic) out[x.id] = ++n;
      }
      return out;
    },
    groups() {
      const q = this.query.trim().toLocaleLowerCase(this.lang);
      const i = this.lang === 'en' ? 1 : 0;
      const hit = x => (!this.level || x.level === this.level) && (!this.kind || !!x.puzzle)
        && (!q || (x[this.lang].title + ' ' + x[this.lang].activity).toLocaleLowerCase(this.lang).includes(q));
      return units.filter(u => !this.grade || u.key === this.grade).map(u => {
        const items = tasks.filter(x => x.curriculum.unit === u.key && hit(x)).sort((a, b) => a.curriculum.order - b.curriculum.order);
        const sections = [];
        for (const x of items) {
          let s = sections.find(z => z.topic === x.curriculum.topic);
          if (!s) sections.push(s = { topic: x.curriculum.topic, name: topicNames[x.curriculum.topic][i], items: [] });
          s.items.push(x);
        }
        return { key: u.key, name: u.name[i], ref: u.ref, count: items.length, sections };
      }).filter(u => u.count);
    },
  },
  methods: {
    L: t,
    choose(id, show = false) {
      ui.localTask = null;
      ui.autoload = show ? id : '';
      ui.taskId = id;
      replaceUrl(p => p.set('task', id));
      showPanel('task');
      this.$emit('close');
    },
    async readFile(e) {
      this.fileError = '';
      try {
        const file = e.target.files[0];
        if (!file) return;
        if (file.size > 2000000) throw new TaskImportError('size');
        ui.localTask = parseTaskFile(await file.text());
        ui.taskId = '';
        showPanel('task');
        this.$emit('close');
      } catch (err) {
        this.fileError = describeImportError(err, ui.lang);
      } finally {
        e.target.value = '';
      }
    },
  },
};
</script>

<style>
.o-lib-puzzle { display: inline-flex; align-items: center; gap: 4px; color: var(--o-accent); vertical-align: middle; }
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
.o-lib-unit { margin-top: 40px; }
.o-lib-unit-head { display: flex; align-items: baseline; justify-content: space-between; gap: 12px; padding-bottom: 8px; border-bottom: 1px solid var(--o-line); }
.o-lib-unit-head h3 { margin: 0; font: 500 20px/28px var(--o-display); }
.o-lib-group { margin-top: 24px; }
.o-lib-group-head { display: flex; align-items: center; gap: 12px; margin-bottom: 12px; }
.o-lib-group-head .o-diagram { width: 72px; flex-shrink: 0; padding: 4px; box-sizing: border-box; border-radius: var(--o-r-sm); background: var(--o-canvas);
  --o-text-3: rgba(251, 244, 236, 0.4); --o-ray: #F6B48F; --o-glass: rgba(246, 180, 143, 0.18); }
.o-lib-group-head h3, .o-lib-group-head h4 { margin: 0; font: 500 16px/24px var(--o-display); }
.o-lib-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(208px, 1fr)); gap: 8px; }
.o-lib-card { display: flex; flex-direction: column; justify-content: space-between; gap: 12px; min-height: 96px; padding: 12px 16px;
  text-align: left; color: var(--o-text); cursor: pointer; touch-action: manipulation;
  transition: border-color var(--o-fast) var(--o-ease), transform var(--o-fast) var(--o-ease); }
.o-lib-card:hover { border-color: var(--o-text-3); }
.o-lib-card:active { transform: scale(0.98); }
.o-lib-card:focus-visible { outline: 2px solid var(--o-accent); outline-offset: 2px; }
.o-lib-card[aria-current="true"] { border-color: var(--o-accent); box-shadow: inset 0 0 0 1px var(--o-accent); }
.o-lib-title { display: flex; gap: 8px; font: 500 16px/22px var(--o-font); }
.o-lib-step { flex-shrink: 0; min-width: 22px; font: 400 14px/22px var(--o-mono); color: var(--o-text-3); font-variant-numeric: tabular-nums; }
.o-lib-foot { display: flex; align-items: center; justify-content: flex-start; gap: 8px; padding-right: 44px; }
.o-lib-item { position: relative; display: flex; }
.o-lib-item .o-lib-card { flex: 1; min-width: 0; }
.o-lib-show { position: absolute; right: 4px; bottom: 4px; display: grid; place-items: center; width: 44px; height: 44px; border: 0; border-radius: var(--o-r-md);
  background: transparent; color: var(--o-text-2); cursor: pointer; touch-action: manipulation; transition: background-color var(--o-fast) var(--o-ease), color var(--o-fast) var(--o-ease); }
.o-lib-show:hover { background: var(--o-accent-tint); color: var(--o-accent); }
.o-lib-show:focus-visible { outline: 2px solid var(--o-accent); outline-offset: 2px; }
.o-lib-done { display: grid; place-items: center; width: 22px; height: 22px; border-radius: 11px; background: var(--o-accent); color: var(--o-bg); flex-shrink: 0; }
@media (max-width: 699px) { .o-lib-grid { grid-template-columns: 1fr 1fr; } .o-lib-filters .o-seg { flex: 1 1 100%; overflow-x: auto; } }
</style>
