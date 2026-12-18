/* SPDX-License-Identifier: Apache-2.0. Optoria local task progress (browser storage only). */
import { tasks } from './tasks.js';
import { recordComplete } from './task-completion.mjs';
import { ui, autosaveStore } from './state.js';

const KEY = 'optoria-task-';

export function readRecord(id) {
  try {
    const r = JSON.parse(autosaveStore.readWork(KEY + id) || '{}');
    const s = v => (typeof v === 'string' ? v : '');
    return { prediction: s(r.prediction), answer: s(r.answer), numericAnswer: s(r.numericAnswer), numericChecked: r.numericChecked === true, started: r.started === true, solved: r.solved === true };
  } catch {
    return { prediction: '', answer: '', numericAnswer: '', numericChecked: false, started: false, solved: false };
  }
}

export function writeRecord(id, record) {
  try {
    const ok = autosaveStore.writeWork(KEY + id, JSON.stringify(record));
    ui.completedVersion++;
    return ok;
  } catch {
    return false;
  }
}

export function isDone(id) {
  return recordComplete(tasks.find(t => t.id === id), readRecord(id));
}

export function completedCount() {
  return tasks.filter(x => isDone(x.id)).length;
}

export const topicNames = {
  light: ['Licht und Lichtquellen', 'Light and sources'],
  vision: ['Sehen', 'Seeing'],
  shadow: ['Schatten', 'Shadows'],
  moon: ['Mond und Finsternisse', 'Moon and eclipses'],
  colour: ['Farben', 'Colours'],
  safety: ['Sicherheit', 'Safety'],
  reflection: ['Reflexion', 'Reflection'],
  refraction: ['Brechung', 'Refraction'],
  tir: ['Totalreflexion', 'Total internal reflection'],
  lens: ['Linsen und Abbildung', 'Lenses and images'],
  eye: ['Auge und Sehhilfen', 'Eye and vision aids'],
};
export const topicOrder = Object.keys(topicNames);

/** Lernbereiche of the Bavarian LehrplanPLUS (Gymnasium) in teaching order; tasks carry curriculum.unit and curriculum.order. */
export const units = [
  { key: 'nt5', grade: 5, ref: 'NT5 1.2', name: ['Natur und Technik 5 · Licht und Farben', 'Science 5 · Light and colour'] },
  { key: 'nt7', grade: 7, ref: 'NT7 1.2', name: ['Natur und Technik 7 · Optische Phänomene', 'Science 7 · Optical phenomena'] },
  { key: 'ph8', grade: 8, ref: 'Ph8 2', name: ['Physik 8 · Optik', 'Physics 8 · Optics'] },
  { key: 'ph12bio', grade: 12, ref: 'Ph12 Biophysik 1', name: ['Physik 12 · Biophysik: Das Auge', 'Physics 12 · Biophysics: the eye'] },
  { key: 'extra', grade: null, ref: '', name: ['Zusatz · über den Lehrplan hinaus', 'Extra · beyond the curriculum'] },
];
export const levelNames = { de: ['Grundlagen', 'Mittel', 'Vertiefung'], en: ['Foundation', 'Intermediate', 'Advanced'] };
export const scopeNames = {
  de: { core: 'Kerninhalt', support: 'Unterstützung', extension: 'Erweiterung', beyond: 'Über den Lehrplan hinaus' },
  en: { core: 'Core content', support: 'Supporting task', extension: 'Extension', beyond: 'Beyond the curriculum' },
};
