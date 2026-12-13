<!-- SPDX-License-Identifier: Apache-2.0. The one export dialog: "Datei > Bild exportieren". Format, size in cm, dpi, preview. -->
<template>
  <section v-if="ui.sheet === 'print'" ref="box" class="o-print" :class="{ 'is-collapsed': collapsed }" role="dialog" :aria-label="L('Bild exportieren', 'Export image')" @keydown.esc.stop="close">
    <header class="o-print-head">
      <h3>{{ L('Bild exportieren', 'Export image') }}</h3>
      <span class="o-print-head-btns">
        <button type="button" class="o-print-x" data-testid="export-collapse" :aria-expanded="collapsed ? 'false' : 'true'" :aria-label="collapsed ? L('Einstellungen ausklappen', 'Show settings') : L('Dialog einklappen und Fläche freigeben', 'Collapse dialog and free the stage')" :title="collapsed ? L('Einstellungen ausklappen', 'Show settings') : L('Einklappen: mehr Platz auf der Fläche', 'Collapse: more room on the stage')" @click="toggleCollapse">{{ collapsed ? '▾' : '▴' }}</button>
        <button type="button" class="o-print-x" :aria-label="L('Schließen', 'Close')" @click="close">&times;</button>
      </span>
    </header>

    <div class="o-print-quick" role="group" data-testid="export-quick" :aria-label="L('Schnellexport mit den aktuellen Einstellungen', 'Quick export with the current settings')">
      <button type="button" class="o-print-qbtn" data-testid="export-copy" :disabled="busy" @click="quick('copy')">{{ L('Kopieren', 'Copy') }}</button>
      <button type="button" class="o-print-qbtn" data-testid="export-quick-png" :disabled="busy" @click="quick('png')">PNG</button>
      <button type="button" class="o-print-qbtn" data-testid="export-quick-svg" :disabled="busy" @click="quick('svg')">SVG</button>
    </div>
    <p v-if="!collapsed" class="o-print-hint">{{ L('Schnellexport nutzt Ausschnitt, Ansicht und Größe von unten. Der Dialog bleibt offen.', 'Quick export uses the crop, look and size below. The dialog stays open.') }}</p>

    <template v-if="!collapsed">
      <p v-if="covered" class="o-print-warn" role="status">{{ L('Der Rahmen liegt unter dem Dialog.', 'The frame is under the dialog.') }} <button type="button" class="o-print-link" data-testid="export-refit" @click="fit()">{{ L('Rahmen einpassen', 'Fit frame') }}</button></p>
      <canvas ref="preview" class="o-print-preview" width="576" height="240" role="img" :aria-label="L('Vorschau des Ausschnitts', 'Preview of the crop')"></canvas>

      <p class="o-print-h">{{ L('Ausschnitt', 'Crop') }}</p>
      <div class="o-print-chips" role="group" :aria-label="L('Seitenverhältnis des Rahmens', 'Frame aspect ratio')">
        <button type="button" class="o-print-chip" data-testid="crop-fit" @click="fit('free')">{{ L('Einpassen', 'Fit') }}</button>
        <button v-for="r in ratios" :key="r.id" type="button" class="o-print-chip" :data-testid="'crop-' + r.id" :aria-pressed="aspectNow === r.id ? 'true' : 'false'" @click="fit(r.id)">{{ r.label }}</button>
      </div>
      <p class="o-print-hint">{{ L('Der weiße Rahmen auf der Fläche legt den Ausschnitt fest. Ziehe die Ecken oder den Rahmen.', 'The white frame on the stage sets the crop. Drag its corners or the frame.') }}</p>

      <p class="o-print-h">{{ L('Größe', 'Size') }}</p>
      <div class="o-print-chips" role="group" :aria-label="L('Schnelle Größen', 'Quick sizes')">
        <button v-for="z in sizes" :key="z.id" type="button" class="o-print-chip" :data-testid="'size-' + z.id" :aria-pressed="sizeNow === z.id ? 'true' : 'false'" @click="pickSize(z)">{{ L(z.de, z.en) }}</button>
      </div>
      <div v-if="mode === 'width'" class="o-print-field"><span>{{ L('Breite', 'Width') }}</span>
        <input v-if="unit === 'cm'" v-model.number="width" data-testid="export-width" type="number" min="0.1" max="100" step="0.1" inputmode="decimal" :aria-label="L('Breite in cm', 'Width in cm')">
        <input v-else v-model.number="pixels" data-testid="export-width-px" type="number" min="16" max="10000" step="1" inputmode="numeric" :aria-label="L('Breite in Pixeln', 'Width in pixels')">
        <select v-model="unit" class="o-print-unit" data-testid="export-unit" :aria-label="L('Einheit', 'Unit')"><option value="px">px</option><option value="cm">cm</option></select></div>
      <label v-if="format === 'png' && unit === 'cm'" class="o-print-field"><span>{{ L('Auflösung', 'Resolution') }}</span><select v-model.number="dpi"><option :value="150">150 dpi</option><option :value="300">300 dpi</option><option :value="600">600 dpi</option></select></label>
      <label v-if="format === 'png'" class="o-print-check"><input type="checkbox" v-model="transparent"><span>{{ L('Transparenter Hintergrund', 'Transparent background') }}</span></label>

      <p class="o-print-h">{{ L('Ansicht', 'Look') }}</p>
      <label class="o-print-field"><span>{{ L('Darstellung für', 'Look for') }}</span>
        <select v-model="profile" data-testid="export-profile"><option v-for="p in profiles" :key="p.id" :value="p.id">{{ L(p.de, p.en) }}</option></select></label>
      <p class="o-print-hint" data-testid="export-profile-desc">{{ L(current.descDe, current.descEn) }}</p>
      <label class="o-print-field"><span>{{ L('Strichstärke', 'Line weight') }}</span>
        <select v-model="weight" data-testid="export-weight"><option v-for="w in weights" :key="w.id" :value="w.id">{{ L(w.de, w.en) }}</option></select></label>

      <p class="o-print-h">{{ L('Datei', 'File') }}</p>
      <div class="o-print-row" role="radiogroup" :aria-label="L('Format', 'Format')">
        <button v-for="f in ['png', 'svg']" :key="f" type="button" role="radio" class="o-print-fmt" :data-testid="'export-fmt-' + f" :aria-checked="format === f" :tabindex="format === f ? 0 : -1" @click="format = f" @keydown.right.prevent="format = 'svg'" @keydown.left.prevent="format = 'png'">{{ f.toUpperCase() }}</button>
      </div>
      <p class="o-print-hint">{{ format === 'png' ? L('PNG: Bild für Heft, Folie und Präsentation.', 'PNG: picture for notes, slides and presentations.') : L('SVG: Vektorgrafik, beliebig skalierbar. Farben und Strahlen-Mischung sind eingeschränkt.', 'SVG: vector graphic, scales freely. Colours and ray mixing are limited.') }}</p>
      <label class="o-print-field"><span>{{ L('Dateiname', 'File name') }}</span><input v-model="name" type="text" maxlength="80" autocomplete="off" spellcheck="false"><em>.{{ format }}</em></label>

      <details class="o-print-more">
        <summary>{{ L('Beschriftung und Maßstab', 'Labels and scale') }}</summary>
        <label class="o-print-field"><span>{{ L('Beschriftungsgröße', 'Label size') }}</span>
          <select v-model.number="labelScale" data-testid="export-labels"><option :value="0.8">{{ L('Klein', 'Small') }}</option><option :value="1">{{ L('Normal', 'Normal') }}</option><option :value="1.4">{{ L('Groß', 'Large') }}</option><option :value="1.8">{{ L('Sehr groß', 'Very large') }}</option></select></label>
        <label class="o-print-check"><input type="checkbox" :checked="mode === 'scale'" @change="mode = $event.target.checked ? 'scale' : 'width'"><span>{{ L('Ausgabe in kalibriertem Maßstab', 'Output in calibrated scale') }}</span></label>
        <template v-if="mode === 'scale'">
          <p class="o-print-hint">{{ L('Gib eine bekannte Länge der Szene an. Die Bildschirmvergrößerung spielt keine Rolle. Die Größe wird in cm berechnet.', 'Enter a known length in the scene. Screen zoom does not matter. The size is calculated in cm.') }}</p>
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
    </template>
    <p v-else-if="message" class="o-print-error" role="alert">{{ message }}</p>
  </section>
