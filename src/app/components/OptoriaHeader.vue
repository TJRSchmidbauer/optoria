<!-- Modified for Optoria by Tobias Schmidbauer, 2026. AI-assisted development. SPDX-License-Identifier: Apache-2.0. -->
<template>
  <header class="optoria-header">
    <span class="optoria-logo" aria-hidden="true">ts<span>.</span></span>
    <strong>Optoria <small class="optoria-preview">{{ english ? 'Preview' : 'Testversion' }}</small></strong>
    <details class="optoria-about"><summary>{{ english ? 'About' : 'Info' }}</summary><div><p>{{ english ? 'Independent educational adaptation of Ray Optics Simulation.' : 'Eigenständige Weiterentwicklung von Ray Optics Simulation für den Unterricht.' }}</p><p>Ray Optics Simulation authors and contributors · Tobias Schmidbauer · Apache-2.0</p><p>DOI: 10.5281/zenodo.6386611</p><a href="../LICENSE" target="_blank" rel="noopener">{{ english ? 'License' : 'Lizenztext' }}</a></div></details>
    <div class="optoria-actions"><button @click="glossary=!glossary;teacher=false;course=false;localTask=false" :aria-expanded="glossary"><OptoriaIcon name="glossary"/><span>{{english?"Glossary":"Lexikon"}}</span></button><button @click="localTask=!localTask;teacher=false;course=false;glossary=false" :aria-expanded="localTask"><OptoriaIcon name="file"/><span>{{english?"Task file":"Aufgabendatei"}}</span></button>
      <button @click="teacher=!teacher;course=false;localTask=false;glossary=false" :aria-expanded="teacher"><OptoriaIcon name="teacher"/><span>{{english?"Teacher":"Lehrermodus"}}</span></button>
      <button type="button" :aria-expanded="course" @click="course = !course; teacher=false;localTask=false;glossary=false"><OptoriaIcon name="book"/><span>{{ english ? "Learn" : "Lernwerkstatt" }}</span></button>
      <button type="button" :aria-pressed="expert" @click="toggleExpert"><OptoriaIcon name="expert"/><span>{{ expert ? labels.expert : labels.student }}</span></button>
      <button type="button" :aria-pressed="present" @click="togglePresent"><OptoriaIcon name="present"/><span>{{ labels.presentation }}</span></button>
      <button type="button" @click="switchLanguage">{{ english ? 'DE' : 'EN' }}</button>
    </div>
  </header>
  <OptoriaCapsule v-if="!present && !course && !teacher && !localTask && !glossary" :en="english" />
  <OptoriaGlossary :open="glossary && !present" :en="english" @close="glossary=false"/>
  <OptoriaLocalTask :open="localTask && !present" :en="english" @close="localTask=false" />
  <OptoriaTeacher :open="teacher && !present" :en="english" @close="teacher=false" />
  <OptoriaCourse :open="course && !present" :language="english ? 'en' : 'de'" @close="course = false" />
