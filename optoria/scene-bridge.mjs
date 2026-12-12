/* SPDX-License-Identifier: Apache-2.0. Optoria scene exchange, idealised free laboratory.
   A centimetre is ten engine coordinate units; engine y increases downwards.
   The receiving viewport is independent of physical geometry. */
const K=10;
const rad=a=>a*Math.PI/180;
const point=(x,y)=>({x:x*K,y:-y*K});
const types={mirror:'Mirror',lens:'IdealLens',screen:'Blocker',blocker:'Blocker'};
function number(n,min,max){if(typeof n!=='number'||!Number.isFinite(n)||n<min||n>max)throw Error('Invalid scene parameter');return n}
export function freeToEngine({objects,source,bundle}){
 if(!Array.isArray(objects)||objects.length>50)throw Error('Invalid objects');
 const a=rad(number(source.a,-180,180)),x=number(source.x,-19,19),y=number(source.y,-11,11),n=number(bundle,1,15);
 if(!Number.isInteger(n))throw Error('Invalid ray count');
 const objs=[];
 for(let i=0;i<n;i++){const o=(i-(n-1)/2)*.7,sx=x-Math.sin(a)*o,sy=y+Math.cos(a)*o;
 objs.push({type:'SingleRay',p1:point(sx,sy),p2:point(sx+Math.cos(a),sy+Math.sin(a))});}
 for(const o of objects){if(!Object.hasOwn(types,o.type))throw Error('Unsupported object');
 const x=number(o.x,-19,19),y=number(o.y,-11,11),a=rad(number(o.a,-180,180)),dx=4*Math.cos(a),dy=4*Math.sin(a);
 const item={type:types[o.type],p1:point(x-dx,y-dy),p2:point(x+dx,y+dy)};
 if(o.type==='lens'){number(o.f,-30,30);if(Math.abs(o.f)<.5)throw Error('Invalid focal length');item.focalLength=o.f*K;}
 objs.push(item);}
 return {version:5,name:'Optoria – freier Versuch',objs,origin:{x:200,y:120},width:400,height:240,scale:1,gridSize:10,lengthScale:10,mode:'rays'};
}
