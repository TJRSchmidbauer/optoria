<!-- SPDX-License-Identifier: Apache-2.0. The one export dialog: "Datei > Bild exportieren". Format, size in cm, dpi, preview. -->
<template>
  <section v-if="ui.sheet === 'print'" ref="box" class="o-print" role="dialog" :aria-label="L('Bild exportieren', 'Export image')" @keydown.esc.stop="close">
    <header class="o-print-head">
      <h3>{{ L('Bild exportieren', 'Export image') }}</h3>
      <button type="button" class="o-print-x" :aria-label="L('Schließen', 'Close')" @click="close">&times;</button>
    </header>
    <p class="o-print-hint">{{ L('Der weiße Rahmen auf der Fläche legt den Ausschnitt fest. Ziehe die Ecken oder den Rahmen.', 'The white frame on the stage sets the crop. Drag its corners or the frame.') }}</p>
    <canvas ref="preview" class="o-print-preview" width="576" height="240" role="img" :aria-label="L('Vorschau des Ausschnitts', 'Preview of the crop')"></canvas>

    <label class="o-print-field"><span>{{ L('Darstellung für', 'Look for') }}</span>
      <select v-model="profile" data-testid="export-profile"><option v-for="p in profiles" :key="p.id" :value="p.id">{{ L(p.de, p.en) }}</option></select></label>
    <p class="o-print-hint" data-testid="export-profile-desc">{{ L(current.descDe, current.descEn) }}</p>
    <label class="o-print-field"><span>{{ L('Strichstärke', 'Line weight') }}</span>
      <select v-model="weight" data-testid="export-weight"><option v-for="w in weights" :key="w.id" :value="w.id">{{ L(w.de, w.en) }}</option></select></label>

    <div class="o-print-row" role="radiogroup" :aria-label="L('Format', 'Format')">
      <button v-for="f in ['png', 'svg']" :key="f" type="button" role="radio" class="o-print-fmt" :data-testid="'export-fmt-' + f" :aria-checked="format === f" :tabindex="format === f ? 0 : -1" @click="format = f" @keydown.right.prevent="format = 'svg'" @keydown.left.prevent="format = 'png'">{{ f.toUpperCase() }}</button>
    </div>
    <p class="o-print-hint">{{ format === 'png' ? L('PNG: Bild für Heft, Folie und Präsentation.', 'PNG: picture for notes, slides and presentations.') : L('SVG: Vektorgrafik, beliebig skalierbar. Farben und Strahlen-Mischung sind eingeschränkt.', 'SVG: vector graphic, scales freely. Colours and ray mixing are limited.') }}</p>

    <label class="o-print-field"><span>{{ L('Dateiname', 'File name') }}</span><input v-model="name" type="text" maxlength="80" autocomplete="off" spellcheck="false"><em>.{{ format }}</em></label>
    <label v-if="mode === 'width'" class="o-print-field"><span>{{ L('Breite (cm)', 'Width (cm)') }}</span><input v-model.number="width" type="number" min="0.1" max="100" step="0.1" inputmode="decimal"></label>
    <label v-if="format === 'png'" class="o-print-field"><span>{{ L('Auflösung', 'Resolution') }}</span><select v-model.number="dpi"><option :value="150">150 dpi</option><option :value="300">300 dpi</option><option :value="600">600 dpi</option></select></label>
    <label v-if="format === 'png'" class="o-print-check"><input type="checkbox" v-model="transparent"><span>{{ L('Transparenter Hintergrund', 'Transparent background') }}</span></label>

    <details class="o-print-more">
      <summary>{{ L('Beschriftung und Maßstab', 'Labels and scale') }}</summary>
      <label class="o-print-field"><span>{{ L('Beschriftungsgröße', 'Label size') }}</span>
        <select v-model.number="labelScale" data-testid="export-labels"><option :value="0.8">{{ L('Klein', 'Small') }}</option><option :value="1">{{ L('Normal', 'Normal') }}</option><option :value="1.4">{{ L('Groß', 'Large') }}</option><option :value="1.8">{{ L('Sehr groß', 'Very large') }}</option></select></label>
      <label class="o-print-check"><input type="checkbox" :checked="mode === 'scale'" @change="mode = $event.target.checked ? 'scale' : 'width'"><span>{{ L('Ausgabe in kalibriertem Maßstab', 'Output in calibrated scale') }}</span></label>
      <template v-if="mode === 'scale'">
        <p class="o-print-hint">{{ L('Gib eine bekannte Länge der Szene an. Die Bildschirmvergrößerung spielt keine Rolle.', 'Enter a known length in the scene. Screen zoom does not matter.') }}</p>
        <label class="o-print-field"><span>{{ L('Länge in der Szene', 'Length in the scene') }}</span><input v-model.number="referenceUnits" type="number" min="0.001" step="any"></label>
        <label class="o-print-field"><span>{{ L('Soll sein (cm)', 'Should be (cm)') }}</span><input v-model.number="referenceCm" type="number" min="0.001" step="any"></label>
        <label class="o-print-field"><span>{{ L('Maßstabsfaktor', 'Scale factor') }}</span><input v-model.number="ratio" type="number" min="0.001" step="any"></label>
      </template>
    </details>

    <p class="o-print-size" role="status">{{ sizeText }}</p>
    <p v-if="message" class="o-print-error" role="alert">{{ message }}</p>
    <div class="o-print-actions">
      <button type="button" class="o-print-go" data-testid="export-run" @click="run">{{ L('Exportieren', 'Export') }}</button>
      <button type="button" class="o-print-cancel" @click="close">{{ L('Abbrechen', 'Cancel') }}</button>
    </div>
  </section>