</template>
<script>
import OptoriaGlossary from "./OptoriaGlossary.vue";
import OptoriaIcon from "./OptoriaIcon.vue";
import OptoriaCapsule from "./OptoriaCapsule.vue";
import OptoriaLocalTask from "./OptoriaLocalTask.vue";
import OptoriaTeacher from "./OptoriaTeacher.vue";
import OptoriaCourse from "./OptoriaCourse.vue";
export default {
  components: { OptoriaGlossary, OptoriaIcon, OptoriaCourse, OptoriaTeacher, OptoriaLocalTask, OptoriaCapsule },
  data() { return { expert: false, present: false, teacher:false, localTask:false, glossary:false, course: new URL(location.href).searchParams.has('task'), english: window.lang === 'en' } },
  computed: {
    labels() { return this.english ? {expert:'Expert mode',student:'Student mode',presentation:'Present'} : {expert:'Expertenmodus',student:'Schülermodus',presentation:'Präsentieren'} }
  },
  mounted() { document.documentElement.classList.add('optoria-student') },
  beforeUnmount() { document.documentElement.classList.remove('optoria-student','optoria-present') },
  methods: {
    toggleExpert() {
      this.expert = !this.expert;
      document.documentElement.classList.toggle('optoria-student', !this.expert);
    },
    togglePresent() {
      this.present = !this.present;
      document.documentElement.classList.toggle('optoria-present', this.present);
    },
    switchLanguage() {
      const url = new URL(location.href);
      const task=url.searchParams.get('task');
      url.search = this.english ? '?de' : '?en';
      if(task)url.searchParams.set('task',task);
      location.assign(url.href);
    }
  }
}
</script>
<style>
:root { --optoria-cream:#FBF4EC; --optoria-coal:#2E2A28; --optoria-apricot:#F6B48F; --optoria-brick:#E8836B; --optoria-link:#A0502C; }
.optoria-header { box-sizing:border-box; display:flex; align-items:center; gap:8px; min-height:56px; padding: 4px 8px; background:var(--optoria-cream); color:var(--optoria-coal); border-bottom:1px solid #d5c9be; z-index:20; flex-shrink:0; font-family:system-ui,sans-serif; }
.optoria-logo { width:32px;height:32px;display:grid;place-content:center; border-radius:7px; background:var(--optoria-apricot); font-size:17px;font-weight:600;white-space:nowrap; display:flex;align-items:center;justify-content:center; }
.optoria-logo span { color:var(--optoria-brick); }
.optoria-actions { margin-left:auto;display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end; }
.optoria-actions button { min-height:44px;min-width:44px;padding:4px 8px;border:1px solid #9c8b7e;border-radius:8px;background:var(--optoria-cream);color:var(--optoria-coal);font-size:14px; }
.optoria-actions button[aria-pressed="true"] { background:var(--optoria-apricot); }
.optoria-actions button:focus-visible { outline:3px solid var(--optoria-link);outline-offset:2px; }
.optoria-present #toolbar,.optoria-present #toolbar-mobile-collapse { visibility:hidden; pointer-events:none; }
@media(prefers-color-scheme:dark) { .optoria-header,.optoria-actions button {background:var(--optoria-coal);color:var(--optoria-cream)} .optoria-actions button[aria-pressed="true"] {background:var(--optoria-apricot);color:var(--optoria-coal)} }
@media(max-width:440px) { .optoria-header {flex-wrap:wrap;} .optoria-actions {gap:4px;} .optoria-actions button {font-size:12px;} }
.optoria-about { position:relative;font-size:14px; }
.optoria-about summary { cursor:pointer;min-height:44px;display:flex;align-items:center;padding:0 8px; }
.optoria-about > div { position:absolute;top:100%;left:0;width:min(300px,80vw);padding:16px;background:var(--optoria-cream);color:var(--optoria-coal);border:1px solid #9c8b7e;border-radius:8px;z-index:50; }
.optoria-about a { color:var(--optoria-link); }
#toolbar,#toolbar-mobile { background:var(--optoria-cream) !important; color:var(--optoria-coal); }
#toolbar .btn-primary,#toolbar-mobile .btn-primary { background:var(--optoria-cream);color:var(--optoria-coal);border-color:#b9a99a;box-shadow:none; }
#toolbar .btn-primary.selected,#toolbar-mobile .btn-primary.selected,#toolbar .btn-check:checked + .btn,#toolbar-mobile .btn-check:checked + .btn { background:var(--optoria-apricot);color:var(--optoria-coal); }
#toolbar .btn:focus-visible,#toolbar-mobile .btn:focus-visible {outline:3px solid var(--optoria-link);outline-offset:-3px;}
@media(pointer:coarse) { #toolbar .btn,#toolbar-mobile .btn { min-height:44px;min-width:44px; } }
.optoria-preview {font-size:11px;font-weight:400;border:1px solid currentColor;border-radius:4px;padding:2px 4px;}

:root{--optoria-surface:#FBF4EC;--optoria-text:#2E2A28;--optoria-border:#d5c9be}
.optoria-header{padding:4px 12px;gap:8px;min-height:56px}
.optoria-actions button{border-color:transparent;background:transparent}
.optoria-actions button[aria-expanded=true]{background:#F6B48F;color:#2E2A28}
.optoria-actions button:hover{border-color:var(--optoria-border)}
.optoria-course,.teacher,.local-task{background:var(--optoria-surface)!important;color:var(--optoria-text)!important;border-color:var(--optoria-border)!important}
@media(prefers-color-scheme:dark){:root{--optoria-surface:#2E2A28;--optoria-text:#FBF4EC;--optoria-border:#655b56}}
@media(max-width:760px){.optoria-actions{gap:2px}.optoria-actions button{padding:4px 6px;font-size:12px}.optoria-preview{display:none}}
.optoria-student .optoria-expert-module{display:none!important}
.optoria-actions button{display:inline-flex;align-items:center;justify-content:center;gap:6px}.optoria-actions svg{flex-shrink:0;width:20px;height:20px}@media(max-width:600px){.optoria-actions button span{font-size:11px}.optoria-actions{justify-content:flex-start;margin-left:0}.optoria-header{flex-wrap:wrap}}
</style>
