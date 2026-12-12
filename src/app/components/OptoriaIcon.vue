<!-- SPDX-License-Identifier: Apache-2.0. Original Optoria line pictograms: 24 grid, 1.5 stroke, one set for the whole interface. -->
<template>
  <svg class="o-icon" viewBox="0 0 24 24" :width="size" :height="size" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
    <path :d="paths[name] || paths.info" />
  </svg>
</template>

<script>
const paths = {
  move: 'M12 3v18M3 12h18M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3',
  ray: 'M4 18L20 6M14 6h6v6',
  beam: 'M4 7h13M4 12h13M4 17h13M15 4.5l3 2.5-3 2.5M15 9.5l3 2.5-3 2.5M15 14.5l3 2.5-3 2.5',
  point: 'M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1M12 9a3 3 0 1 0 0 6a3 3 0 1 0 0-6',
  mirror: 'M6 20L18 4M9 21l2.5-1.2M13 16.5l2.5-1.2M17 11.5l2.5-1.2',
  lens: 'M12 3c4 3 4 15 0 18c-4-3-4-15 0-18zM3 12h3M18 12h3',
  glass: 'M4 6h10l6 12H4zM2 9l9 3 9-1',
  blocker: 'M12 3v18M15 5l3-2M15 10l3-2M15 15l3-2M15 20l3-2',
  ruler: 'M3 8h18v8H3zM7 8v3M11 8v4M15 8v3M19 8v4',
  protractor: 'M3 18a9 9 0 0 1 18 0zM12 18l5-6',
  text: 'M5 6V4h14v2M12 4v16M9 20h6',
  arrow: 'M5 19L19 5M11 5h8v8',
  detector: 'M6 4v16M6 8h8M6 12h12M6 16h6',
  tools: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
  plus: 'M12 5v14M5 12h14',
  minus: 'M5 12h14',
  fit: 'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5',
  undo: 'M9 14L4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3',
  redo: 'M15 14l5-5-5-5M20 9H10a6 6 0 0 0 0 12h3',
  library: 'M4 5h5v15H4zM9 5h5v15H9zM14 6l4-1 3 14-4 1z',
  file: 'M6 3h8l4 4v14H6zM14 3v4h4',
  folder: 'M3 7V5h6l2 2h10v12H3zM3 9h18',
  save: 'M5 3h11l3 3v15H5zM8 3v5h7V3M8 21v-7h8v7',
  more: 'M4.5 11a1 1 0 1 0 0 2a1 1 0 1 0 0-2zM12 11a1 1 0 1 0 0 2a1 1 0 1 0 0-2zM19.5 11a1 1 0 1 0 0 2a1 1 0 1 0 0-2z',
  panel: 'M3 5h18v14H3zM15 5v14',
  help: 'M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14M12 17.5h.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z',
  info: 'M12 11v6M12 7.5h.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z',
  present: 'M3 4h18v12H3zM12 16v4M8 21h8',
  close: 'M6 6l12 12M18 6L6 18',
  search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16 16l4.5 4.5',
  chevron: 'M9 6l6 6-6 6',
  check: 'M5 12.5l4.5 4.5L19 7',
  target: 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18zM12 8a4 4 0 1 0 0 8a4 4 0 1 0 0-8zM12 11.5v1',
  puzzle: 'M5 5h5a2 2 0 1 1 4 0h5v5a2 2 0 1 0 0 4v5h-5a2 2 0 1 0-4 0H5v-5a2 2 0 1 1 0-4z',
  link: 'M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1',
  qr: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2zM14 18h2M18 14h2',
  download: 'M12 4v11M7 10l5 5 5-5M4 20h16',
  upload: 'M12 15V4M7 9l5-5 5 5M4 20h16',
  eye: 'M2 12s3.5-6.5 10-6.5S22 12 22 12s-3.5 6.5-10 6.5S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
  teacher: 'M4 4h16v11H4zM8 20l4-5 4 5M8 8h8M8 11h5',
  globe: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0zM3 12h18M12 3c2.5 2.5 3.5 5.5 3.5 9s-1 6.5-3.5 9c-2.5-2.5-3.5-5.5-3.5-9s1-6.5 3.5-9z',
  sliders: 'M4 7h10M18 7h2M4 17h4M12 17h8M14 5v4M8 15v4',
  expert: 'M14.5 4.5l5 5-10 10H4.5v-5zM12 7l5 5',
  code: 'M8 7l-5 5 5 5M16 7l5 5-5 5',
  table: 'M3 5h18v14H3zM3 10h18M3 15h18M9 5v14',
  task: 'M8 4h8v3H8zM6 5H5v16h14V5h-1M8 12l2 2 4-4M8 17h8',
  image: 'M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 6',
  glossary: 'M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h11M9 8h6',
};
export default {
  name: 'OptoriaIcon',
  props: { name: String, size: { type: [Number, String], default: 20 } },
  data() { return { paths }; },
};
</script>
