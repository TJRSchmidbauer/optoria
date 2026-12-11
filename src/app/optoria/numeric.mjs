/* SPDX-License-Identifier: Apache-2.0. Optoria numeric self-check. */
export function parseNumber(text) {
  const s = String(text).trim().replace(/\u2212/g, '-');
  if (!/^[+-]?(?:\d+(?:[.,]\d+)?|[.,]\d+)(?:[eE][+-]?\d+)?$/.test(s)) return null;
  const n = Number(s.replace(',', '.'));
  return Number.isFinite(n) ? n : null;
}
export function checkNumber(text, spec) {
  const n = parseNumber(text);
  if (n === null) return 'invalid';
  return Math.abs(n-spec.value) <= spec.tolerance + 1e-10 ? 'correct' : 'retry';
}
