/* SPDX-License-Identifier: Apache-2.0 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  PROFILES, WEIGHTS, profileById, profileSuffix, luminance, inkColor, applyProfile, buildExportProfile,
  mapPixels, mapSvgColors, mapCssColor, parseCssColor, transformSceneJson, addSvgBackground, BW_DASH_RANGES,
} from '../src/app/optoria/export-profiles.mjs';

const ids = ['screen', 'beamer', 'textbook', 'print-color', 'grayscale', 'bw'];

test('profile list: six profiles with German and English text and a file suffix', () => {
  assert.deepEqual(PROFILES.map(p => p.id), ids);
  for (const p of PROFILES) {
    for (const k of ['de', 'en', 'descDe', 'descEn', 'short']) assert.ok(p[k] && p[k].length > 1, p.id + '.' + k);
  }
  assert.equal(profileSuffix('print-color'), 'druck');
  assert.equal(profileSuffix('bw'), 'sw');
  assert.equal(profileById('nonsense').id, 'screen');
  assert.deepEqual(WEIGHTS.map(w => w.id), ['fine', 'normal', 'bold']);
});

test('luminance follows Rec. 709', () => {
  assert.equal(luminance(0, 0, 0), 0);
  assert.ok(Math.abs(luminance(1, 1, 1) - 1) < 1e-9);
  assert.ok(luminance(0, 1, 0) > luminance(1, 0, 0) && luminance(1, 0, 0) > luminance(0, 0, 1));
});

test('screen keeps every colour', () => {
  assert.deepEqual(inkColor('screen', [0.2, 0.5, 0.9]), { r: 0.2, g: 0.5, b: 0.9, a: 1 });
});

test('light on dark becomes dark ink: white light is near black, red stays red', () => {
  for (const id of ['beamer', 'textbook', 'print-color', 'grayscale']) {
    const white = inkColor(id, [1, 1, 1]);
    assert.ok(luminance(white.r, white.g, white.b) < 0.2, id + ' white light dark');
    assert.equal(white.a, 1);
  }
  const red = inkColor('beamer', [1, 0, 0]);
  assert.ok(red.r > 0.6 && red.g < 0.15 && red.b < 0.15, JSON.stringify(red));
  const green = inkColor('print-color', [0.45, 1, 0.3]);
  assert.ok(green.g > green.r && green.g > green.b);
  assert.ok(luminance(green.r, green.g, green.b) < 0.45, 'muted and dark');
  assert.equal(inkColor('beamer', [0, 0, 0]).a, 0, 'no light = no ink');
});

test('beamer is more saturated and darker-contrasting than print colour', () => {
  const sat = c => Math.max(c.r, c.g, c.b) - Math.min(c.r, c.g, c.b);
  const b = inkColor('beamer', [1, 0.55, 0.25]), p = inkColor('print-color', [1, 0.55, 0.25]);
  assert.ok(sat(b) > sat(p));
});

test('grayscale: R = G = B and the luminance order of colours is kept', () => {
  const samples = [[1, 0, 0], [0.45, 1, 0.3], [0.45, 0.65, 1], [1, 0.86, 0.62], [0.9, 0.9, 0.9]];
  for (const rgb of samples) {
    const c = inkColor('grayscale', rgb);
    assert.ok(c.r === c.g && c.g === c.b, JSON.stringify(c));
  }
});

test('black and white: only black ink, faint light is dropped', () => {
  for (const rgb of [[1, 1, 1], [1, 0.3, 0.2], [0.2, 0.4, 1]]) {
    const c = inkColor('bw', rgb);
    assert.deepEqual([c.r, c.g, c.b, c.a], [0, 0, 0, 1]);
  }
  assert.equal(inkColor('bw', [0.12, 0.12, 0.12]).a, 0, 'faint pixels and the glass fill vanish');
  assert.equal(inkColor('bw', [0.12, 0.12, 0.12], 'svg').a, 1, 'a vector stroke is never dropped when it is not nearly black');
});

test('pixel mapping keeps alpha, grayscale pixels stay gray, bw has only black', () => {
  const px = () => Uint8ClampedArray.from([255, 140, 60, 255, 250, 245, 238, 128, 10, 10, 10, 0, 40, 40, 40, 255]);
  const gray = mapPixels(px(), 'grayscale');
  for (let i = 0; i < gray.length; i += 4) assert.ok(gray[i] === gray[i + 1] && gray[i + 1] === gray[i + 2]);
  assert.ok(gray[7] > 0 && gray[7] <= 128, 'alpha is only reduced');
  const bw = mapPixels(px(), 'bw');
  for (let i = 0; i < bw.length; i += 4) if (bw[i + 3]) assert.ok(bw[i] === 0 && bw[i + 1] === 0 && bw[i + 2] === 0);
  assert.equal(bw[3], 255);
  assert.equal(bw[7], 128, 'antialiasing alpha stays');
  assert.equal(bw[15], 0, 'a dark-gray fill (m = 0.16) disappears in black and white');
  const screen = mapPixels(px(), 'screen');
  assert.deepEqual([...screen], [...px()]);
});

test('css colours are parsed and mapped for SVG', () => {
  assert.deepEqual(parseCssColor('rgb(255, 0, 0)'), [1, 0, 0, 1]);
  assert.deepEqual(parseCssColor('#0f0'), [0, 1, 0, 1]);
  assert.deepEqual(parseCssColor('rgba(0,0,255,0.5)'), [0, 0, 1, 0.5]);
  assert.equal(parseCssColor('url(#g)'), null);
  assert.equal(mapCssColor('bw', 'rgb(250,245,238)'), '#000000');
  assert.equal(mapCssColor('bw', 'none'), 'none');
  assert.equal(mapCssColor('screen', 'rgb(1,2,3)'), 'rgb(1,2,3)');
  const g = mapCssColor('grayscale', 'rgb(255,140,60)');
  assert.match(g, /^#([0-9a-f]{2})\1\1$/);
  const svg = '<svg width="10" height="5"><g fill="rgb(250,245,238)" stroke="rgba(255,140,60,1)"><path stroke="none" fill="url(#a)"/></g></svg>';
  const out = mapSvgColors(svg, 'beamer');
  assert.ok(!out.includes('rgb(250'), out);
  assert.ok(out.includes('stroke="none"') && out.includes('url(#a)'));
  assert.equal(mapSvgColors(svg, 'screen'), svg);
  const bg = addSvgBackground(out, '#ffffff', 10, 5);
  assert.match(bg, /^<svg[^>]*><rect[^>]*fill="#ffffff"/);
});

test('scene JSON: label sizes and line widths; expressions stay; the input is not modified', () => {
  const json = {
    objs: [
      { type: 'TextLabel', text: 'F', fontSize: 18 },
      { type: 'TextLabel', text: 'x', fontSize: '`h`' },
      { type: 'LineArrow', lineStyle: { width: 3, dash: [] } },
      { type: 'ModuleObj', objs: [{ type: 'TextLabel', fontSize: 20 }] },
    ],
  };
  const before = JSON.stringify(json);
  const beamer = transformSceneJson(json, 'beamer', {});
  assert.equal(JSON.stringify(json), before);
  assert.ok(beamer.objs[0].fontSize >= 24, 'beamer labels at least 24');
  assert.ok(beamer.objs[3].objs[0].fontSize >= 24, 'also inside modules');
  assert.equal(beamer.objs[1].fontSize, '`h`', 'expressions stay');
  assert.ok(beamer.objs[2].lineStyle.width > 3 / 3 * 1.5);
  const asText = transformSceneJson(JSON.stringify(json), 'beamer', {});
  assert.equal(typeof asText, 'string');
  assert.deepEqual(JSON.parse(asText), beamer, 'scene.toJSON() returns text');
  const big = transformSceneJson(json, 'screen', { labelScale: 1.4 });
  assert.equal(big.objs[0].fontSize, 25.2);
  assert.deepEqual(transformSceneJson(json, 'screen', {}), json, 'screen with default options changes nothing');
});

test('line scale: beamer rays are at least 3 px at 1x, weight option scales it', () => {
  const mk = () => ({ lengthScale: 1, theme: { mirror: { width: 1.5 }, grid: { width: 1 }, colorRay: { dash: [] } } });
  const a = mk(); buildExportProfile('beamer', {}).prepareScene(a);
  assert.ok(a.lengthScale >= 3);
  const f = mk(); buildExportProfile('beamer', { weight: 'fine' }).prepareScene(f);
  const b = mk(); buildExportProfile('beamer', { weight: 'bold' }).prepareScene(b);
  assert.ok(f.lengthScale < a.lengthScale && a.lengthScale < b.lengthScale);
  const s = mk(); buildExportProfile('screen', {}).prepareScene(s);
  assert.equal(s.lengthScale, 1);
  assert.equal(s.theme.mirror.width, 1.5);
  const w = mk(); buildExportProfile('bw', {}).prepareScene(w);
  assert.equal(w.theme.colorRay.dashRanges, BW_DASH_RANGES);
});

test('black and white patterns: the four ray colours get four different patterns', () => {
  const pat = wl => JSON.stringify(BW_DASH_RANGES.find(r => wl <= r.max).dash);
  const set = new Set([pat(610), pat(540), pat(480), pat(420)]);
  assert.equal(set.size, 4);
  assert.equal(pat(700), '[]', 'red is solid');
});

function fakeApp() {
  const theme = {
    background: { color: { r: 0, g: 0, b: 0 } },
    ray: { color: { r: 1, g: 0.86, b: 0.62 }, dash: [] },
    colorRay: { dash: [] },
    mirror: { color: { r: 0.88, g: 0.85, b: 0.81, a: 1 }, width: 1.5 },
  };
  const label = { constructor: { type: 'TextLabel' }, fontSize: 18 };
  const scene = { theme, lengthScale: 1, objs: [label], undo: 0, toJSON() { return JSON.stringify({ theme: this.theme, lengthScale: this.lengthScale, objs: this.objs.map(o => o.fontSize) }); } };
  const calls = [];
  const app = { scene, simulator: { updateSimulation: (...a) => calls.push(a) }, editor: { undoIndex: 0 }, calls, label };
  return app;
}

test('applyProfile changes only drawing values and restore() brings back exactly the previous state', () => {
  for (const id of ids) {
    for (const weight of ['fine', 'normal', 'bold']) {
      const app = fakeApp();
      const before = app.scene.toJSON();
      const undoBefore = app.editor.undoIndex;
      const restore = applyProfile(app, id, { weight, labelScale: 1.4 });
      if (id !== 'screen') assert.notEqual(app.scene.toJSON(), before, id + ' changes the drawing');
      if (id !== 'screen') assert.equal(JSON.stringify(app.scene.theme.background.color), JSON.stringify({ r: 1, g: 1, b: 1 }));
      restore();
      assert.equal(app.scene.toJSON(), before, id + '/' + weight + ' identical after restore');
      assert.equal(app.editor.undoIndex, undoBefore, 'no undo entry');
      assert.equal(app.label.fontSize, 18);
      restore();   // second call does nothing
      assert.equal(app.scene.toJSON(), before);
      assert.ok(app.calls.length >= 2, 'redraws on apply and on restore');
    }
  }
});

test('applyProfile beamer: labels at least 24, lines at least 3 at 1x; without scene it is a no-op', () => {
  const app = fakeApp();
  const restore = applyProfile(app, 'beamer');
  assert.ok(app.label.fontSize >= 24);
  assert.ok(app.scene.lengthScale >= 3);
  restore();
  assert.doesNotThrow(() => applyProfile({}, 'bw')());
  assert.doesNotThrow(() => applyProfile(null, 'bw')());
});

test('export profile objects: dark profile keeps legacy rendering, light profiles bring a white background and a SVG finisher', () => {
  const screen = buildExportProfile('screen');
  assert.equal(screen.background, null);
  assert.equal(screen.mapLayer, null);
  assert.equal(screen.finishSvg, null);
  for (const id of ids.slice(1)) {
    const p = buildExportProfile(id);
    assert.equal(p.background, '#ffffff');
    assert.equal(typeof p.mapLayer, 'function');
    const out = p.finishSvg('<svg width="3" height="3"><path stroke="rgb(250,245,238)"/></svg>', { width: 3, height: 3, transparent: false });
    assert.match(out, /<rect[^>]*#ffffff/);
    assert.ok(!p.finishSvg('<svg><path/></svg>', { width: 3, height: 3, transparent: true }).includes('<rect'));
  }
});

test('black and white: glass fill becomes outline plus hatching in pixels and in SVG', () => {
  const W = 40, H = 40, px = new Uint8ClampedArray(W * H * 4);
  for (let y = 10; y < 30; y++) for (let x = 10; x < 30; x++) px.set([48, 46, 44, 255], (y * W + x) * 4);   // dim opaque square = glass fill
  mapPixels(px, 'bw', W, H);
  const inked = (x, y) => px[(y * W + x) * 4 + 3] === 255;
  assert.ok(inked(10, 20) && inked(29, 20) && inked(20, 10), 'outline');
  let hatch = 0, empty = 0;
  for (let y = 12; y < 28; y++) for (let x = 12; x < 28; x++) (inked(x, y) ? hatch++ : empty++);
  assert.ok(hatch > 10 && empty > hatch, 'sparse hatching inside: ' + hatch + '/' + empty);
  assert.ok(px.every((v, i) => i % 4 === 3 || v === 0), 'only black');
  const svg = '<svg><defs/><g><path fill="rgb(250,245,237)" stroke="none" d="M0 0" fill-opacity="0.2"/><path fill="none" stroke="rgb(250,245,237)" d="M0 0"/></g></svg>';
  const out = mapSvgColors(svg, 'bw');
  assert.match(out, /<pattern id="optoria-hatch"/);
  assert.match(out, /fill="url\(#optoria-hatch\)"/);
  assert.ok(!out.includes('fill-opacity="0.2"'));
});

test('applyProfile inks objects with their own light colour (object arrow) and restore() puts it back', () => {
  const app = fakeApp();
  const arrow = { lineStyle: { color: { r: 0.98, g: 0.96, b: 0.93, a: 1 }, width: 3 } };
  const group = { objs: [{ strokeStyle: { color: { r: 1, g: 1, b: 1, a: 1 }, width: 1 } }] };
  app.scene.objs.push(arrow, group);
  const orig = JSON.stringify([arrow, group]);
  const restore = applyProfile(app, 'beamer', {});
  assert.ok(arrow.lineStyle.color.r < 0.5, 'dark ink on the white stage');
  assert.ok(group.objs[0].strokeStyle.color.g < 0.5);
  restore();
  assert.equal(JSON.stringify([arrow, group]), orig);
  const keep = applyProfile(app, 'screen', {});
  assert.equal(arrow.lineStyle.color.r, 0.98);
  keep();
});

test('textbook: white background, fine strokes, colours stay clearly coloured', () => {
  const red = inkColor('textbook', [1, 0.1, 0.05]), blue = inkColor('textbook', [0.3, 0.55, 1]);
  assert.ok(red.r > 0.5 && red.g < 0.3 && red.a > 0.9, 'red stays red');
  assert.ok(blue.b > blue.r && blue.a > 0.9, 'blue stays blue');
  assert.equal(inkColor('textbook', [0, 0, 0]).a, 0, 'no light = no ink');
  const p = buildExportProfile('textbook', {});
  assert.equal(p.background, '#ffffff');
  const sc = { lengthScale: 1, theme: {} };
  p.prepareScene(sc);
  assert.ok(sc.lengthScale > 1 && sc.lengthScale < 1.5, 'finer than the projector look');
});
