<!-- SPDX-License-Identifier: Apache-2.0. Optoria popover menu anchored to a header button. -->
<template>
  <Transition name="o-menu">
    <div v-if="open" class="o-menu-layer" @click.self="$emit('close')">
      <div class="o-menu" role="menu" :style="{ right: right + 'px' }" @keydown.esc.stop="$emit('close')">
        <template v-for="(item, i) in items" :key="i">
          <div v-if="item.sep" class="o-menu-sep" role="separator"></div>
          <button v-else-if="item.toggle" class="o-menu-item" type="button" role="menuitemcheckbox" :aria-checked="item.value ? 'true' : 'false'" @click="item.action(); $emit('close')">
            <OptoriaIcon :name="item.icon" /><span>{{ item.label }}</span>
            <span class="o-switch" aria-hidden="true"></span>
          </button>
          <button v-else class="o-menu-item" type="button" role="menuitem" :data-testid="item.id ? 'item-' + item.id : null" @click="item.action(); $emit('close')">
            <OptoriaIcon :name="item.icon" /><span>{{ item.label }}</span><span v-if="item.meta" class="o-meta">{{ item.meta }}</span>
          </button>
        </template>
      </div>
    </div>
  </Transition>
</template>

<script>
import OptoriaIcon from './OptoriaIcon.vue';
export default {
  name: 'OptoriaMenu',
  components: { OptoriaIcon },
  props: { open: Boolean, items: Array, right: { type: Number, default: 12 } },
  emits: ['close'],
  watch: { open(v) { if (v) this.$nextTick(() => this.$el?.querySelector?.('.o-menu-item')?.focus()); } },
};
</script>

<style>
.o-menu-layer { position: fixed; inset: 0; z-index: 55; }
.o-menu { position: absolute; top: calc(var(--o-header) + 4px); min-width: 264px; max-width: calc(100vw - 24px); padding: 6px; box-sizing: border-box;
  background: var(--o-bg); color: var(--o-text); border: 1px solid var(--o-line); border-radius: var(--o-r-lg); box-shadow: var(--o-shadow-float); }
.o-menu-item { display: flex; align-items: center; gap: 12px; width: 100%; min-height: var(--o-touch); padding: 0 10px; border: 0; border-radius: var(--o-r-sm);
  background: transparent; color: var(--o-text); font: 400 15px/20px var(--o-font); text-align: left; cursor: pointer; touch-action: manipulation; transition: background-color var(--o-fast) var(--o-ease); }
.o-menu-item:hover, .o-menu-item:focus-visible { background: var(--o-fill); outline: none; }
.o-menu-item .o-icon { color: var(--o-text-2); flex-shrink: 0; }
.o-menu-item > span:first-of-type { flex: 1; }
.o-menu-sep { height: 1px; margin: 6px 4px; background: var(--o-line); }
.o-menu-enter-active, .o-menu-leave-active { transition: opacity var(--o-med) var(--o-ease); }
.o-menu-enter-active .o-menu, .o-menu-leave-active .o-menu { transition: transform var(--o-med) var(--o-ease); }
.o-menu-enter-from, .o-menu-leave-to { opacity: 0; }
.o-menu-enter-from .o-menu, .o-menu-leave-to .o-menu { transform: translateY(-6px); }
</style>
