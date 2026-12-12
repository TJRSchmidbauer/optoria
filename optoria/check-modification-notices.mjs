/* SPDX-License-Identifier: Apache-2.0. Optoria: list upstream files changed against the `original` branch that lack a modification notice (Apache-2.0 section 4b). */
// Usage: node optoria/check-modification-notices.mjs [baseRef]   (default origin/original). Exit code 1 if notices are missing.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
const base = process.argv[2] || 'origin/original';
const git = (...a) => execFileSync('git', a, { encoding: 'utf8', maxBuffer: 1 << 28 }).split('\n').filter(Boolean);
// Only files that exist in upstream and were modified (M). Added files are Optoria's own.
const changed = git('diff', '--name-only', '--diff-filter=M', base).filter(f => !f.startsWith('optoria/'));
const NOTICE = /modified for optoria/i;
const NO_COMMENTS = /\.(json|png|svg|woff2?|ico|jpg|lock)$|package-lock\.json$/; // listed in optoria/LICENSE-COMPLIANCE.md instead
const missing = [], listed = [];
const doc = fs.readFileSync('optoria/LICENSE-COMPLIANCE.md', 'utf8');
for (const f of changed) {
  const head = fs.readFileSync(f, 'utf8').slice(0, 600);
  if (NOTICE.test(head)) continue;
  if (NO_COMMENTS.test(f)) { (doc.includes('`' + f + '`') ? listed : missing).push(f); continue; }
  missing.push(f);
}
console.log(`Changed upstream files: ${changed.length}; JSON/binary listed in LICENSE-COMPLIANCE.md: ${listed.length}`);
if (missing.length) { console.log('Missing notice:\n  ' + missing.join('\n  ')); process.exit(1); }
console.log('All changed upstream files carry a notice or are listed.');
