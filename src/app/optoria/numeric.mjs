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

/**
 * Explain a wrong number: which way it is off and, if it is a power of ten, by how much.
 * @returns {{status:'correct'|'invalid'|'retry', hint:string, k?:number}} hint is one of
 *   '', 'unit' (a unit was typed), 'sign', 'close', 'magnitude' (off by 10^k, k signed), 'high', 'low'.
 */
export function diagnoseNumber(text, spec) {
  const n = parseNumber(text);
  if (n === null) return { status: 'invalid', hint: /^\s*[+\-−]?[\d.,]+\s*[^\d\s.,eE+\-−][^\d]*$/.test(String(text)) ? 'unit' : '' };
  if (Math.abs(n - spec.value) <= spec.tolerance + 1e-10) return { status: 'correct', hint: '' };
  if (spec.value !== 0 && Math.abs(n + spec.value) <= spec.tolerance + 1e-10) return { status: 'retry', hint: 'sign' };
  if (spec.value !== 0 && n !== 0 && Math.sign(n) === Math.sign(spec.value)) {
    const lg = Math.log10(n / spec.value), k = Math.round(lg);
    if (k !== 0 && Math.abs(lg - k) < 0.06) return { status: 'retry', hint: 'magnitude', k };
  }
  if (Math.abs(n - spec.value) <= 3 * spec.tolerance) return { status: 'retry', hint: 'close' };
  return { status: 'retry', hint: n > spec.value ? 'high' : 'low' };
}
