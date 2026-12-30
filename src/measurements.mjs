// SPDX-License-Identifier: GPL-3.0-only
import {probeDomain} from './transformer.mjs';
import {acProbeVoltage,acAbs} from './ac-models.mjs';
import {ports,key} from './engine.mjs';
export function probeAt(project,p,wireId){
 const w=project.wires.find(w=>w.id===wireId);
 if(w){
  const clamp=(v,a,b)=>Math.max(Math.min(a,b),Math.min(Math.max(a,b),v));
  return {point:[clamp(p[0],w.a[0],w.b[0]),clamp(p[1],w.a[1],w.b[1])],wireId:w.id};
 }
 if(project.components.some(c=>ports(c).some(q=>key(p)===key(q))))return {point:p};
 const ends=project.wires.filter(w=>key(w.a)===key(p)||key(w.b)===key(p));
 return ends.length?{point:p}:null;
}
function usableMeasurement(state){return state?.stable&&!state.short&&!state.limit&&!state.blocked}
export function probePotential(project,state,probe,domain=null){
 if(!probe||!usableMeasurement(state))return null;
 const p=probe.point,at=k=>(state.referenced?.[k]||domain&&state.potentialDomains?.[k]===domain)&&Number.isFinite(state.voltage?.[k])?state.voltage[k]:null;
 if(probe.wireId){
  const w=project.wires.find(w=>w.id===probe.wireId);if(!w)return null;
  const a=at(key(w.a)),b=at(key(w.b)),axis=w.a[0]===w.b[0]?1:0,t=(p[axis]-w.a[axis])/(w.b[axis]-w.a[axis]);
  if(state.wireFaults?.[w.id]==='open')return t<.5?a:t>.5?b:null;
  if(t<=0)return a;if(t>=1)return b;if(a===null||b===null)return null;return a+(b-a)*t;
 }
 return at(key(p));
}
export function probeVoltage(project,state,red,black){
 if(state?.ac){const p=acProbeVoltage(project,state,red,black);return p?acAbs(p):null}
 const r=probeDomain(project,state,red),q=probeDomain(project,state,black),domain=r&&r===q?r:null;const a=probePotential(project,state,red,domain),b=probePotential(project,state,black,domain);
 return a===null||b===null?null:a-b;
}
export function probeCurrent(project,state,wireId){
 if(!usableMeasurement(state)||!project.wires.some(w=>w.id===wireId))return null;
 return Number.isFinite(state.wireCurrent?.[wireId])?state.wireCurrent[wireId]:null;
}
