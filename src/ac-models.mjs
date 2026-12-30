// SPDX-License-Identifier: GPL-3.0-only
// Steady-state sinusoidal RMS nodal analysis. Separate from DC time-step physics.
// Phasors are [real, imaginary] with x(t)=sqrt(2) Re(X exp(j omega t)).
import {transformerWindings,potentialDomains,probeDomain} from './transformer.mjs';
import {thermalProtection,protAdvance,phaseAdvance} from './protection.mjs';
import {imModel,imAdvance} from './induction.mjs';
import {timedStartStopExample} from './timer-examples.mjs';
import {inductionExample} from './motor-examples.mjs';
import {catalog} from './catalog.mjs';
import {buildCircuit,graphReach,linear,ports,key,timerTransition} from './engine.mjs';
import {faultMap,phaseFaultIndex} from './faults.mjs';
import {normalizeWireSegments} from './wire-topology.mjs';
const acAdd=(a,b)=>[a[0]+b[0],a[1]+b[1]],acSub=(a,b)=>[a[0]-b[0],a[1]-b[1]],acScale=(a,k)=>[a[0]*k,a[1]*k];
const acConj=a=>[a[0],-a[1]],acMul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]];
const acInv=a=>{const q=a[0]*a[0]+a[1]*a[1];return [a[0]/q,-a[1]/q]};
export const acAbs=a=>Math.hypot(...a);
const acZero=()=>[0,0],acPolar=(m,a)=>[m*Math.cos(a),m*Math.sin(a)],acAngle=a=>Math.atan2(a[1],a[0])*180/Math.PI;
export const hasAC=p=>p.components.some(c=>catalog[c.type]?.kind==='acsource');
export function acSourcePhasors(c,d=catalog[c.type]){
 const u=c.acVoltage??d.acVoltage;
 if(c.type==='ac1')return [[u,0],[0,0]];
 const v=u/Math.sqrt(3),a=(c.phaseSequence??d.phaseSequence)==='ACB'?2*Math.PI/3:-2*Math.PI/3;
 return [[v,0],acPolar(v,a),acPolar(v,-a),[0,0],[0,0]];
}
export function acUnsupported(project){
 if(!hasAC(project))return project.components.filter(c=>catalog[c.type].acOnly).map(c=>c.id);
 return project.components.filter(c=>{
  const d=catalog[c.type];
  if(d.model==='drawing'||d.electronicOnly)return true;
  if(d.kind==='source'||d.kind==='diode'||d.kind==='sensor3'||d.kind==='potentiometer'||['motor','stepper','servo','pwmServo'].includes(d.kind))return true;
  if(d.kind==='load'&&d.coil&&!d.acOnly)return true;
  return !['acsource','switch','relay','protection','conductor','junction','load','ammeter','capacitor','inductor','induction','phaseMonitor','transformer'].includes(d.kind);
 }).map(c=>c.id);
}
function acNetwork(nodes,edges,known,motors=[]){
 const unknown=[...nodes].filter(k=>!(k in known)),index=new Map(unknown.map((k,i)=>[k,i])),n=unknown.length;
 if(n>180)return null;
 const A=Array.from({length:2*n},(_,i)=>Array.from({length:2*n},(_,j)=>i===j?1e-12:0)),b=Array(2*n).fill(0);
 const stamp=(i,j,y,sgn)=>{A[i][j]+=sgn*y[0];A[i][j+n]-=sgn*y[1];A[i+n][j]+=sgn*y[1];A[i+n][j+n]+=sgn*y[0]};
 for(const e of edges){const y=acInv(e.z);
  for(const [a,z] of [[e.a,e.b],[e.b,e.a]]){
   if(!index.has(a))continue;const i=index.get(a);stamp(i,i,y,1);
   if(index.has(z))stamp(i,index.get(z),y,-1);else{const q=acMul(y,known[z]);b[i]+=q[0];b[i+n]+=q[1]}
  }
 }
 for(const m of motors)for(let j=0;j<m.pairs.length;j++)for(let k=0;k<m.pairs.length;k++)for(const [r,rs] of [[m.pairs[j][0],1],[m.pairs[j][1],-1]])for(const [c,cs] of [[m.pairs[k][0],1],[m.pairs[k][1],-1]]){
  if(!index.has(r))continue;const i=index.get(r),y=acScale(m.model.Y[j][k],rs*cs);
  if(index.has(c))stamp(i,index.get(c),y,1);else{const q=acMul(y,known[c]);b[i]-=q[0];b[i+n]-=q[1]}
 }
 const x=linear(A,b),out={...known};unknown.forEach((k,i)=>out[k]=[x[i],x[i+n]]);return out;
}
function acCompiled(p,pressed,relays,tripped,options,f){
 const graph=buildCircuit(p,pressed,relays,{...options,powered:false,tripped,dt:null});
 const components=new Map(p.components.map(c=>[c.id,c])),omega=2*Math.PI*f,fs=faultMap(options.faults);
 const edges=graph.edges.filter(e=>e.type==='wire'||catalog[components.get(e.id)?.type]?.kind!=='inductor').map(e=>({...e,z:[e.r,0]}));
 for(const c of p.components){
  const d=catalog[c.type],fault=fs.get(c.id);
  if(!['capacitor','inductor'].includes(d.kind)||fault?.kind==='open')continue;
  // Existing passive builder adds a hard short for capacitor/inductor. Replace
  // it exactly once rather than placing a reactive branch in parallel.
  if(d.kind==='capacitor'&&fault?.kind==='short')continue;
  const [a,b]=ports(c).map(key),r=fault?.kind==='highResistance'?fault.value:0;
  const z=fault?.kind==='short'?[.03,0]:d.kind==='capacitor'?[r,-1/(omega*(c.capacitance??d.capacitance)*1e-6)]:[(c.windingResistance??d.windingResistance)+r,omega*(c.inductance??d.inductance)/1000];
  edges.push({a,b,id:c.id,type:fault?.kind==='short'?'hard':'reactive',pole:0,r:z[0],z});
 }
 // A monitor has actual weak, symmetric input impedances. Its dry contacts
 // are separate tagged devices; it never secretly switches the motor circuit.
 for(const c of p.components)if(catalog[c.type].kind==='phaseMonitor'){
  const n='@phase:'+c.id;graph.nodes.add(n);
  ports(c).map(key).forEach((k,i)=>edges.push({a:k,b:n,id:c.id,type:'monitorInput',pole:i,r:1e6,z:[1e6,0]}));
 }
 const motors=[];
 for(const c of p.components){
  const d=catalog[c.type],fault=fs.get(c.id);if(d.kind!=='induction')continue;
  const ks=ports(c).map(key),old=options.dynamic?.[c.id]||{},model=imModel(c,f,fault?.kind==='lockedRotor'?0:old.omega||0,fault?.kind==='highResistance'?fault.value:0);
  let pairs,connection=c.imConnection??d.imConnection;
  if(c.type==='motor6'){pairs=ks.slice(0,3).map((k,i)=>[k,ks[i+3]]);connection='external';}
  else if(connection==='star'){const n='@im:'+c.id;graph.nodes.add(n);pairs=ks.slice(0,3).map(k=>[k,n]);}
  else pairs=ks.slice(0,3).map((k,i)=>[k,ks[(i+1)%3]]);
  motors.push({c,model,pairs,ks,old,connection,open:fault?.kind==='open',locked:fault?.kind==='lockedRotor'});
 }
 const transformers=[];
 for(const c of p.components){const d=catalog[c.type],fault=fs.get(c.id);if(d.kind!=='transformer'||fault?.kind==='open')continue;
  for(const w of transformerWindings(c,d,ports(c).map(key))){
   const [[l,m],[,s]]=w.L,z1=[w.R[0]+(fault?.kind==='highResistance'?fault.value:0),omega*l],z2=[w.R[1],omega*s],zm=[0,omega*m],inv=acInv(acSub(acMul(z1,z2),acMul(zm,zm)));
   const Y=[[acMul(z2,inv),acScale(acMul(zm,inv),-1)],[acScale(acMul(zm,inv),-1),acMul(z1,inv)]];
   transformers.push({c,pairs:w.pairs,model:{Y}});
  }
 }
 const known=Object.create(null);let conflict=false,ambiguous=false;
 for(const c of p.components){
  const d=catalog[c.type];if(d.kind!=='acsource'||fs.get(c.id)?.kind==='sourceOff')continue;
  ports(c).map(key).forEach((k,i)=>{if(c.type==='ac3'&&phaseFaultIndex(fs.get(c.id))===i)return;const fault=fs.get(c.id),source=c.type==='ac3'&&fault?.kind==='phaseReverse'?{...c,phaseSequence:(c.phaseSequence??d.phaseSequence)==='ABC'?'ACB':'ABC'}:c;const nominal=acSourcePhasors(source,d)[i],v=c.type==='ac3'&&fault?.kind==='phaseSag'&&i===1?acScale(nominal,.6):nominal;if(k in known){if(acAbs(acSub(known[k],v))>1e-6)conflict=true;else ambiguous=true;}known[k]=v;});
 }
 return {...graph,edges,known,conflict,ambiguous,motors,transformers};
}
function acHardShort(g){
 const edges=g.edges.filter(e=>['wire','closed','protection','hard'].includes(e.type)&&acAbs(e.z)<=.1);
 const pending=new Set(Object.keys(g.known));
 while(pending.size){const a=pending.values().next().value,seen=graphReach(edges,[a]);for(const k of seen)if(k in g.known){pending.delete(k);if(acAbs(acSub(g.known[k],g.known[a]))>1e-6)return true;}}
 return false;
}
function acPowerFields(v,i){
 const p=acMul(v,acConj(i)),s=acAbs(p);
 return {p:p[0],q:p[1],s,pf:s>1e-10?p[0]/s:null,angle:acAbs(v)>1e-9&&acAbs(i)>1e-9?acAngle(p):null};
}
export function solveAC(project,pressed={},previous={},options={}){
 const sources=project.components.filter(c=>catalog[c.type].kind==='acsource'),f=sources[0]?.acFrequency??catalog[sources[0]?.type]?.acFrequency??50;
 const base={ac:true,frequency:f,stable:true,short:false,relays:{},closed:{},poleClosed:{},voltage:{},referenced:{},cvolts:{},current:{},poleCurrent:{},wireCurrent:{},timers:{},tripped:{},sensorPowered:{},dynamic:{},diodes:{},power:{},sourceCurrent:{},wireFaults:{},warnings:[],phasorVoltage:{},phasorWireCurrent:{},phasorCurrent:{},acPower:{},acSource:{},acMotor:{},phaseStatus:{}};
 const unsupported=acUnsupported(project);
 if(unsupported.length)return {...base,blocked:true,unsupported,acReason:'acUnsupported'};
 if(sources.some(c=>(c.acFrequency??catalog[c.type].acFrequency)!==f))return {...base,blocked:true,acReason:'acFrequencyConflict'};
 let relays={...previous},tripped={...(options.tripped||{})},result;const faults=faultMap(options.faults),tripSnapshots={};
 const same=(a,b)=>Object.keys({...a,...b}).every(k=>!!a[k]===!!b[k]);
 for(let iter=0;iter<32;iter++){
  const g=acCompiled(project,pressed,relays,tripped,options,f);
  if(g.ambiguous&&!g.conflict)return {...base,blocked:true,acReason:'acSourceOverlap'};
  if(g.conflict)return {...base,short:true,tripped,closed:g.closed,poleClosed:g.poleClosed};
  const shortPath=acHardShort(g);
  const v=acNetwork(g.nodes,g.edges,g.known,[...g.motors.filter(m=>!m.open),...g.transformers]);if(!v||Object.values(v).some(a=>!a.every(Number.isFinite)))return {...base,stable:false,limit:true};
  const conductive=[...g.edges.filter(e=>acAbs(e.z)<1e8),...g.motors.filter(m=>!m.open).flatMap(m=>m.pairs.map(([a,b])=>({a,b}))),...g.transformers.flatMap(m=>m.pairs.map(([a,b])=>({a,b})))],ref=graphReach(conductive,Object.keys(g.known)),referenced=Object.fromEntries([...ref].map(k=>[k,true]));
  const cv={},ci={},wi={},pc={},pw={},src={},net={},pp={},next={},timers={},motorData={},phaseStatus={},dynamic={...options.dynamic};let trip=false;
  for(const w of g.electricalWires)wi[w.id]=acZero();
  for(const e of g.edges){
   const vd=acSub(v[e.a],v[e.b]),i=acMul(vd,acInv(e.z));
   net[e.a]=acAdd(net[e.a]||acZero(),i);net[e.b]=acSub(net[e.b]||acZero(),i);
   if(e.type==='wire')wi[e.id]=i;
   else{
    (pc[e.id]??=[])[e.pole]=acAbs(i);
    if(!ci[e.id]||acAbs(i)>acAbs(ci[e.id]))ci[e.id]=i;
    pw[e.id]=acAdd(pw[e.id]||acZero(),acMul(vd,acConj(i)));
   }
  }
  for(const m of g.transformers){const vs=m.pairs.map(([a,b])=>acSub(v[a],v[b])),is=m.model.Y.map(row=>row.reduce((n,y,k)=>acAdd(n,acMul(y,vs[k])),acZero())),id=m.c.id;
   for(const [j,[a,b]] of m.pairs.entries()){const i=is[j];net[a]=acAdd(net[a]||acZero(),i);net[b]=acSub(net[b]||acZero(),i);(pc[id]??=[]).push(acAbs(i));pw[id]=acAdd(pw[id]||acZero(),acMul(vs[j],acConj(i)));if(!ci[id])ci[id]=i;}
   const info=dynamic[id]&&dynamic[id]._trIteration===iter?dynamic[id]:{_trIteration:iter,windingVoltages:[],windingCurrents:[]};info.windingVoltages.push(...vs.map(acAbs));info.windingCurrents.push(...is.map(acAbs));info.secondaryVoltage=info.windingVoltages[1];dynamic[id]=info;cv[id]=info.windingVoltages[0];
  }
  for(const m of g.motors){
   const vv=m.open?Array.from({length:3},acZero):m.pairs.map(([a,b])=>acSub(v[a],v[b])),q=m.model.calculate(vv),terminal={};
   m.pairs.forEach(([a,b],j)=>{const i=q.i[j];net[a]=acAdd(net[a]||acZero(),i);net[b]=acSub(net[b]||acZero(),i);terminal[a]=acAdd(terminal[a]||acZero(),i);terminal[b]=acSub(terminal[b]||acZero(),i)});
   let connection=m.connection,lines=m.ks.slice(0,3).map(k=>terminal[k]||acZero());
   if(m.c.type==='motor6'){
    const hard=g.edges.filter(e=>['wire','closed','protection','hard'].includes(e.type)&&acAbs(e.z)<=.1),reachable=m.ks.map(k=>graphReach(hard,[k]));
    if(reachable[3].has(m.ks[4])&&reachable[3].has(m.ks[5]))connection='star';
    else if([3,4,5].every(j=>m.ks.slice(0,3).some((k,i)=>i!==j-3&&reachable[j].has(k)))){connection='delta';lines=lines.map((i,k)=>m.ks.slice(3,6).reduce((a,n)=>reachable[k].has(n)?acAdd(a,terminal[n]||acZero()):a,i));}
    else connection='external';
   }
   const currents=lines.map(acAbs),a=imAdvance(m.model,vv,m.locked?{...m.old,omega:0}:m.old,options.dt||0,connection,currents);
   if(m.locked){a.omega=0;a.rpm=0;a.angle=m.old.angle||0;a.shaftPower=0;a.slip=a.energized?1:null;a.locked=true;}
   a.phaseLoss=a.energized&&Math.max(...currents)>.1&&Math.min(...currents)/Math.max(...currents)<.12;
   dynamic[m.c.id]=motorData[m.c.id]=a;ci[m.c.id]=lines.reduce((a,b)=>acAbs(a)>acAbs(b)?a:b,acZero());pc[m.c.id]=currents;pw[m.c.id]=q.pq;
  }
  for(const c of project.components){
   const d=catalog[c.type],ks=ports(c).map(key),vs=ks.map(k=>v[k]),fault=faults.get(c.id);
   if(vs.length===2)cv[c.id]=acAbs(acSub(vs[0],vs[1]));
   if(pw[c.id]){const [p,q]=pw[c.id],s=Math.hypot(p,q);pp[c.id]={p,q,s,pf:s>1e-10?p/s:null,angle:s>1e-10?acAngle([p,q]):null};}
   if(d.kind==='acsource'&&fault?.kind!=='sourceOff'){
    const iv=ks.map(k=>net[k]||acZero()),total=vs.reduce((a,u,i)=>acAdd(a,acMul(u,acConj(iv[i]))),acZero()),[p,q]=total,s=acAbs(total);
    src[c.id]={available:ks.map(k=>k in g.known),phasors:vs,voltages:vs.map(acAbs),currents:iv.map(acAbs),lineVoltages:c.type==='ac3'?[acAbs(acSub(vs[0],vs[1])),acAbs(acSub(vs[1],vs[2])),acAbs(acSub(vs[2],vs[0]))]:[acAbs(acSub(vs[0],vs[1]))],p,q,s,pf:s>1e-10?p/s:null};
   }
   if(d.kind==='phaseMonitor'){
    const a=phaseAdvance(c,d,vs,options.now??0,options.dynamic?.[c.id]);phaseStatus[c.id]=dynamic[c.id]=a;next[c.tag]=!!next[c.tag]||a.output;
   }
   if(d.kind==='protection'){
    let shouldTrip=acAbs(ci[c.id]||acZero())>(c.rating||d.rating);
    if(thermalProtection(d)){const a=tripSnapshots[c.id]||protAdvance(c,d,pc[c.id],options.dynamic?.[c.id],options.dt,!!tripped[c.id],true);dynamic[c.id]=a;shouldTrip=a.trip;}
    if(!tripped[c.id]&&shouldTrip&&fault?.kind!=='stuckClosed'){tripped[c.id]=c.tag||c.id;trip=true;if(thermalProtection(d))tripSnapshots[c.id]={...dynamic[c.id],trip:false};}
   }
   if(d.coil&&d.acOnly){
    const nominal=c.acNominal??d.acNominal,actual=acAbs(ci[c.id]||acZero())*(c.r??d.r);
    const pickup=nominal*((d.timer?options.timers?.[c.id]?.input:relays[c.tag]) ? .4 : .8),input=fault?.kind!=='open'&&fault?.kind!=='short'&&actual>=pickup;
    let output=input;if(d.timer){timers[c.id]={...timerTransition(d.timer,input,(c.delay??d.delay)*1000,options.now??0,options.timers?.[c.id]),coilVoltage:actual,nominal,pickup,coilFault:fault?.kind==='open'||fault?.kind==='short'};output=timers[c.id].output;}
    next[c.tag]=!!next[c.tag]||output;
   }
  }
  const groups=new Map();for(const c of project.components)if(c.interlockGroup&&catalog[c.type].coil){if(!groups.has(c.interlockGroup))groups.set(c.interlockGroup,[]);groups.get(c.interlockGroup).push(c.tag)}
  for(const tags of groups.values()){const active=[...new Set(tags)].filter(tag=>next[tag]);if(active.length>1){const keep=active.filter(tag=>previous[tag]);for(const tag of active)next[tag]=keep.length===1&&tag===keep[0];}}
  const voltage=Object.fromEntries(Object.entries(v).map(([k,a])=>[k,acAbs(a)])),current=Object.fromEntries(Object.entries(ci).map(([k,a])=>[k,acAbs(a)])),wireCurrent=Object.fromEntries(Object.entries(wi).map(([k,a])=>[k,acAbs(a)])),power=Object.fromEntries(Object.entries(pp).map(([k,a])=>[k,a.p]));
  const sourceCurrent=Object.fromEntries(Object.entries(src).map(([k,a])=>[k,a.currents[0]]));
  result={...base,relays:next,closed:g.closed,poleClosed:g.poleClosed,voltage,referenced,potentialDomains:g.transformers.length?potentialDomains(g.nodes,conductive,Object.keys(g.known)):undefined,cvolts:cv,current,poleCurrent:pc,wireCurrent,power,sourceCurrent,timers,tripped,wireFaults:g.wireFaults,phasorVoltage:v,phasorWireCurrent:wi,phasorCurrent:ci,acPower:pp,acSource:src,acMotor:motorData,phaseStatus,dynamic};
  if(!trip&&same(relays,next)){if(shortPath)return {...base,short:true,tripped,closed:g.closed,poleClosed:g.poleClosed,dynamic,timers:options.timers||{},wireFaults:g.wireFaults};return result;}
  relays=next;
 }
 return {...result,stable:false};
}
// Probe phasor at a terminal or selected cable segment. Never subtract RMS magnitudes.
export function acProbePotential(project,state,probe,domain=null){
 if(!probe||!state?.ac||!state.stable||state.short||state.limit||state.blocked)return null;
 const at=k=>(state.referenced?.[k]||domain&&state.potentialDomains?.[k]===domain)?state.phasorVoltage[k]:null,p=probe.point;
 if(!probe.wireId)return at(key(p));
 const w=project.wires.find(w=>w.id===probe.wireId);if(!w)return null;
 const a=at(key(w.a)),b=at(key(w.b)),axis=w.a[0]===w.b[0]?1:0,t=(p[axis]-w.a[axis])/(w.b[axis]-w.a[axis]);
 if(state.wireFaults?.[w.id]==='open')return t<.5?a:t>.5?b:null;
 if(t<=0)return a;if(t>=1)return b;if(!a||!b)return null;return acAdd(a,acScale(acSub(b,a),t));
}
export function acProbeVoltage(p,s,red,black){const r=probeDomain(p,s,red),q=probeDomain(p,s,black),domain=r&&r===q?r:null;const a=acProbePotential(p,s,red,domain),b=acProbePotential(p,s,black,domain);return a&&b?acSub(a,b):null;}
export function acProbeCurrent(p,s,id){return s?.ac&&s.stable&&!s.short&&!s.limit&&!s.blocked&&p.wires.some(w=>w.id===id)?s.phasorWireCurrent[id]||null:null;}
export const acInstant=(a,f,t)=>a?Math.SQRT2*(a[0]*Math.cos(2*Math.PI*f*t)-a[1]*Math.sin(2*Math.PI*f*t)):null;
export function acWaveform(p,s,probes,span=.1,endMs=span*1000){
 const v=acProbeVoltage(p,s,probes.red,probes.black),i=acProbeCurrent(p,s,probes.wireId),duration=span*1000,end=Math.max(duration,endMs),start=end-duration;
 const count=Math.max(160,Math.min(790,Math.ceil(span*s.frequency*36)));
 return Array.from({length:count+1},(_,n)=>{const t=start+duration*n/count;return {t,v:acInstant(v,s.frequency,t/1000),i:acInstant(i,s.frequency,t/1000)}});
}
// Original independently drawn teaching networks: true terminals, no hidden load topology.
export function acExample(kind,profile='iec'){
 if(kind.startsWith('timedStart'))return timedStartStopExample(profile,kind.includes('AC'),kind.endsWith('Off'));
 if(['dol','reverse','starDelta','phaseProtection'].includes(kind))return inductionExample(kind,profile);
 const p={format:'electrical-lab',version:2,profile,name:{resistive:'AC · R',rl:'AC · RL',rc:'AC · RC',star:'3~ · Y + N',starFloating:'3~ · Y',delta:'3~ · Δ',control:'AC · Relay',timerDCOn:'DC · TON',timerDCOff:'DC · TOF',timerACOn:'AC · TON',timerACOff:'AC · TOF'}[kind],components:[],wires:[]};
 if(!p.name)throw Error('Unknown AC exercise');
 const c=(id,type,x,y,tag,attrs={})=>p.components.push({id,type,x,y,tag,rot:0,...attrs});
 const w=(...ps)=>{for(let i=1;i<ps.length;i++)if(key(ps[i-1])!==key(ps[i]))p.wires.push({id:'acw'+(p.wires.length+1),a:ps[i-1],b:ps[i]})};
 if(kind==='control'||kind.startsWith('timer')){
  const timer=kind.startsWith('timer'),dc=kind.startsWith('timerDC'),off=kind.endsWith('Off'),tag=timer?(profile==='ansi'?'TR1':'KT1'):(profile==='ansi'?'CR1':'K1');
  if(dc){c('ac','pos',100,60,'+24V');c('return','neg',120,540,'0V');}else c('ac','ac1',100,60,'G1');
  c('switch','switch',300,180,'S1',{rot:1});c('coil',timer?(dc?(off?'timerOff':'timerOn'):(off?'acTimerOff':'acTimerOn')):'acCoil',300,380,tag,{rot:1,...(timer?{delay:5}:{})});
  c('contact',timer?'timerNO':'contact',620,180,tag,{rot:1});c('lamp','lamp',620,380,'H1',{rot:1,r:dc?240:2300});
  w([100,80],[100,100],[300,100],[620,100]);w([300,100],[300,140]);w([620,100],[620,140]);w([300,220],[300,340]);w([620,220],[620,340]);w([300,420],[300,500]);w([620,420],[620,500]);w([120,dc?520:80],[120,500],[300,500],[620,500]);
 }else if(['resistive','rl','rc'].includes(kind)){
  c('ac','ac1',100,100,'G1');c('r','resistor',380,240,'R1',{rot:1,r:100});
  if(kind!=='resistive')c('reactive',kind==='rl'?'inductor':'capacitor',380,420,kind==='rl'?'L1':'C1',kind==='rl'?{rot:1,inductance:318.31,windingResistance:1}:{rot:1,capacitance:31.831});
  w([100,120],[100,160],[380,160],[380,200]);
  if(kind!=='resistive')w([380,280],[380,380]);
  w([380,kind==='resistive'?280:460],[380,520],[120,520],[120,120]);
 }else{
  // Three phase source rotated to expose 5 distinct horizontal rails.
  c('ac','ac3',80,140,'G1',{rot:1,mirrorY:true});
  const xs=[320,540,760],ys=[100,120,140],star=kind!=='delta';
  for(let j=0;j<3;j++){
   const x=xs[j], y=ys[j],r=kind==='starFloating'?[100,150,220][j]:100;
   c('r'+(j+1),'resistor',x,320,'R'+(j+1),{rot:1,r});
   // One physical rail, with explicit junctions for both delta taps.
   const taps=star?[x]:[x,xs[(j+2)%3]+80].sort((a,b)=>a-b);
   w([100,y],...taps.map(t=>[t,y]));w([x,y],[x,280]);
   if(star)w([x,360],[x,460]);
   else{
    const right=x+80,returnY=400+j*40,next=(j+1)%3;
    w([x,360],[x,returnY],[right,returnY],[right,ys[next]]);
   }
  }
  if(star){w([320,460],[540,460],[760,460]);if(kind==='star')w([100,160],[240,160],[240,460],[320,460]);}
 }
 if(profile==='ansi'){
  const transform=([x,y])=>[y+100,900-x];
  for(const o of p.components){[o.x,o.y]=transform([o.x,o.y]);o.rot=(o.rot+3)%4}
  for(const a of p.wires){a.a=transform(a.a);a.b=transform(a.b)}
 }
 p.wires=normalizeWireSegments(p.wires,p.components.flatMap(ports));
 return p;
}
export function pristineACExample(p){for(const k of ['resistive','rl','rc','star','starFloating','delta','control','dol','reverse','starDelta','phaseProtection','timerDCOn','timerDCOff','timerACOn','timerACOff','timedStartDCOn','timedStartDCOff','timedStartACOn','timedStartACOff']){const a=acExample(k,p.profile);if(p.name===a.name&&JSON.stringify(p.components)===JSON.stringify(a.components)&&JSON.stringify(p.wires)===JSON.stringify(a.wires))return k}return null;}
