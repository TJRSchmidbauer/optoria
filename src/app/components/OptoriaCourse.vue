<!-- Optoria teaching interface. SPDX-License-Identifier: Apache-2.0. AI-assisted development. -->
<template>
  <section v-if="open" class="optoria-course" :lang="language" :aria-label="t.course">
    <div class="course-head"><strong>{{t.course}}</strong><button @click="$emit('close')">{{t.close}}</button></div>
    <label>{{t.grade}}<select v-model.number="grade" :disabled="loading" @change="filterChanged"><option :value="0">{{t.all}}</option><option v-for="n in grades" :key="n" :value="n">{{n}}</option></select></label>
    <label>{{t.level}}<select v-model.number="level" :disabled="loading" @change="filterChanged"><option :value="0">{{t.all}}</option><option v-for="n in 3" :key="n" :value="n">{{t.levels[n-1]}}</option></select></label>
    <label>{{t.task}}<select v-model="id" :disabled="loading" @change="reset"><option v-for="item in filtered" :key="item.id" :value="item.id">{{item[language].title}}</option></select></label>
    <p class="course-progress">{{completed}} / {{tasks.length}} {{t.completed}}</p>
    <h3>{{task.title}}</h3><p class="course-meta">{{t.grade}} {{selected.curriculum.grade}} · {{t.scopes[selected.curriculum.scope]}} · {{t.levels[selected.level-1]}}</p>
    <button @click="share">{{t.share}}</button><button @click="showQR">QR-Code</button><div v-if="qr" class="optoria-qr"><canvas ref="qrCanvas" width="256" height="256" :aria-label="t.qrLabel"></canvas><button @click="downloadQR">{{t.qrSave}}</button><button @click="qr=false">{{t.close}}</button></div><button @click="exportAnswers">{{t.export}}</button><p v-if="message" role="status">{{message}}</p>
    <label>{{t.predict}}<p>{{task.prediction}}</p><textarea v-model="prediction" rows="2" @input="persist"></textarea></label>
    <button class="course-primary" :disabled="!prediction.trim() || loading" @click="load">{{loading ? t.loading : t.experiment}}</button>
    <p v-if="error" role="alert">{{error}}</p>
    <template v-if="started">
      <h4>{{t.observe}}</h4><p>{{task.activity}}</p>
      <OptoriaMeasurements :key="id" :task-id="id" :topic="selected.curriculum.topic" :language="language" />
      <label>{{t.result}}<textarea v-model="answer" rows="3" @input="persist"></textarea></label>
      <div v-if="selected.numeric"><label>{{t.numeric}} ({{selected.numeric.unit || t.unitless}})<input v-model="numericAnswer" inputmode="decimal" type="text" @input="numericStatus = ''; persist()" /></label><button @click="checkNumeric">{{t.check}}</button><p v-if="numericStatus" role="status" :class="'numeric-'+numericStatus">{{t.feedback[numericStatus]}}</p></div>
      <button @click="hint = !hint">{{t.hint}}</button><p v-if="hint">{{task.hint}}</p>
      <button :disabled="!answer.trim()" @click="solution = !solution; persist()">{{t.solution}}</button>
      <div v-if="solution" class="course-solution"><p>{{task.solution}}</p><p>{{t.compare}}</p></div>
    </template>
    <small>{{t.draft}}</small>
  </section>
