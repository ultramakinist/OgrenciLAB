// SPDX-License-Identifier: GPL-3.0-only
import {pointOnWire} from './wire-topology.mjs';
import {catalog} from './catalog.mjs';
import {ports,key} from './engine.mjs';
import {defaultRotation,defaultMirror} from './profiles.mjs';
import {componentTools} from './component-config.mjs';

// Presentation model only: stable catalog type IDs are still the persisted,
// simulated and rendered components. The UI exposes choices, not combinations.
export const sensorKinds=[
 {id:'inductive',tr:'Endüktif',en:'Inductive',electronic:true},
 {id:'capacitive',tr:'Kapasitif',en:'Capacitive',electronic:true},
 {id:'magnetic',tr:'Manyetik (elektronik)',en:'Magnetic (solid state)',electronic:true},
 {id:'reed',tr:'Manyetik reed',en:'Magnetic reed'},
 {id:'photo',tr:'Optik',en:'Photoelectric',electronic:true,optical:true},
 {id:'laser',tr:'Lazer',en:'Laser',electronic:true,optical:true},
 {id:'ultrasonic',tr:'Ultrasonik',en:'Ultrasonic',electronic:true},
 {id:'prox',tr:'Genel yaklaşım',en:'Generic proximity'},
 {id:'limit',tr:'Mekanik sınır anahtarı',en:'Mechanical limit switch'},
 {id:'pressure',tr:'Basınç',en:'Pressure'},
 {id:'temp',tr:'Sıcaklık',en:'Temperature'},
 {id:'level',tr:'Seviye',en:'Level'}
];
export const opticalModes=[
 {id:'Diffuse',tr:'Cisimden yansımalı',en:'Diffuse'},
 {id:'Retro',tr:'Reflektörlü',en:'Retro-reflective'},
 {id:'Beam',tr:'Karşılıklı (alıcı)',en:'Through-beam (receiver)'}
];
const sensorLegacy={
 limitNO:'limit',limitNC:'limit',proxNO:'prox',proxNC:'prox',
 pressure:'pressure',pressureNC:'pressure',temp:'temp',tempNO:'temp',level:'level',levelNC:'level'
};
export function readSensorConfig(type){
 const d=catalog[type];if(!d||d.category!=='sensor')return null;
 const sense=d.sense||sensorLegacy[type];if(!sense)return null;
 const optical=sense.startsWith('photo')?'photo':sense.startsWith('laser')?'laser':null;
 return {kind:optical||sense,mode:optical?sense.slice(optical.length):'Diffuse',normal:d.normal?'NC':'NO',output:d.output||'ideal2'};
}
export function sensorOutputOptions(kind){
 return sensorKinds.find(x=>x.id===kind)?.electronic?['ideal2','PNP','NPN']:['ideal2'];
}
export function normalizeSensorConfig(config){
 const kind=sensorKinds.some(k=>k.id===config.kind)?config.kind:'inductive';
 return {kind,mode:opticalModes.some(m=>m.id===config.mode)?config.mode:'Diffuse',normal:config.normal==='NC'?'NC':'NO',output:sensorOutputOptions(kind).includes(config.output)?config.output:'ideal2'};
}
export function sensorType(config){
 const {kind,mode,normal,output}=normalizeSensorConfig(config);
 if(kind==='pressure')return normal==='NC'?'pressureNC':'pressure';
 if(kind==='temp')return normal==='NC'?'temp':'tempNO';
 if(kind==='level')return normal==='NC'?'levelNC':'level';
 if(kind==='limit'||kind==='prox')return kind+normal;
 const family=kind==='photo'||kind==='laser'?kind+mode:kind;
 const type=family+(output==='ideal2'?'':output)+normal;
 if(!Object.hasOwn(catalog,type))throw Error('Missing sensor variant: '+type);
 return type;
}
export const sensorTools=[
 {type:'inductiveNO',tr:'Algılama sensörü',en:'Detection sensor',kinds:['inductive','capacitive','magnetic','reed','photo','laser','ultrasonic','prox']},
 {type:'limitNO',tr:'Mekanik sınır anahtarı',en:'Mechanical limit switch',kinds:['limit']},
 {type:'pressure',tr:'Proses şalteri',en:'Process switch',kinds:['pressure','temp','level']}
];
export function libraryTools(){
 const others=componentTools();
 const sensors=sensorTools.map(tool=>{
   const variants=Object.keys(catalog).filter(type=>tool.kinds.includes(readSensorConfig(type)?.kind));
   return {...tool,category:'sensor',model:'sim',configurable:true,search:tool.tr+' '+tool.en+' '+variants.map(type=>catalog[type].tr+' '+catalog[type].en+' '+type).join(' ')};
 });
 return [...others,...sensors];
}
export function sensorChange(project,component,config){
 const type=sensorType(config),old=readSensorConfig(component.type);
 if(!old)return {ok:false,reason:'notSensor'};
 if(type===component.type)return {ok:true,changes:null};
 const current=catalog[component.type],next=catalog[type],profile=project.profile||'iec';
 // Same 2-terminal or same 3-terminal logical topology: terminal positions and wires stay exact.
 if(current.ports.length===next.ports.length)return {ok:true,changes:{type}};
 const oldPorts=ports(component),touches=p=>project.wires.some(w=>pointOnWire(p,w));
 const otherPorts=new Set(project.components.filter(c=>c.id!==component.id).flatMap(c=>ports(c).map(key)));
 if(oldPorts.some(p=>touches(p)||otherPorts.has(key(p))))return {ok:false,reason:'sensorDisconnect'};
 const changes={type,rot:defaultRotation(type,profile),mirrorY:defaultMirror(type,profile)};
 if(ports({...component,...changes}).some(p=>touches(p)||otherPorts.has(key(p))))return {ok:false,reason:'sensorCollision'};
 return {ok:true,changes};
}
