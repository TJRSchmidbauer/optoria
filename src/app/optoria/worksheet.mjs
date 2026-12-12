/* SPDX-License-Identifier: Apache-2.0. Stage snapshot and worksheet printing without pop-ups (print-only block inside the page). */

const LAYERS = ['canvasGrid', 'canvasBelowLight', 'canvasLight', 'canvasLightWebGL', 'canvasAboveLight'];

/** Composite of the visible stage layers. rect = {x, y, w, h} in CSS pixels, default: the whole window. Returns a canvas or null. */
export function captureStage(rect, maxWidth = 1600) {
  const base = document.getElementById('canvasBelowLight');
  if (!base || !base.width) return null;
  const dpr = base.width / innerWidth || 1;
  const r = rect || { x: 0, y: 0, w: innerWidth, h: innerHeight };
  const k = Math.min(1, maxWidth / (r.w * dpr));
  const out = document.createElement('canvas');
  out.width = Math.max(1, Math.round(r.w * dpr * k));
  out.height = Math.max(1, Math.round(r.h * dpr * k));
  const ctx = out.getContext('2d');
  ctx.fillStyle = getComputedStyle(base).backgroundColor || '#000';
  if (!ctx.fillStyle || ctx.fillStyle === 'rgba(0, 0, 0, 0)') ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, out.width, out.height);
  for (const id of LAYERS) {
    const c = document.getElementById(id);
    if (!c || !c.width || c.style.display === 'none') continue;
    try { ctx.drawImage(c, r.x * dpr, r.y * dpr, r.w * dpr, r.h * dpr, 0, 0, out.width, out.height); } catch { /* tainted or empty layer */ }
  }
  return out;
}

/** Visible stage area (without header, project tabs and docked panel). */
export function stageRect() {
  const root = getComputedStyle(document.documentElement);
  const side = parseFloat(root.getPropertyValue('--o-side-w')) || 0;
  const sheet = parseFloat(root.getPropertyValue('--o-sheet-h')) || 0;
  const top = document.querySelector('.o-project-tabs')?.getBoundingClientRect().bottom || document.querySelector('.o-header')?.getBoundingClientRect().bottom || 56;
  const bottom = innerHeight - (sheet ? innerHeight * 0.46 : 0);
  return { x: 0, y: Math.round(top), w: Math.max(100, Math.round(innerWidth - side)), h: Math.max(100, Math.round(bottom - top)) };
}

/**
 * Print a worksheet: title, picture of the current setup, the texts with writing lines.
 * texts: array of strings. options.light: invert the dark stage so the sheet does not swallow ink.
 */
export function printWorksheet({ title, texts = [], lines = 3, light = true, labels = {} }) {
  const shot = captureStage(stageRect());
  document.getElementById('o-worksheet')?.remove();
  const root = document.createElement('section');
  root.id = 'o-worksheet';
  root.setAttribute('aria-hidden', 'true');
  const h = document.createElement('h1');
  h.textContent = title || labels.fallbackTitle || 'Arbeitsblatt';
  root.append(h);
  const meta = document.createElement('p');
  meta.className = 'o-ws-meta';
  meta.textContent = (labels.name || 'Name') + ': ______________________   ' + (labels.date || 'Datum') + ': ______________';
  root.append(meta);
  if (shot) {
    const img = document.createElement('img');
    img.alt = labels.imageAlt || '';
    img.src = shot.toDataURL('image/png');
    if (light) img.className = 'is-light';
    root.append(img);
  }
  for (const text of texts.filter(x => x && String(x).trim())) {
    const p = document.createElement('p');
    p.textContent = text;
    root.append(p);
    for (let i = 0; i < lines; i++) { const l = document.createElement('p'); l.className = 'o-ws-line'; root.append(l); }
  }
  document.body.append(root);
  const cleanup = () => { document.documentElement.classList.remove('o-printing'); root.remove(); window.removeEventListener('afterprint', cleanup); };
  window.addEventListener('afterprint', cleanup);
  document.documentElement.classList.add('o-printing');
  const go = () => { try { window.print(); } finally { setTimeout(cleanup, 60000); } };
  const img = root.querySelector('img');
  if (img && !img.complete) img.onload = go; else go();
}
