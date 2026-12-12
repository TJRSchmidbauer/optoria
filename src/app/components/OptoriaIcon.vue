<!-- SPDX-License-Identifier: Apache-2.0. Original Optoria vector pictograms. -->
<template><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path :d="paths[name]||paths.info"/><path v-if="accents[name]" :d="accents[name]" stroke="#A0502C" stroke-width="2"/></svg></template>
<script>
const paths={book:'M12 5Q7 2 3 5v15q5-3 9 0q4-3 9 0V5q-4-3-9 0v15',teacher:'M8 4H5v18h14V4h-3M8 3h8v4H8zM8 11h8M8 15h8',file:'M5 2h9l5 5v15H5zM14 2v6h5M8 12h8M8 16h8',present:'M3 3h18v13H3zM12 16v5M8 22l4-3 4 3',expert:'M4 5h16M4 12h16M4 19h16M8 3v4M16 10v4M10 17v4',info:'M12 11v6M12 7h.01M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0',glossary:'M3 4h7v16H3zM14 4h7v16h-7zM5 8h3M16 8h3'};
const accents={book:'M5 13h5M8 11l2 2-2 2',teacher:'M8 19h8',file:'M8 19h8',present:'M6 10h12M15 7l3 3-3 3'};
export default{props:{name:String},data(){return {paths,accents}}}
</script>