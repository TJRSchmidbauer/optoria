/* SPDX-License-Identifier: Apache-2.0. Browser acceptance gate for the actual published bundle.
 * Selectors use data-testid, roles and URLs, not German texts, so the checks survive copy edits.
 * OPTORIA_BASE=http://localhost:8101/optoria  runs against an already running preview server instead of serving dist/. */
import { chromium, webkit } from 'playwright';
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
const root=path.resolve('dist');
const mime={'.html':'text/html','.js':'application/javascript','.mjs':'application/javascript','.json':'application/json','.css':'text/css','.svg':'image/svg+xml','.woff2':'font/woff2','.png':'image/png','.wasm':'application/wasm','.txt':'text/plain'};
let server,base=(process.env.OPTORIA_BASE||'').replace(/\/$/,'');
if(!base){
 server=createServer(async(req,res)=>{try{const u=new URL(req.url,'http://localhost');let p=path.resolve(root,'.'+decodeURIComponent(u.pathname));if(p!==root&&!p.startsWith(root+path.sep))throw Error('path');if((await fs.stat(p)).isDirectory())p=path.join(p,'index.html');res.setHeader('Content-Type',mime[path.extname(p)]||'application/octet-stream');res.end(await fs.readFile(p))}catch{res.statusCode=404;res.end('Not found')}});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 base='http://127.0.0.1:'+server.address().port;
}
const origin=new URL(base).origin;
await fs.mkdir('browser-results',{recursive:true});
let failures=[];
const only=process.env.OPTORIA_ONLY;
for(const [name,engine,viewport,touch] of [['desktop',chromium,{width:1440,height:900},false],['tablet-landscape',webkit,{width:1180,height:820},true],['tablet-portrait',webkit,{width:820,height:1180},true],['phone',chromium,{width:390,height:844},true]].filter(d=>!only||only.split(',').includes(d[0]))){
 let browser;
 try{
 browser=await engine.launch({headless:true});const context=await browser.newContext({viewport,hasTouch:touch,acceptDownloads:true,locale:'de-DE'});const page=await context.newPage();const errors=[],external=[];
 page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error'&&/Content Security Policy|Refused to/i.test(m.text()))errors.push(m.text())});page.on('request',r=>{if(/^https?:/.test(r.url())&&!r.url().startsWith(origin+'/'))external.push(r.url())});
 page.on('dialog',d=>d.accept());
 const click=async locator=>{await locator.waitFor({state:'visible',timeout:30000});if(touch)await locator.tap();else await locator.click()};
 const query=()=>new URL(page.url()).searchParams;
 const menuItem=async(menu,item)=>{await click(page.getByTestId('menu-'+menu));await click(page.getByTestId('item-'+item))};
 // Start page: opens the lab, language toggle works
 await page.goto(base+'/?de');
 await click(page.locator('a[data-ws="lab"]'));
 await page.locator('[data-testid=workspace]:visible').waitFor({timeout:60000});
 await page.locator('.o-capsule').waitFor();
 assert.match(page.url(),/\?de(&|$)/,'bare ?de language token');
 // Undo after drawing
 await click(page.getByTestId('tool-Mirror'));
 await page.locator('[data-testid="tool-Mirror"][aria-checked="true"]').waitFor();
 await page.waitForTimeout(500);
 const x=viewport.width*0.25,y=viewport.height*0.4;
 await page.mouse.move(x,y);await page.mouse.down();await page.mouse.move(x+80,y+40,{steps:6});await page.mouse.up();
 await page.waitForFunction(()=>!document.querySelector('[data-testid="undo"]').disabled,null,{timeout:10000});
 for(let i=0;i<5&&!(await page.getByTestId('undo').isDisabled());i++){await click(page.getByTestId('undo'));await page.waitForTimeout(200)}
 assert.ok(await page.getByTestId('undo').isDisabled(),'undo reaches the start of the history');
 assert.ok(!(await page.getByTestId('redo').isDisabled()),'redo is available after undo');
 // Export as PNG: the file name ends with .png
 await menuItem('file','export');
 {const c=page.getByTestId('export-collapse');await c.waitFor();if(await c.getAttribute('aria-expanded')==='false')await click(c)}
 {const q=page.waitForEvent('download');await click(page.getByTestId('export-quick-png'));assert.match((await q).suggestedFilename(),/\.png$/i,'quick export keeps the dialog open and saves a PNG');await page.getByTestId('export-run').waitFor()}
 await click(page.getByTestId('export-fmt-png'));const png=page.waitForEvent('download');await click(page.getByTestId('export-run'));const pngFile=await png;
 assert.match(pngFile.suggestedFilename(),/\.png$/i,'export file name ends with .png');
 await pngFile.saveAs('browser-results/'+name+'-export.png');
 await page.keyboard.press('Escape');
 // Language switch keeps workspace, survives reload
 await page.goto(base+'/simulator/?de&workspace=learn');
 await page.getByTestId('task-card').first().waitFor({timeout:30000});
 assert.ok(await page.getByTestId('task-card').count()>=100,'complete task library');
 await page.screenshot({path:'browser-results/'+name+'-library.png'});
 await click(page.getByTestId('task-card').first());
 await page.getByTestId('task-title').waitFor();
 assert.ok(query().get('task'),'task id in URL');
 const task=query().get('task');
 await menuItem('more','language');
 await page.waitForFunction(()=>document.documentElement.lang==='en',null,{timeout:30000});
 await page.locator('[data-testid=workspace]:visible').waitFor({timeout:60000});
 assert.match(page.url(),/\?en(&|$)/);assert.equal(query().get('workspace'),'learn');assert.equal(query().get('task'),task);
 await page.reload();await page.locator('[data-testid=workspace]:visible').waitFor({timeout:60000});
 assert.equal(await page.evaluate(()=>document.documentElement.lang),'en','language survives reload');
 assert.equal(await page.locator('[data-testid=workspace]:visible').evaluate(el=>el.tagName==='SELECT'?el.value:el.querySelector('[aria-checked=true]').dataset.ws),'learn');
 await page.getByTestId('task-title').waitFor();
 // Back to German via a legacy-style URL (?de=) also works
 await page.goto(base+'/simulator/?de=&workspace=lab');await page.locator('[data-testid=workspace]:visible').waitFor({timeout:60000});
 assert.equal(await page.evaluate(()=>document.documentElement.lang),'de');
 // Studio: tabs and project file
 await page.locator('[data-testid=workspace]:visible').evaluate(el=>el.tagName==='SELECT'||true);{const w=page.locator('select[data-testid=workspace]:visible');if(await w.count())await w.selectOption('studio');else await click(page.locator('.o-wseg button[data-ws=studio]'));}await page.locator('.o-ex-group .o-lib-card').first().waitFor();
 await click(page.locator('.o-ex-group .o-lib-card').first());
 await page.locator('.o-project-tabs').waitFor();
 await click(page.getByTestId('project-new'));
 assert.equal(await page.getByTestId('project-tab').count(),2);
 await click(page.getByTestId('project-tab').first());
 if(await page.getByTestId('studio-construction').isVisible()){await click(page.getByTestId('studio-construction'));await page.locator('.o-sheet-scrim .o-ex-group').first().waitFor();await page.keyboard.press('Escape');await page.locator('.o-sheet-scrim').waitFor({state:'detached'})}
 const download=page.waitForEvent('download');await click(page.getByTestId('project-save'));const file=await download;await file.saveAs('browser-results/'+name+'.optoria');const saved=JSON.parse(await fs.readFile('browser-results/'+name+'.optoria','utf8'));assert.equal(saved.tabs.length,2);assert.ok(saved.tabs[0].scene.objs.length>0);assert.equal(saved.tabs[1].scene.objs.length,0);
 await page.screenshot({path:'browser-results/'+name+'-studio.png'});
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,'horizontal viewport overflow');
 // License file is shown as text, not downloaded
 const lic=await page.request.get(base+'/LICENSE.txt');assert.ok((lic.headers()['content-type']||'').startsWith('text/plain')||!process.env.OPTORIA_BASE,'LICENSE.txt is text');assert.ok((await lic.text()).includes('Apache License'));
 assert.deepEqual(external,[],'no external requests');assert.deepEqual(errors,[],'no uncaught browser errors');
 console.log('PASS',name);
 }catch(e){failures.push(name+': '+e.stack);console.error(failures.at(-1))}finally{await browser?.close()}
}
server?.close();if(failures.length)process.exitCode=1;
