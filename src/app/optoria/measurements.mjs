/* SPDX-License-Identifier: Apache-2.0. Optoria local measurement export. */
import { parseNumber } from './numeric.mjs';
export function measurementsCSV(rows, columns, language='de') {
  const sep=language==='de'?';':',';
  const quote=s=>'"'+String(s).replaceAll('"','""')+'"';
  const safe=s=>/^[\s]*[=+@\-]/.test(s)?"'"+s:s;
  const number=s=>{const n=parseNumber(s);if(n===null)return '';return language==='de'?String(n).replace('.',','):String(n)};
  return '\uFEFF'+[columns.map(x=>quote(safe(String(x)))).join(sep),...rows.filter(r=>r.some(v=>String(v).trim())).map(r=>r.map(v=>quote(number(v))).join(sep))].join('\r\n')+'\r\n';
}
