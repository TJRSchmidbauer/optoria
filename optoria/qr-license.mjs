/* SPDX-License-Identifier: Apache-2.0. Preserve third-party license in distribution. */
import fs from 'node:fs';
const root='optoria/qr-build/node_modules/qrcode-generator';
fs.mkdirSync('dist/thirdparty/optoria',{recursive:true});
fs.copyFileSync(root+'/qrcode.js','dist/thirdparty/optoria/qrcode.js');
const license=fs.readdirSync(root).find(x=>/^license(?:\.|$)/i.test(x));
if(license){
  fs.copyFileSync(root+'/'+license,'dist/thirdparty/optoria/qrcode-LICENSE.txt');
}else{
  // qrcode-generator 1.4.4 ships no LICENSE file; its source header and package.json declare MIT.
  // Keep the original header verbatim and add the MIT permission notice it refers to.
  const pkg=JSON.parse(fs.readFileSync(root+'/package.json','utf8'));
  const src=fs.readFileSync(root+'/qrcode.js','utf8');
  const header=src.slice(0,src.indexOf('var qrcode')).trim();
  const holder=(header.match(/Copyright \(c\) [^\n]+/)||[])[0];
  if(pkg.license!=='MIT'||!holder)throw Error('QR encoder license missing');
  fs.writeFileSync('dist/thirdparty/optoria/qrcode-LICENSE.txt',
`qrcode-generator ${pkg.version} (MIT). Original source header:

${header}

The MIT License

${holder}

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
`);
}
