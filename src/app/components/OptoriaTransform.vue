<!-- SPDX-License-Identifier: Apache-2.0. Touch controls for the native editor. -->
<template>
  <button v-if="handle && available && lock.rotate && !ui.present && !ui.sheet && !ui.menu" class="o-rotate-handle" :style="{left:handle.x+'px',top:handle.y+'px'}" type="button" :aria-label="L('Drehgriff: ziehen oder Eingabetaste für 15 Grad','Rotation handle: drag or press Enter for 15 degrees')" @pointerdown.stop.prevent="begin" @pointermove.stop="dragRotate" @pointerup.stop="finish" @pointercancel.stop="cancel" @lostpointercapture="finish" @keydown.enter.prevent="rotate(15)" @keydown.space.prevent="rotate(15)">↻</button>
  <div v-if="available && !ui.present && !ui.sheet" class="o-transform" role="group" :aria-label="L('Bauteil bearbeiten','Edit object')">
    <button v-if="lock.rotate" type="button" :aria-label="L('15 Grad nach links drehen','Rotate left 15 degrees')" @click="rotate(-15)">↶ 15°</button>
    <button v-if="lock.rotate" type="button" :aria-label="L('15 Grad nach rechts drehen','Rotate right 15 degrees')" @click="rotate(15)">↷ 15°</button>
    <button v-for="d in shownDirections" :key="d.label" type="button" :aria-label="L(d.de,d.en)" @click="move(d.x,d.y)">{{d.label}}</button>
    <button v-if="lock.rotate" type="button" :aria-expanded="precise" @click="precise=!precise">{{L('Genau','Exact')}}</button>
    <div v-if="precise && lock.rotate" class="o-transform-exact">
      <label>{{L('Drehung (°)','Rotation (°)')}} <input v-model.number="angle" type="number" step="1" min="-360" max="360" inputmode="decimal"></label>
      <button type="button" @click="rotate(angle)">{{L('Drehen','Rotate')}}</button>
    </div>
  </div>
