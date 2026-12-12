<!-- SPDX-License-Identifier: Apache-2.0. Touch controls for the native editor. -->
<template>
  <div v-if="available && !ui.present && !ui.sheet" class="o-transform" role="group" :aria-label="L('Bauteil bearbeiten','Edit object')">
    <button type="button" :aria-label="L('15 Grad nach links drehen','Rotate left 15 degrees')" @click="rotate(-15)">↶ 15°</button>
    <button type="button" :aria-label="L('15 Grad nach rechts drehen','Rotate right 15 degrees')" @click="rotate(15)">↷ 15°</button>
    <button v-for="d in directions" :key="d.label" type="button" :aria-label="L(d.de,d.en)" @click="move(d.x,d.y)">{{d.label}}</button>
    <button type="button" :aria-expanded="precise" @click="precise=!precise">{{L('Genau','Exact')}}</button>
    <div v-if="precise" class="o-transform-exact">
      <label>{{L('Drehung (°)','Rotation (°)')}} <input v-model.number="angle" type="number" step="1" min="-360" max="360" inputmode="decimal"></label>
      <button type="button" @click="rotate(angle)">{{L('Drehen','Rotate')}}</button>
    </div>
  </div>
</template>
<script>
import {ui,t} from '../optoria/state.js';
import {app} from '../services/app.js';
export default {
 data(){return {ui,available:false,precise:false,angle:5,timer:null,directions:[{label:'←',de:'Nach links',en:'Left',x:-1,y:0},{label:'↑',de:'Nach oben',en:'Up',x:0,y:-1},{label:'↓',de:'Nach unten',en:'Down',x:0,y:1},{label:'→',de:'Nach rechts',en:'Right',x:1,y:0}]}},
 mounted(){this.timer=setInterval(this.sync,150);this.sync()},
 beforeUnmount(){clearInterval(this.timer)},
 methods:{
 L:t,
 selected(){const e=app.editor,i=e?.selectedObjIndex,o=app.scene?.objs?.[i];return o&&i>=0&&!e.isObjLocked(i)&&!e.isConstructing&&ui.tool===''&&o.getDefaultCenter?.()?{e,i,o}:null},
 sync(){this.available=!!this.selected()},
 apply(fn){const s=this.selected();if(!s)return;const {e,i,o}=s;if(!fn(o))return;app.simulator?.updateSimulation(!o.constructor.isOptical,true);e.selectObj(i);e.onActionComplete()},
 rotate(a){if(typeof a!=='number'||!Number.isFinite(a)||Math.abs(a)>360||a===0)return;this.apply(o=>o.rotate(a*Math.PI/180))},
 move(x,y){const s=app.scene;if(!s)return;const step=s.snapToGrid?s.gridSize:Math.max(1,s.lengthScale||1);this.apply(o=>o.move(x*step,y*step))}
 }
}
</script>
<style>
.o-transform{position:fixed;z-index:31;left:calc((100% - var(--o-side-w))/2);transform:translateX(-50%);bottom:calc(88px + var(--o-sheet-h,0px) + env(safe-area-inset-bottom));display:flex;flex-wrap:wrap;justify-content:center;gap:4px;padding:4px;max-width:calc(100% - var(--o-side-w) - 16px);width:max-content;background:var(--o-bg);color:var(--o-text);border:1px solid var(--o-line);border-radius:12px}
.o-transform button,.o-transform input{min-height:44px;min-width:44px;border:1px solid var(--o-line);border-radius:8px;color:inherit;background:var(--o-raised);font:500 14px var(--o-font);touch-action:manipulation}.o-transform button:focus-visible,.o-transform input:focus-visible{outline:2px solid var(--o-accent)}.o-transform-exact{display:flex;align-items:center;gap:8px;width:100%;justify-content:center}.o-transform-exact input{width:80px}.o-transform-exact label{font:14px var(--o-font)}@media(max-width:519px){.o-transform{gap:2px}.o-transform button{padding:4px;min-width:44px}}
</style>
