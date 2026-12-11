<!-- Optoria teaching interface. SPDX-License-Identifier: Apache-2.0. AI-assisted development. -->
<template>
  <section v-if="open" class="optoria-course" :lang="language" :aria-label="t.course">
    <div class="course-head"><strong>{{t.course}}</strong><button @click="$emit('close')">{{t.close}}</button></div>
    <label>{{t.task}}<select v-model="id" @change="reset"><option v-for="item in tasks" :key="item.id" :value="item.id">{{item[language].title}}</option></select></label>
    <h3>{{task.title}}</h3>
    <label>{{t.predict}}<p>{{task.prediction}}</p><textarea v-model="prediction" rows="2" @input="persist"></textarea></label>
    <button class="course-primary" :disabled="!prediction.trim() || loading" @click="load">{{loading ? t.loading : t.experiment}}</button>
    <p v-if="error" role="alert">{{error}}</p>
    <template v-if="started">
      <h4>{{t.observe}}</h4><p>{{task.activity}}</p>
      <label>{{t.result}}<textarea v-model="answer" rows="3" @input="persist"></textarea></label>
      <button @click="hint = !hint">{{t.hint}}</button><p v-if="hint">{{task.hint}}</p>
      <button :disabled="!answer.trim()" @click="solution = !solution; persist()">{{t.solution}}</button>
      <div v-if="solution" class="course-solution"><p>{{task.solution}}</p><p>{{t.compare}}</p></div>
    </template>
    <small>{{t.draft}}</small>
  </section>
</template>
<script>
import { tasks } from '../optoria/tasks.js'
import { app } from '../services/app.js'
const strings={
 de:{course:'Lernwerkstatt',close:'Schließen',task:'Aufgabe auswählen',predict:'1. Vermutung',experiment:'2. Versuch laden',loading:'Lädt …',observe:'3. Untersuchen',result:'Beobachtung und Erklärung',hint:'Tipp',solution:'Musterlösung vergleichen',compare:'Vergleiche deine Erklärung mit der Musterlösung. Dies ist keine automatische Bewertung.',draft:'Aufgabenentwurf · lokal gespeichert, sofern der Browser dies erlaubt.',confirm:'Der aktuelle Versuchsaufbau wird ersetzt. Fortfahren?',error:'Versuch konnte nicht geladen werden.'},
 en:{course:'Learning workshop',close:'Close',task:'Choose task',predict:'1. Prediction',experiment:'2. Load experiment',loading:'Loading …',observe:'3. Investigate',result:'Observation and explanation',hint:'Hint',solution:'Compare model answer',compare:'Compare your explanation with the model answer. This is not automated grading.',draft:'Draft task · saved locally if supported by your browser.',confirm:'The current scene will be replaced. Continue?',error:'Could not load experiment.'}
}
export default {
 props:{open:Boolean,language:{type:String,default:'de'}},emits:['close'],
 data(){return {tasks,id:tasks[0].id,prediction:'',answer:'',started:false,hint:false,solution:false,loading:false,error:''}},
 computed:{t(){return strings[this.language]||strings.de},selected(){return tasks.find(x=>x.id===this.id)||tasks[0]},task(){return this.selected[this.language]}},
 mounted(){this.reset()},
 methods:{
 reset(){this.prediction='';this.answer='';this.started=false;this.hint=false;this.solution=false;this.error='';try{const saved=JSON.parse(localStorage.getItem('optoria-task-'+this.id)||'{}');this.prediction=typeof saved.prediction==='string'?saved.prediction:'';this.answer=typeof saved.answer==='string'?saved.answer:''}catch{}},
 persist(){try{localStorage.setItem('optoria-task-'+this.id,JSON.stringify({prediction:this.prediction,answer:this.answer}))}catch{}},
 async load(){if(!confirm(this.t.confirm))return;this.loading=true;this.error='';try{await app.loadOptoriaScene(this.selected.scene);this.started=true;this.solution=false}catch{this.error=this.t.error}finally{this.loading=false}}
 }
}
</script>
<style scoped>
.optoria-course{position:absolute;right:8px;top:118px;bottom:40px;width:min(340px,calc(100% - 16px));overflow:auto;z-index:18;background:#FBF4EC;color:#2E2A28;border:1px solid #b9a99a;border-radius:12px;padding:16px;box-sizing:border-box;font:16px/1.45 system-ui,sans-serif}
.course-head{display:flex;align-items:center;justify-content:space-between;gap:8px}
label,textarea,select{display:block;width:100%;margin:8px 0}textarea,select{border:1px solid #9c8b7e;border-radius:8px;background:#fff;color:#2E2A28;padding:8px;font:inherit}button{min-height:44px;border:1px solid #9c8b7e;border-radius:8px;background:#FBF4EC;color:#2E2A28;padding:8px;margin:4px 4px 4px 0}button:disabled{opacity:.55}button:focus-visible,textarea:focus-visible,select:focus-visible{outline:3px solid #A0502C}button.course-primary{background:#F6B48F}.course-solution{border-left:3px solid #3F7350;padding-left:8px}h3,h4{margin-top:16px}small{display:block;margin-top:16px}
@media(max-width:600px){.optoria-course{top:auto;bottom:8px;max-height:55dvh}}
</style>
