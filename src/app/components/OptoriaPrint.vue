<!-- SPDX-License-Identifier: Apache-2.0. Physical-size native export settings. -->
<template>
  <section v-if="ui.sheet==='print'" class="o-print" role="dialog" :aria-label="L('Grafikexport','Graphic export')">
    <h3>{{L('Einzelgrafik exportieren','Export graphic')}}</h3>
    <p>{{L('Ziehe die Ecken des Ausschnittrahmens auf der Zeichenfläche.','Drag the corners of the crop rectangle on the stage.')}}</p>
    <label>{{L('Breite (cm)','Width (cm)')}} <input v-model.number="width" type="number" min="0.1" max="100" step="0.1" inputmode="decimal"></label>
    <label>{{L('Auflösung','Resolution')}} <select v-model.number="dpi"><option :value="150">150 dpi</option><option :value="300">300 dpi</option><option :value="600">600 dpi</option></select></label>
    <label><input type="checkbox" v-model="transparent"> {{L('Transparent','Transparent')}}</label>
    <div class="o-print-actions"><button @click="run('svg')">SVG</button><button @click="run('png')">PNG</button><button @click="close">{{L('Schließen','Close')}}</button></div>
    <p role="status">{{message}}</p>
  </section>
</template>
<script>
import {ui,t} from '../optoria/state.js';
import {app} from '../services/app.js';
export default {
data(){return {ui,width:12,dpi:300,transparent:false,message:''}},
methods:{L:t,
run(format){try{const e=app.editor;const crop=app.scene?.objs?.find(o=>o.constructor.type==='CropBox');if(!e||!crop)throw Error('crop');e.exportPrint(crop,{format,widthCm:this.width,dpi:this.dpi,transparent:this.transparent});this.message=t('Export gestartet.','Export started.')}catch{this.message=t('Ausschnitt oder Ausgabegröße ungültig.','Invalid crop or output size.')}},
close(){app.editor?.cancelCrop();ui.sheet=null;this.message=''}
}}
</script>
<style>
.o-print{position:fixed;z-index:45;right:12px;top:110px;width:min(290px,calc(100vw - 24px));padding:12px;background:var(--o-bg);color:var(--o-text);border:1px solid var(--o-line);border-radius:12px;font:16px var(--o-font)}.o-print h3{font:500 18px var(--o-display);margin:0 0 8px}.o-print p{font-size:14px}.o-print label{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:6px 0}.o-print input:not([type=checkbox]),.o-print select,.o-print button{min-height:44px;background:var(--o-raised);color:inherit;border:1px solid var(--o-line);border-radius:8px;font:inherit;padding:4px 8px}.o-print input[type=number]{width:90px}.o-print input[type=checkbox]{width:24px;height:24px}.o-print-actions{display:flex;gap:8px}.o-print button{min-width:44px}.o-print button:first-child{background:var(--o-accent-fill);color:var(--o-on-accent)}@media(max-width:699px){.o-print{top:auto;bottom:12px;max-height:42dvh;overflow:auto}}
</style>
