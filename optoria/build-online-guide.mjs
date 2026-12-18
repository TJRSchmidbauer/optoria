/* SPDX-License-Identifier: Apache-2.0. Public teacher handout, distinct from private answer keys. */
import fs from 'node:fs';
import { marked } from 'marked';
const renderer = new marked.Renderer();
const ids = new Map();
renderer.heading = function({tokens, depth}) {
 const html = this.parser.parseInline(tokens);
 const base = html.replace(/<[^>]*>/g,'').toLowerCase().replace(/[^\p{L}\p{N} _-]/gu,'').trim().replace(/ +/g,'-');
 const count = ids.get(base)||0; ids.set(base,count+1);
 return '<h'+depth+' id="'+base+(count?'-'+count:'')+'">'+html+'</h'+depth+'>';
};
const md=fs.readFileSync('docs/lehrerhandreichung.md','utf8').replaceAll('../optoria/screenshots/','guide-images/');
fs.mkdirSync('dist/guide-images',{recursive:true});
for(const f of fs.readdirSync('optoria/screenshots'))if(f.endsWith('.png'))fs.copyFileSync('optoria/screenshots/'+f,'dist/guide-images/'+f);
fs.writeFileSync('dist/lehrerhandreichung.html','<!doctype html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Optoria – Lehrerhandreichung</title><style>body{font:16px/1.6 system-ui;color:#2e2a28;background:#fbf4ec;max-width:900px;margin:auto;padding:20px}img{max-width:100%;height:auto}table{border-collapse:collapse;display:block;overflow:auto}td,th{border:1px solid #cfc4b9;padding:6px;text-align:left}a{color:#a0502c}blockquote{border-left:4px solid #f6b48f;padding-left:16px}h1,h2,h3{line-height:1.2} @media print{body{background:white;color:black}img{break-inside:avoid}h2,h3{break-after:avoid}}</style></head><body><p><a href="./">Optoria</a></p>'+marked.parse(md,{renderer})+'</body></html>');
