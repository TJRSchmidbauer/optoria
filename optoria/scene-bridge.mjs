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

/** Strict reverse adapter: reject scenes that cannot be represented without loss. */
export function engineToFree(scene){
 if(scene?.version!==5||scene.lengthScale!==10||!Array.isArray(scene.objs)||scene.objs.length>65||Object.keys(scene.modules||{}).length||scene.simulateColors)throw Error('Nicht kompatible Szene oder Längenskala');
 const objects=[],rays=[],near=(a,b)=>Math.abs(a-b)<1e-6;
 const decode=p=>({x:number(p?.x,-10000,10000)/K,y:-number(p?.y,-10000,10000)/K});
 for(const o of scene.objs){
  const a=decode(o.p1),b=decode(o.p2),dx=b.x-a.x,dy=b.y-a.y,len=Math.hypot(dx,dy);
  if(len<1e-8)throw Error('Ungültige Objektlänge');
  const angle=Math.atan2(dy,dx)*180/Math.PI;
  if(o.type==='SingleRay'){if((o.brightness??1)!==1)throw Error('Strahlintensität nicht darstellbar');rays.push({a,angle,dx:dx/len,dy:dy/len});continue}
  const type={Mirror:'mirror',IdealLens:'lens',Blocker:'blocker'}[o.type];
  if(!type||!near(len,8)||o.filter||o.invert)throw Error('Bauteil im einfachen Labor nicht darstellbar: '+o.type);
  objects.push({id:objects.length+1,type,x:(a.x+b.x)/2,y:(a.y+b.y)/2,a:angle,f:type==='lens'?number(o.focalLength,-300,300)/K:5});
 }
 if(!rays.length||rays.length>15||objects.length>50)throw Error('Strahlanzahl oder Objektanzahl nicht darstellbar');
 const d=rays[0],source={x:rays.reduce((s,r)=>s+r.a.x,0)/rays.length,y:rays.reduce((s,r)=>s+r.a.y,0)/rays.length,a:d.angle};
 const offsets=rays.map(r=>{const x=r.a.x-source.x,y=r.a.y-source.y;if(!near(r.dx,d.dx)||!near(r.dy,d.dy)||!near(x*d.dx+y*d.dy,0))throw Error('Keine parallele Lichtquelle');return -x*d.dy+y*d.dx}).sort((a,b)=>a-b);
 if(offsets.some((v,i)=>!near(v,(i-(rays.length-1)/2)*.7)))throw Error('Strahlabstand nicht darstellbar');
 const result={objects,source,bundle:rays.length};freeToEngine(result);return result;
}
