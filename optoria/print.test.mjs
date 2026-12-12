/* SPDX-License-Identifier: Apache-2.0 */
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {calibratedWidth,printPixels} from '../src/app/optoria/print-geometry.mjs';
import {withPngDpi} from '../src/app/optoria/png-dpi.mjs';
test('reference calibration is independent of viewport',()=>{
 assert.equal(calibratedWidth(200,100,10,.5),10);
 assert.equal(calibratedWidth(200,100,10,1),20);
 assert.throws(()=>calibratedWidth(200,0,10,1));
});
test('print dimensions and memory limits',()=>{
 assert.deepEqual(printPixels(12,.5,300),{width:1417,height:709});
 assert.throws(()=>printPixels(100,2,600));
 assert.throws(()=>printPixels(12,1,72));
});
test('PNG metadata insertion and replacement',()=>{
 const original=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jR1sAAAAASUVORK5CYII=','base64');
 const output=Buffer.from(withPngDpi(original,300));
 const p=output.indexOf('pHYs');
 assert.ok(p>0);assert.equal(output.readUInt32BE(p+4),11811);assert.equal(output.readUInt32BE(p+8),11811);assert.equal(output[p+12],1);
 const replaced=Buffer.from(withPngDpi(output,600));
 assert.equal(replaced.length,output.length);assert.equal(replaced.readUInt32BE(p+4),23622);
 assert.throws(()=>withPngDpi(original.subarray(0,20),300));
});
test('export file names carry the extension and stay path-safe',async()=>{
 const {fileSlug,exportFileName}=await import('../src/app/optoria/print-geometry.mjs');
 assert.equal(exportFileName('Sammellinse: Gegenstand in 2F','png'),'Sammellinse-Gegenstand-in-2F.png');
 assert.equal(exportFileName('bild.PNG','png'),'bild.png');
 assert.equal(exportFileName('../../etc/passwd','svg'),'etc-passwd.svg');
 assert.equal(exportFileName('   ','png'),'Optoria-Aufbau.png');
 assert.equal(fileSlug('a'.repeat(200)).length,80);
});
