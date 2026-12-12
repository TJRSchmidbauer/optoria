/* SPDX-License-Identifier: Apache-2.0. PNG physical resolution metadata. */
const signature=[137,80,78,71,13,10,26,10];
function crc(bytes){let c=0xffffffff;for(const b of bytes){c^=b;for(let i=0;i<8;i++)c=(c>>>1)^((c&1)?0xedb88320:0)}return(c^0xffffffff)>>>0}
export function withPngDpi(bytes,dpi){
 if(!signature.every((b,i)=>bytes[i]===b)||![150,300,600].includes(dpi))throw Error('Invalid PNG or DPI');
 const chunk=new Uint8Array(21),v=new DataView(chunk.buffer);v.setUint32(0,9);chunk.set([112,72,89,115],4);const ppm=Math.round(dpi/.0254);v.setUint32(8,ppm);v.setUint32(12,ppm);chunk[16]=1;v.setUint32(17,crc(chunk.subarray(4,17)));
 const parts=[bytes.subarray(0,8)];let p=8,found=false,end=false;const view=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength);
 while(p+12<=bytes.length){const n=view.getUint32(p),next=p+12+n;if(next>bytes.length)throw Error('Truncated PNG');const type=String.fromCharCode(...bytes.subarray(p+4,p+8));if(type!=='pHYs')parts.push(bytes.subarray(p,next));if(type==='IHDR'){parts.push(chunk);found=true}p=next;if(type==='IEND'){end=true;break}}
 if(!found||!end)throw Error('Invalid PNG chunks');const out=new Uint8Array(parts.reduce((s,x)=>s+x.length,0));let offset=0;for(const part of parts){out.set(part,offset);offset+=part.length}return out
}