</template>
<script>
import OptoriaMeasurements from './OptoriaMeasurements.vue'
import { checkNumber } from '../optoria/numeric.mjs'
import { tasks } from '../optoria/tasks.js'
import { app } from '../services/app.js'
const strings={
 de:{qrLabel:'QR-Code zur Aufgabe',qrSave:'QR-Code speichern',qrError:'QR-Code konnte nicht erstellt werden.',numeric:'Rechenergebnis',unitless:'ohne Einheit',check:'Ergebnis prüfen',feedback:{invalid:'Gib eine Zahl ohne Einheit ein.',correct:'Das Ergebnis stimmt.',retry:'Überprüfe deinen Rechenweg und die Einheit.'},grade:'Jahrgangsstufe',scopes:{core:'Kerninhalt',support:'Unterstützung',extension:'Vertiefung'},empty:'Keine passenden Aufgaben',level:'Schwierigkeit',all:'Alle',levels:['Grundlagen','Mittel','Vertiefung'],completed:'bearbeitet',share:'Aufgabenlink kopieren',export:'Antworten exportieren',copied:'Link kopiert',copyError:'Kopieren nicht möglich',course:'Lernwerkstatt',close:'Schließen',task:'Aufgabe auswählen',predict:'1. Vermutung',experiment:'2. Versuch laden',loading:'Lädt …',observe:'3. Untersuchen',result:'Beobachtung und Erklärung',hint:'Tipp',solution:'Musterlösung vergleichen',compare:'Vergleiche deine Erklärung mit der Musterlösung. Dies ist keine automatische Bewertung.',draft:'Aufgabenentwurf · lokal gespeichert, sofern der Browser dies erlaubt.',confirm:'Der aktuelle Versuchsaufbau wird ersetzt. Fortfahren?',error:'Versuch konnte nicht geladen werden.'},
 en:{qrLabel:'Task QR code',qrSave:'Save QR code',qrError:'Could not create QR code.',numeric:'Calculated result',unitless:'dimensionless',check:'Check answer',feedback:{invalid:'Enter a number without a unit.',correct:'The result is correct.',retry:'Check your calculation and unit.'},grade:'Grade',scopes:{core:'Core content',support:'Supporting task',extension:'Extension'},empty:'No matching tasks',level:'Difficulty',all:'All',levels:['Foundation','Intermediate','Advanced'],completed:'completed',share:'Copy task link',export:'Export answers',copied:'Link copied',copyError:'Could not copy link',course:'Learning workshop',close:'Close',task:'Choose task',predict:'1. Prediction',experiment:'2. Load experiment',loading:'Loading …',observe:'3. Investigate',result:'Observation and explanation',hint:'Hint',solution:'Compare model answer',compare:'Compare your explanation with the model answer. This is not automated grading.',draft:'Draft task · saved locally if supported by your browser.',confirm:'The current scene will be replaced. Continue?',error:'Could not load experiment.'}
}
export default {
 components:{OptoriaMeasurements},
 props:{open:Boolean,language:{type:String,default:'de'}},emits:['close'],
 data(){return {tasks,grades:[5,7,8,12],grade:0,level:0,qr:false,completed:0,message:'',id:tasks[0].id,prediction:'',answer:'',numericAnswer:'',numericStatus:'',started:false,hint:false,solution:false,loading:false,error:''}},
 computed:{filtered(){return tasks.filter(x=>(!this.level||x.level===this.level)&&(!this.grade||x.curriculum.grade===this.grade))},t(){return strings[this.language]||strings.de},selected(){return tasks.find(x=>x.id===this.id)||tasks[0]},task(){return this.selected[this.language]}},
 mounted(){const id=new URL(location.href).searchParams.get('task');if(tasks.some(x=>x.id===id))this.id=id;this.reset();this.countCompleted()},
 methods:{
 async showQR(){try{const u=new URL(location.href);u.searchParams.set('task',this.id);u.hash='';const code=window.qrcode(0,'M');code.addData(u.href);code.make();this.qr=true;await this.$nextTick();const c=this.$refs.qrCanvas;const n=code.getModuleCount();const scale=Math.max(1,Math.floor(256/(n+8)));c.width=c.height=(n+8)*scale;const ctx=c.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,c.width,c.height);ctx.fillStyle='#000';for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(code.isDark(y,x))ctx.fillRect((x+4)*scale,(y+4)*scale,scale,scale)}catch{this.qr=false;this.message=this.t.qrError}},
 downloadQR(){const c=this.$refs.qrCanvas;if(!c)return;c.toBlob(b=>{if(!b)return;const u=URL.createObjectURL(b);const a=document.createElement('a');a.href=u;a.download='optoria-'+this.id+'-qr.png';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)})},
 checkNumeric(){this.numericStatus=checkNumber(this.numericAnswer,this.selected.numeric);this.persist()},
 filterChanged(){if(!this.filtered.length)this.level=0;if(!this.filtered.some(x=>x.id===this.id)){this.id=this.filtered[0].id;this.reset()}},
 countCompleted(){try{this.completed=tasks.filter(x=>{const a=JSON.parse(localStorage.getItem('optoria-task-'+x.id)||'{}');return typeof a.answer==='string'&&a.answer.trim()}).length}catch{}},
 async share(){const u=new URL(location.href);u.searchParams.set('task',this.id);u.hash='';try{await navigator.clipboard.writeText(u.href);this.message=this.t.copied}catch{this.message=this.t.copyError+' · '+u.href}},
 exportAnswers(){const data=tasks.map(x=>{let a={};try{a=JSON.parse(localStorage.getItem('optoria-task-'+x.id)||'{}')}catch{};return {id:x.id,title:x[this.language].title,prediction:a.prediction||'',answer:a.answer||'',numericAnswer:a.numericAnswer||''}});const url=URL.createObjectURL(new Blob([JSON.stringify({format:'optoria-answers',version:1,answers:data},null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='optoria-answers.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)},
 reset(){this.qr=false;this.prediction='';this.answer='';this.numericAnswer='';this.numericStatus='';this.started=false;this.hint=false;this.solution=false;this.error='';this.message='';try{const saved=JSON.parse(localStorage.getItem('optoria-task-'+this.id)||'{}');this.prediction=typeof saved.prediction==='string'?saved.prediction:'';this.answer=typeof saved.answer==='string'?saved.answer:'';this.numericAnswer=typeof saved.numericAnswer==='string'?saved.numericAnswer:''}catch{}},
 persist(){try{localStorage.setItem('optoria-task-'+this.id,JSON.stringify({prediction:this.prediction,answer:this.answer,numericAnswer:this.numericAnswer}));this.countCompleted()}catch{}},
 async load(){if(!confirm(this.t.confirm))return;this.loading=true;this.error='';try{await app.loadOptoriaScene(this.selected.scene);this.started=true;this.solution=false}catch{this.error=this.t.error}finally{this.loading=false}}
 }
}
</script>
<style scoped>
.optoria-course{position:absolute;right:8px;top:118px;bottom:40px;width:min(340px,calc(100% - 16px));overflow:auto;z-index:18;background:#FBF4EC;color:#2E2A28;border:1px solid #b9a99a;border-radius:12px;padding:16px;box-sizing:border-box;font:16px/1.45 system-ui,sans-serif}
.course-head{display:flex;align-items:center;justify-content:space-between;gap:8px}
label,textarea,select{display:block;width:100%;margin:8px 0}textarea,select{border:1px solid #9c8b7e;border-radius:8px;background:#fff;color:#2E2A28;padding:8px;font:inherit}button{min-height:44px;border:1px solid #9c8b7e;border-radius:8px;background:#FBF4EC;color:#2E2A28;padding:8px;margin:4px 4px 4px 0}button:disabled{opacity:.55}button:focus-visible,textarea:focus-visible,select:focus-visible{outline:3px solid #A0502C}button.course-primary{background:#F6B48F}.course-solution{border-left:3px solid #3F7350;padding-left:8px}h3,h4{margin-top:16px}small{display:block;margin-top:16px}
@media(max-width:600px){.optoria-course{top:auto;bottom:8px;max-height:55dvh}}
.course-meta{font-size:14px;color:#A0502C}
input[inputmode=decimal]{width:100%;padding:8px;min-height:44px;border:1px solid #9c8b7e;border-radius:8px;background:#fff;color:#2E2A28;font:inherit}.numeric-correct{color:#3F7350}.numeric-retry,.numeric-invalid{color:#B0382F}
.optoria-qr{background:#fff;border-radius:8px;padding:8px;color:#2E2A28}.optoria-qr canvas{display:block;max-width:100%;height:auto;margin:auto;image-rendering:pixelated}
</style>
