/* SPDX-License-Identifier: Apache-2.0. Browser acceptance gate for the actual published bundle. */
import { chromium, webkit } from 'playwright';
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
const root=path.resolve('dist');
const mime={'.html':'text/html','.js':'application/javascript','.mjs':'application/javascript','.json':'application/json','.css':'text/css','.svg':'image/svg+xml','.woff2':'font/woff2','.png':'image/png','.wasm':'application/wasm'};
const server=createServer(async(req,res)=>{try{const u=new URL(req.url,'http://localhost');let p=path.resolve(root,'.'+decodeURIComponent(u.pathname));if(p!==root&&!p.startsWith(root+path.sep))throw Error('path');if((await fs.stat(p)).isDirectory())p=path.join(p,'index.html');res.setHeader('Content-Type',mime[path.extname(p)]||'application/octet-stream');res.end(await fs.readFile(p))}catch{res.statusCode=404;res.end('Not found')}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const base='http://127.0.0.1:'+server.address().port;
await fs.mkdir('browser-results',{recursive:true});
let failures=[];
for(const [name,engine,viewport,touch] of [['desktop',chromium,{width:1440,height:900},false],['tablet-landscape',webkit,{width:1180,height:820},true],['tablet-portrait',webkit,{width:820,height:1180},true],['phone',chromium,{width:390,height:844},true]]){
 let browser;
 try{
 browser=await engine.launch({headless:true});const context=await browser.newContext({viewport,hasTouch:touch,acceptDownloads:true});const page=await context.newPage();const errors=[],external=[];
 page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>{if(/^https?:/.test(r.url())&&!r.url().startsWith(base+'/'))external.push(r.url())});
 const click=async locator=>{await locator.waitFor({state:'visible',timeout:30000});if(touch)await locator.tap();else await locator.click()};
 await page.goto(base+'/');await click(page.getByRole('link',{name:'Labor öffnen'}));await page.locator('.o-header').waitFor({timeout:60000});
 await page.locator('.o-capsule').waitFor();
 await page.locator('.o-workspace').selectOption('learn');await page.locator('.o-lib-card').first().waitFor({timeout:30000});
 assert.ok(await page.locator('.o-lib-card').count()>=100,'complete task library');
 await page.screenshot({path:'browser-results/'+name+'-library.png'});
 await page.locator('.o-lib-show').first().click();await page.locator('.o-panel.is-open').waitFor();
 await page.locator('.o-workspace').selectOption('studio');await page.locator('.o-ex-group .o-lib-card').first().waitFor();
 await click(page.locator('.o-ex-group .o-lib-card').first());
 await page.locator('.o-project-tabs').waitFor();
 await click(page.getByRole('button',{name:'Neuer Versuch',exact:true}));
 assert.equal(await page.locator('.o-project-tabs button[aria-pressed]').count(),2);
 await click(page.locator('.o-project-tabs button[aria-pressed]').first());
 const download=page.waitForEvent('download');await click(page.getByRole('button',{name:'Projekt speichern',exact:true}));const file=await download;await file.saveAs('browser-results/'+name+'.optoria');const saved=JSON.parse(await fs.readFile('browser-results/'+name+'.optoria','utf8'));assert.equal(saved.tabs.length,2);assert.ok(saved.tabs[0].scene.objs.length>0);assert.equal(saved.tabs[1].scene.objs.length,0);
 await page.screenshot({path:'browser-results/'+name+'-studio.png'});
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,'horizontal viewport overflow');
 assert.deepEqual(external,[],'no external requests');assert.deepEqual(errors,[],'no uncaught browser errors');
 console.log('PASS',name);
 }catch(e){failures.push(name+': '+e.stack);console.error(failures.at(-1))}finally{await browser?.close()}
}
server.close();if(failures.length)process.exitCode=1;
