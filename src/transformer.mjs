// SPDX-License-Identifier: GPL-3.0-only
// Linear coupled windings. Turns ratio n = N_secondary / N_primary.
// Independent phases of a three-unit transformer bank; no implicit galvanic path.
export function transformerWindings(c,d,ps){
 const L=c.trInductance??d.trInductance,n=c.trRatio??d.trRatio,k=(c.trCoupling??d.trCoupling)*(c.trPolarity??1),r1=c.trResistance??d.trResistance,r2=c.trSecondaryResistance??d.trSecondaryResistance;
 const M=k*n*L,L2=n*n*L,phases=d.trPhases||1;
 return Array.from({length:phases},(_,i)=>({pairs:[[ps[2*i],ps[2*i+1]],[ps[2*phases+2*i],ps[2*phases+2*i+1]]],L:[[L,M],[M,L2]],R:[r1,r2]}));
}
// Backward Euler: v = (R+L/h)i - L/h*i_prev.
export function transformerCompanion(w,h,old=[0,0]){
 const [[l,m],[,s]]=w.L,a=w.R[0]+l/h,b=m/h,d=w.R[1]+s/h,det=a*d-b*b;
 const Y=[[d/det,-b/det],[-b/det,a/det]],history=[(l*old[0]+m*old[1])/h,(m*old[0]+s*old[1])/h];
 return {Y,offset:Y.map(row=>row.reduce((v,g,j)=>v+g*history[j],0))};
}
// Reference domains: disconnected windings may be measured differentially,
// but never as if their arbitrary common-mode potential were earth-referenced.
export function potentialDomains(nodes,edges,known){
 const adj=new Map();for(const n of nodes)adj.set(n,[]);
 for(const {a,b} of edges){if(!adj.has(a))adj.set(a,[]);if(!adj.has(b))adj.set(b,[]);adj.get(a).push(b);adj.get(b).push(a)}
 const result={},visited=new Set(),knownSet=new Set(known);
 for(const n of adj.keys()){if(visited.has(n))continue;const queue=[n];visited.add(n);let grounded=false;
  for(let j=0;j<queue.length;j++){const k=queue[j];if(knownSet.has(k))grounded=true;for(const b of adj.get(k)||[])if(!visited.has(b)){visited.add(b);queue.push(b)}}
  for(const k of queue)result[k]=grounded?'@reference':n;
 }return result;
}
export function probeDomain(project,state,probe){
 if(!probe||!state.potentialDomains)return null;
 if(!probe.wireId)return state.potentialDomains[probe.point.join(',')]??null;
 const w=project.wires.find(w=>w.id===probe.wireId);if(!w)return null;
 const a=state.potentialDomains[w.a.join(',')],b=state.potentialDomains[w.b.join(',')];
 return a&&a===b?a:null;
}
