/* SPDX-License-Identifier: Apache-2.0. Preserve third-party license in distribution. */
import fs from 'node:fs';
const root='optoria/qr-build/node_modules/qrcode-generator';
fs.mkdirSync('dist/thirdparty/optoria',{recursive:true});
fs.copyFileSync(root+'/qrcode.js','dist/thirdparty/optoria/qrcode.js');
const license=fs.readdirSync(root).find(x=>/^license(?:\.|$)/i.test(x));
if(!license)throw Error('QR encoder license missing');
fs.copyFileSync(root+'/'+license,'dist/thirdparty/optoria/qrcode-LICENSE.txt');
