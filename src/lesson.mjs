// SPDX-License-Identifier: GPL-3.0-only
import {validate} from './engine.mjs';
import {validateFaults} from './faults.mjs';
export const lessonFormat='ogrencilab-fault-lab';
export function validateLesson(raw){
 if(!raw||raw.format!==lessonFormat||raw.version!==1||typeof raw.title!=='string'||raw.title.length>120||typeof raw.task!=='string'||raw.task.length>2000)throw Error('Invalid fault exercise');
 if(raw.lock!=null&&(!/^[0-9a-f]{32}$/.test(raw.lock.salt)||!/^[0-9a-f]{64}$/.test(raw.lock.hash)))throw Error('Invalid teacher lock');
 const project=validate(raw.project),faults=validateFaults(project,raw.faults);
 if(!faults.length)throw Error('No faults in exercise');
 return {format:lessonFormat,version:1,title:raw.title,task:raw.task,project,faults,lock:raw.lock?{salt:raw.lock.salt,hash:raw.lock.hash}:null};
}
export function makeLesson(project,faults,title,task,lock=null){
 return validateLesson({format:lessonFormat,version:1,title,task,project:JSON.parse(JSON.stringify(project)),faults,lock});
}
export function appendLabMeasurement(log,entry){
 if(!entry||!['V','A','Ω','continuity','diode'].includes(entry.type))return log;
 return [...log,{type:entry.type,...(entry.acRms?{acRms:true,frequency:entry.frequency}:{}),status:entry.status||'ok',value:Number.isFinite(entry.value)?entry.value:null,pointA:entry.pointA||null,pointB:entry.pointB||null,wire:entry.wire||null,seconds:Math.max(0,Math.round(entry.seconds||0))}].slice(-250);
}
export function diagnosisReport(title,student,diagnosis,log){
 return {format:'ogrencilab-diagnosis-report',version:1,title,student:String(student).slice(0,100),diagnosis:String(diagnosis).slice(0,5000),measurements:log.slice(-250)};
}
// UI-only passcode barrier. The exercise contains the fault data locally;
// this is not a tamper-resistant assessment or encryption of the answer.
export async function lessonLock(pin,cryptoApi=globalThis.crypto,salt=null){
 if(!cryptoApi?.subtle||!cryptoApi.getRandomValues)throw Error('Browser does not support secure local hashing');
 if(typeof pin!=='string'||pin.length<4||pin.length>80)throw Error('Passcode length 4–80');
 const hex=a=>[...a].map(x=>x.toString(16).padStart(2,'0')).join('');
 if(salt==null)salt=hex(cryptoApi.getRandomValues(new Uint8Array(16)));
 const hash=hex(new Uint8Array(await cryptoApi.subtle.digest('SHA-256',new TextEncoder().encode(salt+':'+pin))));
 return {salt,hash};
}
export async function checkLessonLock(lock,pin,cryptoApi=globalThis.crypto){
 if(!lock)return true;
 try{return (await lessonLock(pin,cryptoApi,lock.salt)).hash===lock.hash}catch{return false}
}
