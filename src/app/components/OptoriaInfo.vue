<!-- SPDX-License-Identifier: Apache-2.0. Optoria help, attribution and license information. -->
<template>
  <OptoriaSheet :open="open" :title="L('Hilfe und Info', 'Help and info')" @close="$emit('close')">
    <template #meta>{{ L('Vorschau', 'Preview') }}</template>
    <div class="o-info">
      <section>
        <h3 class="o-group-title">{{ L('So geht’s', 'How it works') }}</h3>
        <dl class="o-info-list o-card">
          <div v-for="(row, i) in howto" :key="i" class="o-row"><dt>{{ L(row[0], row[1]) }}</dt><dd>{{ L(row[2], row[3]) }}</dd></div>
        </dl>
      </section>
      <section>
        <h3 class="o-group-title">{{ L('Über Optoria', 'About Optoria') }}</h3>
        <p>{{ L('Optoria ist eine eigenständige Weiterentwicklung von Ray Optics Simulation für den Physikunterricht am bayerischen Gymnasium, gepflegt von Tobias Schmidbauer mit KI-Unterstützung. Sie ist kein offizielles Produkt des Originalprojekts.', 'Optoria is an independent educational adaptation of Ray Optics Simulation for physics lessons at Bavarian Gymnasien, maintained by Tobias Schmidbauer with AI assistance. It is not an official product of the original project.') }}</p>
        <p>{{ L('Entwicklungsstand: Vorschau, noch nicht für den Unterricht freigegeben. Alle Aufgaben sind vor dem Einsatz zu prüfen.', 'Status: preview, not yet approved for classroom use. Check every task before using it.') }}</p>
        <p>{{ L('Datenschutz: Optoria lädt nichts von fremden Servern, legt keine Konten an und speichert Antworten dauerhaft nur nach Zustimmung in diesem Browser.', 'Privacy: Optoria loads nothing from other servers, creates no accounts and keeps answers persistently in this browser only with consent.') }}</p>
      </section>
      <OptoriaOffline />
      <section><h3 class="o-group-title">{{ L('Für Lehrkräfte', 'For teachers') }}</h3><a class="o-btn is-tinted" href="../lehrerhandreichung.html" target="_blank" rel="noopener">{{ L('Lehrerhandreichung (Deutsch)', 'Teacher guide (German)') }}</a></section>
      <OptoriaAutosave mode="section" />
      <section>
        <h3 class="o-group-title">{{ L('Lizenz und Quellen', 'License and sources') }}</h3>
        <ul class="o-info-links o-card">
          <li class="o-row"><span>{{ L('Optoria ist eine bearbeitete Fassung von', 'Optoria is a modified version of') }} Ray Optics Simulation · © The Ray Optics Simulation authors and contributors</span></li>
          <li class="o-row"><span>{{ L('Software unter der', 'Software under the') }} Apache License 2.0</span><a class="o-btn is-quiet" href="../LICENSE.txt" target="_blank" rel="noopener">{{ L('Lizenztext', 'License text') }}</a></li>
          <li class="o-row"><span>{{ L('Zitieren', 'Cite') }}: <span class="o-meta">doi.org/10.5281/zenodo.6386611</span></span></li>
          <li class="o-row"><span>{{ L('Originalprojekt', 'Original project') }}: <span class="o-meta">github.com/ricktu288/ray-optics</span></span></li>
          <li class="o-row"><span>{{ L('Schriften', 'Fonts') }}: Space Grotesk, Atkinson Hyperlegible Next, Atkinson Hyperlegible Mono · SIL Open Font License 1.1</span><a class="o-btn is-quiet" href="../thirdparty/optoria/fonts-OFL.txt" target="_blank" rel="noopener">{{ L('Lizenzen', 'Licenses') }}</a></li>
          <li class="o-row"><span>QR-Code: qrcode-generator 1.4.4 · MIT</span><a class="o-btn is-quiet" href="../thirdparty/optoria/qrcode-LICENSE.txt" target="_blank" rel="noopener">{{ L('Lizenz', 'License') }}</a></li>
          <li class="o-row"><span>{{ L('Weitere Bibliotheken (jQuery, Vue, MathJax u. a.)', 'Other libraries (jQuery, Vue, MathJax and others)') }}</span><a class="o-btn is-quiet" href="../OPTORIA-THIRD-PARTY-LICENSES.txt" target="_blank" rel="noopener">{{ L('Lizenzen', 'Licenses') }}</a></li>
          <li class="o-row"><span>{{ L('Lizenzprüfung', 'License compliance') }}</span><a class="o-btn is-quiet" href="../OPTORIA-LICENSE-COMPLIANCE.md" target="_blank" rel="noopener">{{ L('Hinweise', 'Notes') }}</a></li>
        </ul>
        <p class="o-meta">{{ L('Externe Adressen sind nur als Text angegeben und werden nie automatisch aufgerufen.', 'External addresses are given as text only and never opened automatically.') }}</p>
      </section>
    </div>
  </OptoriaSheet>
</template>

<script>
import OptoriaSheet from './OptoriaSheet.vue';
import OptoriaOffline from './OptoriaOffline.vue';
import OptoriaAutosave from './OptoriaAutosave.vue';
import { ui, t } from '../optoria/state.js';

export default {
  name: 'OptoriaInfo',
  components: { OptoriaSheet, OptoriaOffline, OptoriaAutosave },
  props: { open: Boolean },
  emits: ['close'],
  data() {
    return { ui, howto: [
      ['Bauteil setzen', 'Place an object', 'Werkzeug unten wählen, auf die dunkle Fläche tippen und ziehen', 'Choose a tool below, tap the dark stage and drag'],
      ['Bauteil ändern', 'Edit an object', 'Antippen, dann die Werte in der Leiste oben anpassen', 'Tap it, then adjust the values in the bar at the top'],
      ['Verschieben', 'Move', '„Bewegen“ wählen und Bauteile oder Griffpunkte ziehen', 'Choose “Move” and drag objects or handles'],
      ['Ansicht', 'View', 'Mit zwei Fingern verschieben und zoomen', 'Pan and zoom with two fingers'],
      ['Aufgaben', 'Tasks', 'Erst vermuten, dann Versuch laden, dann auswerten', 'Predict first, then load the experiment, then evaluate'],
      ['Tastatur', 'Keyboard', 'Strg+Z rückgängig, Entf löscht, Esc schließt', 'Ctrl+Z undo, Delete removes, Esc closes'],
    ] };
  },
  methods: { L: t },
};
</script>

<style>
.o-info { max-width: 720px; margin: 0 auto; }
.o-info p { margin: 0 0 12px; line-height: 24px; color: var(--o-text-2); }
.o-info-list, .o-info-links { margin: 0; padding: 0; list-style: none; overflow: hidden; }
.o-info-list .o-row, .o-info-links .o-row { justify-content: space-between; min-height: 52px; padding: 8px 16px; border-bottom: 1px solid var(--o-line); }
.o-info-list .o-row:last-child, .o-info-links .o-row:last-child { border-bottom: 0; }
.o-info-list dt { font-weight: 500; flex: 0 0 140px; }
.o-info-list dd { margin: 0; flex: 1; color: var(--o-text-2); }
.o-info-links span { line-height: 22px; }
</style>
