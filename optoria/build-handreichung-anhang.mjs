/* SPDX-License-Identifier: Apache-2.0. Erzeugt Anhang A der Lehrerhandreichung (docs/lehrerhandreichung.md) aus src/app/optoria/tasks.js. Aufruf: node optoria/build-handreichung-anhang.mjs > anhang.md */
import fs from 'node:fs';
const src=fs.readFileSync(new URL('../src/app/optoria/tasks.js',import.meta.url),'utf8');
const tasks=JSON.parse(src.slice(src.indexOf('['),src.lastIndexOf(']')+1));
const units=[['nt5','Natur und Technik 5 · Licht und Farben'],['nt7','Natur und Technik 7 · Optische Phänomene'],['ph8','Physik 8 · Optik'],['ph12bio','Physik 12 · Biophysik: Das Auge'],['extra','Zusatz · über den Lehrplan hinaus']];
const lvl={1:'Grundlagen',2:'Mittel',3:'Vertiefung'};
const cell=s=>String(s).replaceAll('|','\\|').replace(/\s+/g,' ').trim();
const out=[];
for(const [u,name] of units){
  const list=tasks.filter(t=>t.curriculum.unit===u).sort((a,b)=>a.curriculum.order-b.curriculum.order);
  const main=list.filter(t=>!/ · \d+$/.test(t.de.title));
  const variants=list.length-main.length;
  out.push(`### ${name}\n\n${list.length} Aufgaben${variants?`, davon ${variants} Rechenvarianten (Titel mit „· Zahl“), die hier nicht einzeln stehen`:''}.\n`);
  out.push('| Nr. | Aufgabe | Niveau | Einstiegsfrage (Vermutung) | Kennung |\n| --- | --- | --- | --- | --- |');
  for(const t of main) out.push(`| ${t.curriculum.order} | ${cell(t.de.title)} | ${lvl[t.level]} | ${cell(t.de.prediction)} | \`${t.id}\` |`);
  out.push('');
}
console.log(out.join('\n'));
