/* SPDX-License-Identifier: Apache-2.0. Prints the Optoria learning paths per curriculum unit as Markdown tables for CURRICULUM.md. */
import fs from 'node:fs';
const src = fs.readFileSync(new URL('../src/app/optoria/tasks.js', import.meta.url), 'utf8');
const tasks = JSON.parse(src.slice(src.indexOf('['), src.lastIndexOf(']') + 1));
const p = fs.readFileSync(new URL('../src/app/optoria/progress.js', import.meta.url), 'utf8');
const { topicNames, units, levelNames, scopeNames } = new Function(p.slice(p.indexOf('export const topicNames')).replaceAll('export const', 'const') + ';return { topicNames, units, levelNames, scopeNames };')();
let out = '';
for (const u of units) {
  const list = tasks.filter(t => t.curriculum.unit === u.key).sort((a, b) => a.curriculum.order - b.curriculum.order);
  out += '\n### ' + u.name[0] + (u.ref ? ' (' + u.ref + ')' : '') + '\n\n| Nr. | Aufgabe | Thema | Niveau | Einordnung | Lehrplanbezug |\n| --- | --- | --- | --- | --- | --- |\n';
  for (const t of list) out += '| ' + t.curriculum.order + ' | ' + t.de.title + ' | ' + topicNames[t.curriculum.topic][0] + ' | ' + levelNames.de[t.level - 1] + ' | ' + scopeNames.de[t.curriculum.scope] + ' | ' + t.curriculum.expectation + ' |\n';
}
process.stdout.write(out);
