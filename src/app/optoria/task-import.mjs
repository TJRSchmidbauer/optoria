/* SPDX-License-Identifier: Apache-2.0. Optoria local task format. */
export function validateTask(data) {
 if(!data||data.format!=='optoria-task'||data.version!==1)throw Error('Unsupported task format');
 for(const k of ['title','prediction','activity','hint'])if(typeof data[k]!=='string'||data[k].length>20000)throw Error('Invalid text');
 if(!data.title.trim()||!data.activity.trim())throw Error('Missing instructions');
 const scene=data.scene;
 if(!scene||!Array.isArray(scene.objs)||scene.objs.length>1000)throw Error('Invalid scene');
 const safeTypes=new Set(['SingleRay','Beam','PointSource','AngleSource','Mirror','ArcMirror','PlaneGlass','CircleGlass','Glass','IdealLens','SphericalLens','Blocker','CircleBlocker','Aperture','Ruler','Protractor','Detector','TextLabel','LineArrow','Handle','CropBox']);
 if(scene.objs.some(o=>!o||!safeTypes.has(o.type)))throw Error('Unsupported object type');
 if(scene.modules&&Object.keys(scene.modules).length)throw Error('Custom modules not supported');
 function inspect(v,depth=0){if(depth>32)throw Error('Scene nesting');if(typeof v==='number'&&!Number.isFinite(v))throw Error('Invalid number');if(v&&typeof v==='object')for(const [k,val] of Object.entries(v)){if(['__proto__','constructor','prototype','backgroundImage','backgroundImageUrl'].includes(k)&&val)throw Error('Unsupported scene property');inspect(val,depth+1)}}
 inspect(scene);
 return {title:data.title,prediction:data.prediction,activity:data.activity,hint:data.hint,scene:JSON.parse(JSON.stringify(scene))};
}