</template>
<script>
import {markRaw} from 'vue';
import {ui,t} from '../optoria/state.js';
import {app} from '../services/app.js';
export default {
 data(){return {ui,available:false,selName:'',handle:null,gesture:null,precise:false,angle:5,timer:null,directions:[{label:'←',de:'Nach links',en:'Left',x:-1,y:0},{label:'↑',de:'Nach oben',en:'Up',x:0,y:-1},{label:'↓',de:'Nach unten',en:'Down',x:0,y:1},{label:'→',de:'Nach rechts',en:'Right',x:1,y:0}]}},
 computed:{
 // In a puzzle only the movements the puzzle frees are offered (the lock in optoria/puzzle.js enforces them anyway).
 lock(){const f=ui.puzzleLock?.free;if(!f)return {rotate:true,x:true,y:true};const m=f.filter(r=>r.name===this.selName).map(r=>r.mode);const has=(...k)=>m.some(x=>k.includes(x));return {rotate:has('rigid','geom','p2'),x:has('x','xy','geom','rigid','p2'),y:has('y','xy','geom','geomY','rigid','p2')}},
 shownDirections(){return this.directions.filter(d=>d.x?this.lock.x:this.lock.y)}
 },
 mounted(){this.timer=setInterval(this.sync,150);this.sync()},
 beforeUnmount(){this.finish();clearInterval(this.timer)},
 methods:{
 L:t,
 selected(){const e=app.editor,i=e?.selectedObjIndex,o=app.scene?.objs?.[i];return o&&i>=0&&!e.isObjLocked(i)&&!e.isConstructing&&!e.isInCropMode&&ui.tool===''&&o.getDefaultCenter?.()?{e,i,o}:null},
 sync(){const s=this.selected();this.selName=s?(s.o.name||''):'';this.available=!!s&&(!ui.puzzleLock||(this.lock.rotate||this.lock.x||this.lock.y));if(!s){this.handle=null;return}const c=s.o.getDefaultCenter(),sc=app.scene,rect=document.getElementById('canvasAboveLight')?.getBoundingClientRect();if(!rect||!Number.isFinite(c.x)||!Number.isFinite(c.y)){this.handle=null;return}const x=rect.left+sc.origin.x+c.x*sc.scale,y=rect.top+sc.origin.y+c.y*sc.scale;const right=innerWidth-(parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--o-side-w'))||0);const blocked=['.o-header','.o-project-tabs','.o-density','.obj-bar','.o-capsule','.o-transform'].map(q=>document.querySelector(q)).filter(e=>e&&getComputedStyle(e).display!=='none').map(e=>e.getBoundingClientRect());const free=(hx,hy)=>hx>24&&hx<right-24&&hy>24&&hy<innerHeight-24&&blocked.every(r=>hx+26<r.left||hx-26>r.right||hy+26<r.top||hy-26>r.bottom);const spots=[[58,-58],[58,58],[-58,-58],[-58,58],[0,-80],[0,80],[84,0],[-84,0]];const hit=spots.map(([dx,dy])=>[x+dx,y+dy]).find(([hx,hy])=>free(hx,hy));this.handle=hit?{x:Math.round(hit[0]),y:Math.round(hit[1]),cx:x,cy:y}:null},
 begin(ev){const s=this.selected();if(!s||!this.handle)return;const {cx,cy}=this.handle;this.gesture={id:ev.pointerId,i:s.i,obj:markRaw(s.o),cx,cy,last:Math.atan2(ev.clientY-cy,ev.clientX-cx),total:0};ev.currentTarget.setPointerCapture(ev.pointerId)},
 dragRotate(ev){const g=this.gesture,s=this.selected();if(!g||ev.pointerId!==g.id||!s||s.o!==g.obj)return;const a=Math.atan2(ev.clientY-g.cy,ev.clientX-g.cx),delta=Math.atan2(Math.sin(a-g.last),Math.cos(a-g.last));g.last=a;if(Math.abs(delta)<1e-6)return;if(s.o.rotate(delta)){g.total+=delta;app.simulator?.updateSimulation(!s.o.constructor.isOptical,true)}},
 finish(){const g=this.gesture;if(!g)return;this.gesture=null;const s=this.selected();if(s&&s.o===g.obj&&Math.abs(g.total)>1e-6){s.e.selectObj(s.i);s.e.onActionComplete(false,true)}this.sync()},
 cancel(){const g=this.gesture;this.gesture=null;const s=this.selected();if(g&&s&&s.o===g.obj&&Math.abs(g.total)>1e-6){s.o.rotate(-g.total);app.simulator?.updateSimulation(!s.o.constructor.isOptical,true);s.e.selectObj(s.i)}this.sync()},
 apply(fn){const s=this.selected();if(!s)return;const {e,i,o}=s;if(!fn(o))return;app.simulator?.updateSimulation(!o.constructor.isOptical,true);e.selectObj(i);e.onActionComplete(false,true)},
 rotate(a){if(typeof a!=='number'||!Number.isFinite(a)||Math.abs(a)>360||a===0)return;this.apply(o=>o.rotate(a*Math.PI/180))},
 move(x,y){const s=app.scene;if(!s)return;const step=s.snapToGrid?s.gridSize:Math.max(1,s.lengthScale||1);this.apply(o=>o.move(x*step,y*step))}
 }
}
</script>
<style>
.o-transform{position:fixed;z-index:31;left:0;right:var(--o-side-w);margin:0 auto;bottom:calc(88px + var(--o-sheet-h,0px) + env(safe-area-inset-bottom));display:flex;flex-wrap:wrap;justify-content:center;gap:4px;padding:4px;max-width:calc(100% - var(--o-side-w) - 16px);width:max-content;background:var(--o-bg);color:var(--o-text);border:1px solid var(--o-line);border-radius:12px}
.o-transform button,.o-transform input{min-height:44px;min-width:44px;border:1px solid var(--o-line);border-radius:8px;color:inherit;background:var(--o-raised);font:500 14px var(--o-font);touch-action:manipulation}.o-transform button:focus-visible,.o-transform input:focus-visible{outline:2px solid var(--o-accent)}.o-transform-exact{display:flex;align-items:center;gap:8px;width:100%;justify-content:center}.o-transform-exact input{width:80px}.o-transform-exact label{font:14px var(--o-font)}@media(max-width:519px){.o-transform{gap:2px}.o-transform button{padding:4px;min-width:44px}}
.o-rotate-handle{position:fixed;z-index:24;transform:translate(-50%,-50%);width:44px;height:44px;border:2px solid #2E2A28;border-radius:50%;background:#F6B48F;color:#2E2A28;font:500 25px var(--o-font);touch-action:none;user-select:none;cursor:grab}.o-rotate-handle:active{cursor:grabbing}.o-rotate-handle:focus-visible{outline:3px solid #FBF4EC;outline-offset:2px}
</style>
