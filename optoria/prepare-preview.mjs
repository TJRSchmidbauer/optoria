/* SPDX-License-Identifier: Apache-2.0. Optoria preview packaging. */
import fs from 'node:fs';
import path from 'node:path';
const policy="default-src 'self'; connect-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' blob:; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; worker-src 'self' blob:; object-src 'none'; frame-src 'self'; base-uri 'self'; form-action 'self'";
function walk(dir) {
  for (const item of fs.readdirSync(dir,{withFileTypes:true})) {
    const file=path.join(dir,item.name);
    if(item.isDirectory()) walk(file);
    else if(file.endsWith('.html')) {
      let html=fs.readFileSync(file,'utf8');
      if(!/http-equiv=["']Content-Security-Policy/i.test(html)) html=html.replace(/<head(?:\s[^>]*)?>/i, m=>m+'<meta http-equiv="Content-Security-Policy" content="'+policy+'">');
      fs.writeFileSync(file,html);
    }
  }
}
fs.copyFileSync('optoria/preview.html','dist/legacy.html');
fs.copyFileSync('optoria/standalone/index.html','dist/index.html');
fs.copyFileSync('optoria/standalone/QR-LICENSE.txt','dist/QR-LICENSE.txt');
fs.copyFileSync('optoria/LICENSE-COMPLIANCE.md','dist/OPTORIA-LICENSE-COMPLIANCE.md');
fs.mkdirSync('dist/gallery',{recursive:true});
for(const f of fs.readdirSync('optoria/scenes')) if(f.endsWith('.json')) fs.copyFileSync(path.join('optoria/scenes',f),path.join('dist/gallery',f));
await import('./build-de-scenes.mjs');
walk('dist');
if(!fs.existsSync('dist/simulator/main.js')||!fs.existsSync('dist/LICENSE')) throw Error('Incomplete preview build');

await import('./qr-license.mjs');
await import('./font-license.mjs');
await import('./offline.mjs');
