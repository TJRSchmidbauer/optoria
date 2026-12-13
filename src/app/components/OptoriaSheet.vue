<!-- SPDX-License-Identifier: Apache-2.0. Optoria modal sheet: one frame for library, tools, teacher editor and info. -->
<template>
  <Transition name="o-sheet">
    <div v-if="open" class="o-sheet-scrim" @click.self="$emit('close')">
      <section ref="sheet" class="o-sheet" role="dialog" aria-modal="true" :aria-label="title" tabindex="-1" @keydown.esc.stop="$emit('close')" @keydown.tab="trap">
        <div class="o-sheet-head">
          <button class="o-btn is-quiet" type="button" :title="closeLabel" @click="$emit('close')">{{ closeLabel }}</button>
          <h2>{{ title }}</h2>
          <span class="o-meta o-sheet-meta"><slot name="meta" /></span>
        </div>
        <div v-if="$slots.toolbar" class="o-sheet-toolbar"><slot name="toolbar" /></div>
        <div class="o-sheet-body"><slot /></div>
      </section>
    </div>
  </Transition>
</template>

<script>
import { t } from '../optoria/state.js';
export default {
  name: 'OptoriaSheet',
  props: { open: Boolean, title: String },
  emits: ['close'],
  computed: { closeLabel() { return t('Schließen', 'Close'); } },
  data() { return { trigger: null }; },
  watch: {
    open(v) {
      if (v) {
        // Remember what opened the sheet so Esc or Close can hand focus back to it.
        const a = document.activeElement;
        this.trigger = a && a !== document.body ? a : this.trigger;
        this.$nextTick(() => this.$refs.sheet?.focus());
      } else {
        const back = this.trigger; this.trigger = null;
        this.$nextTick(() => {
          const a = document.activeElement;
          if (back && back.isConnected && (!a || a === document.body || a.closest?.('.o-sheet'))) back.focus();
        });
      }
    },
  },
  methods: {
    /** Keep Tab inside the modal dialog. */
    trap(e) {
      const nodes = [...this.$refs.sheet.querySelectorAll('button, a[href], input, select, textarea, [tabindex]:not([tabindex="-1"])')].filter(n => !n.disabled && n.offsetParent !== null);
      if (!nodes.length) return;
      const first = nodes[0], last = nodes[nodes.length - 1], a = document.activeElement;
      if (e.shiftKey && (a === first || a === this.$refs.sheet)) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && a === last) { e.preventDefault(); first.focus(); }
    },
  },
};
</script>

<style>
.o-sheet-scrim { position: fixed; inset: 0; z-index: 60; display: flex; align-items: flex-start; justify-content: center;
  padding: max(24px, env(safe-area-inset-top)) 24px 24px; background: var(--o-scrim); }
.o-sheet { box-sizing: border-box; display: flex; flex-direction: column; width: min(960px, 100%); max-height: 100%;
  background: var(--o-bg); color: var(--o-text); border-radius: var(--o-r-xl); box-shadow: var(--o-shadow-sheet); overflow: hidden; outline: none; }
.o-sheet-head { display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 12px; min-height: 64px; padding: 0 12px 0 8px;
  border-bottom: 1px solid var(--o-line); }
.o-sheet-head h2 { margin: 0; font: 500 18px/24px var(--o-display); text-align: center; }
.o-sheet:focus-visible { outline: 2px solid var(--o-accent); outline-offset: -4px; }
.o-sheet-meta { justify-self: end; padding-right: 8px; }
.o-sheet-toolbar { padding: 16px 24px; border-bottom: 1px solid var(--o-line); display: flex; flex-direction: column; gap: 12px; }
.o-sheet-body { overflow-y: auto; overscroll-behavior: contain; -webkit-overflow-scrolling: touch; padding: 8px 24px 32px; }
.o-sheet-enter-active, .o-sheet-leave-active { transition: opacity var(--o-med) var(--o-ease); }
.o-sheet-enter-active .o-sheet, .o-sheet-leave-active .o-sheet { transition: transform var(--o-slow) var(--o-ease); }
.o-sheet-enter-from, .o-sheet-leave-to { opacity: 0; }
.o-sheet-enter-from .o-sheet, .o-sheet-leave-to .o-sheet { transform: translateY(12px); }
@media (max-width: 699px) {
  .o-sheet-scrim { padding: 12px 0 0; align-items: flex-end; }
  .o-sheet { border-radius: var(--o-r-xl) var(--o-r-xl) 0 0; }
  .o-sheet-toolbar, .o-sheet-body { padding-left: 16px; padding-right: 16px; }
}
@media (prefers-reduced-motion: reduce) {
  .o-sheet-enter-active, .o-sheet-leave-active, .o-sheet-enter-active .o-sheet, .o-sheet-leave-active .o-sheet { transition: none; }
}
</style>
