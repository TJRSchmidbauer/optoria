/* SPDX-License-Identifier: Apache-2.0 */
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {freeToEngine} from './scene-bridge.mjs';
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
