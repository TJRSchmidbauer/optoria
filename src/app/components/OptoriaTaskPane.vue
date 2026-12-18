<!-- SPDX-License-Identifier: Apache-2.0. Optoria task flow: predict, run the experiment, evaluate. Answers stay in this browser. -->
<template>
  <div class="o-task">
    <div v-if="!task" class="o-task-empty">
      <OptoriaDiagram kind="lens" />
      <h2>{{ L('Noch keine Aufgabe', 'No task yet') }}</h2>
      <p>{{ L('Wähle eine Aufgabe aus der Sammlung. Du kannst auch ohne Aufgabe frei experimentieren: Wähle unten ein Werkzeug und ziehe auf der dunklen Fläche.', 'Pick a task from the library. You can also experiment freely: choose a tool below and drag on the dark stage.') }}</p>
      <button class="o-btn is-filled" type="button" @click="$emit('library')"><OptoriaIcon name="library" />{{ L('Aufgaben öffnen', 'Open tasks') }}</button>
    </div>

    <template v-else>
      <p class="o-meta o-task-meta">{{ meta }}</p>
      <h2 class="o-task-title" data-testid="task-title">{{ task.title }}</h2>

      <ol class="o-steps" :aria-label="L('Ablauf', 'Steps')">
        <li v-for="(s, i) in steps" :key="i" :class="{ 'is-done': step > i, 'is-current': step === i }">
          <span class="o-step-dot"><OptoriaIcon v-if="step > i" name="check" :size="14" /><template v-else>{{ i + 1 }}</template></span>
          <span>{{ s }}</span>
        </li>
      </ol>

      <section class="o-task-step">
        <label class="o-label" :for="'o-pred-' + key">{{ task.prediction }}</label>
        <textarea :id="'o-pred-' + key" v-model="rec.prediction" class="o-field" rows="3" :placeholder="L('Deine Vermutung', 'Your prediction')" @input="save"></textarea>
        <button class="o-btn is-filled o-task-load" type="button" :disabled="loading" @click="load">
          <OptoriaIcon name="eye" />{{ loading ? L('Lädt', 'Loading') : rec.started ? L('Versuch neu laden', 'Reload experiment') : L('Versuch laden', 'Load experiment') }}
        </button>
        <p v-if="!rec.started && !rec.prediction.trim()" class="o-meta">{{ L('Am besten erst vermuten, dann laden', 'Best to predict first, then load') }}</p>
        <p v-if="error" class="o-task-error" role="alert">{{ error }}</p>
      </section>

      <template v-if="rec.started">
        <section class="o-task-step">
          <h3>{{ L('Untersuchen', 'Investigate') }}</h3>
          <p>{{ task.activity }}</p>
          <div v-if="goalList.length" class="o-puzzle o-card" :class="{ 'is-solved': goals.solved }" role="status" aria-live="polite">
            <strong class="o-puzzle-head"><OptoriaIcon :name="goals.solved ? 'check' : 'target'" :size="18" />{{ goals.solved ? L('Rätsel gelöst', 'Puzzle solved') : L('Ziele', 'Goals') }}</strong>
            <ul>
              <li v-for="(g, i) in goals.results" :key="i" :class="{ 'is-ok': g.ok }"><span class="o-puzzle-dot" aria-hidden="true"></span>{{ g.label[lang] }}<span class="o-visually-hidden">{{ g.ok ? L(' – erfüllt', ' – met') : L(' – offen', ' – open') }}</span></li>
            </ul>
            <p v-if="lockNote" class="o-puzzle-note">{{ lockNote }}</p>
            <p v-if="goals.solved" class="o-puzzle-next">{{ L('Jetzt erklären: Was hast du herausgefunden?', 'Now explain: what did you find out?') }}</p>
          </div>
          <details class="o-disclose">
            <summary>{{ L('Tipp anzeigen', 'Show hint') }}</summary>
            <p>{{ task.hint }}</p>
          </details>
          <button class="o-btn is-tinted" type="button" @click="openPanel('measure')"><OptoriaIcon name="table" />{{ L('Messwerte notieren', 'Record data') }}</button>
        </section>

        <section class="o-task-step">
          <h3>{{ L('Auswerten', 'Evaluate') }}</h3>
          <label class="o-label" :for="'o-ans-' + key">{{ L('Beobachtung und Erklärung', 'Observation and explanation') }}</label>
          <textarea :id="'o-ans-' + key" v-model="rec.answer" class="o-field" rows="4" @input="save"></textarea>

          <div v-if="numeric" class="o-task-numeric">
            <label class="o-label" :for="'o-num-' + key">{{ L('Rechenergebnis', 'Calculated result') }} <span class="o-meta">{{ numeric.unit || L('ohne Einheit', 'no unit') }}</span></label>
            <div class="o-task-numeric-row">
              <input :id="'o-num-' + key" v-model="rec.numericAnswer" class="o-field" inputmode="decimal" type="text" autocomplete="off" @input="diag = null; rec.numericChecked = false; save()" />
              <button class="o-btn is-tinted" type="button" @click="check">{{ L('Prüfen', 'Check') }}</button>
            </div>
            <p v-if="diag" class="o-task-feedback" :class="'is-' + diag.status" role="status">{{ feedback }}</p>
          </div>

          <details v-if="solution" class="o-disclose" :class="{ 'is-locked': !rec.answer.trim() }">
            <summary @click="guardSolution">{{ L('Musterlösung vergleichen', 'Compare model answer') }}</summary>
            <p>{{ solution }}</p>
            <p class="o-meta">{{ L('Vergleiche selbst. Das ist keine Bewertung.', 'Compare yourself. This is not a grade.') }}</p>
          </details>
          <p v-if="solutionNote" class="o-meta" role="status">{{ solutionNote }}</p>
        </section>
      </template>

      <footer class="o-task-actions">
        <template v-if="!local">
          <button class="o-btn is-tinted" type="button" @click="share"><OptoriaIcon name="link" />{{ L('Link', 'Link') }}</button>
          <button class="o-btn is-tinted" type="button" @click="toggleQR"><OptoriaIcon name="qr" />{{ L('QR-Code', 'QR code') }}</button>
        </template>
        <button class="o-btn is-tinted" type="button" @click="exportAnswers"><OptoriaIcon name="download" />{{ L('Antworten sichern', 'Save answers') }}</button>
      </footer>
      <div v-if="qr" class="o-task-qr o-card">
        <canvas ref="qrCanvas" width="232" height="232" role="img" :aria-label="L('QR-Code zur Aufgabe', 'Task QR code')"></canvas>
        <button class="o-btn is-quiet" type="button" @click="downloadQR">{{ L('Als Bild sichern', 'Save as image') }}</button>
      </div>
      <p v-if="message" class="o-meta" role="status">{{ message }}</p>
      <p class="o-meta o-task-note">{{ durable && !local ? L('Antworten bleiben lokal in diesem Browser.', 'Answers stay locally in this browser.') : L('Antworten bleiben bis zum Neuladen in dieser Sitzung. Sichere sie als Datei.', 'Answers stay in this session until reload. Save them as a file.') }}</p>
    </template>
  </div>
