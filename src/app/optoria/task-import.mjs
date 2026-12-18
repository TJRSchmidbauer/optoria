/* SPDX-License-Identifier: Apache-2.0. Optoria local task format. Errors carry a code (and a detail) so the interface can say what is wrong. */
export class TaskImportError extends Error {
 constructor(code,detail=''){super(code+(detail?': '+detail:''));this.name='TaskImportError';this.code=code;this.detail=detail}
}
export const MAX_TASK_BYTES = 2 * 1024 * 1024;
const SAFE_TYPES=new Set(['SingleRay','Beam','PointSource','AngleSource','Mirror','ArcMirror','PlaneGlass','CircleGlass','Glass','IdealLens','SphericalLens','Blocker','CircleBlocker','Aperture','Ruler','Protractor','Detector','TextLabel','LineArrow','Handle','CropBox']);
/** Read the text of a chosen file as a task: parse, then validate. Throws TaskImportError. */
export function parseTaskFile(text){
 if(new TextEncoder().encode(text).length > MAX_TASK_BYTES)throw new TaskImportError('size');
 let data;
 try{data=JSON.parse(text)}catch{throw new TaskImportError('notjson')}
 return validateTask(data);
}
export function serializeStudentTask(fields) {
 const text = JSON.stringify({format:'optoria-task',version:1,title:fields.title,prediction:fields.prediction,activity:fields.activity,hint:fields.hint,scene:fields.scene},null,2);
 parseTaskFile(text);
 return text;
}
export function validateTask(data) {
 if(!data||typeof data!=='object'||Array.isArray(data))throw new TaskImportError('notobject');
 if(data.format==='optoria-teacher-key')throw new TaskImportError('key');
 if(data.format==='optoria-answers'||data.format==='optoria-local-answer')throw new TaskImportError('answers');
 if(data.format!=='optoria-task'){
  if(Array.isArray(data.objs)||(data.version&&data.objs))throw new TaskImportError('scene');
  throw new TaskImportError('format');
 }
 if(data.version!==1)throw new TaskImportError('version',String(data.version));
 for(const k of ['title','prediction','activity','hint']){
  if(typeof data[k]!=='string')throw new TaskImportError('text',k);
  if(data[k].length>20000)throw new TaskImportError('textlong',k);
 }
 if(!data.title.trim())throw new TaskImportError('missing','title');
 if(!data.activity.trim())throw new TaskImportError('missing','activity');
 const scene=data.scene;
 if(!scene||!Array.isArray(scene.objs))throw new TaskImportError('noscene');
 if(scene.objs.length>1000)throw new TaskImportError('toomany');
 const bad=scene.objs.findIndex(o=>!o||!SAFE_TYPES.has(o.type));
 if(bad>=0){const ty=scene.objs[bad]&&scene.objs[bad].type;throw new TaskImportError('objtype',typeof ty==='string'?ty.slice(0,40):'')}
 if(scene.modules&&Object.keys(scene.modules).length)throw new TaskImportError('modules');
 function inspect(v,depth=0){if(depth>32)throw new TaskImportError('nesting');if(typeof v==='number'&&!Number.isFinite(v))throw new TaskImportError('number');if(v&&typeof v==='object')for(const [k,val] of Object.entries(v)){if(['__proto__','constructor','prototype','backgroundImage','backgroundImageUrl'].includes(k)&&val)throw new TaskImportError('property',k);inspect(val,depth+1)}}
 inspect(scene);
 return {title:data.title,prediction:data.prediction,activity:data.activity,hint:data.hint,scene:JSON.parse(JSON.stringify(scene))};
}
/** Message for a failed import in the language of the interface. The answer key and answer files get their own explanation. */
export function describeImportError(err,lang='de'){
 const de=lang!=='en',code=err&&err.code,d=err&&err.detail;
 const m={
  size:de?'Die Datei ist größer als 2 MB. Aufgabendateien sind klein. Prüfe, ob du die richtige Datei gewählt hast.':'The file is larger than 2 MB. Task files are small. Check that you picked the right file.',
  notjson:de?'Die Datei lässt sich nicht lesen. Aufgaben sind JSON-Dateien (optoria-aufgabe.json). Bilder und Dokumente gehen hier nicht.':'The file cannot be read. Tasks are JSON files (optoria-aufgabe.json). Images and documents do not work here.',
  notobject:de?'Die Datei enthält keine Aufgabe. Wähle die Datei optoria-aufgabe.json, die deine Lehrkraft verteilt hat.':'The file does not contain a task. Pick the optoria-aufgabe.json file your teacher handed out.',
  key:de?'Das ist die Lösungsdatei. Sie ist für Lehrkräfte gedacht und lässt sich hier nicht als Aufgabe öffnen. Öffne stattdessen die Schüleraufgabe (optoria-aufgabe.json).':'This is the answer key. It is meant for teachers and cannot be opened as a task. Open the student task (optoria-aufgabe.json) instead.',
  answers:de?'Das ist eine Antwortdatei, keine Aufgabe. Sie dient nur zum Sichern deiner Antworten. Wähle die Aufgabendatei (optoria-aufgabe.json).':'This is an answers file, not a task. It only saves your answers. Pick the task file (optoria-aufgabe.json).',
  scene:de?'Das ist ein gespeicherter Aufbau, keine Aufgabe. Öffne ihn über Datei > Öffnen. Eine Aufgabe erstellen Lehrkräfte unter Aufgabe erstellen.':'This is a saved setup, not a task. Open it with File > Open. Teachers create tasks under Create task.',
  format:de?'Das Format der Datei ist unbekannt. Aufgabendateien erkennst du am Namen optoria-aufgabe.json.':'The file format is unknown. Task files are named optoria-aufgabe.json.',
  version:de?'Die Aufgabe stammt aus einer anderen Version von Optoria (Format '+d+'). Bitte deine Lehrkraft, sie neu zu speichern.':'The task comes from a different version of Optoria (format '+d+'). Ask your teacher to save it again.',
  text:de?'In der Aufgabe fehlt ein Text ('+d+'). Bitte deine Lehrkraft, die Datei neu zu speichern.':'The task is missing a text ('+d+'). Ask your teacher to save the file again.',
  textlong:de?'Ein Text in der Aufgabe ist zu lang ('+d+'). Mehr als 20 000 Zeichen sind nicht erlaubt.':'A text in the task is too long ('+d+'). More than 20,000 characters are not allowed.',
  missing:de?'Der Aufgabe fehlt '+(d==='title'?'der Titel':'der Arbeitsauftrag')+'. Bitte deine Lehrkraft, die Datei neu zu speichern.':'The task has no '+(d==='title'?'title':'instructions')+'. Ask your teacher to save the file again.',
  noscene:de?'In der Aufgabe fehlt der Versuchsaufbau. Lehrkräfte übernehmen ihn unter Aufgabe erstellen mit Aufbau übernehmen.':'The task has no experiment setup. Teachers add it under Create task with Capture setup.',
  toomany:de?'Der Aufbau hat mehr als 1000 Bauteile. Das ist für eine Aufgabe zu viel.':'The setup has more than 1000 objects. That is too many for a task.',
  objtype:de?'Der Aufbau enthält ein Bauteil, das in Aufgaben nicht erlaubt ist'+(d?' ('+d+')':'')+'. Erlaubt sind Lichtquellen, Spiegel, Linsen, Gläser, Blenden, Messgeräte und Beschriftungen.':'The setup contains an object that is not allowed in tasks'+(d?' ('+d+')':'')+'. Allowed are light sources, mirrors, lenses, glass, blockers, measuring tools and labels.',
  modules:de?'Der Aufbau nutzt eigene Module. Die sind in Aufgabendateien nicht erlaubt.':'The setup uses custom modules. Those are not allowed in task files.',
  nesting:de?'Der Aufbau ist zu stark verschachtelt.':'The setup is nested too deeply.',
  number:de?'Der Aufbau enthält eine ungültige Zahl.':'The setup contains an invalid number.',
  property:de?'Der Aufbau enthält eine nicht erlaubte Eigenschaft ('+d+'), zum Beispiel ein Hintergrundbild.':'The setup contains a property that is not allowed ('+d+'), for example a background image.',
 };
 return m[code]||(de?'Diese Datei ist keine gültige Optoria-Aufgabe. Wähle die Datei optoria-aufgabe.json.':'This file is not a valid Optoria task. Pick the optoria-aufgabe.json file.');
}
