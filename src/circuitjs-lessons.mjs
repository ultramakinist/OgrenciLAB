// SPDX-License-Identifier: GPL-3.0-only
// Original drawings of conventional educational circuit topologies.
// The uploaded CircuitJS1 catalogue is referenced by filename; no original
// diagram, prose, coordinate data, scope settings or raw file is bundled.
import {ports,validate} from './engine.mjs';
import {normalizeWireSegments} from './wire-topology.mjs';
const cr=(r)=>['resistor',{r}];
const cc=(capacitance)=>['capacitor',{capacitance}];
const cl=(inductance)=>['inductor',{inductance,windingResistance:.01}];
const cd=()=>['diode',{forwardVoltage:.7}];
const cs=()=>['switch',{}];
const loop=(v,f,series,branches)=>({v,f,series,branches});
const simple=(v,f,...parts)=>loop(v,f,parts.slice(0,-1),[[parts.at(-1)]]);
// Units: V peak for sine, Hz, ohm, uF, mH. Sweep sources deliberately
// use an adjustable fixed frequency instead of claiming sweep equivalence.
export const circuitJsLessons=[
 ['ohms','dc',1,'Ohm kanunu · 100 Ω / 1 kΩ','Ohm law · 100 Ω / 1 kΩ',[loop(5,0,[],[[cr(100)],[cr(1000)]])]],
 ['resistors','dc',1,'Dirençlerin paralel bağlantısı','Parallel resistors',[loop(5,0,[],[[cr(100)],[cr(400)],[cr(800)]])]],
 ['voltdivide','dc',1,'İki ve dört dirençli gerilim bölücü','Two- and four-resistor dividers',[loop(10,0,[],[[cr(10000),cr(10000)],[cr(10000),cr(10000),cr(10000),cr(10000)]])]],
 ['cap','dc',2,'Kondansatörün şarjı','Capacitor charging',[simple(5,0,cs(),cr(100),cc(200))]],
 ['induct','dc',2,'Bobinin akım artışı','Inductor current rise',[simple(5,0,cs(),cr(140),cl(3000))]],
 ['capac','ac',1,'AC kondansatör · faz farkı','AC capacitor · phase shift',[simple(5,40,cr(180),cc(33))]],
 ['inductac','ac',1,'AC bobin · faz farkı','AC inductor · phase shift',[simple(5,40,cr(180),cl(1000))]],
 ['capmultcaps','ac',2,'Kapasiteye göre reaktans','Reactance versus capacitance',[80,10,1].map(v=>simple(5,80,cr(200),cc(v)))],
 ['capmultfreq','ac',2,'Frekansa göre kapasitif reaktans','Capacitive reactance versus frequency',[15,40,80].map(f=>simple(5,f,cr(200),cc(30)))],
 ['indmultind','ac',2,'Endüktansa göre reaktans','Reactance versus inductance',[1000,400,20].map(v=>simple(5,80,cr(100),cl(v)))],
 ['indmultfreq','ac',2,'Frekansa göre endüktif reaktans','Inductive reactance versus frequency',[30,80,200].map(f=>simple(5,f,cr(200),cl(400)))],
 ['capseries','passive',2,'Seri kondansatörler ve eşdeğeri','Series capacitors and equivalent',[simple(5,0,cs(),cr(200),cc(1000),cc(100)),simple(5,0,cs(),cr(200),cc(90.909))]],
 ['cappar','passive',2,'Paralel kondansatörler ve eşdeğeri','Parallel capacitors and equivalent',[loop(5,0,[cs(),cr(200)],[[cc(100)],[cc(200)]]),simple(5,0,cs(),cr(200),cc(300))]],
 ['indseries','passive',2,'Seri bobinler ve eşdeğeri','Series inductors and equivalent',[simple(5,0,cs(),cr(200),cl(100),cl(900)),simple(5,0,cs(),cr(200),cl(1000))]],
 ['indpar','passive',2,'Paralel bobinler ve eşdeğeri','Parallel inductors and equivalent',[loop(5,0,[cs(),cr(200)],[[cl(1000)],[cl(5000)]]),simple(5,0,cs(),cr(200),cl(833.3))]],
 ['filt-lopass','filters',2,'RC alçak geçiren','RC low-pass',[simple(5,85,cr(187),cc(10))]],
 ['filt-hipass','filters',2,'RC yüksek geçiren','RC high-pass',[simple(5,80,cc(10),cr(35))]],
 ['filt-lopass-l','filters',2,'RL alçak geçiren','RL low-pass',[simple(5,85,cl(65.45),cr(35))]],
 ['filt-hipass-l','filters',2,'RL yüksek geçiren','RL high-pass',[simple(5,85,cr(187),cl(65.45))]],
 ['bandpass','filters',3,'LC bant geçiren','LC band-pass',[loop(5,40,[cr(250)],[[cl(500)],[cc(31.7)]])]],
 ['notch','filters',3,'LC bant durduran','LC notch',[loop(5,40,[cr(100)],[[cl(500),cc(31.7)]])]],
 ['res-series','passive',3,'Seri RLC rezonans · üç frekans','Series RLC resonance · three frequencies',[35,41.09,45].map(f=>simple(5,f,cr(10),cl(1000),cc(15)))],
 ['res-par','passive',3,'Paralel RLC rezonans','Parallel RLC resonance',[loop(5,41.09,[cr(100)],[[cr(2000)],[cl(1000)],[cc(15)]])]],
 ['rectify','powerElectronics',2,'Yarım dalga doğrultucu','Half-wave rectifier',[simple(5,40,cd(),cr(640))]],
 ['fullrect','powerElectronics',3,'Köprü doğrultucu','Bridge rectifier',[]],
 ['fullrectf','powerElectronics',3,'Kondansatör filtreli köprü doğrultucu','Capacitor-filtered bridge rectifier',[]],
];
export function circuitJsLessonProject(lesson,profile='iec'){
 const [id,topic,level,tr,en,loops]=lesson;
 const p={format:'electrical-lab',version:2,profile,name:'CircuitJS1 · '+en,solver:'electronic',components:[],wires:[]};
 const seq={};let wx=0;
 const add=(type,x,y,rot,params={})=>{const pre={battery:'G',resistor:'R',capacitor:'C',inductor:'L',switch:'S',diode:'D',earth:'E'}[type];const n=seq[pre]=(seq[pre]||0)+1;const c={type,id:pre+n,tag:pre+n,x,y,rot,...params};p.components.push(c);return ports(c)};
 const w=(...points)=>{for(let i=1;i<points.length;i++){const a=points[i-1],b=points[i];if(a[0]!==b[0]||a[1]!==b[1])p.wires.push({id:'cw'+(++wx),a,b})}};
 // Original compact schematic: sources on the left, series path along
 // the upper rail, parallel branches below it. Separate loop sections.
 if(id==='fullrect'||id==='fullrectf'){
  const [a,b]=add('battery',100,300,1,{voltage:5,elFrequency:40});
  const [g]=add('earth',100,540,0);w(a,[100,100],[540,100]);w(b,[100,500],[540,500]);w([100,500],g);
  for(const [x,rotTop,rotBottom] of [[300,1,3],[540,3,1]]){
   const topPins=add('diode',x,200,rotTop,{forwardVoltage:.7}).sort((a,b)=>a[1]-b[1]);
   const bottomPins=add('diode',x,400,rotBottom,{forwardVoltage:.7}).sort((a,b)=>a[1]-b[1]);
   w([x,100],topPins[0]);w(topPins[1],[x,300],bottomPins[0]);w(bottomPins[1],[x,500]);
  }
  const filtered=id==='fullrectf',[ra,rb]=add('resistor',420,300,0,{r:filtered?430:100});w([300,300],ra);w(rb,[540,300]);
  if(filtered){const [ca,cb]=add('capacitor',420,340,0,{capacitance:102});w([300,300],[300,340],ca);w(cb,[540,340],[540,300]);}
 }
 let left=100,top=100,rowBottom=100;
 for(const {v,f,series,branches} of loops){
  const width=160*(series.length+branches.length)+60, height=160+120*Math.max(...branches.map(b=>b.length));
  if(left>100&&left+width>1140){left=100;top=rowBottom+140}
  const bottom=top+height,sourceX=left,branchX=sourceX+160*(series.length+1);
  const [a,b]=add('battery',sourceX,top+height/2,1,{voltage:v,elFrequency:f});
  w([sourceX,top],a);w(b,[sourceX,bottom]);
  const [g]=add('earth',sourceX,bottom+40,0);w([sourceX,bottom],g);
  let prev=[sourceX,top];
  for(const [i,[type,params]] of series.entries()){
   const [a,b]=add(type,sourceX+160*(i+1),top,0,params);w(prev,a);prev=b;
  }
  for(const [i,branch] of branches.entries()){
   const x=branchX+160*i;w(prev,[x,top]);prev=[x,top];let end=[x,top];
   for(const [j,[type,params]] of branch.entries()){
    const y=top+100+120*j,[a,b]=add(type,x,y,1,params);w(end,a);end=b;
   }
   w(end,[x,bottom]);
  }
  w([sourceX,bottom],[branchX+160*(branches.length-1),bottom]);
  left+=width+120;rowBottom=Math.max(rowBottom,bottom+40);
 }
 if(profile==='ansi'){
  // Retain native component identity, use the existing American symbol
  // family; turn rails and all terminals together for horizontal rungs.
  const turn=([x,y])=>[y+120,1400-x];
  for(const c of p.components){[c.x,c.y]=turn([c.x,c.y]);c.rot=(c.rot+3)%4}
  for(const a of p.wires){a.a=turn(a.a);a.b=turn(a.b)}
 }
 p.wires=normalizeWireSegments(p.wires,p.components.flatMap(ports));
 return validate(p);
}
export const circuitJsReadyEntries=circuitJsLessons.map(l=>['cj-'+l[0],l[1],l[2],l[3],l[4],p=>circuitJsLessonProject(l,p),{source:'circuitjs',file:l[0]+'.txt'}]);
