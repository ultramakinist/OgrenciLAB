import {electronicMode,solveElectronic} from './electronic-engine.mjs';
// SPDX-License-Identifier: GPL-3.0-only
import {protParameters,thermalProtection,protAdvance} from './protection.mjs';
import {imParameters} from './induction.mjs';
import {solveAC,hasAC} from './ac-models.mjs';
import {validateTitleBlock} from './title-block.mjs';
import {motionKinds,evolveMotion,microstepModes} from './motion.mjs';
import {semiconductorStamps,semiconductorAdvance} from './semiconductors.mjs';
import {catalog,pairList} from './catalog.mjs';
import {normalizeWireSegments,validWireWidth} from './wire-topology.mjs';
import {dcParameters,sourceVoltages,passiveStamps} from './dc-models.mjs';
import {faultMap,faultContact,wireFaultResistance} from './faults.mjs';
export {catalog};
export const GRID=20;
export const key=p=>p[0]+','+p[1];
export function ports(c){
 return catalog[c.type].ports.map(([x,y])=>{if(c.mirrorY)y=-y;for(let i=0;i<(c.rot||0)%4;i++)[x,y]=[-y,x];return [c.x+x,c.y+y]});
}
export function demo(profile='iec'){
 const iec=profile!=='ansi',components=[],wires=[];
 const c=(id,type,x,y,tag,rot=0,r)=>components.push({id,type,x,y,tag,rot,...(r?{r}:{})});
 const w=(name,...ps)=>{for(let i=0;i<ps.length-1;i++)wires.push({id:name+'-'+i,a:ps[i],b:ps[i+1]})};
 if(iec){
  c('p','pos',100,60,'+24V');c('n','neg',100,540,'0V');
  c('stop','nc',300,160,'S0',1);c('start','no',300,300,'S1',1);
  c('hold','contact',480,300,'K1',1);c('coil','coil',300,440,'K1',1,120);
  c('lamp-contact','contact',720,220,'K1',1);c('lamp','lamp',720,440,'H1',1,240);
  // Top supply / bottom return, vertical numbered current paths.
  w('top',[100,80],[300,80],[720,80]);
  w('bottom',[100,520],[300,520],[720,520]);
  w('supply',[300,80],[300,120]);w('s0',[300,200],[300,220],[300,260]);
  w('s1',[300,340],[300,380],[300,400]);w('k1',[300,480],[300,520]);
  w('hold-in',[300,220],[480,220],[480,260]);w('hold-out',[480,340],[480,380],[300,380]);
  w('lamp-in',[720,80],[720,180]);w('lamp-mid',[720,260],[720,400]);w('lamp-out',[720,480],[720,520]);
 }else{
  c('p','pos',120,60,'+24V');c('n','neg',880,500,'0V');
  c('stop','nc',280,180,'PB1');c('start','no',480,180,'PB2');
  c('hold','contact',480,300,'CR1');c('coil','coil',720,180,'CR1',0,120);
  c('lamp-contact','contact',480,400,'CR1');c('lamp','lamp',720,400,'PL1',0,240);
  // Left positive / right return, two horizontal rungs with seal-in branch.
  w('left',[120,80],[120,180],[120,400]);w('right',[880,180],[880,400],[880,480]);
  w('supply',[120,180],[240,180]);w('s0',[320,180],[380,180],[440,180]);
  w('s1',[520,180],[580,180],[680,180]);w('k1',[760,180],[880,180]);
  w('hold-in',[380,180],[380,300],[440,300]);w('hold-out',[520,300],[580,300],[580,180]);
  w('lamp-in',[120,400],[440,400]);w('lamp-mid',[520,400],[680,400]);w('lamp-out',[760,400],[880,400]);
 }
 return {format:'electrical-lab',version:2,profile:iec?'iec':'ansi',name:'Start-Stop',components,wires};
}
export function sensorDemo(profile='iec'){
 const iec=profile!=='ansi',components=[],wires=[];
 const c=(id,type,x,y,tag,rot=0)=>components.push({id,type,x,y,tag,rot});
 const w=(a,b)=>wires.push({id:'w'+(wires.length+1),a,b});
 const types=['inductiveNO','capacitiveNO','reedNO','photoDiffuseNO','laserRetroNO','ultrasonicNO'];
 if(iec){
   c('p','pos',80,40,'+24V');c('n','neg',80,520,'0V');
   let prev=80;
   types.forEach((type,i)=>{const x=180+140*i;c('sensor'+i,type,x,180,'B'+(i+1),1);c('light'+i,'lamp',x,380,'H'+(i+1),1);
    w([prev,60],[x,60]);w([prev,500],[x,500]);w([x,60],[x,140]);w([x,220],[x,340]);w([x,420],[x,500]);prev=x;
   });
 }else{
   c('p','pos',100,20,'+24V');c('n','neg',900,540,'0V');let prev=40;
   types.forEach((type,i)=>{const y=80+80*i;c('sensor'+i,type,400,y,'B'+(i+1));c('light'+i,'lamp',720,y,'PL'+(i+1));
    w([100,prev],[100,y]);w([100,y],[360,y]);w([440,y],[680,y]);w([760,y],[900,y]);if(i)w([900,prev],[900,y]);prev=y;
   });w([900,480],[900,520]);
 }
 return {format:'electrical-lab',version:2,profile:iec?'iec':'ansi',name:'Sensors',components,wires};
}
export function empty(profile='iec'){return {format:'electrical-lab',version:2,profile,name:'Yeni proje',components:[],wires:[]}}
export function validate(p){
 if(!p||Object.hasOwn(p,'virtualLinks')||p.format!=='electrical-lab'||p.version!==2||!Array.isArray(p.components)||!Array.isArray(p.wires)||p.components.length>300||p.wires.length>600)throw Error('Unsupported project');
 validateTitleBlock(p.titleBlock);
 const ids=new Set(),point=v=>Array.isArray(v)&&v.length===2&&v.every(n=>Number.isFinite(n)&&Math.abs(n)<=20000);
 for(const c of p.components){if(!c||!Object.hasOwn(catalog,c.type)||typeof c.id!=='string'||ids.has(c.id)||!point([c.x,c.y])||typeof c.tag!=='string'||c.tag.length>80||(c.lampColor!=null&&(catalog[c.type].shape!=='lamp'||typeof c.lampColor!=='string'||!/^#[0-9a-f]{6}$/i.test(c.lampColor)))||(c.mirrorY!=null&&typeof c.mirrorY!=='boolean')||(c.rot!=null&&(!Number.isInteger(c.rot)||c.rot<0||c.rot>3))||(c.r!=null&&(!Number.isFinite(c.r)||c.r<(p.solver==='electronic'?.001:1)||c.r>1e7)))throw Error('Invalid component');ids.add(c.id)}
 for(const w of p.wires){if(!w||typeof w.id!=='string'||ids.has(w.id)||(Object.hasOwn(w,"width")&&!validWireWidth(w.width))||(w.role!=null&&!['control','power'].includes(w.role))||(w.color!=null&&w.color!=='pe'&&!/^#[0-9a-f]{6}$/i.test(w.color))||(w.route!=null&&(typeof w.route!=='string'||w.route.length>100))||!point(w.a)||!point(w.b)||key(w.a)===key(w.b)||(w.a[0]!==w.b[0]&&w.a[1]!==w.b[1]))throw Error('Invalid wire');ids.add(w.id)}
 if(p.components.some(c=>c.displayBase!=null&&![8,10,16].includes(c.displayBase)))throw Error('Invalid display base');
 if(p.components.some(c=>c.logicPosition!=null&&![0,1,2].includes(c.logicPosition)||c.seqInitialCount!=null&&(!Number.isInteger(c.seqInitialCount)||c.seqInitialCount<0||c.seqInitialCount>(catalog[c.type]?.seqOp==='counter'?(2**catalog[c.type].seqOutputs.length-1):catalog[c.type]?.seqOp==='ring'?9:15))||['elSwitchInvert','logicMomentary','logicPullDown','seqInitialQ','seqFalling','seqResetLow'].some(k=>c[k]!=null&&typeof c[k]!=='boolean')))throw Error('Invalid digital state');
 if(p.components.some(c=>c.trPolarity!=null&&![1,-1].includes(c.trPolarity)||c.elBodyDiode!=null&&typeof c.elBodyDiode!=='boolean'))throw Error('Invalid transformer or transistor configuration');
 if(p.components.some(c=>c.type==='opAmp'&&(c.opMax??15)<=(c.opMin??-15)))throw Error('Invalid op amp limits');
 if(p.components.some(c=>(c.elWave!=null&&!['sine','square','triangle','saw','pulse'].includes(c.elWave))||(c.initialClosed!=null&&typeof c.initialClosed!=='boolean')))throw Error('Invalid electronic source/switch configuration');
 if(p.solver!=null&&!['electronic','industrial'].includes(p.solver))throw Error('Invalid solver');
 if(p.components.some(c=>(c.elFrequency>0||c.elAmplitude!=null||c.elOffset!=null&&c.elOffset!==0)&&(c.type!=='battery'||p.solver!=='electronic')))throw Error('Sine source requires electronic mode');
 if(p.profile!=null&&!['iec','ansi'].includes(p.profile))throw Error('Invalid symbol profile');
 for(const c of p.components){for(const [k,{min,max}] of Object.entries({...dcParameters,...imParameters,...protParameters}))if(c[k]!=null&&(!Number.isFinite(c[k])||c[k]<min||c[k]>max))throw Error('Invalid '+k);if(c.protClass!=null&&![10,20,30].includes(c.protClass))throw Error('Invalid protection class');if(c.protCurve!=null&&!['B','C','D'].includes(c.protCurve))throw Error('Invalid trip curve');if(c.protPhaseSensitive!=null&&typeof c.protPhaseSensitive!=='boolean')throw Error('Invalid phase sensitivity');if(c.phaseExpected!=null&&!['ABC','ACB','any'].includes(c.phaseExpected))throw Error('Invalid expected sequence');if(c.imPoles!=null&&![2,4,6,8,10,12].includes(c.imPoles))throw Error('Invalid pole count');if(c.imConnection!=null&&!['star','delta'].includes(c.imConnection))throw Error('Invalid winding connection');if(c.interlockGroup!=null&&(typeof c.interlockGroup!=='string'||c.interlockGroup.length>80))throw Error('Invalid interlock group');if(c.acFrequency!=null&&![50,60].includes(c.acFrequency))throw Error('Invalid AC frequency');if(c.phaseSequence!=null&&!['ABC','ACB'].includes(c.phaseSequence))throw Error('Invalid phase sequence');if(c.microsteps!=null&&!microstepModes.includes(c.microsteps))throw Error('Invalid microstep setting');if(c.potTaper!=null&&!['linear','log','reverseLog'].includes(c.potTaper))throw Error('Invalid potentiometer taper');if(c.delay!=null&&(!Number.isFinite(c.delay)||c.delay<0||c.delay>3600))throw Error('Invalid delay');if(c.rating!=null&&(!Number.isFinite(c.rating)||c.rating<=0||c.rating>1000))throw Error('Invalid current rating')}
 return p;
}
export function linear(A,b){
 const n=b.length;
 for(let k=0;k<n;k++){let best=k;for(let i=k+1;i<n;i++)if(Math.abs(A[i][k])>Math.abs(A[best][k]))best=i;
  if(Math.abs(A[best][k])<1e-14)continue;
  if(best!==k){[A[k],A[best]]=[A[best],A[k]];[b[k],b[best]]=[b[best],b[k]]}
  for(let i=k+1;i<n;i++){let r=A[i][k]/A[k][k];if(!r)continue;for(let j=k;j<n;j++)A[i][j]-=r*A[k][j];b[i]-=r*b[k]}
 }
 const x=Array(n).fill(0);for(let i=n-1;i>=0;i--){let sum=b[i];for(let j=i+1;j<n;j++)sum-=A[i][j]*x[j];x[i]=Math.abs(A[i][i])<1e-14?0:sum/A[i][i]}return x;
}
// Compile a DC circuit into two-terminal conductance / offset-voltage stamps.
// Both the simulation and stopped multimeter use this graph.
export function buildCircuit(project,pressed={},relays={},options={}){
 const known=Object.create(null),nodes=new Set(),edges=[],closed={},poleClosed={},wireFaults=Object.create(null);
 const faults=faultMap(options.faults),node=(p)=>{const k=typeof p==='string'?p:key(p);nodes.add(k);return k};
 const add=(a,b,r,id,type,pole=0,offset=0)=>{a=node(a);b=node(b);edges.push({a,b,r,id,type,pole,offset})};
 const electricalWires=[...normalizeWireSegments(project.wires,project.components.flatMap(ports)),...(project.virtualLinks||[])];
 let sourceConflict=false;
 for(const w of electricalWires){
  node(w.a);node(w.b);const f=faults.get(w.id),r=wireFaultResistance(f);if(f)wireFaults[w.id]=f.kind;
  if(r!==null)add(w.a,w.b,r,w.id,'wire');
 }
 for(const c of project.components){
  const d=catalog[c.type],ps=ports(c),f=faults.get(c.id);ps.forEach(node);
  if(d.kind==='source'){
   if(options.powered===false||f?.kind==='sourceOff')continue;
   const vs=sourceVoltages(c,d,options);
   ps.forEach((p,i)=>{let k=key(p),v=vs[i];if(k in known&&known[k]!==v)sourceConflict=true;known[k]=v});
  }else if(d.kind==='sensor3'){
   const on=faultContact(f,!!options.sensorPowered?.[c.id]&&(d.normal?!pressed[c.id]:!!pressed[c.id]));
   poleClosed[c.id]=[on];closed[c.id]=on;
   if(on)add(ps[d.output==='PNP'?0:1],ps[2],.05+(f?.kind==='highResistance'?f.value:0),c.id,'closed');
  }else if(['switch','relay','protection','conductor'].includes(d.kind)){
   const pr=!!pressed[c.id],energized=d.kind==='relay'?(d.protectionFeedback?Object.values(options.tripped||{}).includes(c.tag):!!relays[c.tag]):pr;
   poleClosed[c.id]=[];
   for(const [i,[a,b]] of pairList(d).entries()){
    const normal=d.normals?.[i]??d.normal??false;
    const sw=faultContact(f,d.kind==='conductor'?true:d.kind==='protection'?(!options.tripped?.[c.id]&&!pr):normal?!energized:energized,i);
    poleClosed[c.id][i]=sw;
    if(sw)add(ps[a],ps[b],.03+(f?.kind==='highResistance'?f.value:0),c.id,d.kind==='protection'?'protection':'closed',i);
   }
   closed[c.id]=poleClosed[c.id][0];
  }else{
   const points=d.kind==='potentiometer'?[...ps,'@pot:'+c.id]:ps;
   for(const e of (d.kind==='semiconductor'?semiconductorStamps(c,d,options.diodes,f):passiveStamps(c,d,{fault:f,diodeOn:options.diodes?.[c.id],dt:options.dt,history:options.dynamic?.[c.id],powered:options.powered!==false})))add(points[e.a],points[e.b],e.r,c.id,e.type,e.pole,e.offset);
  }
 }
 return {known,nodes,edges,closed,poleClosed,wireFaults,sourceConflict,electricalWires};
}
export function graphReach(edges,initial){
 const adj=new Map();for(const e of edges){if(!adj.has(e.a))adj.set(e.a,[]);if(!adj.has(e.b))adj.set(e.b,[]);adj.get(e.a).push(e.b);adj.get(e.b).push(e.a)}
 const q=[...new Set(initial)],seen=new Set(q);
 for(let i=0;i<q.length;i++)for(const k of adj.get(q[i])||[])if(!seen.has(k)){seen.add(k);q.push(k)}
 return seen;
}
export function solveNetwork(nodes,edges,known,maxNodes=250){
 const unknown=[...nodes].filter(k=>!(k in known)),index=new Map(unknown.map((k,i)=>[k,i]));
 if(unknown.length>maxNodes)return null;
 const A=unknown.map((_,i)=>Array.from({length:unknown.length},(_,j)=>i===j?1e-12:0)),b=unknown.map(()=>0);
 for(const e of edges){
  const g=1/e.r,off=e.offset||0;
  for(const [a,z,sign] of [[e.a,e.b,1],[e.b,e.a,-1]]){
   if(!index.has(a))continue;const i=index.get(a);A[i][i]+=g;
   if(index.has(z))A[i][index.get(z)]-=g;else b[i]+=g*known[z];
   b[i]+=sign*g*off;
  }
 }
 const xs=linear(A,b),voltage={...known};unknown.forEach((k,i)=>voltage[k]=xs[i]);
 return voltage;
}
function hardShort(graph){
 const hard=graph.edges.filter(e=>['wire','closed','protection','hard'].includes(e.type)&&e.r<=.1);
 const pending=new Set(Object.keys(graph.known));
 while(pending.size){
  const first=pending.values().next().value,seen=graphReach(hard,[first]),v=graph.known[first];
  for(const k of seen)if(k in graph.known){pending.delete(k);if(Math.abs(graph.known[k]-v)>1e-6)return true}
 }
 return false;
}
// Shared educational timer state for the DC and AC engines. The timing
// window is derived from the input edge, never from UI refresh count.
export function timerTransition(mode,input,delayMs,now,oldState){
 const old=oldState||{input:false,output:false,since:now,completed:false};
 const since=old.input===input&&Number.isFinite(old.since)?Math.min(old.since,now):now,passed=Math.max(0,now-since),preset=Math.max(0,delayMs);
 let output,elapsed,completed;
 if(mode==='TON'){output=input&&passed>=preset;elapsed=input?Math.min(passed,preset):0;completed=output;}
 else{const started=!input&&(old.input||old.output||old.completed);output=input||(!input&&(old.input||old.output)&&passed<preset);elapsed=started?Math.min(passed,preset):0;completed=!!started&&!output;}
 return {input,output:!!output,since,remaining:Math.max(0,preset-elapsed),elapsed,preset,counting:mode==='TON'?input&&!output:!input&&!!output,completed:!!completed,mode};
}
export function solve(project,pressed={},previous={},options={}){
 if(electronicMode(project))return solveElectronic(project,pressed,options);
 if(hasAC(project))return solveAC(project,pressed,previous,options);
 const drawing=project.components.filter(c=>catalog[c.type].model==='drawing'||catalog[c.type].acOnly||catalog[c.type].electronicOnly||catalog[c.type].kind==='transformer');
 const emptyState={short:false,stable:true,relays:{},closed:{},poleClosed:{},voltage:{},referenced:{},cvolts:{},current:{},poleCurrent:{},wireCurrent:{},timers:{},tripped:{},sensorPowered:{},dynamic:{},diodes:{},power:{},sourceCurrent:{},wireFaults:{},warnings:[]};
 if(drawing.length)return {...emptyState,blocked:true,unsupported:drawing.map(c=>c.id)};
 let relays={...previous},tripped={...(options.tripped||{})},sensorPowered={},diodes={...(options.diodes||{})},result;
 const now=options.now??0,oldTimers=options.timers||{},history=options.dynamic||{},dt=Number.isFinite(options.dt)?Math.max(0,Math.min(.2,options.dt)):null;
 const same=(a,b)=>Object.keys({...a,...b}).every(k=>!!a[k]===!!b[k]);
 const faults=faultMap(options.faults),tripSnapshots={};
 for(let iter=0;iter<48;iter++){
  const graph=buildCircuit(project,pressed,relays,{...options,dt,dynamic:history,sensorPowered,diodes,tripped});
  const {known,nodes,edges,closed,poleClosed,wireFaults,sourceConflict,electricalWires}=graph;
  if(sourceConflict)return {...emptyState,short:true,closed,poleClosed,tripped,timers:oldTimers,dynamic:history,wireFaults};
  const shortPath=hardShort(graph),voltage=solveNetwork(nodes,edges,known);
  if(!voltage||Object.values(voltage).some(v=>!Number.isFinite(v)))return {...emptyState,limit:true,stable:false,tripped,timers:oldTimers,dynamic:history};
  const reference=graphReach(edges.filter(e=>e.r<1e8),Object.keys(known)),referenced=Object.fromEntries([...reference].map(k=>[k,true]));
  const hard=edges.filter(e=>['wire','closed','protection','hard'].includes(e.type)&&e.r<=.1);
  const energized=graphReach(hard,Object.keys(known).filter(k=>known[k]>=18)),returns=graphReach(hard,Object.keys(known).filter(k=>known[k]===0));
  const cvolts={},current={},poleCurrent={},wireCurrent={},power={},sourceCurrent={},netCurrent=Object.create(null);
  for(const w of electricalWires)wireCurrent[w.id]=0;
  for(const e of edges){
   const I=(voltage[e.a]-voltage[e.b]-(e.offset||0))/e.r;
   netCurrent[e.a]=(netCurrent[e.a]||0)+I;netCurrent[e.b]=(netCurrent[e.b]||0)-I;
   if(e.type==='wire')wireCurrent[e.id]=I;
   else{(poleCurrent[e.id]??=[])[e.pole]=I;if(!(e.id in current)||Math.abs(I)>Math.abs(current[e.id]))current[e.id]=I;power[e.id]=(power[e.id]||0)+(voltage[e.a]-voltage[e.b])*I}
  }
  const next={},timers={},nextSensors={},nextDiodes={},dynamic={...history},warnings=[];let trippedNew=false;
  for(const c of project.components){
   const d=catalog[c.type],ps=ports(c),f=faults.get(c.id),v=ps.map(p=>voltage[key(p)]);
   if(ps.length===2||motionKinds.includes(d.kind)||d.kind==='potentiometer')cvolts[c.id]=v[0]-v[1];
   if(d.kind==='potentiometer'){const loss=power[c.id]||0;if(loss>(c.potWatt??d.potWatt)*1.01)warnings.push({id:c.id,kind:'potOverpower'});}
   if(motionKinds.includes(d.kind)){if(d.kind!=='motor')current[c.id]=poleCurrent[c.id]?.[0]??0;dynamic[c.id]=evolveMotion(c,d,history[c.id],v,poleCurrent[c.id]?.[0],dt,f,options.elapsed??(options.now??0)/1000);if(dynamic[c.id].overload)warnings.push({id:c.id,kind:'motionOverload'});}
   if(d.kind==='source'&&f?.kind!=='sourceOff'){
    if(ps.some(p=>key(p) in known))sourceCurrent[c.id]=netCurrent[key(ps[0])]||0;
   }
   if(d.kind==='protection'){
    let shouldTrip=Math.abs(current[c.id]||0)>(c.rating||d.rating);
    if(thermalProtection(d)){const a=tripSnapshots[c.id]||protAdvance(c,d,poleCurrent[c.id],history[c.id],dt,!!tripped[c.id]);dynamic[c.id]=a;shouldTrip=a.trip;}
    if(!tripped[c.id]&&shouldTrip&&f?.kind!=='stuckClosed'){tripped[c.id]=c.tag||c.id;trippedNew=true;if(thermalProtection(d))tripSnapshots[c.id]={...dynamic[c.id],trip:false};}
   }
   if(d.kind==='sensor3')nextSensors[c.id]=energized.has(key(ps[0]))&&returns.has(key(ps[1]))&&v[0]-v[1]>=18;
   if(d.kind==='semiconductor'){const a=semiconductorAdvance(c,d,diodes,v,poleCurrent[c.id],ps.map(p=>!!referenced[key(p)]),f);Object.assign(nextDiodes,a.next);dynamic[c.id]=a.data;cvolts[c.id]=a.data.mainVoltage;current[c.id]=a.data.mainCurrent;}
   if(d.kind==='diode'){
    const vf=c.forwardVoltage??d.forwardVoltage,diff=v[0]-v[1],on=!!diodes[c.id];
    nextDiodes[c.id]=f?.kind==='open'||f?.kind==='short'?false:on?diff>=vf-1e-7:diff>vf+1e-7;
    if(d.maxCurrent&&(current[c.id]||0)>d.maxCurrent*1.01)warnings.push({id:c.id,kind:'ledOvercurrent'});
   }
   if(d.kind==='capacitor'&&dt>0&&f?.kind!=='open')dynamic[c.id]={v:f?.kind==='short'?0:cvolts[c.id]-(current[c.id]||0)*(f?.kind==='highResistance'?f.value:0)};
   if(d.kind==='inductor'&&dt>0&&f?.kind!=='open')dynamic[c.id]={i:current[c.id]||0};
   if(d.coil){
    // An open winding cannot energize even if its terminals have full voltage.
    const winding=c.r??d.r,coilVoltage=Math.abs(current[c.id]||0)*winding,nominal=c.dcNominal??24,pickup=nominal*((d.timer?oldTimers[c.id]?.input:relays[c.tag])?1/3:.75);
    let input=f?.kind!=='open'&&f?.kind!=='short'&&coilVoltage>=pickup,out=input;
    if(d.timer){timers[c.id]={...timerTransition(d.timer,input,(c.delay??d.delay)*1000,now,oldTimers[c.id]),coilVoltage,nominal,pickup,coilFault:f?.kind==='open'||f?.kind==='short'};out=timers[c.id].output;}
    next[c.tag]=!!next[c.tag]||out;
   }
  }
  result={short:false,stable:true,relays:next,closed,poleClosed,voltage,referenced,cvolts,current,poleCurrent,wireCurrent,timers,tripped,sensorPowered:nextSensors,diodes:nextDiodes,dynamic,power,sourceCurrent,wireFaults,warnings};
  if(!trippedNew&&same(sensorPowered,nextSensors)&&same(relays,next)&&same(diodes,nextDiodes)){
   if(shortPath)return {...emptyState,short:true,closed,poleClosed,tripped,timers:oldTimers,dynamic:history,wireFaults};
   return result;
  }
  relays=next;sensorPowered=nextSensors;diodes=nextDiodes;
 }
 return {...result,stable:false,dynamic:history};
}
