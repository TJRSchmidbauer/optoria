/* SPDX-License-Identifier: Apache-2.0. Explicit calibration, never infer physical units from viewport zoom. */
export function calibratedWidth(cropUnits,referenceUnits,referenceCm,ratio){
 if(![cropUnits,referenceUnits,referenceCm,ratio].every(v=>typeof v==='number'&&Number.isFinite(v)&&v>0))throw Error('Invalid calibration');
 const cm=cropUnits/referenceUnits*referenceCm*ratio;
 if(!Number.isFinite(cm)||cm<.1||cm>100)throw Error('Invalid output width');
 return cm;
}
export function printPixels(widthCm,aspect,dpi){
 if(!Number.isFinite(widthCm)||widthCm<.1||widthCm>100||!Number.isFinite(aspect)||aspect<=0||![150,300,600].includes(dpi))throw Error('Invalid print dimensions');
 const width=Math.round(widthCm/2.54*dpi),height=Math.round(width*aspect);
 if(width<1||height<1||width>10000||height>10000||width*height>30000000)throw Error('Image too large');
 return {width,height};
}

/** Keeps file names safe and readable: no path characters, no dots at the start, bounded length. */
export function fileSlug(title, fallback = 'Optoria-Aufbau') {
  const s = String(title ?? '')
    .replace(/[\\/:*?"<>|\u0000-\u001f]+/g, ' ')
    .replace(/\s+/g, '-')
    .replace(/^[.\-]+|[.\-]+$/g, '')
    .slice(0, 80);
  return s || fallback;
}
/** Name for an export file: slug plus the extension, extension never doubled. */
export function exportFileName(title, ext) {
  const base = fileSlug(String(title ?? '').replace(new RegExp('\\.' + ext + '$', 'i'), ''));
  return base + '.' + ext;
}