</template>

<script>
import { ui, t } from '../optoria/state.js';
import { app } from '../services/app.js';
import { calibratedWidth, printPixels, exportFileName, fileSlug } from '../optoria/print-geometry.mjs';
import { exportInfo } from '../optoria/export-info.mjs';
import { notify } from '../optoria/notice.mjs';
import { tasks } from '../optoria/tasks.js';
import { look as liveLook } from '../optoria/live-look.js';
import { PRESENT_LOOKS } from '../optoria/present-look.mjs';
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
      unit: 'cm', pixels: 1920, collapsed: false, busy: false, covered: false, aspectNow: 'free', resizeTimer: null,
      ratios: [{ id: '16-9', label: '16:9', v: 16 / 9 }, { id: '4-3', label: '4:3', v: 4 / 3 }, { id: '1-1', label: '1:1', v: 1 }],
      sizes: [
        { id: 'slide', de: 'Folie 1920 px', en: 'Slide 1920 px', unit: 'px', v: 1920 },
        { id: 'small', de: 'Klein 1280 px', en: 'Small 1280 px', unit: 'px', v: 1280 },
        { id: 'notes', de: 'Heft 12 cm', en: 'Notebook 12 cm', unit: 'cm', v: 12 },
        { id: 'sheet', de: 'Blatt 16 cm', en: 'Sheet 16 cm', unit: 'cm', v: 16 },
        { id: 'column', de: 'Spalte 8 cm', en: 'Column 8 cm', unit: 'cm', v: 8 },
      ],
      nameTouched: false, savedOrigin: null, autoName: '', previewKey: '', previewBusy: false, previewSeq: 0,
    };
  },
  computed: {
    current() { return profileById(this.profile); },
    sizeNow() { return this.mode === 'width' ? (this.sizes.find(z => z.unit === this.unit && z.v === (this.unit === 'px' ? this.pixels : this.width))?.id || '') : ''; },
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
      else { clearInterval(this.timer); window.removeEventListener('resize', this.onResize); this.restoreView(); }
    },
    profile() { if (ui.workspace === 'studio' && ui.look !== this.profile) ui.look = this.profile; this.remember(); this.retitle(); this.update(); },
    weight() { this.remember(); this.update(); },
    labelScale() { this.remember(); this.update(); },
    name() { if (this.name !== this.autoName) this.nameTouched = true; },
    format() { this.update(); },
    unit() { this.update(); },
    pixels() { this.update(); },
    width() { this.update(); },
    dpi() { this.update(); },
    mode() { this.update(); },
    referenceUnits() { this.update(); },
    referenceCm() { this.update(); },
    ratio() { this.update(); },
  },
  beforeUnmount() { clearInterval(this.timer); clearTimeout(this.resizeTimer); window.removeEventListener('resize', this.onResize); document.documentElement.classList.remove('o-cropping'); },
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
      const live = PRESENT_LOOKS.find(l => l.id === liveLook.id)?.profile;
      if (ui.look && PROFILES.some(p => p.id === ui.look)) this.profile = ui.look;   // quick pick from the Studio header
      else if (live && live !== 'screen') this.profile = live;   // what you see on the stage is what you export
      this.message = '';
      const side = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--o-side-w')) || 0;
      this.collapsed = innerWidth - side < 760;   // phone, small tablet: start with the quick buttons only, so the frame gets the stage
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
      window.removeEventListener('resize', this.onResize);
      window.addEventListener('resize', this.onResize);
    },
    /** The window changed (rotate, resize): fit the frame into what the dialog leaves free, again. */
    onResize() { clearTimeout(this.resizeTimer); this.resizeTimer = setTimeout(() => { if (ui.sheet === 'print') this.fit(); }, 200); },
    toggleCollapse() {
      this.collapsed = !this.collapsed;
      this.$nextTick(() => { this.fit(); this.update(); });
    },
    pickSize(z) { this.mode = 'width'; this.unit = z.unit; if (z.unit === 'px') this.pixels = z.v; else this.width = z.v; },
    /**
     * Free area of the stage: what the dialog (docked right, or as sheet at the bottom on phones) does not cover.
     * The view is panned so that what was in the middle of the stage is now in the middle of this area, and the crop frame fills it.
     */
    fit(aspect) {
      const crop = this.crop(), sc = app.scene, box = this.$refs.box?.getBoundingClientRect();
      const want = aspect || this.aspectNow;   // no argument: keep the ratio the frame has
      if (!crop || !sc || !box) return;
      const root = getComputedStyle(document.documentElement);
      const side = parseFloat(root.getPropertyValue('--o-side-w')) || 0;
      const stageTop = document.querySelector('.o-project-tabs')?.getBoundingClientRect().bottom || document.querySelector('.o-header')?.getBoundingClientRect().bottom || 56;
      let top = stageTop + 64;
      const dockedBottom = innerWidth < 700;   // phone: the dialog is a sheet at the bottom (see the media query)
      let left = 24;
      let right = dockedBottom ? innerWidth - side - 24 : Math.min(innerWidth - side - 24, box.left - 16);
      let bottom = dockedBottom ? Math.min(box.top - 16, ui.sidebarOpen ? innerHeight * 0.54 - 8 : Infinity) : innerHeight - 104;   // phone: also stay above the open side sheet (46 % of the height)
      if (right - left < 80 || bottom - top < 60) return;
      const free = { left, right, top, bottom };
      const ratio = this.ratios.find(r => r.id === want)?.v;
      if (ratio) {   // fixed aspect ratio: the largest frame of that shape, centred in the free area
        const aw = right - left, ah = bottom - top;
        if (aw / ah > ratio) { const nw = ah * ratio; left += (aw - nw) / 2; right = left + nw; } else { const nh = aw / ratio; top += (ah - nh) / 2; bottom = top + nh; }
      }
      if (!this.savedOrigin) this.savedOrigin = { x: sc.origin.x, y: sc.origin.y };
      const stageW = innerWidth - side, stageH = innerHeight - stageTop;
      const dx = (free.left + free.right) / 2 - stageW / 2, dy = dockedBottom ? ((free.top + free.bottom) / 2 - (stageTop + stageH / 2)) : 0;
      sc.origin = { x: this.savedOrigin.x + dx, y: this.savedOrigin.y + dy };
      const toScene = (x, y) => ({ x: (x - sc.origin.x) / sc.scale, y: (y - sc.origin.y) / sc.scale });
      const a = toScene(left, top), b = toScene(right, bottom);
      Object.assign(crop.p1, a); Object.assign(crop.p4, b);
      Object.assign(crop.p2, { x: b.x, y: a.y }); Object.assign(crop.p3, { x: a.x, y: b.y });
      this.aspectNow = ratio ? want : 'free';
      app.simulator?.updateSimulation(false, false);   // a panned view needs the light layer drawn again
    },
    /** Put the view back where it was before the dialog moved it. */
    restoreView() {
      const sc = app.scene;
      if (this.savedOrigin && sc) { sc.origin = { ...this.savedOrigin }; app.simulator?.updateSimulation(false, false); }
      this.savedOrigin = null;
    },
    byPixels() { return this.mode === 'width' && this.unit === 'px'; },
    pixelSize(aspect) {
      const width = Math.round(this.pixels), height = Math.round(width * aspect);
      if (!(width >= 16 && width <= 10000) || height < 1 || height > 10000 || width * height > 30000000) throw Error('size');
      return { width, height };
    },
    /** Which aspect-ratio chip fits the frame, and does the dialog lie over the frame? (the crop box is not reactive, so this is read on every update) */
    trackFrame(crop, sc, w, h) {
      const r = w / h;
      this.aspectNow = this.ratios.find(x => Math.abs(x.v - r) / x.v < 0.01)?.id || 'free';
      const box = this.$refs.box?.getBoundingClientRect();
      if (!box || !sc) { this.covered = false; return; }
      const fl = crop.p1.x * sc.scale + sc.origin.x, fr = crop.p4.x * sc.scale + sc.origin.x, ft = crop.p1.y * sc.scale + sc.origin.y, fb = crop.p4.y * sc.scale + sc.origin.y;
      this.covered = Math.min(fr, box.right) - Math.max(fl, box.left) > 24 && Math.min(fb, box.bottom) - Math.max(ft, box.top) > 24;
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
        this.trackFrame(crop, sc, w, h);
        if (this.byPixels()) {
          const px = this.pixelSize(h / w);
          this.sizeText = px.width + ' × ' + px.height + ' px' + (this.format === 'svg' ? ' · ' + t('Vektorgrafik', 'vector graphic') : '');
        } else {
          const cm = this.cm(crop);
          const dims = (cm).toFixed(1).replace('.', ',') + ' × ' + (cm * h / w).toFixed(1).replace('.', ',') + ' cm';
          if (this.format === 'png') {
            const px = printPixels(cm, h / w, this.dpi);
            this.sizeText = dims + ' · ' + px.width + ' × ' + px.height + ' px';
          } else this.sizeText = dims + ' · ' + t('Vektorgrafik', 'vector graphic');
        }
        this.message = '';
      } catch {
        this.sizeText = '';
        this.message = this.byPixels() ? t('Bitte eine Breite zwischen 16 und 10000 Pixeln eingeben. Das Bild darf höchstens 30 Megapixel haben.', 'Please enter a width between 16 and 10000 pixels. The image may have at most 30 megapixels.') : this.mode === 'scale' ? t('Maßstab oder Größe ungültig: Die Breite muss zwischen 0,1 und 100 cm liegen.', 'Scale or size invalid: the width must be between 0.1 and 100 cm.') : t('Bitte eine Breite zwischen 0,1 und 100 cm eingeben. Bei 600 dpi sind nicht alle Größen möglich.', 'Please enter a width between 0.1 and 100 cm. Not every size is possible at 600 dpi.');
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
    /** Export with the current settings. kind: 'png' | 'svg' | 'copy' (PNG to the clipboard). */
    doExport(kind) {
      const e = app.editor, crop = this.crop();
      if (!e || !crop) throw Error('crop');
      const fmt = kind === 'svg' ? 'svg' : 'png';
      const h = crop.p4.y - crop.p1.y, w = crop.p4.x - crop.p1.x;
      let size;
      if (this.byPixels()) { this.pixelSize(h / w); size = { widthPx: Math.round(this.pixels) }; }
      else { const cm = this.cm(crop); if (fmt === 'png') printPixels(cm, h / w, this.dpi); size = { widthCm: cm, dpi: fmt === 'png' ? this.dpi : 300 }; }
      const fileName = exportFileName(this.name || this.title, fmt);
      this.busy = true;
      setTimeout(() => { this.busy = false; }, 2500);
      e.exportPrint(crop, { ...size, format: fmt, transparent: fmt === 'png' && this.transparent, fileName, profile: this.look(), target: kind === 'copy' ? 'clipboard' : 'file',
        onDone: ok => { this.busy = false; notify(ok ? t('Bild in der Zwischenablage. Mit Strg+V einfügen.', 'Image copied. Paste it with Ctrl+V.') : t('Die Zwischenablage ist hier nicht erlaubt. Das Bild wurde als Datei geladen.', 'The clipboard is not allowed here. The image was saved as a file instead.'), 5000); } });
      if (kind !== 'copy') notify(t('Bild wird erzeugt. Bei vielen Strahlen kann das einen Moment dauern.', 'Creating the image. With many rays this can take a moment.'), 4000);
    },
    /** Quick export: one click, the dialog stays open so that PNG and SVG can follow each other. */
    quick(kind) {
      try { this.doExport(kind); this.message = ''; } catch { this.busy = false; this.message = t('Ausschnitt oder Ausgabegröße ungültig. Prüfe die Größe.', 'Invalid crop or output size. Check the size.'); }
    },
    run() {
      try { this.doExport(this.format); this.close(); } catch {
        this.busy = false;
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
.o-print-head-btns { display: flex; }
.o-print-quick { display: flex; gap: 8px; margin: 4px 0 4px; }
.o-print-qbtn { flex: 1; min-height: 48px; border: 0; border-radius: 8px; background: var(--o-accent-fill); color: var(--o-on-accent); font: 500 16px var(--o-font); cursor: pointer; touch-action: manipulation; }
.o-print-qbtn:disabled { opacity: 0.55; cursor: progress; }
.o-print-h { margin: 12px 0 4px; font: 500 14px/20px var(--o-font); color: var(--o-text-2); text-transform: none; }
.o-print-chips { display: flex; flex-wrap: wrap; gap: 6px; margin: 4px 0; }
.o-print-chip { min-height: 44px; padding: 0 12px; border: 1px solid var(--o-line); border-radius: 22px; background: var(--o-raised); color: inherit; font: 500 14px var(--o-font); cursor: pointer; touch-action: manipulation; }
.o-print-chip[aria-pressed=true] { background: var(--o-accent-fill); color: var(--o-on-accent); border-color: transparent; }
.o-print-warn { margin: 8px 0; padding: 8px 12px; border-radius: 8px; background: var(--o-raised); border: 1px solid var(--o-error, #B0382F); font-size: 14px; line-height: 20px; }
.o-print-link { min-height: 44px; padding: 0 4px; border: 0; background: none; color: var(--o-accent); font: 500 14px var(--o-font); text-decoration: underline; cursor: pointer; }
.o-print-unit { width: 72px !important; }
.o-print-head { display: flex; align-items: center; justify-content: space-between; }
.o-print h3 { margin: 0; font: 500 18px/24px var(--o-display); }
.o-print-x { width: 44px; height: 44px; border: 0; border-radius: 8px; background: transparent; color: inherit; font-size: 28px; line-height: 1; cursor: pointer; }
.o-print-hint { margin: 4px 0 8px; font-size: 14px; line-height: 20px; color: var(--o-text-2); }
.o-print-preview { display: block; width: 100%; height: auto; max-height: 140px; object-fit: contain; margin: 4px 0 8px; border: 1px solid var(--o-line); border-radius: 8px; background: #2E2A28; }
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
.o-print-chip:focus-visible, .o-print-qbtn:focus-visible, .o-print button:focus-visible, .o-print input:focus-visible, .o-print select:focus-visible, .o-print summary:focus-visible { outline: 2px solid var(--o-accent); outline-offset: 2px; }
@media (max-width: 699px) {
  .o-print { top: auto; right: 8px; left: 8px; bottom: 8px; width: auto; max-height: 48dvh; padding: 8px 12px 12px; }
  .o-print-actions { bottom: -12px; margin: 0 -12px -12px; padding: 8px 12px 12px; }
  .o-print-preview, .o-print > .o-print-hint:first-of-type { display: none; }
  .o-print { max-height: 52dvh; }
}
/* While the crop frame is edited the upstream property bar (Crop Box Size, Speichern, Abbrechen) is replaced by this dialog */
html.o-cropping .obj-bar, html.o-cropping .o-capsule, html.o-cropping .o-hint, html.o-cropping .o-density, html.o-cropping .o-transform, html.o-cropping .o-rotate-handle { display: none !important; }
</style>
