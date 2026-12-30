// SPDX-License-Identifier: GPL-3.0-only
import {catalog} from './catalog.mjs';
import {variantGroups,lampTypes} from './component-config.mjs';
import {sensorTools,readSensorConfig,sensorType} from './sensor-config.mjs';
import {ports} from './engine.mjs';
import {pointOnWire} from './wire-topology.mjs';
import {defaultRotation,defaultMirror} from './profiles.mjs';
const isInline=d=>d.ports.length===2&&d.ports[0][1]===0&&d.ports[1][1]===0&&d.kind!=='source'&&d.kind!=='drawing'&&(d.shape!=='meter'||d.kind==='ammeter');
const axisOf=w=>w.a[0]===w.b[0]?1:0;
export function placementPose(project,type,p,requested={}){
 const d=catalog[type],base={rot:requested.rot??defaultRotation(type,project.profile),mirrorY:requested.mirrorY??defaultMirror(type,project.profile)};
 if(!d||requested.manual||!isInline(d))return base;
 const wires=project.wires.filter(w=>pointOnWire(p,w)),preferred=base.rot%2;
 if(wires.length){
  const check=pose=>inlinePlacement(project,{type,x:p[0],y:p[1],...pose},()=> '@pose-preview').kind;
  const alt={...base,rot:(base.rot+1)%4},a=check(base),b=check(alt);
  if((a!=='series'&&b==='series')||(a==='plain'&&b==='blocked')||(a==='plain'&&b==='plain'&&!wires.some(w=>axisOf(w)===preferred)))base.rot=alt.rot;
 }
 return base;
}
export function inlinePlacement(project,c,idFactory=()=>Math.random().toString(36).slice(2)){
 const d=catalog[c.type];if(!d||!isInline(d))return {kind:'plain',wires:project.wires};
 const [a,b]=ports(c),axis=a[0]===b[0]?1:a[1]===b[1]?0:-1;if(axis<0)return {kind:'plain',wires:project.wires};
 const other=1-axis,constant=a[other],lo=Math.min(a[axis],b[axis]),hi=Math.max(a[axis],b[axis]);
 const collinear=w=>axisOf(w)===axis&&w.a[other]===constant;
 const same=project.wires.filter(collinear),ranges=same.map(w=>[Math.min(w.a[axis],w.b[axis]),Math.max(w.a[axis],w.b[axis])]).sort((a,b)=>a[0]-b[0]);
 let covered=lo;for(const [l,h] of ranges){if(l<=covered&&h>covered)covered=h;if(covered>=hi)break}
 if(covered<hi)return {kind:'plain',wires:project.wires};
 const internal=p=>p[other]===constant&&p[axis]>lo&&p[axis]<hi;
 // Refuse when a branch or an existing component terminal would be cut.
 const otherWires=project.wires.filter(w=>!collinear(w));
 if(project.components.some(x=>ports(x).some(internal))||otherWires.some(w=>internal(w.a)||internal(w.b))||
  same.some(w=>[w.a,w.b].some(p=>internal(p)&&otherWires.some(x=>pointOnWire(p,x)))))
   return {kind:'blocked',wires:project.wires};
 const out=[],point=t=>axis===0?[t,constant]:[constant,t];
 for(const w of project.wires){
  if(!collinear(w)){out.push(w);continue}
  const start=w.a[axis],end=w.b[axis],l=Math.min(start,end),h=Math.max(start,end);
  if(h<=lo||l>=hi){out.push(w);continue}
  let parts=[];if(l<lo)parts.push([l,lo]);if(h>hi)parts.push([hi,h]);
  if(start>end)parts=parts.reverse().map(([x,y])=>[y,x]);
  parts.forEach(([x,y],i)=>out.push({...w,id:i===0?w.id:idFactory(),a:point(x),b:point(y)}));
 }
 return {kind:'series',wires:out};
}
// Wheel selects only intentional component families, never unrelated parts.
export const placementFamilies=[
 ...variantGroups.map(g=>g.choices.map(([k])=>k)),
 ['ac1','ac3'],['motor3','motor6'],['servoDC','pwmServo'],['terminal','terminal2'],lampTypes
].map(a=>a.filter(k=>Object.hasOwn(catalog,k))).filter(a=>a.length>1);
export function canCyclePlacement(type){return placementFamilies.some(a=>a.includes(type))||!!readSensorConfig(type)}
export function placementVariant(type,delta){
 if(!delta)return type;
 const step=delta>0?1:-1;
 const f=placementFamilies.find(a=>a.includes(type));
 if(f)return f[(f.indexOf(type)+step+f.length)%f.length];
 const cfg=readSensorConfig(type);
 if(!cfg)return type;
 const group=sensorTools.find(g=>g.kinds.includes(cfg.kind));
 if(!group)return type;
 if(group.kinds.length===1)return sensorType({...cfg,normal:cfg.normal==='NO'?'NC':'NO'});
 const kinds=group.kinds;
 return sensorType({...cfg,kind:kinds[(kinds.indexOf(cfg.kind)+step+kinds.length)%kinds.length]});
}
