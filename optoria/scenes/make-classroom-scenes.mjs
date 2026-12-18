/* SPDX-License-Identifier: Apache-2.0. Simple classroom reference scenes (idealized 2D optics). */
import fs from 'node:fs';
const P=(x,y)=>({x,y});
const segment=(type,x1,y1,x2,y2,extra={})=>({type,p1:P(x1,y1),p2:P(x2,y2),...extra});
const point=(x,y,extra={})=>({type:'PointSource',x,y,...extra});
const label=(x,y,text)=>({type:'TextLabel',x,y,text,fontSize:18,font:'Sans-serif'});
const scene=objs=>({version:5,objs,width:960,height:540,origin:{x:0,y:0},scale:1,rayModeDensity:0.18});
for(const de of [false,true]){
 const L=(a,b)=>de?a:b;
 const dir=de?'de/':'';
 const save=(name,objs)=>fs.writeFileSync(new URL(dir+name+'.json',import.meta.url),JSON.stringify(scene(objs),null,2)+'\n');
 // g=300, f=120, b=200; three point emitters make inversion visible.
 save('classroom-image',[...([210,240,270].map(y=>point(180,y,{brightness:0.5}))),segment('IdealLens',480,100,480,400,{focalLength:120}),segment('Blocker',680,100,680,400),label(150,165,L('Gegenstand (3 Lichtpunkte)','Object (3 light points)')),label(448,75,L('Linse','Lens')),label(650,75,L('Schirm','Screen')),label(120,455,L('Verschiebe den Schirm zur scharfen Abbildung.','Move the screen to the sharp image.'))]);
 // Scale explicitly: 10 length units per cm, g=150 LU, f=100 LU, b=300 LU.
 save('classroom-lens-15-10',[point(180,240,{brightness:0.6}),segment('IdealLens',330,90,330,410,{focalLength:100}),segment('Blocker',730,90,730,410),segment('Ruler',330,440,830,440,{scaleInterval:10}),label(125,190,L('Gegenstand','Object')),label(280,65,L('f = 10 cm','f = 10 cm')),label(670,65,L('Schirm verschieben','Move screen')),label(275,475,L('Skala: 10 LE = 1 cm; Nullpunkt an Linse','Scale: 10 LU = 1 cm; origin at lens'))]);
 // A finite source is represented by seven equally spaced source points.
 save('classroom-shadow',[...Array.from({length:7},(_,i)=>point(140,160+i*30,{brightness:0.12})),segment('Blocker',450,180,450,360),segment('Blocker',780,70,780,470),label(70,105,L('Ausgedehnte Lichtquelle (7 Punkte)','Extended light source (7 points)')),label(390,150,L('Hindernis','Obstacle')),label(725,45,L('Schirm','Screen')),label(80,480,L('Modell: mehrere Lichtpunkte stehen für eine ausgedehnte Quelle.','Model: multiple points represent an extended source.'))]);
}