</template>

<script>
import { ui, t } from '../optoria/state.js';
import { app } from '../services/app.js';
import { calibratedWidth, printPixels, exportFileName, fileSlug } from '../optoria/print-geometry.mjs';
import { exportInfo } from '../optoria/export-info.mjs';
import { notify } from '../optoria/notice.mjs';
import { tasks } from '../optoria/tasks.js';
import { PROFILES, WEIGHTS, profileById, profileSuffix, buildExportProfile } from '../optoria/export-profiles.mjs';

const PREF = 'optoria.export.look';
/** Remembers only the choice of look in the dialog (UI preference), never scene or project data. */
function readPref() { try { return JSON.parse(localStorage.getItem(PREF) || '{}') || {}; } catch { return {}; } }
function writePref(v) { try { localStorage.setItem(PREF, JSON.stringify(v)); } catch { /* private mode */ } }

export default {
  data() {
    const pref = readPref();
    return {
      ui, width: 12, mode: 'width', format: 'png', referenceUnits: 100, referenceCm: 10, ratio: 1, dpi: 300, transparent: false, message: '', name: '', sizeText: '', timer: null,
      profiles: PROFILES, weights: WEIGHTS,
      profile: PROFILES.some(p => p.id === pref.profile) ? pref.profile : 'screen',
      weight: WEIGHTS.some(w => w.id === pref.weight) ? pref.weight : 'normal',
      labelScale: [0.8, 1, 1.4, 1.8].includes(pref.labelScale) ? pref.labelScale : 1,
      nameTouched: false, savedOrigin: null, autoName: '', previewKey: '', previewBusy: false, previewSeq: 0,
    };
  },
  computed: {
    current() { return profileById(this.profile); },
    title() {
      if (ui.workspace === 'studio' && exportInfo.title) return exportInfo.title;
      if (ui.localTask?.title) return ui.localTask.title;
      const entry = tasks.find(x => x.id === ui.taskId);
      return entry?.[ui.lang]?.title || app.scene?.name || '';
    },
  },
  watch: {
    'ui.sheet'(v) {
      document.documentElement.classList.toggle('o-cropping', v === 'print');
      if (v === 'print') this.opened();
      else { clearInterval(this.timer); this.restoreView(); }
    },
    profile() { if (ui.workspace === 'studio' && ui.look !== this.profile) ui.look = this.profile; this.remember(); this.retitle(); this.update(); },
    weight() { this.remember(); this.update(); },
    labelScale() { this.remember(); this.update(); },
    name() { if (this.name !== this.autoName) this.nameTouched = true; },
    format() { this.update(); },
    width() { this.update(); },
    dpi() { this.update(); },
    mode() { this.update(); },
    referenceUnits() { this.update(); },
    referenceCm() { this.update(); },
    ratio() { this.update(); },
  },
  beforeUnmount() { clearInterval(this.timer); document.documentElement.classList.remove('o-cropping'); },
  methods: {
    L: t,
    crop() { return app.scene?.objs?.find(o => o.constructor.type === 'CropBox'); },
    remember() { writePref({ profile: this.profile, weight: this.weight, labelScale: this.labelScale }); },
    /** Name suggestion: title plus the short form of the look, e.g. Versuch-1-druck. */
    retitle() {
      if (this.nameTouched) return;
      this.autoName = fileSlug(this.title) + '-' + profileSuffix(this.profile);
      this.name = this.autoName;
    },
    look() { return buildExportProfile(this.profile, { weight: this.weight, labelScale: this.labelScale }); },
    opened() {
      if (ui.look && PROFILES.some(p => p.id === ui.look)) this.profile = ui.look;   // quick pick from the Studio header
      this.message = '';
      this.nameTouched = false;
      this.previewKey = '';
      this.retitle();
      this.$nextTick(() => {
        this.fit();
        this.update();
        this.$refs.box?.querySelector('input,button')?.focus({ preventScroll: true });
      });
      clearInterval(this.timer);
      this.timer = setInterval(this.update, 700);
    },
    /**
     * Free area of the stage: what the dialog (docked right, or as sheet at the bottom on phones) does not cover.
     * The view is panned so that what was in the middle of the stage is now in the middle of this area, and the crop frame fills it.
     */
    fit() {
      const crop = this.crop(), sc = app.scene, box = this.$refs.box?.getBoundingClientRect();
      if (!crop || !sc || !box) return;
      const root = getComputedStyle(document.documentElement);
      const side = parseFloat(root.getPropertyValue('--o-side-w')) || 0;
      const stageTop = document.querySelector('.o-project-tabs')?.getBoundingClientRect().bottom || document.querySelector('.o-header')?.getBoundingClientRect().bottom || 56;
      const top = stageTop + 64;
      const dockedBottom = box.top > innerHeight / 2;
      const left = 24;
      const right = dockedBottom ? innerWidth - side - 24 : Math.min(innerWidth - side - 24, box.left - 16);
      const bottom = dockedBottom ? box.top - 16 : innerHeight - 104;
      if (right - left < 80 || bottom - top < 60) return;
      if (!this.savedOrigin) this.savedOrigin = { x: sc.origin.x, y: sc.origin.y };
      const stageW = innerWidth - side, stageH = innerHeight - stageTop;
      const dx = (left + right) / 2 - stageW / 2, dy = dockedBottom ? ((top + bottom) / 2 - (stageTop + stageH / 2)) : 0;
      sc.origin = { x: this.savedOrigin.x + dx, y: this.savedOrigin.y + dy };
      const toScene = (x, y) => ({ x: (x - sc.origin.x) / sc.scale, y: (y - sc.origin.y) / sc.scale });
      const a = toScene(left, top), b = toScene(right, bottom);
      Object.assign(crop.p1, a); Object.assign(crop.p4, b);
      Object.assign(crop.p2, { x: b.x, y: a.y }); Object.assign(crop.p3, { x: a.x, y: b.y });
      app.simulator?.updateSimulation(false, false);   // a panned view needs the light layer drawn again
    },
    /** Put the view back where it was before the dialog moved it. */
    restoreView() {
      const sc = app.scene;
      if (this.savedOrigin && sc) { sc.origin = { ...this.savedOrigin }; app.simulator?.updateSimulation(false, false); }
      this.savedOrigin = null;
    },
    cm(crop) {
      const w = crop.p4.x - crop.p1.x;
      return this.mode === 'scale' ? calibratedWidth(w, this.referenceUnits, this.referenceCm, this.ratio) : this.width;
    },
    update() {
      const crop = this.crop(), sc = app.scene;
      if (!crop || ui.sheet !== 'print') return;
      try {
        const w = crop.p4.x - crop.p1.x, h = crop.p4.y - crop.p1.y;
        const cm = this.cm(crop);
        const dims = (cm).toFixed(1).replace('.', ',') + ' × ' + (cm * h / w).toFixed(1).replace('.', ',') + ' cm';
        if (this.format === 'png') {
          const px = printPixels(cm, h / w, this.dpi);
          this.sizeText = dims + ' · ' + px.width + ' × ' + px.height + ' px';
        } else this.sizeText = dims + ' · ' + t('Vektorgrafik', 'vector graphic');
        this.message = '';
      } catch {
        this.sizeText = '';
        this.message = this.mode === 'scale' ? t('Maßstab oder Größe ungültig: Die Breite muss zwischen 0,1 und 100 cm liegen.', 'Scale or size invalid: the width must be between 0.1 and 100 cm.') : t('Bitte eine Breite zwischen 0,1 und 100 cm eingeben. Bei 600 dpi sind nicht alle Größen möglich.', 'Please enter a width between 0.1 and 100 cm. Not every size is possible at 600 dpi.');
      }
      this.drawPreview(crop, sc);
    },
    /** Preview = the same render path as the export, small, with the chosen look. Only re-rendered when crop, look or format change. */
    drawPreview(crop, sc) {
      const cv = this.$refs.preview, e = app.editor;
      if (!cv || !sc || !e) return;
      const w = crop.p4.x - crop.p1.x, h = crop.p4.y - crop.p1.y;
      if (!(w > 4 && h > 4)) return;
      const key = [crop.p1.x, crop.p1.y, crop.p4.x, crop.p4.y, this.profile, this.weight, this.labelScale, this.transparent, sc.scale].map(v => (typeof v === 'number' ? Math.round(v * 10) / 10 : v)).join('|');
      if (key === this.previewKey || this.previewBusy) return;
      this.previewKey = key;
      this.previewBusy = true;
      const seq = ++this.previewSeq;
      const width = 576, height = Math.max(40, Math.min(300, Math.round(width * h / w)));
      const spec = { p1: { ...crop.p1 }, p4: { ...crop.p4 }, width, transparent: false, rayCountLimit: 2e5, profile: this.look() };
      const finish = () => { this.previewBusy = false; };
      try {
        e.renderImage(spec, img => {
          finish();
          if (seq !== this.previewSeq || !this.$refs.preview) return;
          cv.width = img.width; cv.height = img.height;
          const ctx = cv.getContext('2d');
          ctx.clearRect(0, 0, cv.width, cv.height);
          ctx.drawImage(img, 0, 0);
        });
        setTimeout(finish, 4000);   // never block later previews if a render never reports back
      } catch { finish(); }
    },
    run() {
      try {
        const e = app.editor, crop = this.crop();
        if (!e || !crop) throw Error('crop');
        const cm = this.cm(crop);
        const h = crop.p4.y - crop.p1.y, w = crop.p4.x - crop.p1.x;
        if (this.format === 'png') printPixels(cm, h / w, this.dpi);
        const fileName = exportFileName(this.name || this.title, this.format);
        e.exportPrint(crop, { format: this.format, widthCm: cm, dpi: this.format === 'png' ? this.dpi : 300, transparent: this.format === 'png' && this.transparent, fileName, profile: this.look() });
        notify(t('Bild wird erzeugt. Bei vielen Strahlen kann das einen Moment dauern.', 'Creating the image. With many rays this can take a moment.'), 4000);
        this.close();
      } catch {
        this.message = t('Ausschnitt oder Ausgabegröße ungültig. Prüfe Breite und Auflösung.', 'Invalid crop or output size. Check width and resolution.');
      }
    },
    close() {
      app.editor?.cancelCrop();
      this.restoreView();
      ui.sheet = null;
      this.message = '';
      this.$nextTick(() => document.querySelector('.o-header .o-btn[aria-haspopup=menu]')?.focus());
    },
  },
};
</script>

