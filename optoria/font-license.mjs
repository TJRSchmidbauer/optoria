/* SPDX-License-Identifier: Apache-2.0. Ship the SIL Open Font License texts of the bundled Optoria fonts. */
import fs from 'node:fs';
const dir = 'src/app/optoria/fonts';
const licenses = fs.readdirSync(dir).filter(x => /^OFL-.*\.txt$/.test(x)).sort();
if (licenses.length < 3) throw Error('Font license texts missing');
fs.mkdirSync('dist/thirdparty/optoria', { recursive: true });
const text = licenses.map(f => '==== ' + f.replace(/^OFL-|\.txt$/g, '') + ' ====\n\n' + fs.readFileSync(dir + '/' + f, 'utf8').trim()).join('\n\n\n');
fs.writeFileSync('dist/thirdparty/optoria/fonts-OFL.txt',
  'Fonts bundled with Optoria (Space Grotesk, Atkinson Hyperlegible Next, Atkinson Hyperlegible Mono).\n'
  + 'Licensed under the SIL Open Font License, Version 1.1. Files taken unmodified from the Fontsource 5.3.1 variable packages.\n\n\n' + text + '\n');
