<!-- SPDX-License-Identifier: Apache-2.0. Optoria: opt-in offline package (service worker cache), shown in the info panel. -->
<template>
  <section class="o-offline">
    <h3 class="o-group-title">{{ L('Offline nutzen', 'Use offline') }}</h3>
    <p class="o-offline-text">{{ text }}</p>
    <button v-if="state === 'off' || state === 'error'" class="o-btn" type="button" data-testid="offline-install" @click="install">{{ L('Offline verfügbar machen', 'Make available offline') }}</button>
    <p class="o-meta" role="status" data-testid="offline-status">{{ status }}</p>
  </section>
</template>

<script>
import { t } from '../optoria/state.js';

const root = () => new URL('../', location.href).href;

export default {
  name: 'OptoriaOffline',
  data() { return { state: 'checking', info: null, error: '' }; },
  computed: {
    mb() { return this.info?.bytes ? Math.max(1, Math.round(this.info.bytes / 1048576)) : null; },
    text() {
      return this.L(
        'Lädt das Paket einmalig' + (this.mb ? ' (ca. ' + this.mb + ' MB)' : '') + ' auf dieses Gerät, damit Optoria auch ohne Netz startet. Der Download beginnt erst nach Tipp auf den Knopf.',
        'Downloads the package once' + (this.mb ? ' (about ' + this.mb + ' MB)' : '') + ' to this device so Optoria also starts without a network. Nothing is downloaded until you tap the button.');
    },
    status() {
      switch (this.state) {
        case 'checking': return '';
        case 'unsupported': return this.L('Dieser Browser unterstützt keine Offline-Pakete.', 'This browser does not support offline packages.');
        case 'busy': return this.L('Paket wird geladen. Bitte die Seite geöffnet lassen.', 'Downloading. Please keep this page open.');
        case 'ready': return this.L('Offline verfügbar: Optoria startet auch ohne Netz.', 'Available offline: Optoria also starts without a network.');
        case 'error': return this.L('Nicht abgeschlossen: ', 'Not finished: ') + this.error + this.L(' Bitte erneut versuchen, sobald das Netz stabil ist.', ' Please try again once the connection is stable.');
        default: return this.L('Noch nicht offline verfügbar.', 'Not available offline yet.');
      }
    },
  },
  async mounted() {
    if (!('serviceWorker' in navigator) || !window.caches) { this.state = 'unsupported'; return; }
    try {
      // Registers only the small core (fonts, start page); the engine package waits for consent.
      const reg = await navigator.serviceWorker.getRegistration(root());
      if (!reg?.active) { this.state = 'off'; return; }
      this.info = await this.ask(reg, 'INFO');
      this.state = this.info.complete ? 'ready' : 'off';
    } catch { this.state = 'unsupported'; }
  },
  methods: {
    L: t,
    ask(reg, type) {
      return new Promise((ok, no) => {
        const sw = reg.active; if (!sw) return no(Error('no worker'));
        const c = new MessageChannel(), timer = setTimeout(() => no(Error('timeout')), 600000);
        c.port1.onmessage = e => { clearTimeout(timer); e.data.ok === false ? no(Error(e.data.error)) : ok(e.data); };
        sw.postMessage({ type }, [c.port2]);
      });
    },
    async install() {
      this.state = 'busy';
      try {
        await navigator.serviceWorker.register(root() + 'sw.js');
        const reg = await navigator.serviceWorker.ready;
        await this.ask(reg, 'INSTALL_ENGINE');
        this.state = 'ready';
      } catch (e) { this.error = e.message; this.state = 'error'; }
    },
  },
};
</script>

<style>
.o-offline-text { margin: 0 0 12px; line-height: 24px; color: var(--o-text-2); }
.o-offline .o-btn { margin-bottom: 8px; }
</style>
