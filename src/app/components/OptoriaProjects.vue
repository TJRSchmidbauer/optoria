<!-- SPDX-License-Identifier: Apache-2.0. Native project tabs. -->
<template>
<nav v-if="ui.workspace==='studio'&&!ui.present" class="o-project-tabs" :aria-label="L('Versuchsregister','Experiment tabs')">
<button data-testid="project-tab" v-for="(tab,i) in tabs" :key="tab.id" :aria-pressed="i===active" @click="switchTab(i)">{{tab.title}}</button>
<button data-testid="project-new" @click="add(false)" :disabled="tabs.length>=30" :aria-label="L('Neuer Versuch','New experiment')">+</button>
<button @click="add(true)" :disabled="tabs.length>=30">{{L('Duplizieren','Duplicate')}}</button>
<form v-if="renaming" class="o-rename" @submit.prevent="commitRename" @keydown.esc.stop="renaming=false"><label class="o-rename-l">{{L('Name des Versuchs','Experiment name')}}<input ref="renameInput" v-model="draft" maxlength="100" autocomplete="off"></label><button type="submit">{{L('Übernehmen','Apply')}}</button><button type="button" @click="renaming=false">{{L('Abbrechen','Cancel')}}</button></form>
<button v-else @click="startRename">{{L('Umbenennen','Rename')}}</button>
<button @click="remove" :disabled="tabs.length===1">{{L('Schließen','Close')}}</button>
<button data-testid="project-save" @click="save">{{L('Projekt speichern','Save project')}}</button>
<button @click="$refs.file.click()">{{L('Projekt öffnen','Open project')}}</button>
<input ref="file" type="file" accept=".optoria,.json" hidden @change="open">
<span class="o-project-msg" role="status">{{message}}</span>
</nav>
</template>
<script>
import {ui,t,download,chooseTool,replaceUrl,projectBridge} from '../optoria/state.js';
import {app} from '../services/app.js';
import {exportInfo} from '../optoria/export-info.mjs';
import {sanitizeLook} from '../optoria/export-profiles.mjs';
let serial=0;
const fresh=(title,scene=null,look='')=>({id:++serial,title,scene,history:null,look:sanitizeLook(look)});
export default {
mounted(){projectBridge.get=()=>{if(!app.editor||!app.scene||app.editor.isInCropMode)return null;try{this.snapshot()}catch{return null}return {active:this.active,tabs:this.tabs.map(({title,scene,look})=>({title,scene,look}))}};projectBridge.restore=p=>{this.tabs=p.tabs.map(tab=>fresh(tab.title,tab.scene,tab.look));this.load(p.active)}},
beforeUnmount(){projectBridge.get=projectBridge.restore=null},
data(){return {ui,tabs:[fresh('Versuch 1')],active:0,message:'',renaming:false,draft:''}},
watch:{'ui.look'(v){const tab=this.tabs[this.active];if(tab&&tab.look!==v)tab.look=sanitizeLook(v)},'tabs':{deep:true,immediate:true,handler(){exportInfo.title=this.tabs[this.active]?.title||''}},active(){exportInfo.title=this.tabs[this.active]?.title||''}},
methods:{
L:t,
ready(){if(!app.editor||app.editor.isConstructing||app.editor.isInCropMode||app.scene?.error){this.message=t('Bearbeitung zuerst abschließen.','Finish the current edit first.');return false}if(app.scene.backgroundImage){this.message=t('Hintergrundbilder zuerst separat sichern und entfernen.','Save and remove background images first.');return false}return true},
snapshot(){const e=app.editor,tab=this.tabs[this.active];tab.scene=JSON.parse(app.scene.toJSON());tab.history={undoData:e.undoData.slice(),undoIndex:e.undoIndex,undoLBound:e.undoLBound,undoUBound:e.undoUBound,lastActionJson:e.lastActionJson,lastActionTime:e.lastActionTime};},
load(i){const e=app.editor,tab=this.tabs[i];this.active=i;ui.look=tab.look||'';ui.taskId='';ui.localTask=null;ui.autoload='';replaceUrl(p=>p.delete('task'),{clearHash:true});e.endPositioning();chooseTool('');app.loadOptoriaLocalScene(tab.scene||{version:5,objs:[]});const json=app.scene.toJSON();if(tab.history)Object.assign(e,{...tab.history,undoData:tab.history.undoData.slice()});else{e.undoData=[];e.undoData[0]=json;e.undoIndex=e.undoLBound=e.undoUBound=0;e.lastActionJson=json;e.lastActionTime=0}ui.canUndo=e.undoIndex!==e.undoLBound;ui.canRedo=e.undoIndex!==e.undoUBound;app.setHasUnsavedChange(true);this.message=''},
switchTab(i){if(i===this.active||!this.ready())return;this.snapshot();this.load(i)},
add(copy){if(!this.ready()||this.tabs.length>=30)return;this.snapshot();const old=this.tabs[this.active];this.tabs.push(fresh(copy?old.title+' – '+t('Kopie','copy'):t('Versuch','Experiment')+' '+(this.tabs.length+1),copy?JSON.parse(JSON.stringify(old.scene)):null));this.load(this.tabs.length-1)},
startRename(){this.draft=this.tabs[this.active].title;this.renaming=true;this.$nextTick(()=>{const i=this.$refs.renameInput;i?.focus();i?.select()})},
commitRename(){const v=this.draft.trim();if(v)this.tabs[this.active].title=v.slice(0,100);this.renaming=false},
remove(){if(this.tabs.length<=1||!this.ready()||!confirm(t('Diesen Versuch schließen?','Close this experiment?')))return;this.tabs.splice(this.active,1);this.load(Math.min(this.active,this.tabs.length-1))},
save(){if(!this.ready())return;this.snapshot();download('Optoria-Projekt.optoria',new Blob([JSON.stringify({format:'optoria-native-project',version:1,active:this.active,tabs:this.tabs.map(({title,scene,look})=>({title,scene,...(look?{look}:{})}))},null,2)],{type:'application/json'}));this.message=t('Projektdatei erzeugt.','Project file created.')},
async open(ev){try{const file=ev.target.files[0];if(!file||!this.ready())return;if(file.size>10000000)throw Error('size');const p=JSON.parse(await file.text());if(p.format!=='optoria-native-project'||p.version!==1||!Array.isArray(p.tabs)||!p.tabs.length||p.tabs.length>30||!Number.isInteger(p.active)||p.active<0||p.active>=p.tabs.length)throw Error('format');for(const tab of p.tabs){if(typeof tab.title!=='string'||tab.scene?.version!==5||!Array.isArray(tab.scene.objs)||tab.scene.objs.length>1000)throw Error('scene');const inspect=(v,d=0)=>{if(d>50)throw Error('depth');if(v&&typeof v==='object')for(const [k,x] of Object.entries(v)){if(['__proto__','constructor','prototype','backgroundImage','backgroundImageUrl'].includes(k))throw Error('property');inspect(x,d+1)}};inspect(tab.scene)}if(!confirm(t('Aktuelles Projekt ersetzen?','Replace current project?')))return;this.tabs=p.tabs.map(tab=>fresh(tab.title.slice(0,100),tab.scene,tab.look));this.load(p.active)}catch{this.message=t('Projektdatei konnte nicht geöffnet werden.','Could not open project file.')}finally{ev.target.value=''}}
}}
</script>
<style>
.o-project-tabs{position:fixed;top:56px;left:0;right:var(--o-side-w);z-index:39;display:flex;gap:4px;padding:4px 8px;overflow-x:auto;background:var(--o-bg);border-bottom:1px solid var(--o-line);color:var(--o-text)}.o-project-tabs button{min-height:44px;min-width:44px;flex-shrink:0;border:1px solid var(--o-line);border-radius:8px;background:var(--o-bg);color:inherit;font:14px var(--o-font);padding:4px 10px}.o-project-tabs button[aria-pressed=true]{background:var(--o-accent-fill);color:var(--o-on-accent)}.o-project-tabs button:focus-visible{outline:2px solid var(--o-accent)}.o-project-tabs span{min-width:max-content;align-self:center;font-size:14px}html:has(.o-project-tabs) .o-density{margin-top:54px}
.o-rename{display:flex;gap:4px;align-items:center;flex-shrink:0}.o-rename-l{display:flex;align-items:center;gap:6px;font:14px var(--o-font)}.o-rename input{min-height:44px;width:180px;box-sizing:border-box;border:1px solid var(--o-line);border-radius:8px;background:var(--o-raised);color:inherit;font:inherit;padding:4px 8px}.o-rename input:focus-visible{outline:2px solid var(--o-accent)}.o-project-tabs .o-project-msg{min-width:0;max-width:min(420px,60vw);white-space:normal;line-height:18px}
</style>
