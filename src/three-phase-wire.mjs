// SPDX-License-Identifier: GPL-3.0-only
// Three independently simulated, editable conductors. Geometry is expressed
// as ordinary wire segments so existing project files and the solver work unchanged.
import {catalog} from './catalog.mjs';
import {ports,key} from './engine.mjs';
import {pointOnWire,normalizeWireSegments} from './wire-topology.mjs';
export const phaseWireColors=['#85512e','#303437','#85898e'];
const bankAxis=ps=>ps.every(p=>p[0]===ps[0][0])?'y':ps.every(p=>p[1]===ps[0][1])?'x':null;
const validPoint=p=>p.every(n=>Number.isFinite(n)&&Math.abs(n)<=20000);
const indicesFor=c=>{
 const d=catalog[c.type];
 if(c.type==='ac3'||c.type==='motor3'||c.type==='phaseRelay')return [[0,1,2]];
 if(c.type==='motor6')return [[0,1,2],[3,4,5]];
 if(d.pairs?.length>=3){const pairs=d.pairs.slice(0,3);return [pairs.map(p=>p[0]),pairs.map(p=>p[1])];}
 return [];
};
export function phaseBankAt(project,p){
 for(const c of project.components){
  const ps=ports(c);
  for(const ids of indicesFor(c)){
   const pts=ids.map(i=>ps[i]),axis=bankAxis(pts);
   if(axis&&pts.some(q=>key(q)===key(p)))return {points:pts,axis,component:c.id};
  }
 }
 // Recognize the three color-coded power rails in a supply template.
 const ws=project.wires.filter(w=>w.role==='power'&&phaseWireColors.includes(w.color));
 for(const w of ws.filter(w=>pointOnWire(p,w))){
  const along=w.a[1]===w.b[1]?0:1,across=1-along,idx=phaseWireColors.indexOf(w.color);
  for(const dir of [1,-1]){
   const points=phaseWireColors.map((_,i)=>{const q=[...p];q[across]+=(i-idx)*20*dir;return q});
   const rails=points.map((q,i)=>ws.find(v=>v.color===phaseWireColors[i]&&v.a[across]===v.b[across]&&pointOnWire(q,v)));
   if(rails.every(Boolean))return {points,axis:across===0?'x':'y',rail:true,along,rails};
  }
 }
 // Raw grid point is conductor 1; choose the lane axis when the endpoint is known.
 return {point:[...p],axis:null};
}
function expandBank(bank,axis){
 if(bank.points)return bank;
 const p=bank.point;
 return {...bank,axis,points:[0,20,40].map(n=>axis==='x'?[p[0]+n,p[1]]:[p[0],p[1]+n])};
}
function phaseLanes(a,b){
 const p=a.point||a.points[0],q=b.point||b.points[0],axis=Math.abs(q[1]-p[1])>=Math.abs(q[0]-p[0])?'x':'y';
 // To tap a rail bank, stagger the three taps along its length to
 // align with the destination terminals; interior crossings stay unjoined.
 if(a.rail&&b.rail)return {ok:false,reason:'phaseWireRoom'};
 if(a.rail||b.rail){
  const rail=a.rail?a:b,other=a.rail?b:a,along=rail.along,across=1-along,exitAxis=along===0?'x':'y';
  const target=expandBank(other,other.axis||exitAxis);
  if(target.axis!==exitAxis)return {ok:false,reason:'phaseWireRoom'};
  const points=rail.points.map((p,i)=>{const q=[...p];q[along]=target.points[i][along];return q});
  if(!points.every((p,i)=>rail.rails[i].a[across]===p[across]&&pointOnWire(p,rail.rails[i])))return {ok:false,reason:'phaseWireRoom'};
  const tap={...rail,points,axis:exitAxis};
  if(a.rail){a=tap;b=target}else{a=target;b=tap}
 }
 a=expandBank(a,a.axis||b.axis||axis);b=expandBank(b,b.axis||a.axis||axis);
 const paths=[];
 for(let i=0;i<3;i++){
  const u=a.points[i],v=b.points[i];
  let path;
  if(a.axis!==b.axis){
   path=[u,a.axis==='x'?[u[0],v[1]]:[v[0],u[1]],v];
  }else if(u[a.axis==='x'?0:1]===v[a.axis==='x'?0:1]){
   path=[u,v];
  }else{
   // A staggered transverse corridor: no coincident bends between phases.
   const main=a.axis==='x'?1:0,travel=v[main]-u[main];
   if(Math.abs(travel)<80)return {ok:false,reason:'phaseWireRoom'};
   const d=Math.sign(travel)||1,mid=Math.round((u[main]+v[main])/40)*20+(i-1)*20*d;
   path=main===1?[u,[u[0],mid],[v[0],mid],v]:[u,[mid,u[1]],[mid,v[1]],v];
  }
  const pts=path.filter((p,j)=>!j||key(p)!==key(path[j-1]));
  if(pts.length<2||!pts.every(validPoint))return {ok:false,reason:'phaseWireRoom'};
  paths.push(pts.slice(1).map((q,j)=>({a:pts[j],b:q})));
 }
 return {ok:true,paths,a,b};
}
function overlap(a,b){
 if(a.a[0]===a.b[0]&&b.a[0]===b.b[0]&&a.a[0]===b.a[0])return Math.min(Math.max(a.a[1],a.b[1]),Math.max(b.a[1],b.b[1]))>Math.max(Math.min(a.a[1],a.b[1]),Math.min(b.a[1],b.b[1]));
 if(a.a[1]===a.b[1]&&b.a[1]===b.b[1]&&a.a[1]===b.a[1])return Math.min(Math.max(a.a[0],a.b[0]),Math.max(b.a[0],b.b[0]))>Math.max(Math.min(a.a[0],a.b[0]),Math.min(b.a[0],b.b[0]));
 return false;
}
export function phaseCablePreview(project,start,end){
 const r=phaseLanes(start,end);
 if(!r.ok)return r;
 // A conductor may cross another only at strict interiors. Ends and overlaps
 // would electrically join phases after normalization, so reject those paths.
 for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)for(const s of r.paths[i])for(const t of r.paths[j]){
  if(overlap(s,t)||[s.a,s.b].some(p=>pointOnWire(p,t))||[t.a,t.b].some(p=>pointOnWire(p,s)))return {...r,ok:false,reason:'phaseWireCollision'};
 }
 const terminals=project.components.flatMap(ports);
 for(let i=0;i<3;i++){
  const intended=new Set([key(r.a.points[i]),key(r.b.points[i])]);
  for(const s of r.paths[i]){
   if(terminals.some(p=>pointOnWire(p,s)&&!intended.has(key(p))))return {...r,ok:false,reason:'phaseWireCollision'};
   for(const ex of project.wires){
    if(overlap(s,ex)||[ex.a,ex.b].some(p=>pointOnWire(p,s)&&!intended.has(key(p)))||[s.a,s.b].some(p=>pointOnWire(p,ex)&&!intended.has(key(p))))return {...r,ok:false,reason:'phaseWireCollision'};
   }
  }
 }
 return r;
}
export function createPhaseCable(project,start,end,idFactory){
 const r=phaseCablePreview(project,start,end);if(!r.ok)return r;
 const added=[];
 for(let i=0;i<3;i++){
  const route=idFactory();
  for(const s of r.paths[i])added.push({...s,id:idFactory(),route,role:'power',width:3,color:phaseWireColors[i]});
 }
 const wires=normalizeWireSegments([...project.wires,...added],project.components.flatMap(ports),idFactory);
 if(wires.length>600)return {...r,ok:false,reason:'wireLimit'};
 return {...r,wires,added};
}
