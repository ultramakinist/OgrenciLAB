// SPDX-License-Identifier: GPL-3.0-only
// Session preferences are separate from the versioned circuit document.
export const workspaceDefaults=()=>({library:'dock',properties:'dock',swapped:false,toolbar:['new','open','save','undo','redo','select','join','rails','railTemplates','templates','copy','rotate','mirrorH','mirrorV','delete','pan','zoomExtents','meter','faultLab','assignment','run','stop'],intro:true,language:'tr',widths:{library:240,properties:240}});
export const customizationCommands=['new','open','save','demo','sensorDemo','rails','railTemplates','templates','titleBlock','printDrawing','assignment','import','undo','redo','select','selectAll','wire','wire3','join','copy','rotate','mirrorH','mirrorV','delete','grid','pan','zoomExtents','zoomSelection','zoomWindow','zoomPrevious','zoomReset','scopeOpen','meter','faultLab','dcExamples','acExamples','starDeltaDemo','faultDemo','run','stop','language','workspaceSettings','toolbarSettings'];
export function workspaceNormalize(raw){
 const d=workspaceDefaults(),o=raw&&typeof raw==='object'?raw:{};
 for(const key of ['library','properties'])if(['dock','auto','float','hidden'].includes(o[key]))d[key]=o[key];
 d.swapped=o.swapped===true; d.intro=o.intro!==false; d.language=o.language==='en'?'en':'tr';
 if(Array.isArray(o.toolbar)){
  // Recognize historical default toolbars (ordinary and three-phase wire)
  // without replacing deliberate user customization. Hat is permanently
  // available in the power strip and offers both cable counts.
  const current=workspaceDefaults().toolbar,previous=[...current];previous.splice(previous.indexOf('select')+1,0,'wire');
  const previous3=[...previous];previous3.splice(previous3.indexOf('wire')+1,0,'wire3');
  const legacy=[current,previous,previous3].flatMap(x=>[x,x.filter(k=>!['railTemplates','templates','assignment'].includes(k)),x.filter(k=>!['railTemplates','templates','assignment','rails'].includes(k)),x.filter(k=>k!=='rails')]);
  d.toolbar=legacy.some(x=>JSON.stringify(x)===JSON.stringify(o.toolbar))?current:[...new Set(o.toolbar.filter(k=>customizationCommands.includes(k)))];
 }
 for(const key of ['library','properties'])if(Number.isFinite(o.widths?.[key]))d.widths[key]=Math.max(150,Math.min(480,o.widths[key]));
 return d;
}
export function workspaceLoad(storage){try{return workspaceNormalize(JSON.parse(storage.getItem('ogrencilab-workspace-v1')||'null'))}catch{return workspaceDefaults()}}
export function workspaceSave(storage,prefs){try{storage.setItem('ogrencilab-workspace-v1',JSON.stringify(workspaceNormalize(prefs)));return true}catch{return false}}
export function toolbarMove(list,id,delta){const a=[...list],i=a.indexOf(id),j=i+delta;if(i<0||j<0||j>=a.length)return a;[a[i],a[j]]=[a[j],a[i]];return a}
