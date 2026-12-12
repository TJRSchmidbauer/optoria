/* SPDX-License-Identifier: Apache-2.0. Generates the Optoria scene "Farben durch Absorption und Reflexion". Run without argument for English, with "de" for German. */
import fs from 'node:fs';
const lang = process.argv[2] === 'de' ? 0 : 1;
const L = (de, en) => [de, en][lang];
const R = 620, G = 540, B = 460;
const objs = [];
const label = (x, y, text, size = 20, alignment = 'center') => objs.push({ type: 'TextLabel', x, y, text, fontSize: size, font: 'Sans-serif', alignment });
const white = (x) => { for (const w of [B, G, R]) objs.push({ type: 'Beam', p1: { x: x + 18, y: 70 }, p2: { x: x - 18, y: 70 }, wavelength: w, brightness: 0.6 }); };
const surface = (x) => ({ p1: { x: x - 40, y: 210 }, p2: { x: x + 40, y: 290 } });
const screen = (x) => objs.push({ type: 'Blocker', p1: { x: x + 140, y: 200 }, p2: { x: x + 140, y: 300 } });
const columns = [
  { x: 160, name: L('weißes Papier', 'white paper'), paper: (x) => objs.push({ type: 'Mirror', ...surface(x) }) },
  { x: 460, name: L('rotes Papier', 'red paper'), paper: (x) => {
    objs.push({ type: 'Mirror', ...surface(x), filter: true, wavelength: R, bandwidth: 40 });
    const s = surface(x);
    objs.push({ type: 'Blocker', p1: { x: s.p1.x - 4, y: s.p1.y + 4 }, p2: { x: s.p2.x - 4, y: s.p2.y + 4 } });
  } },
  { x: 760, name: L('schwarzes Papier', 'black paper'), paper: (x) => objs.push({ type: 'Blocker', ...surface(x) }) }
];
for (const c of columns) { white(c.x); c.paper(c.x); screen(c.x); label(c.x, 340, c.name); label(c.x + 140, 330, L('Auge', 'eye'), 16); }
label(460, 40, L('weißes Licht = rot + grün + blau', 'white light = red + green + blue'), 18);
objs.push({ type: 'Blocker', p1: { x: 420, y: 430 }, p2: { x: 500, y: 430 }, filter: true, invert: true, wavelength: G, bandwidth: 40 });
label(460, 470, L('Grünfilter: in einen Lichtweg ziehen', 'green filter: drag it into a light path'), 16);
const scene = { version: 5, objs, width: 1000, height: 520, origin: { x: 20, y: 0 }, scale: 1, simulateColors: true, colorMode: 'linear', rayModeDensity: 0.25 };
fs.mkdirSync(new URL('./de/', import.meta.url), { recursive: true });
fs.writeFileSync(new URL(lang ? './colours-by-absorption.json' : './de/colours-by-absorption.json', import.meta.url), JSON.stringify(scene, null, 2) + '\n');
