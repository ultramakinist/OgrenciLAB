// SPDX-License-Identifier: GPL-3.0-only
import {dcExample,motionExample} from './dc-models.mjs';
import {semiconductorExample} from './semiconductors.mjs';
import {acExample} from './ac-models.mjs';
import {circuitJsReadyEntries} from './circuitjs-lessons.mjs';
import {circuitJsArchive,circuitJsConvertedProjects} from './circuitjs-catalog.mjs';
import {transformerExample,digitalExample,magneticExample} from './v022-examples.mjs';
import {demo,sensorDemo,key} from './engine.mjs';
export function electronicExample(kind,profile='iec'){
 if(kind==='triacAC'){
  const p=semiconductorExample('triac','iec');p.solver='electronic';p.name='Electronic · TRIAC AC';
  Object.assign(p.components.find(c=>c.id==='supply'),{type:'ac1',acVoltage:12,tag:'12 V~'});
  p.wires.shift();for(const [i,a,b] of [[1,[100,60],[100,20]],[2,[100,20],[680,20]],[3,[680,20],[680,60]],[4,[120,60],[120,500]],[5,[120,500],[100,500]]])p.wires.push({id:'extra-'+i,a,b});
  if(profile==='ansi'){const turn=([x,y])=>[y+120,800-x];for(const o of p.components){[o.x,o.y]=turn([o.x,o.y]);o.rot=(o.rot+3)%4}for(const v of p.wires){v.a=turn(v.a);v.b=turn(v.b)}}p.profile=profile;return p;
 }

 if(['bjt','mosfet','scr','triac'].includes(kind))return {...semiconductorExample(kind,profile),solver:'electronic',name:'Electronic · '+kind.toUpperCase()};
 if(['rc','rl','led'].includes(kind))return {...dcExample(kind,profile),solver:'electronic',name:'Electronic · '+kind.toUpperCase()};
 if(kind==='acRL')return {...acExample('rl',profile),solver:'electronic',name:'Electronic · AC RL'};
 const p={format:'electrical-lab',version:2,profile,solver:'electronic',name:kind==='filtered'?'Electronic · rectifier + C':'Electronic · half-wave rectifier',components:[],wires:[]};
 if(!['halfWave','filtered'].includes(kind))throw Error('Unknown electronic example');
 const c=(id,type,x,y,tag,a={})=>p.components.push({id,type,x,y,tag,rot:0,...a});
 const w=(...ps)=>{for(let i=1;i<ps.length;i++)if(key(ps[i-1])!==key(ps[i]))p.wires.push({id:'ew'+(p.wires.length+1),a:ps[i-1],b:ps[i]})};
 c('ac','ac1',80,60,'G1',{acVoltage:12});
 c('diode','diode',300,180,'D1',{rot:1});
 c('load','resistor',300,360,'R1',{rot:1,r:1000});
 w([80,80],[80,100],[300,100],[300,140]);w([300,220],[300,280],[300,320]);w([300,400],[300,460],[100,460],[100,80]);
 if(kind==='filtered'){c('filter','capacitor',520,360,'C1',{rot:1,capacitance:100});w([300,280],[520,280],[520,320]);w([520,400],[520,460],[300,460])}
 if(profile==='ansi'){const turn=([x,y])=>[y+100,720-x];for(const o of p.components){[o.x,o.y]=turn([o.x,o.y]);o.rot=(o.rot+3)%4}for(const v of p.wires){v.a=turn(v.a);v.b=turn(v.b)}}
 return p;
}
// Native, original examples; no upstream circuit files redistributed in V0.18.
export const readyCircuitEntries=[
 ['transformerSatNative','transformers',3,'Trafo · doyum ve histerezis','Transformer · saturation and hysteresis',p=>magneticExample(p)],
 ['transformer3SatNative','transformers',3,'Üç faz · doyumlu trafo bankası','Three-phase saturable transformer bank',p=>magneticExample(p,true)],
 ['transformer230','transformers',1,'230 / 24 V transformatör','230 / 24 V transformer',p=>transformerExample('single',p)],
 ['transformer3YY','transformers',3,'Üç faz Y/Y transformatör','Three-phase Y/Y transformer',p=>transformerExample('three',p)],
 ['transformerTime','transformers',2,'Transformatör · zaman alanı','Transformer · transient',p=>transformerExample('transient',p)],
 ['flipDNative','logic',2,'D flip-flop · örnekle ve sakla','D flip-flop · sample and hold',p=>digitalExample('flip',p)],
 ['timer555Native','timing',2,'555 · astable osilatör','555 · astable oscillator',p=>digitalExample('timer',p)],
 ...circuitJsReadyEntries,
 ...circuitJsConvertedProjects.map(({id,project})=>{const r=circuitJsArchive.find(x=>x.id===id);return ['cj-'+id,r.topic,r.level,r.tr,r.en,profile=>({...JSON.parse(JSON.stringify(project)),profile}),{source:'circuitjs',file:r.file,converted:true,fixedSweep:r.reason==='fixedSweep'}]}),
 ['starter','control',1,'START–STOP mühürleme','START–STOP seal-in',demo],
 ['sensors','control',1,'Sensörler','Sensors',sensorDemo],
 ...[['divider',1,'Gerilim bölücü','Voltage divider'],['led',1,'LED ve direnç','LED & resistor'],['rc',2,'RC şarj','RC charging'],['rl',2,'RL akım artışı','RL current rise']].map(([k,l,tr,en])=>['dc-'+k,'dc',l,tr,en,p=>dcExample(k,p)]),
 ...[['timedStartDCOn',2,'TON mühürlemeli','TON seal-in'],['timedStartDCOff',2,'TOF mühürlemeli','TOF seal-in']].map(([k,l,tr,en])=>[k,'control',l,tr,en,p=>acExample(k,p)]),
 ...[['resistive',1,'AC direnç','AC resistance'],['rl',2,'AC RL','AC RL'],['rc',2,'AC RC','AC RC'],['star',2,'Üç faz yıldız','Three-phase star'],['starFloating',3,'Nötrsüz yıldız','Floating star'],['delta',2,'Üçgen yük','Delta load']].map(([k,l,tr,en])=>['ac-'+k,'ac',l,tr,en,p=>acExample(k,p)]),
 ...[['dol',2,'Asenkron direkt yol verme','Direct-on-line motor'],['reverse',3,'İleri / geri','Forward / reverse'],['starDelta',3,'Yıldız / üçgen','Star / delta'],['phaseProtection',3,'Faz koruma','Phase protection']].map(([k,l,tr,en])=>[k,'motor',l,tr,en,p=>acExample(k,p)]),
 ...[['motor',1,'DC motor','DC motor'],['stepper',2,'Step motor','Stepper'],['servo',2,'Analog servo','Analog servo'],['microstep',3,'Mikrostep','Microstep'],['pwm',3,'PWM servo','PWM servo']].map(([k,l,tr,en])=>[k,'motor',l,tr,en,p=>motionExample(k,p)]),
 ...[['led',1,'PN jonksiyon / LED','PN junction / LED'],['rc',2,'Kondansatör geçişi','Capacitor transient'],['rl',2,'Bobin geçişi','Inductor transient'],['halfWave',2,'Yarım dalga doğrultucu','Half-wave rectifier'],['filtered',3,'Filtreli doğrultucu','Filtered rectifier'],['acRL',2,'AC RL gerçek dalga','AC RL waveform'],['bjt',2,'NPN transistör','NPN transistor'],['mosfet',2,'MOSFET','MOSFET'],['scr',3,'SCR tutma (DC)','SCR holding (DC)'],['triac',3,'TRIAK tutma (DC)','TRIAC holding (DC)'],['triacAC',3,'TRIAK AC · akım sıfır geçişi','TRIAC AC · current zero crossing']].map(([k,l,tr,en])=>['el-'+k,'electronic',l,tr,en,p=>electronicExample(k,p)])
];
