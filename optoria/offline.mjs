/* SPDX-License-Identifier: Apache-2.0. Optoria offline packaging. */
import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
const files=[];
function collect(dir){for(const e of fs.readdirSync(dir,{withFileTypes:true})){const p=path.join(dir,e.name);if(e.isDirectory())collect(p);else if(!p.endsWith('.map')&&!p.endsWith('sw.js')&&!p.endsWith('.tar'))files.push(p)}}
collect('dist');
const urls=files.map(p=>p.slice(5)).filter(p=>/^(simulator\/|locales\/(de|en)\/|img\/|gallery\/|de\/gallery\/|modules\/|thirdparty\/optoria\/|index\.html$|legacy\.html$|prototype\.html$|QR-LICENSE\.txt$|LICENSE(\.txt)?$|OPTORIA-)/.test(p));
// ace-editor chunks (hashed names, written to dist/ root by webpack) that the JSON code editor loads at runtime: worker and json mode.
const aceJson=files.filter(p=>/^dist[\\/][0-9a-f]{32}\.js$/.test(p)&&fs.readFileSync(p,'utf8').includes('ace/mode/json_worker')).map(p=>p.slice(5));
for(const u of aceJson) if(!urls.includes(u)) urls.push(u);
const core=urls.filter(p=>/^(index\.html$|thirdparty\/optoria\/fonts\/|QR-LICENSE\.txt$|LICENSE(\.txt)?$|prototype\.html$)/.test(p));
const engine=urls.filter(p=>!core.includes(p));
const hash=createHash('sha256');for(const u of urls.sort()){hash.update(u);hash.update(fs.readFileSync(path.join('dist',u)))}
const engineMB=Math.max(1,Math.round(engine.reduce((n,u)=>n+fs.statSync(path.join('dist',u)).size,0)/1048576));
for(const f of ['dist/index.html']){fs.writeFileSync(f,fs.readFileSync(f,'utf8').replaceAll('__OFFLINE_MB__',String(engineMB)))}
const engineBytes=engine.reduce((n,u)=>n+fs.statSync(path.join('dist',u)).size,0);
const version=hash.digest('hex').slice(0,20);
fs.writeFileSync('dist/sw.js',`/* SPDX-License-Identifier: Apache-2.0 */
const ROOT=self.registration.scope, PREFIX='optoria-v2-'+ROOT+'-', CACHE=PREFIX+${JSON.stringify(version)}, CORE=${JSON.stringify(core)}, ENGINE=${JSON.stringify(engine)}, ENGINE_BYTES=${engineBytes};
async function installList(list){const c=await caches.open(CACHE);for(let i=0;i<list.length;i+=15)await c.addAll(list.slice(i,i+15).map(p=>new URL(p,ROOT).href))}
self.addEventListener('install',e=>e.waitUntil((async()=>{await installList(CORE);await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith(PREFIX)&&k!==CACHE)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('message',e=>{if(e.data?.type==='INFO'){e.ports[0]?.postMessage({ok:true,version:CACHE,bytes:ENGINE_BYTES,files:ENGINE.length});return}if(e.data?.type==='INSTALL_ENGINE')e.waitUntil((async()=>{try{await installList(ENGINE);e.ports[0]?.postMessage({ok:true})}catch(err){e.ports[0]?.postMessage({ok:false,error:String(err)})}})())});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||!u.href.startsWith(ROOT))return;e.respondWith((async()=>{const c=await caches.open(CACHE);let key=u.href;if(e.request.mode==='navigate'){u.search='';u.hash='';if(u.pathname.endsWith('/'))u.pathname+='index.html';key=u.href;try{return await fetch(e.request)}catch(err){const hit=await c.match(key);if(hit)return hit;throw err}}const hit=await c.match(key);return hit||fetch(e.request)})())});
`);
console.log('Offline core:',core.length,'engine package:',engine.length,version);
