<!-- SPDX-License-Identifier: Apache-2.0. Independent Optoria UI. -->
<template><nav class="optoria-capsule" :aria-label="en?'Quick tools':'Schnellwerkzeuge'">
<button v-for="tool in tools" :key="tool.id" :title="en?tool.en:tool.de" :aria-label="en?tool.en:tool.de" :aria-pressed="active===tool.id" @click="choose(tool.id)">
<svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path :d="tool.path"/></svg><span>{{en?tool.en:tool.de}}</span></button></nav></template>
<script>
import {app} from '../services/app.js';
export default{props:{en:Boolean},data(){return {active:'',timer:null,tools:[
{id:'',de:'Bewegen',en:'Move',path:'M12 3v18M3 12h18M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3'},
{id:'SingleRay',de:'Strahl',en:'Ray',path:'M3 19L21 5M14 5h7v7'},
{id:'Beam',de:'Bündel',en:'Beam',path:'M3 6h18M3 12h18M3 18h18M17 3l4 3-4 3M17 9l4 3-4 3M17 15l4 3-4 3'},
{id:'PointSource',de:'Lichtpunkt',en:'Point source',path:'M12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3M16 16l3 3M5 19l3-3M16 8l3-3M12 9a3 3 0 1 0 0 6a3 3 0 1 0 0-6'},
{id:'Mirror',de:'Spiegel',en:'Mirror',path:'M5 20L19 4M8 21l4-1M12 17l4-1M16 13l4-1'},
{id:'IdealLens',de:'Linse',en:'Lens',path:'M12 3Q22 12 12 21Q2 12 12 3Z M3 12h18'},
{id:'PlaneGlass',de:'Grenzfläche',en:'Interface',path:'M12 2v20M3 5l9 7 9 4M17 13l4 3-5 1'},
{id:'Blocker',de:'Blende',en:'Blocker',path:'M12 3v18M15 5l4-2M15 10l4-2M15 15l4-2M15 20l4-2'},
{id:'Ruler',de:'Messen',en:'Measure',path:'M3 8h18v8H3zM7 8v4M11 8v3M15 8v4M19 8v3'}]}},mounted(){this.timer=setInterval(()=>{this.active=app.editor?.addingObjType||''},200)},beforeUnmount(){clearInterval(this.timer)},methods:{choose(id){const suffix=window.matchMedia('(min-width:992px)').matches?'':'_mobile';const input=document.getElementById('tool_'+id+suffix);if(!input)return;input.checked=true;input.dispatchEvent(new Event('change',{bubbles:true}));this.active=id;}}}
</script>
<style scoped>
.optoria-capsule{position:fixed;bottom:calc(32px + env(safe-area-inset-bottom));left:50%;transform:translateX(-50%);z-index:16;display:flex;gap:2px;max-width:calc(100vw - 24px);overflow-x:auto;background:var(--optoria-surface,#FBF4EC);color:var(--optoria-text,#2E2A28);border:1px solid var(--optoria-border,#d5c9be);border-radius:16px;padding:4px}.optoria-capsule button{min-width:58px;min-height:48px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;border:0;border-radius:8px;background:transparent;color:inherit;font:11px system-ui}.optoria-capsule button[aria-pressed=true]{background:#F6B48F;color:#2E2A28}.optoria-capsule button:focus-visible{outline:3px solid #A0502C;outline-offset:-3px}@media(max-width:500px){.optoria-capsule button{min-width:44px}.optoria-capsule button span{font-size:10px}}
</style>
