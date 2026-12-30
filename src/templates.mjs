// SPDX-License-Identifier: GPL-3.0-only
import {validate,empty} from './engine.mjs';
import {applyRailTemplate} from './rail-template.mjs';
import {validateTitleBlock} from './title-block.mjs';
export const templateFormat='electrical-lab-template',templateStorageKey='ogrencilab-templates-v1',templateLimit=40;
const templateClone=x=>JSON.parse(JSON.stringify(x));
export function templateProject(p){
 const q=templateClone(p);
 validate(q);
 return {format:'electrical-lab',version:2,profile:q.profile||'iec',name:typeof q.name==='string'?q.name.slice(0,160):'Project',components:q.components,wires:q.wires,titleBlock:validateTitleBlock(q.titleBlock)};
}
export function makeTemplate(p,name,category='general',id='template'){
 const label=String(name??'').trim();
 if(!label||label.length>100||!['general','rails'].includes(category)||typeof id!=='string'||!id||id.length>120)throw Error('Invalid template');
 return {format:templateFormat,version:1,id,name:label,category,project:templateProject(p)};
}
export function validateTemplate(x){
 if(!x||x.format!==templateFormat||x.version!==1||typeof x.name!=='string')throw Error('Invalid template file');
 return makeTemplate(x.project,x.name,x.category,x.id);
}
export function instantiateTemplate(t,newName){
 const q=templateProject(validateTemplate(t).project);q.name=String(newName||q.name||t.name).slice(0,160);return q;
}
export function builtinRailTemplate(profile,kind){
 if(!['control','automation','power'].includes(kind))throw Error('Unknown rail template');
 let n=0;return applyRailTemplate(empty(profile),profile,kind,()=> 'tpl-'+(++n));
}
export function loadTemplates(storage){
 try{const data=JSON.parse(storage.getItem(templateStorageKey)||'[]');if(!Array.isArray(data))return [];
 const out=[],ids=new Set();
 for(const x of data.slice(0,templateLimit)){try{const r=validateTemplate(x);if(!ids.has(r.id)){ids.add(r.id);out.push(r)}}catch{}}
 return out;}catch{return []}
}
export function saveTemplates(storage,records){
 try{if(!Array.isArray(records)||records.length>templateLimit)return false;const clean=records.map(validateTemplate);storage.setItem(templateStorageKey,JSON.stringify(clean));return true}catch{return false}
}
