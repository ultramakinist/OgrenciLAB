// SPDX-License-Identifier: GPL-3.0-only
import {catalog} from './catalog.mjs';
// Independently authored drawing conventions. Not a certified standards library.
export const drawingProfiles={
 iec:{flow:'vertical',tr:'IEC / DIN',en:'IEC / DIN',control:'current-path'},
 ansi:{flow:'horizontal',tr:'ANSI / NEMA',en:'ANSI / NEMA',control:'ladder'}
};
export function defaultRotation(type,profile='iec'){
 const d=catalog[type];
 if(['source','junction','semiconductor','logicGate','logicInput','logicProbe','opAmp','digitalState','controlled','numericDisplay','electronicRelay'].includes(d.kind)||['ac1','ac3','pe','rectifier','sensor3','phaseRelay','psu','vfd','transformer','surge','motionDrive'].includes(d.shape))return 0;
 // Multi-pole power devices are drawn with parallel vertical current paths in either profile.
 if(d.shape==='motorAC'||d.power||['protection','conductor'].includes(d.kind)&&d.ports.length>2||['motorProt','rcd'].includes(d.shape))return 1;
 return profile==='iec'?1:0;
}
export function defaultMirror(type,profile){const d=catalog[type];return defaultRotation(type,profile)===1&&d.ports.length>2&&d.ports[0][0]===-40;}
export function displayTerminals(type,profile='iec'){
 const d=catalog[type];
 if(profile==='iec')return d.terminals;
 if(['contact2','contact3','contact4','overload','motorProt'].includes(type)){
   const n=d.ports.length/2;return Array.from({length:2*n},(_,i)=>i<n?'L'+(i+1):'T'+(i-n+1));
 }
 if(type==='motor3')return ['T1','T2','T3','PE'];
 if(type==='motor6')return ['T1','T2','T3','T4','T5','T6','PE'];
 // NEMA device-specific terminal identifiers are equipment-dependent.
 if(d.category==='sensor')return d.terminals;
 if(['switch','relay'].includes(d.kind)||d.coil||d.shape==='lamp')return d.terminals.map(()=> '');
 return d.terminals;
}
export function profileTag(type,profile='iec'){
 const d=catalog[type];if(profile==='iec')return d.tag;
 if(d.coil)return d.timer?'TR':d.shape==='solenoid'?'SOL':'CR';
 if(d.actuator==='limit')return 'LS';
 if(d.mark==='P'&&!d.sense)return 'PS';
 if(d.mark==='T'&&!d.sense)return 'TS';
 if(d.mark==='L'&&!d.sense)return 'LS';
 if(d.category==='sensor')return 'PX';
 if(d.kind==='switch')return d.actuator==='push'||d.actuator==='mushroom'?'PB':d.actuator==='limit'?'LS':d.category==='sensor'?'PS':'SS';
 if(d.kind==='relay')return d.protectionFeedback?'OL':d.timing?'TR':d.power?'M':'CR';
 if(d.shape==='lamp')return 'PL';
 if(d.shape==='fuse')return 'FU';
 if(['breaker','motorProt','rcd'].includes(d.shape))return 'CB';
 if(d.shape==='overload')return 'OL';
 return d.tag;
}
export function isPristineDemo(project,makeDemo){
 if(!project)return false;
 const expected=makeDemo(project.profile||'iec');
 return JSON.stringify(project.components)===JSON.stringify(expected.components)&&JSON.stringify(project.wires)===JSON.stringify(expected.wires);
}
