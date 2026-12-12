/* SPDX-License-Identifier: Apache-2.0. Optoria preview packaging. */
import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
// script-src: no 'unsafe-inline'; inline scripts are allowed by SHA-256 hash, computed per page below.
// 'unsafe-eval' is kept only if OPTORIA_CSP_EVAL=1.
const evalSrc=process.env.OPTORIA_CSP_EVAL==='1'?" 'unsafe-eval'":'';
const policyFor=html=>{const hashes=[...html.matchAll(/<script(?![^>]*\ssrc=)[^>]*>([\s\S]*?)<\/script>/gi)].map(m=>"'sha256-"+createHash('sha256').update(m[1]).digest('base64')+"'");return policy.replace('__SCRIPT__',["'self'",...new Set(hashes)].join(' ')+evalSrc+' blob:')};
const policy="default-src 'self'; connect-src 'self'; script-src __SCRIPT__; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; worker-src 'self' blob:; object-src 'none'; frame-src 'self'; base-uri 'self'; form-action 'self'";
function walk(dir) {
  for (const item of fs.readdirSync(dir,{withFileTypes:true})) {
    const file=path.join(dir,item.name);
    if(item.isDirectory()) walk(file);
    else if(file.endsWith('.html')) {
      let html=fs.readFileSync(file,'utf8');
      if(!/http-equiv=["']Content-Security-Policy/i.test(html)) html=html.replace(/<head(?:\s[^>]*)?>/i, m=>m+'<meta http-equiv="Content-Security-Policy" content="'+policyFor(html)+'">');
      fs.writeFileSync(file,html);
    }
  }
}
fs.copyFileSync('optoria/preview.html','dist/legacy.html');
const fontDir='src/app/optoria/fonts';
fs.mkdirSync('dist/thirdparty/optoria/fonts',{recursive:true});
for(const f of fs.readdirSync(fontDir)) if(f.endsWith('.woff2')||f.startsWith('OFL-')) fs.copyFileSync(path.join(fontDir,f),path.join('dist/thirdparty/optoria/fonts',f));
let standalone=fs.readFileSync('optoria/standalone/index.html','utf8');
standalone=standalone.replace("font-src 'none'","font-src 'self'").replace("connect-src 'none'","connect-src 'self'").replace("object-src 'none'","worker-src 'self'; frame-src 'self'; object-src 'none'");
const css=fs.readFileSync('src/app/optoria/optoria.css','utf8').split('/* ── Tokens:')[0].replaceAll("url('./fonts/","url('./thirdparty/optoria/fonts/");
standalone=standalone.replace('</style></head>',css+"\nbody{font-family:'Atkinson Hyperlegible Next',system-ui,sans-serif}h1,h2,h3,.brand,.logo{font-family:'Space Grotesk',system-ui,sans-serif;font-weight:500}"+'</style></head>');
const bridge=fs.readFileSync('optoria/scene-bridge.mjs','utf8').replaceAll('export function ','function ');
standalone=standalone.replace('</body>', '<script>(()=>{'+bridge+';window.optoriaFreeToEngine=freeToEngine;window.optoriaEngineToFree=engineToFree;})();</script></body>');
fs.writeFileSync('dist/prototype.html',standalone);
fs.copyFileSync('optoria/start.html','dist/index.html');
// GitHub Pages serves a bare LICENSE as application/octet-stream (download); .txt is shown in the browser.
fs.copyFileSync('LICENSE','dist/LICENSE.txt');
fs.copyFileSync('optoria/standalone/QR-LICENSE.txt','dist/QR-LICENSE.txt');
fs.copyFileSync('optoria/LICENSE-COMPLIANCE.md','dist/OPTORIA-LICENSE-COMPLIANCE.md');
fs.mkdirSync('dist/gallery',{recursive:true});
for(const f of fs.readdirSync('optoria/scenes')) if(f.endsWith('.json')) fs.copyFileSync(path.join('optoria/scenes',f),path.join('dist/gallery',f));
await import('./build-de-scenes.mjs');
walk('dist');
if(!fs.existsSync('dist/simulator/main.js')||!fs.existsSync('dist/LICENSE')||!fs.existsSync('dist/LICENSE.txt')) throw Error('Incomplete preview build');

await import('./qr-license.mjs');
await import('./font-license.mjs');
await import('./offline.mjs');
