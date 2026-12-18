<!-- SPDX-License-Identifier: Apache-2.0. Optoria measurement table per task, local only, CSV export. -->
<template>
  <div class="o-measure">
    <p class="o-meta">{{ context }}</p>
    <p class="o-measure-intro">{{ L('Trag abgelesene Werte ein. Die Einheit steht in der Spaltenüberschrift.', 'Enter the values you read off. The unit is in the column heading.') }}</p>
    <table class="o-measure-table">
      <thead>
        <tr><th scope="col" class="o-measure-n">#</th><th v-for="(c, i) in columns" :key="i" scope="col">{{ c }}</th><th scope="col"><span class="o-visually-hidden">{{ L('Zeile löschen', 'Delete row') }}</span></th></tr>
      </thead>
      <tbody>
        <tr v-for="(row, i) in rows" :key="i">
          <th scope="row" class="o-measure-n">{{ i + 1 }}</th>
          <td v-for="(v, j) in row" :key="j">
            <input v-model="rows[i][j]" class="o-field" inputmode="decimal" autocomplete="off" :aria-label="columns[j] + ', ' + L('Zeile', 'row') + ' ' + (i + 1)" :aria-invalid="v.trim() !== '' && parseNumber(v) === null" @input="save" />
          </td>
          <td><button class="o-btn is-icon" type="button" :aria-label="L('Zeile löschen', 'Delete row') + ' ' + (i + 1)" @click="remove(i)"><OptoriaIcon name="close" :size="18" /></button></td>
        </tr>
      </tbody>
    </table>
    <p v-if="invalid" class="o-measure-warn" role="status">{{ L('Ungültige Zahlen bleiben im CSV leer', 'Invalid numbers are left empty in the CSV') }}</p>
    <p v-if="storageError" class="o-measure-warn" role="status">{{ L('Speichern im Browser ist nicht möglich. Lade die Werte als CSV herunter.', 'Browser storage is unavailable. Download the values as CSV.') }}</p>
    <div class="o-measure-actions">
      <button class="o-btn is-tinted" type="button" :disabled="rows.length >= 100" @click="add"><OptoriaIcon name="plus" />{{ L('Zeile', 'Row') }}</button>
      <button class="o-btn is-tinted" type="button" @click="downloadCSV"><OptoriaIcon name="download" />CSV</button>
      <button class="o-btn is-quiet" type="button" @click="clear">{{ L('Leeren', 'Clear') }}</button>
    </div>
  </div>
</template>

<script>
import OptoriaIcon from './OptoriaIcon.vue';
import { parseNumber } from '../optoria/numeric.mjs';
import { measurementsCSV } from '../optoria/measurements.mjs';
import { tasks } from '../optoria/tasks.js';
import { ui, t, download, autosaveStore } from '../optoria/state.js';

const presets = {
  reflection: [['Einfallswinkel α (°)', 'Reflexionswinkel β (°)'], ['Incidence angle α (°)', 'Reflection angle β (°)']],
  refraction: [['Einfallswinkel α (°)', 'Brechungswinkel β (°)'], ['Incidence angle α (°)', 'Refraction angle β (°)']],
  tir: [['Einfallswinkel α (°)', 'Brechungswinkel β (°)'], ['Incidence angle α (°)', 'Refraction angle β (°)']],
  lens: [['Gegenstandsweite g (LE)', 'Bildweite b (LE)'], ['Object distance g (LU)', 'Image distance b (LU)']],
};

export default {
  name: 'OptoriaMeasurements',
  components: { OptoriaIcon },
  data() { return { rows: [], storageError: false }; },
  computed: {
    resetVersion() { return ui.workResetVersion; },
    localTask() { return ui.localTask; },
    entry() { return ui.localTask ? null : tasks.find(x => x.id === ui.taskId) || null; },
    storeKey() { return 'optoria-measure-' + (ui.localTask ? 'local' : ui.taskId || 'free'); },
    context() { return ui.localTask ? ui.localTask.title : this.entry ? this.entry[ui.lang].title : t('Freies Experimentieren', 'Free experiment'); },
    columns() {
      const p = presets[this.entry?.curriculum.topic];
      return p ? p[ui.lang === 'en' ? 1 : 0] : (ui.lang === 'en' ? ['Quantity x', 'Quantity y'] : ['Größe x', 'Größe y']);
    },
    invalid() { return this.rows.some(r => r.some(v => v.trim() !== '' && parseNumber(v) === null)); },
  },
  watch: { localTask() { this.restore(); }, resetVersion() { this.restore(); }, storeKey: { immediate: true, handler() { this.restore(); } } },
  methods: {
    L: t,
    parseNumber,
    blank() { return Array.from({ length: 5 }, () => ['', '']); },
    restore() {
      this.storageError = false;
      this.rows = this.blank();
      try {
        const r = ui.localTask ? null : JSON.parse(autosaveStore.readWork(this.storeKey) || 'null');
        if (Array.isArray(r) && r.length <= 100 && r.every(x => Array.isArray(x) && x.length === 2 && x.every(v => typeof v === 'string'))) this.rows = r;
      } catch { this.storageError = true; }
    },
    save() { if (ui.localTask) return; this.storageError = !autosaveStore.writeWork(this.storeKey, JSON.stringify(this.rows)); },
    add() { this.rows.push(['', '']); this.save(); },
    remove(i) { this.rows.splice(i, 1); this.save(); },
    clear() { if (confirm(t('Alle Werte dieser Tabelle löschen?', 'Delete all values in this table?'))) { this.rows = this.blank(); this.save(); } },
    downloadCSV() {
      const name = 'optoria-' + (ui.taskId || 'messwerte') + '.csv';
      download(name, new Blob([measurementsCSV(this.rows, this.columns, ui.lang)], { type: 'text/csv;charset=utf-8' }));
    },
  },
};
</script>

<style>
.o-measure-intro { color: var(--o-text-2); }
.o-measure-table { width: 100%; table-layout: fixed; border-collapse: collapse; font-size: 14px; }
.o-measure-table th { padding: 0 4px 8px; text-align: left; font: 500 13px/18px var(--o-font); color: var(--o-text-2); vertical-align: bottom; }
.o-measure-table td { padding: 2px; }
.o-measure-table .o-field { min-height: 44px; padding: 8px; font-family: var(--o-mono); font-variant-numeric: tabular-nums; text-align: right; }
.o-measure-n { width: 28px; font: 400 13px/18px var(--o-mono) !important; color: var(--o-text-3) !important; text-align: center !important; }
.o-measure-table td:last-child { width: 44px; }
.o-measure-table .o-btn .o-icon { color: var(--o-text-3); }
.o-measure-warn { margin-top: 8px !important; color: var(--o-negative); font-size: 14px !important; }
.o-measure-actions { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 16px; }
.o-visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
</style>
