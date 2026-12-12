/* SPDX-License-Identifier: Apache-2.0. Builds German copies of the gallery scenes for Optoria.
 * Input: dist/gallery/*.json as written by scripts/buildScenes.mjs (English labels).
 * Labels are swapped for the German texts in optoria/locales/de-gallery-labels.json,
 * keyed like locales/en/gallery.json. Output: dist/de/gallery/*.json. */
import fs from 'node:fs';
import path from 'node:path';

const en = JSON.parse(fs.readFileSync('locales/en/gallery.json', 'utf8')).galleryData;
const de = JSON.parse(fs.readFileSync('optoria/locales/de-gallery-labels.json', 'utf8'));
const toDe = new Map();
for (const scene of Object.values(en)) for (const [key, text] of Object.entries(scene)) {
  if (key === 'title' || key === 'description' || !de[key]) continue;
  const prev = toDe.get(text);
  if (prev && prev !== de[key]) throw Error('Ambiguous label: ' + text);
  toDe.set(text, de[key]);
}

const src = 'dist/gallery', out = 'dist/de/gallery';
fs.mkdirSync(out, { recursive: true });
let scenes = 0, missing = new Set();
const swap = (node) => {
  if (Array.isArray(node)) return node.forEach(swap);
  if (!node || typeof node !== 'object') return;
  if (node.type === 'TextLabel' && typeof node.text === 'string' && /[a-z]{3}/i.test(node.text) && node.text !== 'Plossl') {
    if (toDe.has(node.text)) node.text = toDe.get(node.text);
    else missing.add(node.text);
  }
  for (const value of Object.values(node)) if (typeof value === 'object') swap(value);
};
const own = new Set(fs.readdirSync('optoria/scenes/de'));
for (const file of fs.readdirSync(src)) {
  if (!file.endsWith('.json') || own.has(file)) continue;
  const scene = JSON.parse(fs.readFileSync(path.join(src, file), 'utf8'));
  swap(scene.objs);
  fs.writeFileSync(path.join(out, file), JSON.stringify(scene));
  scenes++;
}
for (const file of fs.readdirSync('optoria/scenes/de')) fs.copyFileSync(path.join('optoria/scenes/de', file), path.join(out, file));
console.log('German scenes: ' + scenes + (missing.size ? '; untranslated: ' + [...missing].join(' | ') : ''));
