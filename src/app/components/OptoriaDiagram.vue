<!-- SPDX-License-Identifier: Apache-2.0. Original Optoria ray diagrams, shared by glossary and task library. -->
<template>
  <svg class="o-diagram" viewBox="0 0 120 64" aria-hidden="true" focusable="false">
    <g fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
      <template v-if="k === 'reflection' || k === 'diffuse'">
        <path class="o-d-aid" d="M10 48H110M60 6V58" stroke-dasharray="3 3" />
        <path class="o-d-ray" d="M16 10L60 48 104 10" />
      </template>
      <template v-else-if="k === 'refraction' || k === 'tir'">
        <path class="o-d-aid" d="M8 32H112M60 4V60" stroke-dasharray="3 3" />
        <path class="o-d-glass" d="M8 32H112V60H8z" />
        <path class="o-d-ray" d="M14 6L60 32" />
        <path class="o-d-ray" :d="k === 'tir' ? 'M60 32L106 6' : 'M60 32L78 60'" />
      </template>
      <template v-else-if="k === 'lens' || k === 'image' || k === 'virtual' || k === 'diverge'">
        <path class="o-d-aid" d="M5 32H115" stroke-dasharray="3 3" />
        <path class="o-d-glass" :d="k === 'diverge' ? 'M53 6H67Q57 32 67 58H53Q63 32 53 6Z' : 'M60 5Q80 32 60 59Q40 32 60 5Z'" />
        <path v-if="k === 'diverge'" class="o-d-ray" d="M5 20H60L115 6M5 44H60L115 58" />
        <path v-else class="o-d-ray" d="M5 20H60L100 32 115 37M5 44H60L100 32 115 27" />
      </template>
      <template v-else-if="k === 'prism'">
        <path class="o-d-glass" d="M60 6L34 56H86Z" />
        <path class="o-d-ray" d="M5 27H49L72 37 115 45" />
        <path class="o-d-ray o-d-ray-2" d="M72 37L115 52" />
      </template>
      <template v-else-if="k === 'eye'">
        <ellipse class="o-d-aid" cx="72" cy="32" rx="34" ry="26" />
        <path class="o-d-glass" d="M44 14Q58 32 44 50Q36 32 44 14Z" />
        <path class="o-d-ray" d="M5 20H44L104 32M5 44H44L104 32" />
      </template>
      <template v-else-if="k === 'shadow' || k === 'camera'">
        <path class="o-d-aid" d="M60 6V24M60 40V58M110 6V58" />
        <circle class="o-d-src" cx="10" cy="32" r="4" />
        <path class="o-d-ray" d="M10 32L60 24 110 16M10 32L60 40 110 48" />
      </template>
      <template v-else>
        <circle v-if="k === 'source'" class="o-d-src" cx="14" cy="32" r="5" />
        <path class="o-d-ray" d="M22 32H110M102 26l8 6-8 6" />
        <path v-if="k === 'beam'" class="o-d-ray" d="M22 16H110M22 48H110" />
      </template>
    </g>
  </svg>
</template>

<script>
const topics = { light: 'source', shadow: 'shadow', moon: 'shadow', colour: 'prism', vision: 'diffuse', reflection: 'reflection', refraction: 'refraction', tir: 'tir', lens: 'lens', eye: 'eye', safety: 'source' };
export default {
  name: 'OptoriaDiagram',
  props: { kind: String, topic: String },
  computed: { k() { return this.kind || topics[this.topic] || 'ray'; } },
};
</script>

<style>
.o-diagram { display: block; width: 100%; height: auto; }
.o-diagram .o-d-aid { stroke: var(--o-text-3); }
.o-diagram .o-d-glass { stroke: var(--o-text-3); fill: var(--o-glass); }
.o-diagram .o-d-ray { stroke: var(--o-ray); stroke-width: 2; }
.o-diagram .o-d-ray-2 { stroke: var(--o-ray-2); }
.o-diagram .o-d-src { fill: var(--o-ray); stroke: none; }
</style>
