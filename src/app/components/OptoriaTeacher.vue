<!-- SPDX-License-Identifier: Apache-2.0. Optoria task editor for teachers: capture the current setup, export student task and private answer key separately. -->
<template>
  <OptoriaSheet :open="open" :title="L('Aufgabe erstellen', 'Create task')" @close="$emit('close')">
    <template #meta>{{ L('Lehrkräfte', 'Teachers') }}</template>
    <div class="o-teacher">
      <ol class="o-teacher-steps">
        <li>{{ L('Versuch auf der Fläche aufbauen', 'Build the setup on the stage') }}</li>
        <li>{{ L('Texte eintragen und Aufbau übernehmen', 'Enter the texts and capture the setup') }}</li>
        <li>{{ L('Schüleraufgabe verteilen, Lösung getrennt behalten', 'Hand out the student task, keep the answer key separate') }}</li>
      </ol>
      <label class="o-label" for="o-t-title">{{ L('Titel', 'Title') }}</label>
      <input id="o-t-title" v-model="title" class="o-field" maxlength="200" />
      <label class="o-label" for="o-t-pred">{{ L('Frage zur Vermutung', 'Prediction question') }}</label>
      <textarea id="o-t-pred" v-model="prediction" class="o-field" rows="2"></textarea>
      <label class="o-label" for="o-t-act">{{ L('Arbeitsauftrag', 'Instructions') }}</label>
      <textarea id="o-t-act" v-model="activity" class="o-field" rows="3"></textarea>
      <label class="o-label" for="o-t-hint">{{ L('Tipp', 'Hint') }}</label>
      <textarea id="o-t-hint" v-model="hint" class="o-field" rows="2"></textarea>
      <label class="o-label" for="o-t-sol">{{ L('Musterlösung, nur in der Lösungsdatei', 'Model answer, answer key only') }}</label>
      <textarea id="o-t-sol" v-model="solution" class="o-field" rows="3"></textarea>

      <div class="o-teacher-capture o-card">
        <OptoriaIcon :name="scene ? 'check' : 'image'" />
        <span>{{ scene ? L('Aufbau übernommen', 'Setup captured') + ' · ' + scene.objs.length + ' ' + L('Bauteile', 'objects') : L('Noch kein Aufbau übernommen', 'No setup captured yet') }}</span>
        <button class="o-btn is-tinted" type="button" @click="capture">{{ scene ? L('Erneut übernehmen', 'Capture again') : L('Aufbau übernehmen', 'Capture setup') }}</button>
      </div>
      <p v-if="status" class="o-meta" role="status">{{ status }}</p>

      <div class="o-teacher-actions">
        <button class="o-btn is-filled" type="button" :disabled="!ready" :aria-describedby="missing.length ? 'o-t-missing' : null" @click="save(false)"><OptoriaIcon name="download" />{{ L('Schüleraufgabe', 'Student task') }}</button>
        <button class="o-btn is-tinted" type="button" :disabled="!ready" :aria-describedby="missing.length ? 'o-t-missing' : null" @click="save(true)"><OptoriaIcon name="download" />{{ L('Lösungsdatei', 'Answer key') }}</button>
        <button class="o-btn is-tinted" type="button" :disabled="!ready" :aria-describedby="missing.length ? 'o-t-missing' : null" @click="print"><OptoriaIcon name="file" />{{ L('Arbeitsblatt drucken', 'Print worksheet') }}</button>
      </div>
      <p v-if="missing.length" id="o-t-missing" class="o-meta" role="status">{{ L('Zum Speichern fehlt noch: ', 'Still needed to save: ') }}{{ missing.join(', ') }}</p>
      <p class="o-meta">{{ L('Die Lösungsdatei ist kein Zugriffsschutz. Gib sie nicht an Schülerinnen und Schüler weiter.', 'The answer key is not access protection. Do not hand it to students.') }}</p>
    </div>
  </OptoriaSheet>
</template>

<script>
import OptoriaSheet from './OptoriaSheet.vue';
import OptoriaIcon from './OptoriaIcon.vue';
import { app } from '../services/app.js';
import { t, download } from '../optoria/state.js';

export default {
  name: 'OptoriaTeacher',
  components: { OptoriaSheet, OptoriaIcon },
  props: { open: Boolean },
  emits: ['close'],
  data() { return { title: '', prediction: '', activity: '', hint: '', solution: '', scene: null, status: '' }; },
  computed: {
    ready() { return this.missing.length === 0; },
    missing() {
      const m = [];
      if (!this.title.trim()) m.push(t('Titel', 'title'));
      if (!this.activity.trim()) m.push(t('Arbeitsauftrag', 'instructions'));
      if (!this.scene) m.push(t('Aufbau übernehmen', 'capture the setup'));
      return m;
    },
  },
  methods: {
    L: t,
    capture() {
      try { this.scene = JSON.parse(app.editor.lastActionJson); this.status = ''; }
      catch { this.status = t('Der Aufbau ist gerade nicht verfügbar', 'The setup is not available right now'); }
    },
    save(key) {
      const data = { format: key ? 'optoria-teacher-key' : 'optoria-task', version: 1, title: this.title, prediction: this.prediction, activity: this.activity, hint: this.hint, scene: this.scene };
      if (key) data.solution = this.solution;
      download(key ? 'optoria-loesung.json' : 'optoria-aufgabe.json', new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }));
    },
    print() {
      const w = window.open('', '_blank');
      if (!w) { this.status = t('Zum Drucken Pop-ups erlauben', 'Allow pop-ups to print'); return; }
      const d = w.document;
      d.title = this.title;
      const style = d.createElement('style');
      style.textContent = 'body{font:16px/1.5 system-ui,sans-serif;max-width:680px;margin:40px auto;color:#2E2A28}h1{font-weight:500}p.line{border-bottom:1px solid #999;height:32px}';
      d.head.append(style);
      const h = d.createElement('h1'); h.textContent = this.title; d.body.append(h);
      for (const v of [this.prediction, this.activity, this.hint].filter(x => x.trim())) {
        const p = d.createElement('p'); p.textContent = v; d.body.append(p);
        for (let i = 0; i < 3; i++) { const l = d.createElement('p'); l.className = 'line'; d.body.append(l); }
      }
      w.print();
    },
  },
};
</script>

<style>
.o-teacher { max-width: 640px; margin: 0 auto; display: flex; flex-direction: column; }
.o-teacher .o-label { margin-top: 16px; }
.o-teacher-steps { margin: 16px 0 8px; padding-left: 20px; color: var(--o-text-2); line-height: 24px; }
.o-teacher-capture { display: flex; align-items: center; gap: 12px; margin-top: 24px; padding: 12px 12px 12px 16px; }
.o-teacher-capture span { flex: 1; }
.o-teacher-capture .o-icon { color: var(--o-text-2); }
.o-teacher-actions { display: flex; flex-wrap: wrap; gap: 8px; margin: 24px 0 12px; }
</style>
