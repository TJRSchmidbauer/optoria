/* SPDX-License-Identifier: Apache-2.0. Generates the Optoria scene "Farben durch Absorption und Reflexion". */
import fs from 'node:fs';
const R = 620, G = 540, B = 460;
const objs = [];
const label = (x, y, text, size = 20, alignment = 'center') => objs.push({ type: 'TextLabel', x, y, text, fontSize: size, font: 'Sans-serif', alignment });
const white = (x) => { for (const w of [B, G, R]) objs.push({ type: 'Beam', p1: { x: x + 18, y: 70 }, p2: { x: x - 18, y: 70 }, wavelength: w, brightness: 0.6 }); };
const surface = (x) => ({ p1: { x: x - 40, y: 210 }, p2: { x: x + 40, y: 290 } });
const screen = (x) => objs.push({ type: 'Blocker', p1: { x: x + 140, y: 200 }, p2: { x: x + 140, y: 300 } });
const columns = [
  { x: 160, name: 'weißes Papier', paper: (x) => objs.push({ type: 'Mirror', ...surface(x) }) },
  { x: 460, name: 'rotes Papier', paper: (x) => {
    objs.push({ type: 'Mirror', ...surface(x), filter: true, wavelength: R, bandwidth: 40 });
    const s = surface(x);
    objs.push({ type: 'Blocker', p1: { x: s.p1.x - 4, y: s.p1.y + 4 }, p2: { x: s.p2.x - 4, y: s.p2.y + 4 } });
  } },
  { x: 760, name: 'schwarzes Papier', paper: (x) => objs.push({ type: 'Blocker', ...surface(x) }) }
];
for (const c of columns) { white(c.x); c.paper(c.x); screen(c.x); label(c.x, 340, c.name); label(c.x + 140, 330, 'Auge', 16); }
label(460, 40, 'weißes Licht = rot + grün + blau', 18);
objs.push({ type: 'Blocker', p1: { x: 420, y: 430 }, p2: { x: 500, y: 430 }, filter: true, invert: true, wavelength: G, bandwidth: 40 });
label(460, 470, 'Grünfilter: in einen Lichtweg ziehen', 16);
const scene = { version: 5, objs, width: 1000, height: 520, origin: { x: 20, y: 0 }, scale: 1, simulateColors: true, colorMode: 'linear', rayModeDensity: 0.25 };
fs.writeFileSync(new URL('./colours-by-absorption.json', import.meta.url), JSON.stringify(scene, null, 2) + '\n');
