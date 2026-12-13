/* SPDX-License-Identifier: Apache-2.0. Optoria regression tests. */
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {parseNumber,checkNumber} from '../src/app/optoria/numeric.mjs';
import {measurementsCSV} from '../src/app/optoria/measurements.mjs';
import fs from 'node:fs';
test('decimal input and scientific notation',()=>{for(const [s,n] of [['1,25',1.25],['1.25',1.25],['−2',-2],['+4',4],['1e-3',0.001],[' ,5 ',0.5]])assert.equal(parseNumber(s),n);});
test('reject invalid and nonfinite numbers',()=>{for(const s of ['',' ','NaN','Infinity','1e999','3 cm','1,2.3','0x10','=2+2','1 000'])assert.equal(parseNumber(s),null);});
test('absolute tolerance including boundaries',()=>{const spec={value:30,tolerance:0.2};assert.equal(checkNumber('30,2',spec),'correct');assert.equal(checkNumber('29.8',spec),'correct');assert.equal(checkNumber('30.21',spec),'retry');assert.equal(checkNumber('',spec),'invalid');});
test('CSV locale, escaping, invalid values and empty rows',()=>{assert.equal(measurementsCSV([['1.5','2,5'],['',''],['=1+1','-3']],['x','y'],'de'),'\uFEFF"x";"y"\r\n"1,5";"2,5"\r\n"";"-3"\r\n');assert.equal(measurementsCSV([['1,5','2.5']],['x','y'],'en'),'\uFEFF"x","y"\r\n"1.5","2.5"\r\n');assert.ok(measurementsCSV([],['=evil','a"b']).includes('"\'=evil";"a""b"'));});
test('task schema, uniqueness, gallery availability and translations',()=>{const src=fs.readFileSync(new URL('../src/app/optoria/tasks.js',import.meta.url),'utf8');const tasks=JSON.parse(src.slice(src.indexOf('['),src.lastIndexOf(']')+1));const gallery=JSON.parse(fs.readFileSync(new URL('../data/galleryList.json',import.meta.url),'utf8'));const ids=new Set([...gallery.flatMap(g=>g.content.map(i=>i.id)),...fs.readdirSync(new URL('./scenes/',import.meta.url)).filter(f=>f.endsWith('.json')).map(f=>f.slice(0,-5))]);assert.equal(new Set(tasks.map(x=>x.id)).size,tasks.length);assert.equal(new Set(tasks.map(x=>x.curriculum.unit+':'+x.curriculum.order)).size,tasks.length);for(const t of tasks){assert.ok(ids.has(t.scene),t.scene);assert.ok([1,2,3].includes(t.level),t.id);const units={nt5:5,nt7:7,ph8:8,ph12bio:12,extra:null};assert.ok(t.curriculum.unit in units,t.id);assert.equal(t.curriculum.grade,units[t.curriculum.unit],t.id);assert.ok(Number.isInteger(t.curriculum.order)&&t.curriculum.order>0,t.id);assert.ok(typeof t.curriculum.expectation==='string'&&t.curriculum.expectation.trim(),t.id);assert.ok(['core','support','extension','beyond'].includes(t.curriculum.scope),t.id);assert.equal(t.curriculum.scope==='beyond',t.curriculum.unit==='extra',t.id);for(const l of ['de','en'])for(const k of ['title','prediction','activity','hint','solution'])assert.ok(typeof t[l][k]==='string'&&t[l][k].trim(),t.id+':'+l+':'+k);if(t.numeric){assert.ok(Number.isFinite(t.numeric.value));assert.ok(Number.isFinite(t.numeric.tolerance)&&t.numeric.tolerance>=0);assert.equal(checkNumber(String(t.numeric.value),t.numeric),'correct');}}});
test('puzzle goals name sensors that exist in both scene languages',async()=>{const {evaluateGoals}=await import('../src/app/optoria/puzzle.js');const src=fs.readFileSync(new URL('../src/app/optoria/tasks.js',import.meta.url),'utf8');const tasks=JSON.parse(src.slice(src.indexOf('['),src.lastIndexOf(']')+1)).filter(t=>t.puzzle);assert.ok(tasks.length>=10);const names=o=>[...(o.type==='Detector'&&o.name?[o.name]:[]),...(o.objs||[]).flatMap(names)];for(const t of tasks){assert.ok(Array.isArray(t.puzzle.goals),t.id);assert.ok(t.puzzle.goals.length||t.numeric,t.id);for(const dir of ['./scenes/','./scenes/de/']){const scene=JSON.parse(fs.readFileSync(new URL(dir+t.scene+'.json',import.meta.url),'utf8'));const have=new Set([...scene.objs.flatMap(names),...Object.values(scene.modules||{}).flatMap(m=>m.objs.flatMap(names))]);for(const g of t.puzzle.goals){assert.ok(['lit','dark','ratio'].includes(g.want),t.id);assert.ok(have.has(g.sensor),t.id+':'+g.sensor);if(g.want==='ratio')assert.ok(have.has(g.ref)&&g.min>0&&g.min<=1,t.id);assert.ok(g.label.de&&g.label.en,t.id);}}}assert.equal(evaluateGoals([{sensor:'a',want:'lit'},{sensor:'b',want:'dark'},{sensor:'c',want:'ratio',ref:'d',min:0.8}],{a:1,b:0,c:0.9,d:1}).solved,true);assert.equal(evaluateGoals([{sensor:'a',want:'lit'}],{}).solved,false);assert.equal(evaluateGoals([{sensor:'c',want:'ratio',ref:'d',min:0.8}],{c:0.5,d:1}).solved,false);});
test('numeric feedback says which way a wrong value is off and mentions the unit only for powers of ten',async()=>{const {diagnoseNumber}=await import('../src/app/optoria/numeric.mjs');const spec={value:30,tolerance:0.2,unit:'°'};const d=(x)=>diagnoseNumber(x,spec);assert.deepEqual(d('30,1'),{status:'correct',hint:''});assert.equal(d('45').hint,'high');assert.equal(d('12').hint,'low');assert.deepEqual(d('300'),{status:'retry',hint:'magnitude',k:1});assert.deepEqual(d('0,3'),{status:'retry',hint:'magnitude',k:-2});assert.equal(d('-30').hint,'sign');assert.equal(d('30,5').hint,'close');assert.equal(d('30 °').hint,'unit');assert.equal(d('30 °').status,'invalid');assert.equal(d('abc').hint,'');assert.equal(diagnoseNumber('5',{value:0,tolerance:0.1}).hint,'high');});
test('task import names the problem: answer key, answers file, saved scene, unknown object, broken JSON',async()=>{const {parseTaskFile,describeImportError,TaskImportError}=await import('../src/app/optoria/task-import.mjs');const task={format:'optoria-task',version:1,title:'T',prediction:'',activity:'A',hint:'',scene:{version:5,objs:[{type:'Mirror',p1:{x:0,y:0},p2:{x:1,y:1}}]}};const code=(x)=>{try{parseTaskFile(typeof x==='string'?x:JSON.stringify(x));return 'ok'}catch(e){assert.ok(e instanceof TaskImportError);return e.code}};assert.equal(code(task),'ok');assert.equal(code({...task,format:'optoria-teacher-key',solution:'x'}),'key');assert.equal(code({format:'optoria-answers',version:1,answers:[]}),'answers');assert.equal(code({version:5,objs:[]}),'scene');assert.equal(code({format:'x'}),'format');assert.equal(code('not json'),'notjson');assert.equal(code('[1]'),'notobject');assert.equal(code({...task,version:2}),'version');assert.equal(code({...task,title:'  '}),'missing');assert.equal(code({...task,scene:{objs:[{type:'ModuleObj'}]}}),'objtype');assert.equal(code({...task,scene:{objs:[],modules:{a:{}}}}),'modules');const msgs=['key','answers','scene','format','notjson','notobject','version','missing','objtype','modules','size'].map(c=>describeImportError(new TaskImportError(c,'x'),'de'));assert.equal(new Set(msgs).size,msgs.length);assert.match(describeImportError(new TaskImportError('key'),'de'),/Lösungsdatei/);assert.match(describeImportError(new TaskImportError('key'),'en'),/answer key/);assert.match(describeImportError(new TaskImportError('objtype','ModuleObj'),'de'),/ModuleObj/);});
test('puzzle lock: only the freed properties change, labels follow, delete/duplicate/rotate/tools are undone',async()=>{
  const {createPuzzleGuard,constrainObject,closeJson}=await import('../src/app/optoria/puzzle.js');
  const src=fs.readFileSync(new URL('../src/app/optoria/tasks.js',import.meta.url),'utf8');
  const tasks=JSON.parse(src.slice(src.indexOf('['),src.lastIndexOf(']')+1)).filter(t=>t.puzzle);
  assert.equal(tasks.length,15);
  const clone=o=>JSON.parse(JSON.stringify(o));
  const mk=(j)=>({json:clone(j),serialize(){return clone(this.json)}});
  const first=o=>o.p1||(o.points&&o.points[0])||(o.path&&o.path[0])||o;
  for(const t of tasks){
    assert.ok(t.puzzle.free.length>0&&t.puzzle.note.de&&t.puzzle.note.en,t.id);
    for(const dir of ['./scenes/','./scenes/de/']){
      const scene=JSON.parse(fs.readFileSync(new URL(dir+t.scene+'.json',import.meta.url),'utf8'));
      const host={scene:{objs:scene.objs.map(mk),modules:clone(scene.modules||{})},editor:{addingObjType:'',isConstructing:false,selectObj(){}},rebuild:mk};
      const g=createPuzzleGuard(host,t.puzzle.free);
      const base=scene.objs;
      const freeIdx=new Map(t.puzzle.free.map(r=>[base.findIndex(o=>o.name===r.name),r]));
      for(const [i,r] of freeIdx){assert.ok(i>=0,t.id+':'+r.name);for(const l of r.labels||[])assert.equal(base[l].type,'TextLabel',t.id+' label '+l);}
      assert.equal(g.enforce(),false,t.id+' start state is allowed');
      // 1. a locked part cannot move
      base.forEach((o,i)=>{if(freeIdx.has(i)||[...freeIdx.values()].some(r=>(r.labels||[]).includes(i)))return;const p=first(host.scene.objs[i].json);if(typeof p.x!=='number')return;p.x+=9;assert.equal(g.enforce(),true,t.id+' locked '+i);assert.ok(closeJson(host.scene.objs[i].serialize(),base[i]),t.id+' locked '+i+' restored');});
      // 2. delete and duplicate are undone
      const free0=[...freeIdx.keys()][0];
      const removed=host.scene.objs.splice(free0,1);assert.equal(g.enforce(),true);assert.equal(host.scene.objs.length,base.length);assert.ok(closeJson(host.scene.objs[free0].serialize(),base[free0]),t.id+' delete');
      host.scene.objs.push(mk(base[free0]));assert.equal(g.enforce(),true);assert.equal(host.scene.objs.length,base.length,t.id+' duplicate');
      // 3. tools: adding mode is reset
      host.editor.addingObjType='Mirror';host.editor.isConstructing=true;g.enforce();assert.equal(host.editor.addingObjType,'');assert.equal(host.editor.isConstructing,false);
      // 4. a property field edit on a free part is undone, a move along an allowed axis is kept, labels follow
      for(const [i,r] of freeIdx){
        const o=host.scene.objs[i];o.json.name=base[i].name;
        if(r.mode!=='geom'&&r.mode!=='geomY'&&r.mode!=='p2'&&r.mode!=='rigid'){
          const dx=r.mode==='y'?0:20,dy=r.mode==='x'?0:15;
          const bound=r.bounds;if(bound)continue;
          o.json=clone(base[i]);const pts=[o.json.p1,o.json.p2,...(o.json.points||[]),...(o.json.path||[])].filter(Boolean);for(const p of pts){p.x+=dx;p.y+=dy+(r.mode==='x'?31:0);}
          g.enforce();const now=host.scene.objs[i].serialize();const p0=first(now),b0=first(base[i]);
          assert.ok(Math.abs(p0.x-b0.x-dx)<1e-6,t.id+' x '+r.name);assert.ok(Math.abs(p0.y-b0.y-dy)<1e-6,t.id+' y '+r.name);
          for(const l of r.labels||[]){const lab=host.scene.objs[l].serialize();assert.ok(Math.abs(lab.x-base[l].x-dx)<1e-6&&Math.abs(lab.y-base[l].y-dy)<1e-6,t.id+' label '+l);}
        }
        // rotating or resizing a part that may only move is undone
        if(['x','y','xy'].includes(r.mode)&&!r.bounds){const j=clone(base[i]);const pts=[j.p1,j.p2].filter(Boolean);if(pts.length===2){pts[1].x+=40;pts[1].y+=40;}
          if(j.focalLength!==undefined)j.focalLength*=2;if(j.points)j.points[0].x+=0;host.scene.objs[i].json=j;g.enforce();const back=host.scene.objs[i].serialize();assert.ok(closeJson(back.focalLength,base[i].focalLength),t.id+' focal length fixed');if(pts.length===2)assert.ok(Math.abs((back.p2.x-back.p1.x)-(base[i].p2.x-base[i].p1.x))<1e-6,t.id+' length fixed');}
      }
    }
  }
  // mode details
  const lens={type:'IdealLens',name:'l',p1:{x:100,y:0},p2:{x:100,y:100},focalLength:50,locked:'unlocked'};
  const moved=constrainObject(lens,{...lens,p1:{x:130,y:20},p2:{x:130,y:120}},{mode:'x'});assert.equal(moved.p1.x,130);assert.equal(moved.p1.y,0);
  assert.equal(constrainObject(lens,{...lens,focalLength:80},{mode:'x'}).focalLength,50);
  const prism={type:'Glass',path:[{x:0,y:0,arc:false},{x:10,y:0,arc:false},{x:0,y:10,arc:false}],refIndex:1.5};const turned=clone(prism);turned.path=[{x:0,y:0,arc:false},{x:0,y:10,arc:false},{x:-10,y:0,arc:false}];assert.equal(constrainObject(prism,turned,{mode:'rigid'}),turned);const stretched=clone(prism);stretched.path[1].x=40;assert.ok(closeJson(constrainObject(prism,stretched,{mode:'rigid'},prism),prism));
  const ray={type:'SingleRay',p1:{x:0,y:0},p2:{x:10,y:0},wavelength:650};assert.equal(constrainObject(ray,{...ray,p1:{x:5,y:5},p2:{x:5,y:20}},{mode:'p2'}).p1.x,0);
  const hider={type:'ModuleObj',module:'h',points:[{x:500,y:300}]};assert.equal(constrainObject(hider,{...hider,points:[{x:5000,y:300}]},{mode:'xy',bounds:{x:[115,1085],y:[115,625]}}).points[0].x,1085);
});
test('undo base: resetting the history makes the loaded scene the base and clears redo',async()=>{const {resetUndoBase}=await import('../src/app/optoria/puzzle.js');const ed={scene:{toJSON:()=>'{"objs":[1]}'},undoData:['{}','{"a":1}','{"b":1}'],undoIndex:1,undoLBound:0,undoUBound:2,lastActionJson:'x',lastActionTime:5};resetUndoBase(ed);assert.deepEqual(ed.undoData,['{"objs":[1]}']);assert.equal(ed.undoIndex,ed.undoLBound);assert.equal(ed.undoIndex,ed.undoUBound);assert.equal(ed.lastActionTime,0);});
test('autosave: serialization carries format and version, parse rejects foreign or newer data',async()=>{
  const {serializeProject,parseProject,AUTOSAVE_VERSION,hasContent}=await import('../src/app/optoria/autosave.js');
  const scene={version:5,objs:[{type:'Mirror',p1:{x:0,y:0},p2:{x:1,y:1}}]};
  const txt=serializeProject({workspace:'studio',active:1,tabs:[{title:'A',scene},{title:'B'.repeat(300),scene:null}]},1234);
  const raw=JSON.parse(txt);
  assert.equal(raw.format,'optoria-autosave');assert.equal(raw.version,AUTOSAVE_VERSION);assert.equal(raw.savedAt,1234);
  const p=parseProject(txt);
  assert.equal(p.active,1);assert.equal(p.tabs.length,2);assert.equal(p.tabs[1].title.length,100);assert.deepEqual(p.tabs[0].scene,scene);assert.deepEqual(p.tabs[1].scene,{version:5,objs:[]});
  assert.equal(hasContent(p),true);assert.equal(hasContent({tabs:[{scene:{objs:[]}}]}),false);
  for(const bad of ['',null,'x','{}',JSON.stringify({...raw,version:2}),JSON.stringify({...raw,format:'x'}),JSON.stringify({...raw,active:5}),JSON.stringify({...raw,tabs:[]}),JSON.stringify({...raw,tabs:[{title:'t',scene:{version:4,objs:[]}}]}),JSON.stringify({...raw,tabs:[{title:'t',scene:{version:5,objs:[],backgroundImage:'data:x'}}]})])assert.equal(parseProject(bad),null);
  assert.equal(serializeProject({workspace:'lab',active:9,tabs:[{title:'t',scene}]}).includes('"active":0'),true);
});
test('autosave: nothing is written without consent; refusal stays in the session only; delete removes everything',async()=>{
  const {createStore,CONSENT_KEY,DATA_PREFIX}=await import('../src/app/optoria/autosave.js');
  const mem=()=>{const m=new Map();return {getItem:k=>m.has(k)?m.get(k):null,setItem:(k,v)=>m.set(k,String(v)),removeItem:k=>m.delete(k),key:i=>[...m.keys()][i]??null,get length(){return m.size}}};
  const local=mem(),session=mem(),store=createStore(local,session);
  const project={workspace:'lab',active:0,tabs:[{title:'x',scene:{version:5,objs:[{type:'Mirror'}]}}]};
  assert.equal(store.consent(),'unset');
  assert.equal(store.save(project),'no-consent');assert.equal(local.length,0);assert.equal(store.load('lab'),null);
  store.setConsent(false);assert.equal(store.consent(),'off');assert.equal(local.length,0);assert.equal(store.save(project),'no-consent');assert.equal(local.length,0);
  store.setConsent(true);assert.equal(store.consent(),'on');assert.equal(local.getItem(CONSENT_KEY),'on');
  assert.equal(store.save(project),'saved');assert.equal(store.save({...project,workspace:'studio'}),'saved');
  assert.equal(store.load('lab').tabs[0].title,'x');assert.ok(local.getItem(DATA_PREFIX+'studio'));
  local.setItem('other','keep');store.clear();
  assert.equal(local.length,1);assert.equal(local.getItem('other'),'keep');assert.equal(store.consent(),'unset');assert.equal(store.load('lab'),null);
  store.setConsent(true);store.save(project);store.setConsent(false);assert.equal(store.has('lab'),false);assert.equal(local.length,1);
  const s2=createStore(Object.assign(mem(),{setItem(k,v){if(k===CONSENT_KEY)this._c=v;else throw new Error('quota')},getItem(k){return k===CONSENT_KEY?this._c??null:null}}),mem());
  s2.setConsent(true);assert.equal(s2.save(project),'failed');
});
test('studio start sheet opens only for an empty, fresh session',async()=>{
  const {createStore,shouldOpenStarterSheet,markStarted}=await import('../src/app/optoria/autosave.js');
  const mem=()=>{const m=new Map();return {getItem:k=>m.has(k)?m.get(k):null,setItem:(k,v)=>m.set(k,String(v)),removeItem:k=>m.delete(k),key:i=>[...m.keys()][i]??null,get length(){return m.size}}};
  const local=mem(),session=mem(),store=createStore(local,session);
  assert.equal(shouldOpenStarterSheet(session,store),true);
  markStarted(session);assert.equal(shouldOpenStarterSheet(session,store),false);
  const s2=mem();store.setConsent(true);store.save({workspace:'studio',active:0,tabs:[{title:'a',scene:{version:5,objs:[]}}]});
  assert.equal(shouldOpenStarterSheet(s2,store),false);
});
test('puzzle lock: the export frame (CropBox) is allowed in a puzzle, everything else stays locked',async()=>{
  const {createPuzzleGuard,closeJson}=await import('../src/app/optoria/puzzle.js');
  const src=fs.readFileSync(new URL('../src/app/optoria/tasks.js',import.meta.url),'utf8');
  const tasks=JSON.parse(src.slice(src.indexOf('['),src.lastIndexOf(']')+1)).filter(t=>t.puzzle);
  assert.equal(tasks.length,15);
  const clone=o=>JSON.parse(JSON.stringify(o));
  const mk=(j)=>({json:clone(j),serialize(){return clone(this.json)}});
  const crop={type:'CropBox',p1:{x:0,y:0},p2:{x:9,y:0},p3:{x:0,y:9},p4:{x:9,y:9}};
  for(const t of tasks){
    const scene=JSON.parse(fs.readFileSync(new URL('./scenes/'+t.scene+'.json',import.meta.url),'utf8'));
    const host={scene:{objs:scene.objs.map(mk),modules:clone(scene.modules||{})},editor:{addingObjType:'',isConstructing:false,selectObj(){}},rebuild:mk};
    const g=createPuzzleGuard(host,t.puzzle.free);
    const n=scene.objs.length;
    // the frame appears (export dialog opens): nothing is repaired, the frame stays
    const frame=mk(crop);host.scene.objs.push(frame);
    assert.equal(g.enforce(),false,t.id+' crop alone is no violation');
    assert.equal(host.scene.objs.length,n+1,t.id);assert.ok(host.scene.objs.includes(frame),t.id+' frame kept');
    // the frame is dragged: still fine
    frame.json.p1.x=3;assert.equal(g.enforce(),false,t.id);assert.equal(frame.json.p1.x,3);
    // a locked part moves while the frame is open: repaired, the frame stays
    const lockedIdx=scene.objs.findIndex((o,i)=>!t.puzzle.free.some(r=>r.name===o.name)&&!t.puzzle.free.some(r=>(r.labels||[]).includes(i))&&o.p1&&typeof o.p1.x==='number');
    if(lockedIdx>=0){host.scene.objs[lockedIdx].json.p1.x+=11;assert.equal(g.enforce(),true,t.id);assert.ok(closeJson(host.scene.objs[lockedIdx].serialize(),scene.objs[lockedIdx]),t.id);assert.ok(host.scene.objs.includes(frame),t.id+' frame survives repair');}
    // a part is deleted while the frame is open: put back, the frame stays
    const gone=host.scene.objs.splice(0,1);assert.equal(g.enforce(),true,t.id);assert.equal(host.scene.objs.length,n+1,t.id);assert.ok(host.scene.objs.includes(frame),t.id);
    assert.equal(host.scene.objs.filter(o=>o.serialize().type!=='CropBox').length,n,t.id);
    // the frame is removed again: fine too
    host.scene.objs.splice(host.scene.objs.indexOf(frame),1);assert.equal(g.enforce(),false,t.id);
  }
});
test('export look is kept per experiment tab and in project files; old files without it stay valid',async()=>{
  const {sanitizeLook,PROFILES}=await import('../src/app/optoria/export-profiles.mjs');
  const {serializeProject,parseProject}=await import('../src/app/optoria/autosave.js');
  for(const p of PROFILES)assert.equal(sanitizeLook(p.id),p.id);
  for(const bad of [undefined,null,'',7,'Beamer','__proto__',{},'screen '])assert.equal(sanitizeLook(bad),'');
  const scene={version:5,objs:[]};
  const text=serializeProject({workspace:'studio',active:1,tabs:[{title:'a',scene,look:'beamer'},{title:'b',scene},{title:'c',scene,look:'evil'}]},1);
  const raw=JSON.parse(text);assert.equal(raw.version,1,'format version unchanged');assert.equal(raw.tabs[0].look,'beamer');assert.ok(!('look' in raw.tabs[1]));assert.ok(!('look' in raw.tabs[2]));
  const back=parseProject(text);assert.deepEqual(back.tabs.map(t=>t.look),['beamer','','']);
  // a file written before the look existed
  const old=JSON.stringify({format:'optoria-autosave',version:1,workspace:'studio',savedAt:1,active:0,tabs:[{title:'x',scene}]});
  assert.deepEqual(parseProject(old).tabs.map(t=>t.look),['']);
});
test('presentation look: live scene changes, toJSON stays untouched, end restores everything',async()=>{
  const {createPresentLook}=await import('../src/app/optoria/present-look.mjs');
  class Scene{constructor(){this.scale=1.5;this.origin={x:10,y:20};this.lengthScale=1;this.theme={background:{color:{r:0,g:0,b:0}},ray:{color:{r:1,g:0.2,b:0.1},width:1},grid:{color:{r:0.3,g:0.3,b:0.3},width:1}};this.objs=[{constructor:{type:'TextLabel'},fontSize:14}]}
    toJSON(){return JSON.stringify({scale:this.scale,origin:this.origin,lengthScale:this.lengthScale,theme:this.theme,fs:this.objs[0].fontSize})}
    setScaleWithCenter(v,cx,cy){const d=v-this.scale;this.origin.x*=v/this.scale;this.origin.y*=v/this.scale;this.origin.x-=cx*d;this.origin.y-=cy*d;this.scale=v}}
  const scene=new Scene();let draws=0;
  const app={scene,simulator:{updateSimulation(){draws++}},editor:{canvas:{clientWidth:800,clientHeight:600},setScaleWithCenter(v,x,y){scene.setScaleWithCenter(v,x,y)},emit(){}}};
  const before=scene.toJSON();
  const ctl=createPresentLook(app);
  ctl.set('beamer',1.5);
  assert.notEqual(JSON.stringify(scene.theme.background),'{"color":{"r":0,"g":0,"b":0}}','live theme is bright');
  assert.ok(scene.objs[0].fontSize>=24,'labels at least 24');
  assert.ok(scene.lengthScale>1,'rays thicker');
  assert.equal(scene.toJSON(),before,'data stays the original while the look is on');
  assert.ok(scene.lengthScale>1,'look is still on after toJSON');
  ctl.set('bw');ctl.set('dark',1);
  assert.equal(scene.lengthScale,1);assert.equal(scene.objs[0].fontSize,14);
  ctl.set('beamer',1);ctl.zoom(1.25);assert.ok(scene.scale>1.5);
  ctl.end();
  assert.equal(scene.toJSON(),before,'exactly as before the presentation');
  assert.ok(draws>0);assert.ok(!Object.prototype.hasOwnProperty.call(scene,'toJSON'),'hook removed');
});
test('presentation look: labels grow only while drawing (at least 24 px on screen), the objects keep their size',async()=>{
  const {createPresentLook}=await import('../src/app/optoria/present-look.mjs');
  class Label{constructor(){this.fontSize=16}draw(){Label.drawn.push(this.fontSize)}}
  Label.type='TextLabel';Label.drawn=[];
  const label=new Label();
  const scene={scale:0.5,origin:{x:0,y:0},lengthScale:1,theme:{background:{color:{r:0,g:0,b:0}}},objs:[label],toJSON(){return JSON.stringify({fs:label.fontSize,ls:this.lengthScale})}};
  const app={scene,simulator:{updateSimulation(){}}};
  const before=scene.toJSON(),origDraw=Label.prototype.draw;
  const ctl=createPresentLook(app,Label);
  ctl.set('beamer',1);label.draw();assert.ok(Label.drawn.at(-1)*scene.scale>=24-1e-9,'24 px on screen at scale 0.5');assert.equal(label.fontSize,16);
  ctl.set('beamer',1.5);label.draw();assert.ok(Label.drawn.at(-1)*scene.scale>=36-1e-9);
  ctl.set('dark',1);label.draw();assert.equal(Label.drawn.at(-1),16,'dark and normal: untouched');
  ctl.set('bw',1);ctl.end();label.draw();assert.equal(Label.drawn.at(-1),16);assert.equal(Label.prototype.draw,origDraw,'draw restored');assert.equal(scene.toJSON(),before);
});
test('construction scenes: repeated module objects differ per copy, so the scene check "two identical optical elements" stays quiet',()=>{
  // Scene.validateDelayed compares serialised optical objects; copies made by `for` must therefore carry the loop variable.
  let n=0;
  for(const dir of ['./scenes/','./scenes/de/'])for(const f of fs.readdirSync(new URL(dir,import.meta.url)).filter(f=>f.startsWith('construction-')&&f.endsWith('.json'))){
    const scene=JSON.parse(fs.readFileSync(new URL(dir+f,import.meta.url),'utf8'));
    for(const [name,m] of Object.entries(scene.modules||{}))for(const o of m.objs){
      if(!o.for)continue;n++;
      const v=o.for.split('=')[0].trim();const {for:_,...rest}=o;
      assert.match(JSON.stringify(rest),new RegExp('\\b'+v+'\\b'),f+':'+name+':'+o.type+' copies would be identical');
    }
  }
  assert.ok(n>=20);
});