</template>

<script>
import OptoriaIcon from './OptoriaIcon.vue';
import OptoriaDiagram from './OptoriaDiagram.vue';
import { tasks } from '../optoria/tasks.js';
import { checkNumber, diagnoseNumber } from '../optoria/numeric.mjs';
import { sensorPowers, evaluateGoals, resetUndoBase } from '../optoria/puzzle.js';
import { lockPuzzle, unlockPuzzle, hookPuzzleLock } from '../optoria/puzzle-lock.js';
import { ui, t, showPanel, download, centerStageInFreeArea, buildUrl, autosaveStore, autosaveState } from '../optoria/state.js';
import { readRecord, writeRecord, levelNames } from '../optoria/progress.js';
import { app } from '../services/app.js';

export default {
  name: 'OptoriaTaskPane',
  components: { OptoriaIcon, OptoriaDiagram },
  emits: ['library'],
  data() { return { rec: readRecord(''), goals: { solved: false, results: [] }, timer: 0, loading: false, error: '', diag: null, qr: false, message: '', solutionNote: '' }; },
  computed: {
    resetVersion() { return ui.workResetVersion; },
    durable() { void ui.completedVersion; return autosaveState.consent === 'on' && autosaveStore.workConsent(); },
    autoKey() { return ui.autoload; },
    local() { return !!ui.localTask; },
    localTaskIdentity() { return ui.localTask; },
    entry() { return ui.localTask ? null : tasks.find(x => x.id === ui.taskId) || null; },
    key() { return this.local ? 'local' : ui.taskId; },
    task() {
      if (ui.localTask) return ui.localTask;
      return this.entry ? this.entry[ui.lang] : null;
    },
    numeric() { return this.entry?.numeric || null; },
    puzzle() { return this.entry?.puzzle || null; },
    goalList() { return this.puzzle?.goals || []; },
    lang() { return ui.lang; },
    solution() { return this.entry ? this.entry[ui.lang].solution : ''; },
    meta() {
      if (this.local) return t('Aufgabendatei', 'Task file');
      const c = this.entry.curriculum;
      const level = levelNames[ui.lang][this.entry.level - 1];
      return (c.grade ? t('Jgst.', 'Grade') + ' ' + c.grade : t('Zusatz', 'Extra')) + ' · ' + level;
    },
    steps() { return [t('Vermuten', 'Predict'), t('Versuch', 'Experiment'), t('Auswerten', 'Evaluate')]; },
    step() { return !this.rec.started ? 0 : (this.goalList.length && !this.rec.solved) || !this.rec.answer.trim() ? 1 : (this.numeric && (!this.rec.numericChecked || checkNumber(this.rec.numericAnswer, this.numeric) !== 'correct')) ? 2 : 3; },
    lockNote() { return this.puzzle?.note ? this.puzzle.note[ui.lang] : ''; },
    feedback() {
      const d = this.diag;
      if (!d) return '';
      const unit = this.numeric?.unit;
      if (d.status === 'correct') return t('Das Ergebnis stimmt', 'The result is correct');
      if (d.status === 'invalid') return d.hint === 'unit'
        ? t('Gib nur die Zahl ein' + (unit ? '. Die Einheit (' + unit + ') steht schon daneben' : ''), 'Enter just the number' + (unit ? '. The unit (' + unit + ') is already shown next to it' : ''))
        : t('Gib eine Zahl ein, zum Beispiel 12,5', 'Enter a number, for example 12.5');
      switch (d.hint) {
        case 'sign': return t('Der Betrag passt, das Vorzeichen nicht. Prüfe die Richtung', 'The size fits, the sign does not. Check the direction');
        case 'close': return t('Knapp daneben. Rechne genauer und runde erst am Ende', 'Just off. Calculate more precisely and round only at the end');
        case 'magnitude': {
          const f = Math.pow(10, Math.abs(d.k));
          const tail = unit ? t(' Gesucht ist ' + unit + '. Prüfe, ob du in dieser Einheit rechnest.', ' The answer is in ' + unit + '. Check that you calculate in that unit.') : '';
          return (d.k > 0
            ? t('Dein Wert ist etwa um den Faktor ' + f + ' zu groß. Prüfe die Größenordnung.', 'Your value is about a factor of ' + f + ' too large. Check the order of magnitude.')
            : t('Dein Wert ist etwa um den Faktor ' + f + ' zu klein. Prüfe die Größenordnung.', 'Your value is about a factor of ' + f + ' too small. Check the order of magnitude.')) + tail;
        }
        case 'high': return t('Dein Wert ist zu groß. Prüfe deinen Rechenweg', 'Your value is too large. Check your working');
        case 'low': return t('Dein Wert ist zu klein. Prüfe deinen Rechenweg', 'Your value is too small. Check your working');
        default: return t('Das stimmt noch nicht. Prüfe deinen Rechenweg', 'Not quite yet. Check your working');
      }
    },
  },
  watch: {
    'localTaskIdentity'() { if (this.local) { this.restore(); this.autoload(); } },
    key: { immediate: true, handler() { this.restore(); this.autoload(); this.resume(); } },
    resetVersion() { this.restore(); },
    autoKey() { this.autoload(); },
    'ui.lang'() { this.syncWelcome(); },
  },
  mounted() {
    this.timer = setInterval(() => this.poll(), 400);
    this.syncWelcome();
    // Test hook for the puzzle checks (optoria/puzzle-check.cjs), only with ?debug in the address.
    if (new URLSearchParams(location.search).has('debug')) {
      window.__optoriaPuzzle = {
        sensors: () => sensorPowers(app.scene),
        load: (json) => app.loadOptoriaLocalScene(json),
        goals: () => evaluateGoals(this.goalList, sensorPowers(app.scene)),
        state: () => ({ count: app.scene.objs.length, objs: app.scene.objs.map(o => o.serialize()), locked: !!ui.puzzleLock }),
        // Put a serialized object at a scene index the way an edit would, then let the simulator run (and the lock check it).
        replace: (i, json) => { app.scene.objs[i] = new app.scene.objs[i].constructor(app.scene, json); app.simulator.updateSimulation(); },
        // Resolves when the running simulation has finished, so sensor readings are final.
        idle: () => new Promise((resolve) => {
          const sim = app.simulator, orig = sim.emit;
          const done = () => { sim.emit = orig; clearTimeout(timer); resolve(); };
          const timer = setTimeout(done, 5000);
          sim.emit = function (name, ...a) { const r = orig.call(this, name, ...a); if (name === 'simulationComplete' || name === 'simulationStop') done(); return r; };
        }),
        view: () => ({ origin: { ...app.scene.origin }, scale: app.scene.scale, rect: document.getElementById('canvasAboveLight')?.getBoundingClientRect().toJSON(), selected: app.editor.selectedObjIndex }),
      };
    }
  },
  beforeUnmount() { clearInterval(this.timer); },
  methods: {
    L: t,
    openPanel(p) { showPanel(p); },
    syncWelcome() {
      // The empty-stage hint (index.html) differs when a task is open: the setup comes from the task, not from a tool.
      const el = document.getElementById('welcome_instruction');
      if (!el || el.querySelector('a')) return;
      const open = !!(ui.taskId || ui.localTask);
      el.textContent = open
        ? t('Lade rechts den Versuch der Aufgabe, dann erscheint der Aufbau hier.', 'Load the task\'s experiment on the right, then the setup appears here.')
        : t('Wähle unten ein Werkzeug und ziehe auf der Fläche, um etwas aufzubauen. Eine Aufgabe öffnest du über „Datei“ oder in der Lernwelt.', 'Choose a tool below and drag on the stage to build something. Open a task via “File” or in the Learning area.');
    },
    /** After a reload the stage is empty although the task was started: bring the setup back. */
    resume() {
      this.syncWelcome();
      if (this.local || !this.entry || !this.rec.started || ui.autoload) return;
      const key = this.key;
      let tries = 0;
      const wait = setInterval(() => {
        if (this.key !== key || ++tries > 50) return clearInterval(wait);
        if (!app.scene || !app.editor || !app.simulator || !app.editor.canvas) return;
        clearInterval(wait);
        if (!app.scene.objs.length) this.load(true);
      }, 150);
    },
    poll() {
      if (app.scene && app.editor) hookPuzzleLock(app);
      if (!this.goalList.length || !this.rec.started) return;
      this.goals = evaluateGoals(this.goalList, sensorPowers(app.scene));
      if (this.goals.solved && !this.rec.solved) { this.rec.solved = true; this.save(); }
    },
    restore() {
      this.goals = { solved: false, results: this.goalList.map(g => ({ ...g, ok: false })) };
      this.rec = this.local ? { prediction: '', answer: '', numericAnswer: '', numericChecked: false, started: false, solved: false } : readRecord(ui.taskId);
      this.diag = this.rec.numericChecked && this.numeric ? diagnoseNumber(this.rec.numericAnswer, this.numeric) : null;
      if (!this.puzzle?.free?.length) unlockPuzzle(ui);
      this.error = ''; this.qr = false; this.message = ''; this.solutionNote = '';
    },
    autoload() {
      if (!ui.autoload || ui.autoload !== this.key) return;
      ui.autoload = '';
      this.$nextTick(() => this.load());
    },
    save() { if (!this.local && !writeRecord(ui.taskId, this.rec)) this.message = t('Speichern im Browser ist nicht möglich. Sichere deine Antworten als Datei.', 'Browser storage is unavailable. Save your answers as a file.'); },
    async load(auto = false) {
      if (!auto && app.scene?.objs?.length && app.getHasUnsavedChange?.() && !confirm(t('Der aktuelle Aufbau wird ersetzt', 'The current setup will be replaced'))) return;
      this.loading = true; this.error = '';
      try {
        const json = this.local ? app.loadOptoriaLocalScene(ui.localTask.scene) : await app.loadOptoriaScene(this.entry.scene, ui.lang);
        centerStageInFreeArea(json);
        // The loaded setup is the starting point: Undo never goes back to what was on the stage before.
        resetUndoBase(app.editor);
        ui.canUndo = false; ui.canRedo = false;
        if (this.puzzle?.free?.length) lockPuzzle(app, ui, this.puzzle.free); else unlockPuzzle(ui);
        this.rec.started = true;
        this.save();
      } catch {
        this.error = t('Der Versuch konnte nicht geladen werden', 'The experiment could not be loaded');
      } finally {
        this.loading = false;
      }
    },
    check() { this.diag = diagnoseNumber(this.rec.numericAnswer, this.numeric); this.rec.numericChecked = true; this.save(); },
    guardSolution(e) {
      if (!this.rec.answer.trim()) { e.preventDefault(); this.solutionNote = t('Schreib zuerst deine eigene Erklärung', 'Write your own explanation first'); }
      else this.solutionNote = '';
    },
    taskUrl() { const u = buildUrl(p => { p.set('workspace', ui.workspace); p.set('task', ui.taskId); }, { fresh: true }); u.hash = ''; return u.href; },
    async share() {
      const href = this.taskUrl();
      try { await navigator.clipboard.writeText(href); this.message = t('Link kopiert', 'Link copied'); }
      catch { this.message = href; }
    },
    async toggleQR() {
      if (this.qr) { this.qr = false; return; }
      try {
        const code = window.qrcode(0, 'M');
        code.addData(this.taskUrl());
        code.make();
        this.qr = true;
        await this.$nextTick();
        const c = this.$refs.qrCanvas, n = code.getModuleCount(), s = Math.max(1, Math.floor(232 / (n + 8)));
        c.width = c.height = (n + 8) * s;
        const ctx = c.getContext('2d');
        ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height); ctx.fillStyle = '#000';
        for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (code.isDark(y, x)) ctx.fillRect((x + 4) * s, (y + 4) * s, s, s);
      } catch {
        this.qr = false; this.message = t('QR-Code konnte nicht erstellt werden', 'Could not create the QR code');
      }
    },
    downloadQR() { this.$refs.qrCanvas?.toBlob(b => b && download('optoria-' + ui.taskId + '-qr.png', b)); },
    exportAnswers() {
      const data = this.local
        ? { format: 'optoria-local-answer', version: 1, title: ui.localTask.title, prediction: this.rec.prediction, answer: this.rec.answer }
        : { format: 'optoria-answers', version: 1, answers: tasks.map(x => { const r = readRecord(x.id); return { id: x.id, title: x[ui.lang].title, prediction: r.prediction, answer: r.answer, numericAnswer: r.numericAnswer }; }).filter(x => x.prediction || x.answer || x.numericAnswer) };
      download(this.local ? 'optoria-answer.json' : 'optoria-answers.json', new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }));
    },
  },
};
</script>

