/* SPDX-License-Identifier: Apache-2.0 */
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {freeToEngine,engineToFree} from './scene-bridge.mjs';
const source={x:-12,y:0,a:0};
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,`${a} != ${b}`);
test('scene version and symmetric ray bundle',()=>{
 const s=freeToEngine({objects:[],source,bundle:3});
 assert.equal(s.version,5);assert.equal(s.objs.length,3);
 assert.deepEqual(s.objs.map(o=>o.p1.x),[-120,-120,-120]);
 assert.deepEqual(s.objs.map(o=>o.p1.y),[7,-0,-7]);
 assert.ok(s.objs.every(o=>o.p2.x-o.p1.x===10));
});
test('rotation, centre, length and signed focal length',()=>{
 const s=freeToEngine({objects:[{type:'lens',x:3,y:2,a:90,f:-5}],source,bundle:1});
 const o=s.objs[1];assert.equal(o.type,'IdealLens');assert.equal(o.focalLength,-50);
 near((o.p1.x+o.p2.x)/2,30);near((o.p1.y+o.p2.y)/2,-20);
 near(Math.hypot(o.p2.x-o.p1.x,o.p2.y-o.p1.y),80);
 near(o.p2.y-o.p1.y,-80);
});
test('unsupported and invalid parameters fail explicitly',()=>{
 for(const object of [{type:'unknown',x:0,y:0,a:0},{type:'lens',x:0,y:0,a:0,f:0},{type:'mirror',x:Infinity,y:0,a:0}])
 assert.throws(()=>freeToEngine({objects:[object],source,bundle:1}));
 assert.throws(()=>freeToEngine({objects:[],source,bundle:1.5}));
});

test('round trip preserves supported optical geometry',()=>{
 const original={objects:[{id:1,type:'mirror',x:3,y:2,a:35,f:5},{id:2,type:'lens',x:-2,y:4,a:90,f:-6}],source:{x:-12,y:1,a:25},bundle:5};
 const back=engineToFree(freeToEngine(original));
 assert.equal(back.bundle,5);near(back.source.x,original.source.x);near(back.source.y,original.source.y);near(back.source.a,original.source.a);
 for(let i=0;i<original.objects.length;i++){assert.equal(back.objects[i].type,original.objects[i].type);for(const k of ['x','y','a','f'])near(back.objects[i][k],original.objects[i][k]);}
});
test('reverse adapter rejects incompatible sources and unknown objects',()=>{
 const s=freeToEngine({objects:[],source,bundle:3});
 assert.throws(()=>engineToFree({...s,lengthScale:1}));
 assert.throws(()=>engineToFree({...s,objs:[...s.objs,{type:'Unknown',p1:{x:0,y:0},p2:{x:80,y:0}}]}));
 s.objs[0].p2.y+=2;assert.throws(()=>engineToFree(s));
});
