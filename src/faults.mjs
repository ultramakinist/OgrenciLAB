// SPDX-License-Identifier: GPL-3.0-only
import {catalog} from './catalog.mjs';
// All faults are overlays; the original schematic remains intact.
export function allowedFaultKinds(target){
 if(!target)return [];
 if(Array.isArray(target.a)&&Array.isArray(target.b))return ['open','highResistance'];
 const d=catalog[target.type];if(!d||d.model!=='sim')return [];
 if(['source','acsource'].includes(d.kind))return target.type==='ac3'?['sourceOff','phaseL1','phaseL2','phaseL3','phaseSag','phaseReverse']:['sourceOff'];
 if(d.kind==='induction')return ['open','highResistance','lockedRotor'];
 if(['switch','relay','protection','conductor','sensor3'].includes(d.kind))return ['stuckOpen','stuckClosed','highResistance',...(d.pairs?.length===3?['phaseL1','phaseL2','phaseL3']:[])];
 if(['load','ammeter','diode','capacitor','inductor','potentiometer','motor','induction','stepper','servo','pwmServo'].includes(d.kind)){
   return d.ports.length===2?['open','highResistance','short']:['open','highResistance'];
 }
 return [];
}
export function validateFaults(project,raw){
 if(!Array.isArray(raw)||raw.length>100)throw Error('Invalid fault list');
 const targets=new Map([...project.components,...project.wires].map(c=>[c.id,c])),seen=new Set();
 return raw.map(f=>{
  if(!f||seen.has(f.target)||!allowedFaultKinds(targets.get(f.target)).includes(f.kind))throw Error('Invalid fault target or kind');
  if(f.kind==='highResistance'&&(!Number.isFinite(f.value)||f.value<.1||f.value>1e7))throw Error('Invalid fault resistance');
  seen.add(f.target);return {target:f.target,kind:f.kind,...(f.kind==='highResistance'?{value:f.value}:{})};
 });
}
export function faultMap(faults=[]){return new Map(faults.map(f=>[f.target,f]))}
export const phaseFaultIndex=f=>['phaseL1','phaseL2','phaseL3'].indexOf(f?.kind);
export function faultContact(f,normal,pole=-1){return f?.kind==='stuckOpen'||(pole>=0&&phaseFaultIndex(f)===pole)?false:f?.kind==='stuckClosed'?true:normal}
export function wireFaultResistance(f){return f?.kind==='open'?null:.02+(f?.kind==='highResistance'?f.value:0)}
