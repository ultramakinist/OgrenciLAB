// SPDX-License-Identifier: GPL-3.0-only
// Original teaching circuits, using only native components.
import {ports,empty} from './engine.mjs';
function teachingBuilder(name,profile,solver='industrial'){
 const p={...empty(profile),name,solver};let wi=0;
 const c=(id,type,x,y,tag,extra={})=>{const obj={id,type,x,y,tag,rot:0,...extra};p.components.push(obj);return ports(obj)};
 const w=(...pts)=>{for(let j=1;j<pts.length;j++)if(pts[j-1].join(',')!==pts[j].join(','))p.wires.push({id:'tw'+(++wi),a:pts[j-1],b:pts[j]})};
 return {p,c,w}
}
export function transformerExample(kind,profile='iec'){
 const three=kind==='three',el=kind==='transient';
 const {p,c,w}=teachingBuilder(three?'Three-phase transformer bank · Y/Y':el?'Transformer transient · 50 Hz':'Transformer · 230 / 24 V',profile,el?'electronic':'industrial');
 if(!three){
  c('src','ac1',100,80,'G1',{acVoltage:230});c('tr','transformer',220,140,'T1');c('r','resistor',360,140,'R1',{rot:1,r:240});
  w([100,100],[100,120],[180,120]);w([120,100],[160,100],[160,160],[180,160]);w([260,120],[360,120],[360,100]);w([260,160],[360,160],[360,180]);return p;
 }
 c('src','ac3',120,80,'G1',{acVoltage:400});const t=c('tr','transformer3',400,300,'T1',{trRatio:.25});
 for(let i=0;i<3;i++){
  const source=[80+20*i,100],a=t[i*2],b=t[i*2+1];w(source,[source[0],a[1]],a);
  w(b,[320,b[1]]);if(i>0)w([320,b[1]-80],[320,b[1]]);
  const y=t[6+i*2][1],r=c('r'+i,'resistor',640,y,'R'+(i+1),{r:100});
  w(t[6+i*2],r[0]);w(r[1],[720,y],[720,t[7+i*2][1]],t[7+i*2]);
  if(i>0)w([720,t[7+(i-1)*2][1]],[720,t[7+i*2][1]]);
 }
 w([140,100],[140,220],[320,220]);return p;
}
export function digitalExample(kind,profile='iec'){
 const {p,c,w}=teachingBuilder(kind==='timer'?'555 · astable oscillator':'D flip-flop · sample and hold',profile,'electronic');
 if(kind==='timer'){
  // supply/ground are used directly; control-divider and discharge transistor are modeled by timer555.
  const q=c('timer','timer555',400,300,'U1'),pos=c('pos','pos',400,80,'VCC',{voltage:5}),gnd=c('g','earth',420,540,'0V');
  const r1=c('r1','resistor',200,140,'R1',{rot:1,r:1000}),r2=c('r2','resistor',200,280,'R2',{rot:1,r:10000}),cap=c('cap','capacitor',200,420,'C1',{rot:1,capacitance:10});
  w(pos[0],[400,100],q[3]);w([400,100],[200,100],r1[0]);w(r1[1],[200,240],r2[0]);w([200,240],[340,240],[340,280],q[0]);
  w(r2[1],cap[0],[200,380],[340,380],[340,320],q[1]);w([340,380],[360,380],q[2]);
  w(cap[1],[200,520],gnd[0],q[7]);w([400,100],[520,100],[520,280],q[6]);
  const lamp=c('out','logicProbe',580,300,'OUT');w(q[5],lamp[0]);return p;
 }
 const d=c('d','logicInput',160,180,'D'),clk=c('clk','logicInput',160,220,'CLK'),f=c('ff','flipD',340,200,'U1'),o=c('q','logicProbe',520,180,'Q'),n=c('qn','logicProbe',520,220,'Q̅');
 w(d[0],f[0]);w(clk[0],f[3]);w(f[1],o[0]);w(f[2],n[0]);return p;
}

export function magneticExample(profile='iec',three=false){
 const p=transformerExample(three?'three':'transient',profile);p.solver='electronic';p.name=three?'Doyumlu üç faz trafo · Y/Y':'Trafo · doyum ve histerezis';
 const tr=p.components.find(c=>c.id==='tr');tr.type=three?'transformer3Sat':'transformerSat';tr.trSatCurrent=.08;tr.trCoerciveCurrent=.012;tr.trHysteresis=.5;
 if(!three){tr.trInductance=5;tr.trSatCurrent=.09;tr.trCoerciveCurrent=.018;tr.trCoupling=.995;tr.trResistance=2}
 return p;
}
