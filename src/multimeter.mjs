// SPDX-License-Identifier: GPL-3.0-only
import {buildCircuit,solveNetwork,graphReach,ports,key} from './engine.mjs';
import {catalog} from './catalog.mjs';
import {pointOnWire} from './wire-topology.mjs';
import {faultMap,wireFaultResistance} from './faults.mjs';
export const CONTINUITY_OHMS=30;
const reading=(status,value=null,extra={})=>({status,value,...extra});
function fraction(w,p){const axis=w.a[0]===w.b[0]?1:0;return (p[axis]-w.a[axis])/(w.b[axis]-w.a[axis])}
// Place a probe on an explicit electrical node or the interior of its chosen
// wire. Interior/interior crossings remain independent. Broken wires have two
// stubs; the exact midpoint represents the insulating gap.
function insertTestProbes(graph,project,probes,faults){
 const {nodes,edges,electricalWires}=graph,byWire=new Map(),out=[],map=faultMap(faults);
 for(const [index,p] of probes.entries()){
  if(!p||!Array.isArray(p.point)||p.point.length!==2)return null;
  if(!p.wireId){const k=key(p.point);if(!nodes.has(k))return null;out[index]=k;continue}
  const original=project.wires.find(w=>w.id===p.wireId);
  if(!original||!pointOnWire(p.point,original))return null;
  const w=electricalWires.find(w=>w.id===original.id&&pointOnWire(p.point,w))||electricalWires.find(w=>pointOnWire(w.a,original)&&pointOnWire(w.b,original)&&pointOnWire(p.point,w));
  if(!w)return null;
  const t=fraction(w,p.point);
  if(t<=1e-9){out[index]=key(w.a);continue}if(t>=1-1e-9){out[index]=key(w.b);continue}
  if(map.get(w.id)?.kind==='open'&&Math.abs(t-.5)<1e-9)return null;
  const list=byWire.get(w.id)||[],same=list.find(x=>Math.abs(x.t-t)<1e-9),k=same?.k||'@meter-probe-'+index;
  out[index]=k;nodes.add(k);if(!same)list.push({t,k});byWire.set(w.id,list);
 }
 if(!byWire.size)return out;
 graph.edges=edges.filter(e=>e.type!=='wire'||!byWire.has(e.id));
 for(const [id,ps] of byWire){
  const w=electricalWires.find(w=>w.id===id),r=wireFaultResistance(map.get(id)),points=[{t:0,k:key(w.a)},...ps,{t:1,k:key(w.b)}].sort((a,b)=>a.t-b.t);
  for(let i=0;i<points.length-1;i++){
   const a=points[i],b=points[i+1];
   if(r===null&&a.t<.5&&b.t>.5)continue;
   graph.edges.push({a:a.k,b:b.k,r:Math.max(1e-8,(r??.02)*(b.t-a.t)),type:'meter-wire',id,offset:0});
  }
 }
 return out;
}
export function measurePassive(project,red,black,mode='resistance',options={}){
 if(options.running)return reading('energized');
 if(!['resistance','continuity','diode'].includes(mode)||!red||!black)return reading('invalid');
 // Independent passive test: sources disconnected, capacitors discharged, relays
 // released. Unrelated drawing-only components are not silently modeled.
 if(project.components.some(c=>catalog[c.type].model==='drawing'))return reading('unsupported');
 let diodeStates={};
 for(let i=0;i<32;i++){
  const graph=buildCircuit(project,options.pressed||{},{},{powered:false,faults:options.faults,diodes:diodeStates});
  const keys=insertTestProbes(graph,project,[red,black],options.faults||[]);
  if(!keys)return reading('invalid');
  const [a,b]=keys;if(a===b)return reading('ok',0,{beep:mode==='continuity'});
  const diodeMode=mode==='diode';
  // Resistance mode uses 100 mV excitation and only linear passive branches.
  // Diode test uses a 3.3 V compliance supply and 1 kΩ series resistor.
  let circuit=graph.edges.filter(e=>diodeMode||e.type!=='diode');
  const realPath=graphReach(circuit.filter(e=>e.r<1e8),[a]);
  if(!diodeMode&&!realPath.has(b))return reading('open');
  const known=Object.create(null);known[b]=0;
  const source='@meter-source';
  if(diodeMode){known[source]=3.3;graph.nodes.add(source);circuit=[...circuit,{a:source,b:a,r:1000,offset:0,type:'test'}]}
  else known[a]=.1;
  const v=solveNetwork(graph.nodes,circuit,known,260);
  if(!v)return reading('unsupported');
  if(diodeMode){
   const next={};
   for(const c of project.components.filter(c=>catalog[c.type].kind==='diode')){
    const [x,y]=ports(c).map(key),vf=c.forwardVoltage??catalog[c.type].forwardVoltage;
    next[c.id]=(v[x]-v[y])>vf+(diodeStates[c.id]?-1e-7:1e-7);
   }
   if(Object.keys({...diodeStates,...next}).some(k=>!!diodeStates[k]!==!!next[k])){diodeStates=next;continue}
   const current=(3.3-v[a])/1000;
   if(current<1e-6||v[a]>=3.299)return reading('open');
   return reading('ok',Math.max(0,v[a]),{testCurrent:current});
  }
  let I=0;
  for(const e of circuit)if(e.a===a)I+=(v[a]-v[e.b]-(e.offset||0))/e.r;else if(e.b===a)I+=(v[a]-v[e.a]+(e.offset||0))/e.r;
  if(I<1e-10)return reading('open');
  const R=.1/I;return reading('ok',R,{beep:mode==='continuity'&&R<=CONTINUITY_OHMS});
 }
 return reading('unstable');
}
