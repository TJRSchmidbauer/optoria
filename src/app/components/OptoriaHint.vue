<!-- SPDX-License-Identifier: Apache-2.0. Optoria stage hint: one quiet line that says what can be done next with the current selection. -->
<template>
  <div v-if="text && !off && !autosave.ask" class="o-hint" data-testid="stage-hint" role="note">
    <span>{{ text }}</span>
    <button type="button" class="o-hint-x" :title="L('Hinweise ausblenden', 'Hide hints')" :aria-label="L('Hinweise ausblenden', 'Hide hints')" @click="hide"><OptoriaIcon name="close" :size="16" /></button>
  </div>
</template>
<script>
import OptoriaIcon from './OptoriaIcon.vue';
import { ui, t, autosaveState } from '../optoria/state.js';
const KEY = 'optoria.hints.off';
export default {
  name: 'OptoriaHint',
  components: { OptoriaIcon },
  data() { let off = false; try { off = sessionStorage.getItem(KEY) === '1'; } catch { /* storage blocked */ } return { ui, off, autosave: autosaveState }; },
  computed: {
    text() {
      if (ui.puzzleLock) return '';
      if (ui.tool) return t('Ziehe auf der Fläche, um das Bauteil aufzustellen.', 'Drag on the stage to place the part.');
      if (ui.selected) return t('Ziehen verschiebt, der Griff ↻ dreht. Werte, Duplizieren und Löschen stehen in der Leiste oben.', 'Drag to move, the ↻ handle rotates. Values, duplicate and delete are in the bar above.');
      if (!ui.objCount) return '';
      return t('Tippe ein Bauteil an, um es zu verändern. Zwei Finger oder Mausrad zoomen.', 'Tap a part to change it. Two fingers or the mouse wheel zoom.');
    },
  },
  methods: { L: t, hide() { this.off = true; try { sessionStorage.setItem(KEY, '1'); } catch { /* storage blocked */ } } },
};
</script>
<style>
.o-hint { position: fixed; z-index: 29; left: calc((100% - var(--o-side-w)) / 2); transform: translateX(-50%); bottom: calc(96px + var(--o-sheet-h, 0px) + env(safe-area-inset-bottom));
  display: flex; align-items: center; gap: 4px; max-width: calc(100% - var(--o-side-w) - 24px); padding: 2px 2px 2px 14px; border-radius: 22px; box-sizing: border-box;
  background: rgba(46, 42, 40, 0.78); color: #FBF4EC; border: 1px solid rgba(251, 244, 236, 0.16); font: 400 14px/20px var(--o-font); }
.o-hint span { padding: 4px 0; }
.o-hint-x { display: grid; place-items: center; width: 40px; height: 40px; flex-shrink: 0; border: 0; border-radius: 20px; background: transparent; color: inherit; cursor: pointer; }
.o-hint-x:hover { background: rgba(251, 244, 236, 0.12); }
.o-hint-x:focus-visible { outline: 2px solid #F6B48F; outline-offset: 2px; }
.o-hint .o-icon { color: inherit; }
</style>
