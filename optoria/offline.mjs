/* SPDX-License-Identifier: Apache-2.0. Optoria offline packaging. */
import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
const files=[];
function collect(dir){for(const e of fs.readdirSync(dir,{withFileTypes:true})){const p=path.join(dir,e.name);if(e.isDirectory())collect(p);else if(!p.endsWith('.map')&&!p.endsWith('sw.js')&&!p.endsWith('.tar'))files.push(p)}}
collect('dist');
const urls=files.map(p=>p.slice(5)).filter(p=>/^(simulator\/|locales\/(de|en)\/|img\/|gallery\/|de\/gallery\/|modules\/|thirdparty\/optoria\/|index\.html$|LICENSE$|OPTORIA-)/.test(p));
const hash=createHash('sha256');for(const u of urls.sort()){hash.update(u);hash.update(fs.readFileSync(path.join('dist',u)))}
const version=hash.digest('hex').slice(0,20);
fs.writeFileSync('dist/sw.js',`/* SPDX-License-Identifier: Apache-2.0 */
const CACHE='optoria-'+${JSON.stringify(version)}, ROOT=self.registration.scope, URLS=${JSON.stringify(urls)};
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(CACHE);for(let i=0;i<URLS.length;i+=20)await c.addAll(URLS.slice(i,i+20).map(p=>new URL(p,ROOT).href));await self.skipWaiting();})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith('optoria-')&&key!==CACHE)await caches.delete(key);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||!u.href.startsWith(ROOT))return;e.respondWith((async()=>{const c=await caches.open(CACHE);let key=u.href;if(e.request.mode==='navigate'){u.search='';u.hash='';if(u.pathname.endsWith('/'))u.pathname+='index.html';key=u.href}const hit=await c.match(key);if(hit)return hit;return fetch(e.request)})())});
`);
console.log('Offline cache:',urls.length,'files',version);
