/* SPDX-License-Identifier: Apache-2.0. Optoria local task progress (browser storage only). */
import { tasks } from './tasks.js';
import { ui } from './state.js';

const KEY = 'optoria-task-';

export function readRecord(id) {
  try {
    const r = JSON.parse(localStorage.getItem(KEY + id) || '{}');
    const s = v => (typeof v === 'string' ? v : '');
    return { prediction: s(r.prediction), answer: s(r.answer), numericAnswer: s(r.numericAnswer), started: r.started === true };
  } catch {
    return { prediction: '', answer: '', numericAnswer: '', started: false };
  }
}

export function writeRecord(id, record) {
  try {
    localStorage.setItem(KEY + id, JSON.stringify(record));
    ui.completedVersion++;
    return true;
  } catch {
    return false;
  }
}

export function isDone(id) {
  return readRecord(id).answer.trim() !== '';
}

export function completedCount() {
  return tasks.filter(x => isDone(x.id)).length;
}

export const topicNames = {
  light: ['Licht und Lichtquellen', 'Light and sources'],
  shadow: ['Schatten und Finsternisse', 'Shadows and eclipses'],
  vision: ['Sehen', 'Vision'],
  safety: ['Sicherheit', 'Safety'],
  reflection: ['Reflexion', 'Reflection'],
  refraction: ['Brechung', 'Refraction'],
  tir: ['Totalreflexion', 'Total internal reflection'],
  lens: ['Linsen und Abbildung', 'Lenses and images'],
  eye: ['Auge und Sehhilfen', 'Eye and vision aids'],
};
export const topicOrder = Object.keys(topicNames);
export const levelNames = { de: ['Grundlagen', 'Mittel', 'Vertiefung'], en: ['Foundation', 'Intermediate', 'Advanced'] };
export const scopeNames = { de: { core: 'Kerninhalt', support: 'Unterstützung', extension: 'Vertiefung' }, en: { core: 'Core content', support: 'Supporting task', extension: 'Extension' } };
