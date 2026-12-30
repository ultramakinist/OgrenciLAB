// SPDX-License-Identifier: GPL-3.0-only
// Explicit opt-in time-domain circuit engine. The three licensed upstream
// numeric classes are isolated from the existing DC and RMS industrial solver.
import {FalstadLU,Diode,Inductor} from './falstad-core.mjs';
import {nextDigitalState,digitalOutputs} from './digital-state.mjs';
import {magneticModel,magneticInitial,magneticCompanion} from './magnetic.mjs';
import {transformerWindings,transformerCompanion,potentialDomains} from './transformer.mjs';
import {catalog,pairList} from './catalog.mjs';
import {ports,key,graphReach} from './engine.mjs';
import {normalizeWireSegments} from './wire-topology.mjs';
import {sourceVoltages,potentiometerParts} from './dc-models.mjs';
import {acSourcePhasors,acInstant} from './ac-models.mjs';
const electronicKinds=new Set(['source','acsource','currentSource','load','diode','capacitor','inductor','potentiometer','ammeter','switch','conductor','semiconductor','junction','logicInput','logicProbe','logicGate','opAmp','transformer','magneticInductor','analogSwitch','digitalState','controlled','numericDisplay','electronicRelay']);
export const electronicMode=p=>p?.solver==='electronic';
export const electronicUnsupported=p=>p.components.filter(c=>!electronicKinds.has(catalog[c.type]?.kind)||catalog[c.type].model==='drawing'||catalog[c.type].coil||catalog[c.type].acOnly).map(c=>c.id);
export const electronicStepSeconds=.0002;
export const electronicMaxFrequency=20000;
export function electronicRecommendedStep(project){const f=Math.max(0,...project.components.map(c=>c.elFrequency||0));return f>200?Math.min(electronicStepSeconds,1/(80*f)):electronicStepSeconds}
const eClamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const eLimitNodes=100;
function electronicDiode(sim,a,b,is,scale,z=0){
 const d=new Diode(sim);d.setup({saturationCurrent:is,breakdownVoltage:z,vscale:scale,vdcoef:1/scale});d.stamp(a,b);return d;
}
function electronicJunction(is=1e-14,scale=.025865){
 const sim={converged:true,stampNonLinear(){}},d=electronicDiode(sim,0,1,is,scale);
 return {d,sim,is,scale};
}
function electronicJunctionEval(j,v){
 j.sim.converged=true;const u=j.d.limitStep(v,j.d.lastvoltdiff);j.d.lastvoltdiff=u;
 const exp=Math.exp(eClamp(u/j.scale,-80,75));return {v:u,i:j.is*(exp-1),g:j.is*exp/j.scale,limited:!j.sim.converged};
}
const eState=(extra={})=>({electronic:true,stable:true,short:false,relays:{},timers:{},tripped:{},diodes:{},voltage:{},referenced:{},current:{},cvolts:{},poleCurrent:{},wireCurrent:{},sourceCurrent:{},closed:{},poleClosed:{},dynamic:{},power:{},warnings:[],wireFaults:{},...extra});
// Voltage generator shapes; phase and offset are explicit source parameters.
export function electronicSourceVoltage(c,time){
 const amp=c.elAmplitude??c.voltage??24,f=c.elFrequency??0,bias=c.elOffset??0;
 if(!f)return amp+bias;
 const p=((f*time+(c.elPhase??0)/360)%1+1)%1,d=(c.elDuty??50)/100;
 const shape=c.elWave??'sine';
 const v=shape==='square'?(p<d?1:-1):shape==='triangle'?(p<.5?4*p-1:3-4*p):shape==='saw'?2*p-1:shape==='pulse'?(p<d?1:0):Math.sin(2*Math.PI*p);
 return bias+amp*v;
}
export class ElectronicSession {
 constructor(project){
  this.project=project;this.stepSize=electronicRecommendedStep(project);this.time=0;this.last={};this.steps=0;this.factored=null;this.stats={factorizations:0,steps:0,iterations:0};
  this.unsupported=electronicUnsupported(project);this.wires=normalizeWireSegments(project.wires,project.components.flatMap(ports));
  // Named off-page labels denote one electrical node, with no artificial wire resistance.
  const alias=new Map(),root=k=>{if(!alias.has(k))return k;const q=alias.get(k);if(q===k)return k;const r=root(q);alias.set(k,r);return r},join=(a,b)=>{const r=root(a),q=root(b);if(r!==q)alias.set(q,r)};
  const names=new Map();
  for(const c of project.components)if(c.type==='sheetLink'){const n=c.tag.trim().toUpperCase(),k=key(ports(c)[0]);if(n){if(names.has(n))join(names.get(n),k);else names.set(n,k)}}
  for(const w of project.virtualLinks||[])join(key(w.a),key(w.b));
  this.alias=alias;this.canonical=root;
  const nodes=new Set();for(const w of this.wires){nodes.add(this.canonical(key(w.a)));nodes.add(this.canonical(key(w.b)))}
  this.parts=project.components.map(c=>{const d=catalog[c.type],ps=ports(c).map(p=>this.canonical(key(p)));ps.forEach(p=>nodes.add(p));return {c,d,ps}});
  this.knownKeys=new Set();this.sources=[];
  for(const p of this.parts){
   const {d,c,ps}=p;
   if(d.kind==='source'&&ps.length===2){this.sources.push(p);continue}
   if(d.kind==='source'||d.kind==='acsource'||d.kind==='logicInput')ps.forEach(n=>this.knownKeys.add(n));
   if(d.kind==='potentiometer'){p.ps.push('@pot:'+c.id);nodes.add(p.ps[3])}
   if(d.kind==='electronicRelay'){p.relayCurrent=0;p.relayOn=false;p.relayTarget=false;p.relayTravel=0}
   if(d.kind==='capacitor')p.capV=c.elCapInitial??0;
   if(d.kind==='digitalState')p.digital={q:!!c.seqInitialQ,count:c.seqInitialCount||0,clock:false};
   if(d.kind==='transformer'){p.windings=transformerWindings(c,d,ps);p.history=p.windings.map(()=>[0,0]);} if(d.magneticCore){const pairs=d.kind==='transformer'?p.windings.map(w=>w.pairs):[[[ps[0],ps[1]]]];p.magnetics=pairs.map(z=>magneticModel(c,d,z));p.magHistory=p.magnetics.map(magneticInitial);}
   if(d.kind==='inductor'){p.ps.push('@ind:'+c.id);nodes.add(p.ps[2])}
   if(d.kind==='diode'){p.ps.push('@d:'+c.id);nodes.add(p.ps[2])}
  }
  this.nodes=[...nodes];this.unknown=this.nodes.filter(n=>!this.knownKeys.has(n));this.index=new Map(this.unknown.map((n,i)=>[n,i]));
  this.n=this.unknown.length+this.sources.length;this.sourceIndex=new Map(this.sources.map((p,i)=>[p.c.id,this.unknown.length+i]));
  for(const p of this.parts)if(p.d.kind==='controlled'){const op=p.d.controlOp;if(['CCCS','CCVS','CCII'].includes(op))p.sense=this.n++;if(['VCVS','CCVS'].includes(op))p.out=this.n++}
  this.overLimit=this.n>eLimitNodes;
  this.hasRelay=this.parts.some(p=>p.d.kind==='electronicRelay');
  this.hasMagnetics=this.parts.some(p=>p.magnetics);this.nonlinear=this.parts.some(p=>p.magnetics||['diode','semiconductor','logicGate','opAmp','digitalState','analogSwitch'].includes(p.d.kind));
  // Adapter for upstream Diode and Inductor. Matrix coefficients and current
  // sources use ÖğrenciLab node IDs; no upstream UI or DOM is instantiated.
  this.sim={timeStep:electronicStepSeconds,subIterations:0,converged:true,
   stampNonLinear(){},stampConductance:(a,b,g)=>this.g(a,b,g),stampResistor:(a,b,r)=>{if(!this.preparing)this.g(a,b,1/r)},stampCurrentSource:(a,b,i)=>this.i(a,b,i)};
  for(const p of this.parts){const {c,d,ps}=p;
   if(d.kind==='diode'){const scale=.025865*(d.shape==='led'?2:1),vf=c.forwardVoltage??d.forwardVoltage;p.diode=electronicDiode(this.sim,ps[2],ps[1],Math.max(1e-50,.01/Math.expm1(vf/scale)),scale,c.elBreakdown??d.elBreakdown??0)}
   if(d.kind==='inductor'){p.inductor=new Inductor(this.sim);p.inductor.setup((c.inductance??d.inductance)/1000,0,Inductor.FLAG_BACK_EULER,0);p.inductor.reset()}
   if(d.semKind==='bjt'){p.be=electronicJunction();p.bc=electronicJunction()}
   if(d.semKind==='mos'&&c.elBodyDiode!==false){const pol=d.semPolarity;p.body=electronicDiode(this.sim,ps[pol===1?2:1],ps[pol===1?1:2],1e-12,.04)}
   if(d.semKind==='jfet'){p.gateDiodes=ps.slice(1).map(n=>electronicDiode(this.sim,d.semPolarity===1?ps[0]:n,d.semPolarity===1?n:ps[0],1e-14,.04))}
   if(d.semKind==='scr'||d.semKind==='triac'){p.latched=false;p.sign=0}
  }
 }
 v(n,x=this.guess){return this.known[n]??(this.index.has(n)?x[this.index.get(n)]||0:0)}
 diff(a,b,x){return this.v(a,x)-this.v(b,x)}
 coeff(row,col,g){const i=this.index.get(row);if(i===undefined)return;const j=this.index.get(col);if(j===undefined)this.b[i]-=g*(this.known[col]??0);else this.A[i][j]+=g}
 rhs(row,value){const i=this.index.get(row);if(i!==undefined)this.b[i]+=value}
 g(a,b,g){this.coeff(a,a,g);this.coeff(b,b,g);this.coeff(a,b,-g);this.coeff(b,a,-g)}
 i(a,b,i){this.rhs(a,-i);this.rhs(b,i)}
 stampFloating(p,voltage){
  const [a,b]=p.ps,k=this.sourceIndex.get(p.c.id),ia=this.index.get(a),ib=this.index.get(b);
  if(ia===undefined&&ib===undefined)return false;
  if(ia!==undefined){this.A[ia][k]+=1;this.A[k][ia]+=1}else this.b[k]-=this.known[a];
  if(ib!==undefined){this.A[ib][k]-=1;this.A[k][ib]-=1}else this.b[k]+=this.known[b];
  this.A[k][k]-=p.c.elSourceR??0;this.b[k]+=voltage;return true;
 }
 // MNA branch current is positive into the positive-labelled terminal.
 branch(k,a,b,controls=[],other=[]){
  for(const [n,sign] of [[a,1],[b,-1]]){const j=this.index.get(n);if(j!==undefined){this.A[j][k]+=sign;this.A[k][j]+=sign}else this.b[k]-=sign*(this.known[n]??0)}
  for(const [n,g] of controls){const j=this.index.get(n);if(j!==undefined)this.A[k][j]+=g;else this.b[k]-=g*(this.known[n]??0)}
  for(const [col,g] of other)this.A[k][col]+=g;
 }
 stampControlled(p){
  const [a,b,z,w]=p.ps,g=p.c.elGain??p.d.elGain,op=p.d.controlOp;
  if(op==='CCII'){this.branch(p.sense,a,'@0',[[b,-1]]);const j=this.index.get(z);if(j!==undefined)this.A[j][p.sense]+=g;return}
  if(p.sense!==undefined)this.branch(p.sense,a,b);
  if(op==='VCVS')this.branch(p.out,z,w,[[a,-g],[b,g]]);
  else if(op==='CCVS')this.branch(p.out,z,w,[],[[p.sense,-g]]);
  else if(op==='VCCS'){this.coeff(z,a,g);this.coeff(z,b,-g);this.coeff(w,a,-g);this.coeff(w,b,g)}
  else if(op==='CCCS'){for(const [n,k] of [[z,g],[w,-g]]){const j=this.index.get(n);if(j!==undefined)this.A[j][p.sense]+=k}}
 }
 stampBjt(p,collect=false){
  const {c,d,ps:[b,co,e]}=p,pol=d.semPolarity,beta=c.elBeta??100,af=beta/(1+beta),ar=.5;
  const vbe=pol*this.diff(b,e),vbc=pol*this.diff(b,co);
  const be=collect?{i:p.be.is*Math.expm1(eClamp(vbe/p.be.scale,-80,75))}:electronicJunctionEval(p.be,vbe);
  const bc=collect?{i:p.bc.is*Math.expm1(eClamp(vbc/p.bc.scale,-80,75))}:electronicJunctionEval(p.bc,vbc);
  const ib=pol*((1-af)*be.i+(1-ar)*bc.i),ic=pol*(af*be.i-bc.i),ie=-ib-ic;
  if(collect)return {gateCurrent:ib,mainCurrent:ic,on:Math.abs(ic)>1e-5,body:false,latched:false};
  // Two-junction Ebers–Moll model, linearized at limited junction voltages.
  if(be.limited||bc.limited)this.sim.converged=false;
  const u=[0,-pol*bc.v,-pol*be.v],pns=[b,co,e];
  const derivatives=[[ (1-af)*be.g+(1-ar)*bc.g,-(1-ar)*bc.g,-(1-af)*be.g],
   [af*be.g-bc.g,bc.g,-af*be.g],[-be.g+ar*bc.g,-ar*bc.g,be.g]];
  for(const [r,current] of [ib,ic,ie].entries()){let offset=current;for(let j=0;j<3;j++){const g=derivatives[r][j];this.coeff(pns[r],pns[j],g);offset-=g*u[j]}this.rhs(pns[r],-offset)}
 }
 stampMos(p,collect=false){
  const {c,d,ps:[gate,drain,source]}=p,pol=d.semPolarity,forward=pol*this.diff(drain,source)>=0,hi=forward?drain:source,lo=forward?source:drain,vd=Math.max(0,pol*this.diff(hi,lo)),vg=pol*this.diff(gate,lo),vt=(c.semThreshold??d.semThreshold)*(d.depletion?-1:1),k=c.elMosK??d.elMosK??.4,u=vg-vt;
  let i=1e-9*vd,gm=0,gds=1e-9;
  if(u>0){if(vd<u){i=k*(u*vd-vd*vd/2)+1e-9*vd;gm=k*vd;gds=k*(u-vd)+1e-9}else{i=k*u*u/2+1e-9*vd;gm=k*u;gds=1e-9}}
  if(collect){const bd=p.body?p.body.calculateCurrent(this.diff(p.body.nodes[0],p.body.nodes[1])):0,gj=(p.gateDiodes||[]).map(q=>q.calculateCurrent(this.diff(q.nodes[0],q.nodes[1])));return {gateCurrent:pol*gj.reduce((a,b)=>a+b,0),mainCurrent:pol*(forward?i:-i)-pol*bd-pol*(gj[0]||0),on:u>0,body:bd>1e-5,latched:false}}
  const current=pol*i,off=current-gds*this.v(hi)-gm*this.v(gate)+(gds+gm)*this.v(lo);
  for(const [r,sign] of [[hi,1],[lo,-1]]){this.coeff(r,hi,sign*gds);this.coeff(r,gate,sign*gm);this.coeff(r,lo,-sign*(gds+gm));this.rhs(r,-sign*off)}
  if(p.body)p.body.doStep(this.diff(p.body.nodes[0],p.body.nodes[1]));for(const q of p.gateDiodes||[])q.doStep(this.diff(q.nodes[0],q.nodes[1]));this.g(gate,source,1e-10);
 }
 step(pressed={},h=this.stepSize,operating={}){
  if(this.unsupported.length)return eState({blocked:true,unsupported:this.unsupported,electronicReason:'electronicUnsupported'});
  if(this.overLimit)return eState({limit:true,stable:false,electronicReason:'electronicLimit'});
  if(h<=0||!Number.isFinite(h)||h>.002)return eState({limit:true,stable:false,electronicReason:'electronicLimit'});
  for(const p of this.parts)if(p.d.kind==='electronicRelay'){
   const {c,d}=p,amp=Math.abs(p.relayCurrent),on=c.elRelayOn??d.elRelayOn,off=c.elRelayOff??d.elRelayOff,delay=c.elRelayDelay??d.elRelayDelay;
   if(p.relayTarget?amp<off:amp>on){p.relayTarget=!p.relayTarget}
   p.relayTravel=eClamp(p.relayTravel+(p.relayTarget?1:-1)*(delay?h/delay:1),0,1);p.relayOn=p.relayTravel===1;p.relayOpen=p.relayTravel>0&&p.relayTravel<1;
  }
  for(const p of this.parts)if(p.windings&&!p.magnetics)p.companions=p.windings.map((w,i)=>transformerCompanion(w,h,p.history[i]));
  const time=this.time+h,known=this.known=Object.create(null),hard=[],referEdges=[],closed={},poleClosed={};let conflict=false;
  const setKnown=(k,v)=>{if(k in known&&Math.abs(known[k]-v)>1e-6)conflict=true;known[k]=v};
  for(const p of this.parts){const {c,d,ps}=p;
   if(d.kind==='logicInput'){const hi=c.logicHigh??d.logicHigh,lo=c.logicLow??d.logicLow,x=d.ternary?Number(pressed[c.id]??c.logicPosition??0)/2:Number(!!(pressed[c.id]??c.initialClosed));setKnown(ps[0],lo+(hi-lo)*x)}
   if(d.kind==='source'&&ps.length===1)setKnown(ps[0],sourceVoltages(c,d,{elapsed:time})[0]);
   if(d.kind==='acsource'){const f=c.acFrequency??d.acFrequency;acSourcePhasors(c,d).forEach((v,i)=>setKnown(ps[i],acInstant(v,f,time)))}
  }
  for(const w of this.wires){const a=this.canonical(key(w.a)),b=this.canonical(key(w.b));hard.push({a,b});referEdges.push({a,b})}
  for(const p of this.parts){const {c,d,ps}=p;const kind=d.kind;
   if(kind==='switch'||kind==='conductor'){poleClosed[c.id]=pairList(d).map(([a,b],i)=>{const normal=d.normals?.[i]??d.normal??false,on=kind==='conductor'||(normal?!(pressed[c.id]??c.initialClosed):!!(pressed[c.id]??c.initialClosed));if(on){const e={a:ps[a],b:ps[b]};hard.push(e);referEdges.push(e)}return on});closed[c.id]=poleClosed[c.id][0]}
   else if(kind==='digitalState'){if(d.seqOp==='555')for(const j of [0,3,4,5])referEdges.push({a:ps[7],b:ps[j]});}
   else if(kind==='electronicRelay'){const n=d.elRelayPoles*3;referEdges.push({a:ps[n],b:ps[n+1]});for(let j=0;j<n;j+=3){referEdges.push({a:ps[j],b:ps[j+1]},{a:ps[j],b:ps[j+2]})}}
   else if(kind==='controlled'){if(d.controlOp!=='CCII'&&ps.length===4)referEdges.push({a:ps[2],b:ps[3]});}
   else if(kind==='analogSwitch'){referEdges.push({a:ps[0],b:ps[1]})}
   else if(kind==='transformer'){for(const w of p.windings)for(const [a,b] of w.pairs)referEdges.push({a,b});}
   else if(!['opAmp','logicGate','logicProbe','logicInput','source','acsource','numericDisplay'].includes(kind)){for(let j=1;j<ps.length;j++)referEdges.push({a:ps[0],b:ps[j]})}
  }
  if(conflict)return eState({short:true,stable:false});
  // A low-resistance wire-only connection between independent supply rails is a short.
  const topologyKey=JSON.stringify(poleClosed);if(this.topology?.key!==topologyKey){const hardPairs=[];for(const n of this.knownKeys)for(const k of graphReach(hard,[n]))if(k!==n&&this.knownKeys.has(k))hardPairs.push([n,k]);this.topology={key:topologyKey,hardPairs,shortSource:this.sources.some(p=>graphReach(hard,[p.ps[0]]).has(p.ps[1])),referenced:Object.fromEntries([...graphReach(referEdges,[...this.knownKeys,...this.sources.flatMap(p=>p.ps)])].map(k=>[k,true]))}}
  if(this.topology.shortSource||this.topology.hardPairs.some(([a,b])=>Math.abs(known[a]-known[b])>1e-5))return eState({short:true,stable:false});
  this.sim.timeStep=h;this.guess=this.unknown.map(k=>this.last[k]||0);while(this.guess.length<this.n)this.guess.push(0);
  let x=this.guess,ok=false,iterations=0;
  this.preparing=true;for(const p of this.parts)if(p.inductor){p.inductor.stamp(p.ps[2],p.ps[1]);p.inductor.startIteration((this.last[p.ps[2]]||0)-(this.last[p.ps[1]]||0))}this.preparing=false;
  // The inductor's initial stamp above needs a no-op matrix; use the current
  // companion resistance in each Newton iteration rather than mutating history.
  for(const p of this.parts){if(p.d.kind==='opAmp')p.opRegion=0;if(p.digital)p.nextDigital={...p.digital}}
  for(let pass=0;pass<8;pass++){
   ok=false;
   for(let iter=0;iter<(this.nonlinear?80:1);iter++){
    iterations++;this.guess=x;this.sim.subIterations=iter;this.sim.converged=true;
    this.A=Array.from({length:this.n},(_,i)=>Array.from({length:this.n},(_,j)=>i===j&&i<this.unknown.length?(this.hasMagnetics?1e-7:1e-10):0));this.b=Array(this.n).fill(0);
    for(const w of this.wires)this.g(this.canonical(key(w.a)),this.canonical(key(w.b)),50);
    for(const p of this.sources){const val=p.c.type==="battery"?electronicSourceVoltage(p.c,time):sourceVoltages(p.c,p.d,{elapsed:time})[0];if(!this.stampFloating(p,val))return eState({stable:false,electronicReason:'electronicSourceConflict'})}
    for(const p of this.parts){const {c,d,ps}=p,[a,b,z]=ps,kind=d.kind;
     const r=c.r??d.r;
     if(kind==='load'||kind==='ammeter')this.g(a,b,1/(kind==='ammeter'?.03:r));
     else if(kind==='electronicRelay'){
      const n=d.elRelayPoles*3,L=(c.inductance??d.inductance)/1000,R=c.windingResistance??d.windingResistance,g=1/(R+L/h);
      this.g(ps[n],ps[n+1],g);this.i(ps[n],ps[n+1],g*L/h*p.relayCurrent);
      for(let j=0;j<n;j+=3)for(let k=1;k<=2;k++)this.g(ps[j],ps[j+k],1/(!p.relayOpen&&(p.relayOn?k===2:k===1)?c.elSwitchRon??d.elSwitchRon:c.elSwitchRoff??d.elSwitchRoff));
     }
     else if(kind==='controlled')this.stampControlled(p);
     else if(kind==='currentSource')this.i(a,b,c.elCurrent??d.elCurrent);
     else if(kind==='logicProbe'&&c.logicPullDown){this.coeff(a,a,1e-6)}
     else if(kind==='analogSwitch'){if(c.logicPullDown)this.coeff(z,z,1e-6);const on=(this.v(z)>=(c.elSwitchThreshold??d.elSwitchThreshold))!==!!c.elSwitchInvert;this.g(a,b,1/(on?(c.elSwitchRon??d.elSwitchRon):(c.elSwitchRoff??d.elSwitchRoff)))}
     else if(kind==='digitalState'){
      if(d.seqOp==='555'){const [dis,tr,th,vcc,ctl,out,rst,gnd]=ps;this.g(vcc,ctl,1/5000);this.g(ctl,gnd,1/10000);this.g(dis,gnd,p.nextDigital.q?1e-9:1/15);this.g(out,p.nextDigital.q?vcc:gnd,1/20)}
      else {const bits=digitalOutputs(d,p.nextDigital),hi=c.logicHigh??d.logicHigh;d.seqOutputs.forEach((j,i)=>{this.coeff(ps[j],ps[j],1);this.rhs(ps[j],bits[i]?hi:0)})}
     }
     else if(kind==='transformer'||kind==='magneticInductor'){for(const [q,w] of (p.magnetics||p.windings).entries()){const {Y,offset}=p.magnetics?magneticCompanion(w,h,p.magHistory[q],w.pairs.map(([a,b])=>this.diff(a,b))):p.companions[q];for(let j=0;j<w.pairs.length;j++){const [ra,rb]=w.pairs[j];for(let k=0;k<w.pairs.length;k++){const [ca,cb]=w.pairs[k],g=Y[j][k];this.coeff(ra,ca,g);this.coeff(ra,cb,-g);this.coeff(rb,ca,-g);this.coeff(rb,cb,g)}this.i(ra,rb,offset[j])}}}
     else if(kind==='opAmp'){const gain=c.opGain??d.opGain;this.coeff(z,z,1);if(p.opRegion===0){this.coeff(z,b,-gain);this.coeff(z,a,gain)}else this.rhs(z,p.opRegion>0?(c.opMax??d.opMax):(c.opMin??d.opMin));}
     else if(kind==='logicGate'){const hi=c.logicHigh??d.logicHigh,inputs=ps.slice(0,-1).map(n=>this.v(n)>hi/2),op=d.logicOp,ones=inputs.filter(Boolean).length;const bit=op==='AND'||op==='NAND'?ones===inputs.length:op==='OR'||op==='NOR'?ones>0:op==='NOT'?ones===0:ones%2===1;const out=['NAND','NOR','XNOR'].includes(op)?!bit:bit,k=ps.at(-1);this.coeff(k,k,1);this.rhs(k,out?hi:0);}
     else if(kind==='switch'||kind==='conductor'){for(const [i,[j,k]] of pairList(d).entries())if(poleClosed[c.id][i])this.g(ps[j],ps[k],1/.03);}
     else if(kind==='potentiometer'){const [r1,r2]=potentiometerParts({...c,...(Object.hasOwn(operating,c.id)?{position:operating[c.id]}:{})},d);this.g(a,ps[3],1/r1);this.g(ps[3],b,1/r2);this.g(ps[3],z,1/(c.potContact??d.potContact))}
     else if(kind==='capacitor'){const g=1/(h/((c.capacitance??d.capacitance)*1e-6)+(c.elCapESR??0));this.g(a,b,g);this.i(a,b,-g*p.capV)}
     else if(kind==='inductor'){this.g(a,z,1/(c.windingResistance??d.windingResistance));this.g(z,b,1/p.inductor.compResistance);p.inductor.doStep(this.diff(z,b))}
     else if(kind==='diode'){this.g(a,z,1/(d.onResistance||1));p.diode.doStep(this.diff(z,b))}
     else if(d.semKind==='bjt')this.stampBjt(p);
     else if(['mos','jfet'].includes(d.semKind))this.stampMos(p);
     else if(d.semKind==='scr'||d.semKind==='triac'){
      this.g(a,z,1/100);this.g(b,z,1/(p.latched?(c.semOnResistance??d.semOnResistance):1e8));
      if(p.latched)this.i(b,z,-p.sign*.8/(c.semOnResistance??d.semOnResistance));
     }
    }
    const cacheKey=!this.nonlinear?String(h)+'|'+JSON.stringify(poleClosed)+'|'+JSON.stringify(operating)+'|'+(this.hasRelay?this.parts.filter(p=>p.d.kind==='electronicRelay').map(p=>p.relayOpen?'x':p.relayOn?'1':'0').join(''):''):null;
    let lu,piv;
    if(cacheKey&&this.factored?.key===cacheKey){({lu,piv}=this.factored)}else{lu=this.A;piv=[];this.stats.factorizations++;if(this.n&&!FalstadLU.lu_factor_dense(lu,this.n,piv))return eState({stable:false,electronicReason:'electronicSingular'});if(cacheKey)this.factored={key:cacheKey,lu,piv}}
    const next=this.b;if(this.n)FalstadLU.lu_solve_dense(lu,this.n,piv,next);
    if(next.some(v=>!Number.isFinite(v)||Math.abs(v)>1e12))return eState({stable:false,electronicReason:'electronicSingular'});
    const change=Math.max(0,...next.slice(0,this.unknown.length).map((v,i)=>Math.abs(v-x[i])));
    x=this.hasMagnetics&&iter>=8&&change>1e-5?next.map((v,i)=>x[i]+.4*(v-x[i])):next;if(!this.nonlinear||change<1e-6&&this.sim.converged){ok=true;break}
   }
   if(!ok)break;
   this.guess=x;let changed=false;
   for(const p of this.parts)if(p.digital&&pass===0){const next=nextDigitalState(p.c,p.d,p.digital,p.ps.map(n=>this.v(n)));if(JSON.stringify(next)!==JSON.stringify(p.nextDigital)){p.nextDigital=next;changed=true}}
   for(const p of this.parts)if(p.d.kind==='opAmp'){const {c,d,ps:[a,b]}=p,raw=(c.opGain??d.opGain)*this.diff(b,a),hi=c.opMax??d.opMax,lo=c.opMin??d.opMin,next=raw>hi+1e-6?1:raw<lo-1e-6?-1:0;if(next!==p.opRegion){p.opRegion=next;changed=true}}
   for(const p of this.parts)if(['scr','triac'].includes(p.d.semKind)){
    const {c,d,ps:[g,a,k]}=p,triac=d.semKind==='triac',vm=this.diff(a,k),ig=this.diff(g,k)/100,hold=c.semHolding??d.semHolding,
     sign=Math.sign(vm),i=p.latched?(vm-p.sign*.8)/(c.semOnResistance??d.semOnResistance):0,trigger=(triac?Math.abs(ig):ig)>=(c.semGateCurrent??d.semGateCurrent);
    const next=(triac?Math.abs(vm):vm)>.8&&(p.latched?(sign===p.sign&&p.sign*i>=0&&(p.sign*i>=hold||trigger)):trigger);
    if(next!==p.latched||next&&p.sign!==sign){p.latched=next;p.sign=next?sign:0;changed=true}
   }
   if(!changed)break;
   if(pass===7)ok=false;
  }
  if(!ok)return eState({stable:false,electronicReason:'electronicConvergence'});
  this.guess=x;const voltage={...known};this.unknown.forEach((k,i)=>voltage[k]=x[i]);
  const current={},cvolts={},power={},dynamic={},poleCurrent={},wireCurrent={},sourceCurrent={},warnings=[];
  for(const w of this.wires)wireCurrent[w.id]=this.diff(this.canonical(key(w.a)),this.canonical(key(w.b)))*50;
  for(const p of this.parts){const {c,d,ps}=p,[a,b,z]=ps,kind=d.kind,r=c.r??d.r;let i=0,v=ps.length>1?this.diff(a,b):0;
   if(kind==='load'||kind==='ammeter')i=v/(kind==='ammeter'?.03:r);
   if(kind==='currentSource')i=c.elCurrent??d.elCurrent;
   if(kind==='electronicRelay'){const n=d.elRelayPoles*3,L=(c.inductance??d.inductance)/1000,R=c.windingResistance??d.windingResistance;v=this.diff(ps[n],ps[n+1]);i=(v+L/h*p.relayCurrent)/(R+L/h);p.relayCurrent=i;dynamic[c.id]={on:p.relayOn,travel:p.relayTravel,coilCurrent:i};poleClosed[c.id]=Array.from({length:d.elRelayPoles*2},(_,j)=>!p.relayOpen&&(p.relayOn?j%2===1:j%2===0));closed[c.id]=p.relayOn;}
   if(kind==='controlled'){const op=d.controlOp,g=c.elGain??d.elGain,sense=p.sense===undefined?0:x[p.sense];v=op==='CCII'?this.v(z):this.diff(z,ps[3]);i=op==='CCII'||op==='CCCS'?sense*g:op==='VCCS'?this.diff(a,b)*g:x[p.out];dynamic[c.id]={v,controlVoltage:op==='CCII'?this.v(b):this.diff(a,b),controlCurrent:sense,mainCurrent:i}}
   if(kind==='numericDisplay'){const value=ps.reduce((n,k,j)=>n+(this.v(k)>(c.logicThreshold??d.logicThreshold)?2**j:0),0);dynamic[c.id]={logic:value,display:value.toString(c.displayBase??d.displayBase).toUpperCase()};v=this.v(a)}
   if(kind==='opAmp'){v=this.v(z);const raw=(c.opGain??d.opGain)*this.diff(b,a),target=eClamp(raw,c.opMin??d.opMin,c.opMax??d.opMax);i=target-v;dynamic[c.id]={v,inputDiff:this.diff(b,a),saturated:p.opRegion!==0}}
   if(kind==='digitalState'){p.digital=p.nextDigital;v=this.v(ps[d.seqOutputs[0]])-(d.seqOp==='555'?this.v(ps[7]):0);dynamic[c.id]={...p.digital,logic:['counter','ring'].includes(d.seqOp)?p.digital.count:Number(p.digital.q),outputs:d.seqOp==='555'?[Number(p.digital.q)]:digitalOutputs(d,p.digital).map(Number),v};}
   if(kind==='transformer'||kind==='magneticInductor'){const vv=[],ii=[],cores=[];(p.magnetics||p.windings).forEach((w,q)=>{const vs=w.pairs.map(([a,b])=>this.diff(a,b));let is;if(p.magnetics){const m=magneticCompanion(w,h,p.magHistory[q],vs);p.magHistory[q]=m;is=m.current;cores.push({flux:m.lambda,magnetizing:m.magnetizing,saturation:m.saturation,play:m.play})}else{const {Y,offset}=p.companions[q];is=Y.map((row,j)=>offset[j]+row.reduce((n,g,k)=>n+g*vs[k],0));p.history[q]=is}vv.push(...vs);ii.push(...is)});v=vv[0];i=ii[0];poleCurrent[c.id]=ii;if(cores.length){p.magTrace??=[];p.magTrace.push({flux:cores[0].flux,magnetizing:cores[0].magnetizing});if(p.magTrace.length>240)p.magTrace.shift()}dynamic[c.id]={windingVoltages:vv,windingCurrents:ii,secondaryVoltage:vv[1],...(cores.length?{cores,flux:cores[0].flux,magnetizing:cores[0].magnetizing,saturation:cores[0].saturation,coreTrace:p.magTrace.slice()}:{})};}
   if(kind==='analogSwitch'){const on=(this.v(z)>=(c.elSwitchThreshold??d.elSwitchThreshold))!==!!c.elSwitchInvert;i=this.diff(a,b)/(on?(c.elSwitchRon??d.elSwitchRon):(c.elSwitchRoff??d.elSwitchRoff));v=this.diff(a,b);dynamic[c.id]={on,gateVoltage:this.v(z),mainCurrent:i};closed[c.id]=on;}
   if(['logicInput','logicProbe','logicGate'].includes(kind)){const n=kind==='logicGate'?ps.at(-1):a;v=this.v(n);const threshold=c.logicThreshold??(c.logicHigh??d.logicHigh??5)/2;dynamic[c.id]={logic:d.ternary?(d.kind==='logicInput'?Number(pressed[c.id]??c.logicPosition??0):v>1.5*threshold?2:v>.5*threshold?1:0):Number(v>threshold),v};}
   if(kind==='switch'||kind==='conductor'){const ns=pairList(d).map(([j,k],q)=>poleClosed[c.id][q]?this.diff(ps[j],ps[k])/.03:0);poleCurrent[c.id]=ns;i=ns[0]||0}
   if(kind==='capacitor'){i=(v-p.capV)/(h/((c.capacitance??d.capacitance)*1e-6)+(c.elCapESR??0));p.capV=v-i*(c.elCapESR??0);dynamic[c.id]={v,capacitorVoltage:p.capV}}
   if(kind==='inductor'){i=p.inductor.calculateCurrent(this.diff(z,b));dynamic[c.id]={i}}
   if(kind==='diode'){i=p.diode.calculateCurrent(this.diff(z,b));if(d.maxCurrent&&i>d.maxCurrent*1.01)warnings.push({id:c.id,kind:'ledOvercurrent'})}
   if(kind==='potentiometer'){const [r1,r2]=potentiometerParts({...c,...(Object.hasOwn(operating,c.id)?{position:operating[c.id]}:{})},d);i=this.diff(a,ps[3])/r1;poleCurrent[c.id]=[i,this.diff(ps[3],b)/r2,this.diff(ps[3],z)/(c.potContact??d.potContact)]}
   if(kind==='semiconductor'){const out=d.semKind==='bjt'?this.stampBjt(p,true):['mos','jfet'].includes(d.semKind)?this.stampMos(p,true):{gateCurrent:this.diff(a,z)/100,mainCurrent:p.latched?(this.diff(b,z)-p.sign*.8)/(c.semOnResistance??d.semOnResistance):this.diff(b,z)/1e8,on:p.latched,latched:p.latched,body:false};v=this.diff(b,z);i=out.mainCurrent;dynamic[c.id]={...out,gateVoltage:this.diff(a,z),mainVoltage:v};poleCurrent[c.id]=[i,out.gateCurrent]}
   if(this.sourceIndex.has(c.id)){i=x[this.sourceIndex.get(c.id)];sourceCurrent[c.id]=-i}
   current[c.id]=i;cvolts[c.id]=v;power[c.id]=v*i;
  }
  const referenced={...this.topology.referenced};for(const p of this.parts){const outs=p.d.kind==='digitalState'&&p.d.seqOp!=='555'?p.d.seqOutputs.map(j=>p.ps[j]):['logicGate','opAmp'].includes(p.d.kind)?[p.ps.at(-1)]:p.d.controlOp==='CCII'?[p.ps[0],p.ps[2]]:[];for(const n of graphReach(referEdges,outs))referenced[n]=true;}
  const domains=this.parts.some(p=>p.windings)?potentialDomains(this.nodes,referEdges,[...this.knownKeys,...this.sources.flatMap(p=>p.ps),...this.parts.flatMap(p=>p.d.kind==='digitalState'&&p.d.seqOp!=='555'?p.d.seqOutputs.map(j=>p.ps[j]):['logicGate','opAmp'].includes(p.d.kind)?[p.ps.at(-1)]:p.d.controlOp==='CCII'?[p.ps[0],p.ps[2]]:[])]):undefined;
  for(const k of this.alias.keys()){const r=this.canonical(k);voltage[k]=voltage[r];if(referenced[r])referenced[k]=true;if(domains&&r in domains)domains[k]=domains[r]}
  this.last=voltage;this.time=time;this.steps++;this.stats.steps++;this.stats.iterations+=iterations;
  return eState({voltage,referenced,potentialDomains:domains,current,cvolts,poleCurrent,wireCurrent,sourceCurrent,closed,poleClosed,dynamic,power,warnings,electronicTime:time,electronicStats:{...this.stats}});
 }
}
export function solveElectronic(project,pressed={},options={}){
 if(options.faults?.length)return eState({blocked:true,electronicReason:'electronicFaultUnsupported'});
 const session=options.electronicSession||new ElectronicSession(project);
 // stamp() of upstream inductor calculates/stamps the companion before the
 // real Newton matrix is constructed; provide a temporary harmless matrix.
 
 return session.step(pressed,options.dt??session.stepSize,options.operatingPositions||{});
}
