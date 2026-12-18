/* SPDX-License-Identifier: Apache-2.0. Regression checks for school device workflows. */
import test from 'node:test';
import assert from 'node:assert/strict';
import {createStore, CONSENT_KEY, WORK_CONSENT_KEY} from '../src/app/optoria/autosave.js';
import {recordComplete} from '../src/app/optoria/task-completion.mjs';
import {serializeStudentTask, parseTaskFile, MAX_TASK_BYTES} from '../src/app/optoria/task-import.mjs';
const mem=()=>{const m=new Map();return {getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,String(v)),removeItem:k=>m.delete(k),key:i=>[...m.keys()][i]??null,get length(){return m.size}}};
test('work is in memory only until explicit consent; old project consent is not work consent',()=>{
 const local=mem(), session=mem(), store=createStore(local,session);
 local.setItem(CONSENT_KEY,'on'); local.setItem('optoria-task-legacy','old');
 assert.equal(store.readWork('optoria-task-legacy'),null);
 assert.ok(store.writeWork('optoria-task-a','answer'));
 assert.ok(store.writeWork('optoria-measure-a','measure'));
 assert.equal(local.getItem('optoria-task-a'),null);
 assert.equal(createStore(local,session).readWork('optoria-task-a'),null);
 assert.equal(store.setConsent(true),true);
 assert.equal(local.getItem(WORK_CONSENT_KEY),'on');
 assert.equal(local.getItem('optoria-task-legacy'),null);
 assert.equal(createStore(local,session).readWork('optoria-task-a'),'answer');
 local.setItem('unrelated','keep');
 store.clear();
 assert.equal(store.readWork('optoria-task-a'),null);
 assert.equal(local.length,1); assert.equal(local.getItem('unrelated'),'keep');
});
test('revoking consent deletes persisted work but retains the current in-memory session',()=>{
 const local=mem(),session=mem(),s=createStore(local,session);
 s.setConsent(true); s.writeWork('optoria-task-a','answer');s.setConsent(false);
 assert.equal(local.getItem('optoria-task-a'),null);
 assert.equal(s.readWork('optoria-task-a'),'answer');
 assert.equal(createStore(local,session).readWork('optoria-task-a'),null);
});
test('completion requires a started task, explanation, checked correct number and puzzle success where applicable',()=>{
 const t={numeric:{value:30,tolerance:0.1},puzzle:{goals:[{}]}};
 const r={started:true,answer:'Explanation',numericChecked:true,numericAnswer:'30',solved:true};
 assert.equal(recordComplete(t,r),true);
 for(const patch of [{started:false},{answer:' '},{numericChecked:false},{numericAnswer:'29'},{solved:false}]) assert.equal(recordComplete(t,{...r,...patch}),false);
 assert.equal(recordComplete({},r),true);
});
test('student export uses the actual importer and cannot leak a solution field',()=>{
 const fields={title:'Test',prediction:'',activity:'Do it',hint:'',solution:'private',scene:{version:5,objs:[{type:'Mirror',p1:{x:0,y:0},p2:{x:1,y:1}}]}};
 const text=serializeStudentTask(fields);assert.equal(JSON.parse(text).solution,undefined);
 assert.equal(parseTaskFile(text).title,'Test');
 assert.throws(()=>serializeStudentTask({...fields,scene:{version:5,objs:[{type:'ModuleObj'}]}}),{code:'objtype'});
 assert.throws(()=>parseTaskFile(' '.repeat(MAX_TASK_BYTES+1)),{code:'size'});
});
