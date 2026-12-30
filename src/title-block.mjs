// SPDX-License-Identifier: GPL-3.0-only
export const titleBlockFields=['organization','drawingTitle','drawingNumber','author','checkedBy','date','revision','sheet'];
export function defaultTitleBlock(){return Object.fromEntries(titleBlockFields.map(k=>[k,'']))}
export function validateTitleBlock(raw){
 if(raw==null)return defaultTitleBlock();
 if(typeof raw!=='object'||Array.isArray(raw))throw Error('Invalid title block');
 const out=defaultTitleBlock();
 for(const k of titleBlockFields)if(raw[k]!=null){
  if(typeof raw[k]!=='string'||raw[k].length>160)throw Error('Invalid title block field: '+k);
  out[k]=raw[k];
 }
 return out;
}