<style>
/* One dialog on every width: docked top right on the stage (desktop and tablet), bottom sheet on phones. Always above header, tabs and upstream bars. */
.o-print { position: fixed; z-index: 58; box-sizing: border-box; top: calc(var(--o-stage-top, 56px) + 12px); right: calc(var(--o-side-w, 0px) + 12px); width: min(340px, calc(100vw - var(--o-side-w, 0px) - 24px));
  max-height: calc(100dvh - var(--o-stage-top, 56px) - 36px); overflow-y: auto; padding: 12px 16px 16px; background: var(--o-bg); color: var(--o-text); border: 1px solid var(--o-line); border-radius: 12px; font: 400 16px/24px var(--o-font); }
.o-print-head { display: flex; align-items: center; justify-content: space-between; }
.o-print h3 { margin: 0; font: 500 18px/24px var(--o-display); }
.o-print-x { width: 44px; height: 44px; margin-right: -8px; border: 0; border-radius: 8px; background: transparent; color: inherit; font-size: 28px; line-height: 1; cursor: pointer; }
.o-print-hint { margin: 4px 0 8px; font-size: 14px; line-height: 20px; color: var(--o-text-2); }
.o-print-preview { display: block; width: 100%; height: auto; max-height: 180px; object-fit: contain; margin: 4px 0 12px; border: 1px solid var(--o-line); border-radius: 8px; background: #2E2A28; }
.o-print-row { display: flex; gap: 8px; }
.o-print-fmt { flex: 1; min-height: 44px; border: 1px solid var(--o-line); border-radius: 8px; background: var(--o-raised); color: inherit; font: 500 16px var(--o-font); cursor: pointer; touch-action: manipulation; }
.o-print-fmt[aria-checked=true] { background: var(--o-accent-fill); color: var(--o-on-accent); border-color: transparent; }
.o-print-field { display: flex; align-items: center; gap: 8px; margin: 8px 0; }
.o-print-field > span { flex: 1; }
.o-print-field em { font-style: normal; color: var(--o-text-2); }
.o-print input:not([type=checkbox]), .o-print select { box-sizing: border-box; width: 150px; min-height: 44px; padding: 4px 8px; background: var(--o-raised); color: inherit; border: 1px solid var(--o-line); border-radius: 8px; font: inherit; }
.o-print-field input[type=text] { width: 150px; }
.o-print-check { display: flex; align-items: center; gap: 12px; min-height: 44px; margin: 4px 0; cursor: pointer; }
.o-print-check input { width: 24px; height: 24px; flex-shrink: 0; }
.o-print-more { margin: 8px 0; }
.o-print-more summary { min-height: 44px; display: flex; align-items: center; cursor: pointer; color: var(--o-accent); }
.o-print-size { margin: 8px 0; font: 500 14px/20px var(--o-mono, monospace); color: var(--o-text-2); }
.o-print-error { margin: 8px 0; font-size: 14px; line-height: 20px; color: var(--o-error, #B0382F); }
.o-print-actions { display: flex; gap: 8px; position: sticky; bottom: -16px; margin: 0 -16px -16px; padding: 8px 16px 16px; background: var(--o-bg); border-top: 1px solid var(--o-line); }
.o-print-actions button { flex: 1; min-height: 44px; border: 1px solid var(--o-line); border-radius: 8px; background: var(--o-raised); color: inherit; font: 500 16px var(--o-font); cursor: pointer; touch-action: manipulation; }
.o-print-actions .o-print-go { background: var(--o-accent-fill); color: var(--o-on-accent); border-color: transparent; }
.o-print button:focus-visible, .o-print input:focus-visible, .o-print select:focus-visible, .o-print summary:focus-visible { outline: 2px solid var(--o-accent); outline-offset: 2px; }
@media (max-width: 699px) {
  .o-print { top: auto; right: 8px; left: 8px; bottom: 8px; width: auto; max-height: 48dvh; padding: 8px 12px 12px; }
  .o-print-actions { bottom: -12px; margin: 0 -12px -12px; padding: 8px 12px 12px; }
  .o-print-preview, .o-print > .o-print-hint:first-of-type { display: none; }
}
/* While the crop frame is edited the upstream property bar (Crop Box Size, Speichern, Abbrechen) is replaced by this dialog */
html.o-cropping .obj-bar, html.o-cropping .o-capsule, html.o-cropping .o-hint, html.o-cropping .o-density, html.o-cropping .o-transform, html.o-cropping .o-rotate-handle { display: none !important; }
</style>
