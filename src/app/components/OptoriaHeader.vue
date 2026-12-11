<!-- Modified for Optoria by Tobias Schmidbauer, 2026. AI-assisted development. SPDX-License-Identifier: Apache-2.0. -->
<template>
  <header class="optoria-header">
    <span class="optoria-logo" aria-hidden="true">ts<span>.</span></span>
    <strong>Optoria</strong>
    <div class="optoria-actions">
      <button type="button" :aria-pressed="expert" @click="toggleExpert">{{ expert ? labels.expert : labels.student }}</button>
      <button type="button" :aria-pressed="present" @click="togglePresent">{{ labels.presentation }}</button>
      <button type="button" @click="switchLanguage">{{ english ? 'DE' : 'EN' }}</button>
    </div>
  </header>
</template>
<script>
export default {
  data() { return { expert: false, present: false, english: window.lang === 'en' } },
  computed: {
    labels() { return this.english ? {expert:'Expert mode',student:'Student mode',presentation:'Present'} : {expert:'Expertenmodus',student:'Schülermodus',presentation:'Präsentieren'} }
  },
  mounted() { document.documentElement.classList.add('optoria-student') },
  beforeUnmount() { document.documentElement.classList.remove('optoria-student','optoria-present') },
  methods: {
    toggleExpert() {
      this.expert = !this.expert;
      document.documentElement.classList.toggle('optoria-student', !this.expert);
    },
    togglePresent() {
      this.present = !this.present;
      document.documentElement.classList.toggle('optoria-present', this.present);
    },
    switchLanguage() {
      const url = new URL(location.href);
      url.search = this.english ? '?de' : '?en';
      location.assign(url.href);
    }
  }
}
</script>
<style>
:root { --optoria-cream:#FBF4EC; --optoria-coal:#2E2A28; --optoria-apricot:#F6B48F; --optoria-brick:#E8836B; --optoria-link:#A0502C; }
.optoria-header { box-sizing:border-box; display:flex; align-items:center; gap:8px; min-height:56px; padding: 4px 8px; background:var(--optoria-cream); color:var(--optoria-coal); border-bottom:1px solid #d5c9be; z-index:20; flex-shrink:0; font-family:system-ui,sans-serif; }
.optoria-logo { width:32px;height:32px;display:grid;place-content:center; border-radius:7px; background:var(--optoria-apricot); font-size:17px;font-weight:600;white-space:nowrap; display:flex;align-items:center;justify-content:center; }
.optoria-logo span { color:var(--optoria-brick); }
.optoria-actions { margin-left:auto;display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end; }
.optoria-actions button { min-height:44px;min-width:44px;padding:4px 8px;border:1px solid #9c8b7e;border-radius:8px;background:var(--optoria-cream);color:var(--optoria-coal);font-size:14px; }
.optoria-actions button[aria-pressed="true"] { background:var(--optoria-apricot); }
.optoria-actions button:focus-visible { outline:3px solid var(--optoria-link);outline-offset:2px; }
.optoria-present #toolbar,.optoria-present #toolbar-mobile-collapse { visibility:hidden; pointer-events:none; }
@media(prefers-color-scheme:dark) { .optoria-header,.optoria-actions button {background:var(--optoria-coal);color:var(--optoria-cream)} .optoria-actions button[aria-pressed="true"] {background:var(--optoria-apricot);color:var(--optoria-coal)} }
@media(max-width:440px) { .optoria-header {flex-wrap:wrap;} .optoria-actions {gap:4px;} .optoria-actions button {font-size:12px;} }
</style>