<style>
.o-task-empty { display: flex; flex-direction: column; align-items: flex-start; gap: 12px; padding-top: 8px; }
.o-task-empty .o-diagram { width: 160px; padding: 12px; box-sizing: content-box; border-radius: var(--o-r-lg); background: var(--o-canvas); --o-text-3: rgba(251, 244, 236, 0.4); --o-ray: #F6B48F; --o-glass: rgba(246, 180, 143, 0.18); }
.o-task-empty h2, .o-task-title { margin: 0; font: 500 22px/28px var(--o-display); }
.o-task-empty p { color: var(--o-text-2); }
.o-task-meta { margin: 0 0 4px !important; }
.o-steps { list-style: none; display: flex; gap: 4px; margin: 16px 0 20px; padding: 0; }
.o-steps li { flex: 1; display: flex; align-items: center; gap: 8px; padding: 8px 8px 8px 0; border-top: 2px solid var(--o-line); color: var(--o-text-3); font: 500 14px/18px var(--o-font); }
.o-steps li.is-current { border-color: var(--o-accent-fill); color: var(--o-text); }
.o-steps li.is-done { border-color: var(--o-accent); color: var(--o-text-2); }
.o-step-dot { display: grid; place-items: center; flex-shrink: 0; width: 24px; height: 24px; border-radius: 12px; background: var(--o-raised); font: 500 13px/1 var(--o-mono); }
.o-steps li.is-current .o-step-dot { background: var(--o-accent-fill); color: var(--o-on-accent); }
.o-steps li.is-done .o-step-dot { background: var(--o-accent); color: var(--o-bg); }
.o-task-step { padding-bottom: 20px; margin-bottom: 20px; border-bottom: 1px solid var(--o-line); display: flex; flex-direction: column; align-items: stretch; gap: 12px; }
.o-task-step h3 { margin: 0; font: 500 17px/24px var(--o-display); }
.o-task-step .o-label { margin: 0; font-size: 16px; line-height: 24px; color: var(--o-text); font-weight: 400; }
.o-task-step > .o-btn { align-self: flex-start; }
.o-task-error { color: var(--o-negative); }
.o-disclose { border: 1px solid var(--o-line); border-radius: var(--o-r-md); background: var(--o-surface); }
.o-disclose summary { display: flex; align-items: center; min-height: var(--o-touch); padding: 0 12px; cursor: pointer; font: 500 15px/20px var(--o-font); color: var(--o-accent); list-style: none; }
.o-disclose summary::-webkit-details-marker { display: none; }
.o-disclose summary::after { content: ''; margin-left: auto; width: 8px; height: 8px; border-right: 1.5px solid currentColor; border-bottom: 1.5px solid currentColor; transform: rotate(45deg) translateY(-2px); transition: transform var(--o-fast) var(--o-ease); }
.o-disclose[open] summary::after { transform: rotate(225deg) translateY(-2px); }
.o-disclose > p { margin: 0 12px 12px !important; }
.o-disclose.is-locked summary { color: var(--o-text-3); }
.o-task-numeric-row { display: flex; gap: 8px; }
.o-task-numeric-row .o-field { font-family: var(--o-mono); font-variant-numeric: tabular-nums; }
.o-task-numeric .o-label { margin-bottom: 8px !important; display: flex; justify-content: space-between; align-items: baseline; }
.o-task-feedback { margin: 8px 0 0 !important; font-weight: 500; }
.o-task-feedback.is-correct { color: var(--o-positive); }
.o-task-feedback.is-retry, .o-task-feedback.is-invalid { color: var(--o-negative); }
.o-puzzle-note { margin: 0 !important; font-size: 14px; color: var(--o-text-2); }
.o-task-actions { display: flex; flex-wrap: wrap; gap: 8px; margin: 4px 0 12px; }
.o-task-qr { display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 16px; margin-bottom: 12px; }
.o-task-qr canvas { width: 200px; height: 200px; image-rendering: pixelated; border-radius: var(--o-r-sm); }
.o-task-note { margin-top: 8px !important; }
.o-puzzle { padding: 12px 16px; display: flex; flex-direction: column; gap: 8px; }
.o-puzzle-head { display: flex; align-items: center; gap: 8px; font: 500 16px/24px var(--o-display); }
.o-puzzle ul { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 4px; }
.o-puzzle li { display: flex; align-items: center; gap: 8px; color: var(--o-text-2); line-height: 22px; }
.o-puzzle-dot { flex-shrink: 0; width: 10px; height: 10px; border-radius: 5px; border: 1.5px solid var(--o-text-3); }
.o-puzzle li.is-ok { color: var(--o-text); }
.o-puzzle li.is-ok .o-puzzle-dot { background: var(--o-positive); border-color: var(--o-positive); }
.o-puzzle.is-solved { border-color: var(--o-positive); }
.o-puzzle.is-solved .o-puzzle-head { color: var(--o-positive); }
.o-puzzle-next { margin: 0 !important; color: var(--o-text-2); }
</style>
