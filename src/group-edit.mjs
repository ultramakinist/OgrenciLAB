// SPDX-License-Identifier: GPL-3.0-only
import {ports,key,validate} from './engine.mjs';
import {catalog} from './catalog.mjs';
import {profileTag} from './profiles.mjs';
import {normalizeWireSegments,pointOnWire} from './wire-topology.mjs';

// Only explicit wire endpoint intersections constitute nodes. The editor normalizes
// T joints beforehand. Build a spanning forest for automatic internal-wire selection.
function groupGraph(wires,components){
 const nodes=new Map(),links=new Map();
 function node(p){const k=key(p);if(!nodes.has(k))nodes.set(k,p);if(!links.has(k))links.set(k,[]);return k}
 for(const w of wires){const a=node(w.a),b=node(w.b);links.get(a).push({to:b,id:w.id});links.get(b).push({to:a,id:w.id})}
 for(const c of components)for(const p of ports(c))node(p);
 const net=new Map();
 for(const k of nodes.keys())if(!net.has(k)){
  const q=[k];net.set(k,k);
  for(let i=0;i<q.length;i++)for(const e of links.get(q[i]))if(!net.has(e.to)){net.set(e.to,k);q.push(e.to)}
 }
 return {nodes,links,net};
}
export function groupSelection(project,componentIds=[],wireIds=[],infer=true){
 const cs=new Set(componentIds),explicit=new Set(wireIds);
 const components=project.components.filter(c=>cs.has(c.id)),wires=project.wires.filter(w=>explicit.has(w.id));
 if(!infer)return {components:new Set(components.map(c=>c.id)),wires:new Set(wires.map(w=>w.id)),explicit:new Set(wires.map(w=>w.id))};
 const {links,net}=groupGraph(project.wires,project.components);
 const anchors=new Set([...components.flatMap(ports),...wires.flatMap(w=>[w.a,w.b])].map(key));
 const byNet=new Map(),selectedWires=new Set(wires.map(w=>w.id));
 for(const k of anchors){const n=net.get(k);if(n===undefined)continue;if(!byNet.has(n))byNet.set(n,[]);byNet.get(n).push(k)}
 // Connect selected anchors using deterministic shortest paths on a wire graph.
 // Unselected dangling branches do not enter the group; extra loops can be
 // included explicitly by clicking a wire or using the enclosing box.
 for(const targets of byNet.values()){
  if(targets.length<2)continue;
  const root=targets[0],q=[root],prev=new Map([[root,null]]);
  for(let i=0;i<q.length;i++)for(const e of links.get(q[i])||[])if(!prev.has(e.to)){prev.set(e.to,{from:q[i],id:e.id});q.push(e.to)}
  for(const target of targets.slice(1)){let p=target;while(prev.get(p)){const edge=prev.get(p);selectedWires.add(edge.id);p=edge.from}}
 }
 return {components:new Set(components.map(c=>c.id)),wires:selectedWires,explicit:new Set(wires.map(w=>w.id))};
}
export function groupComponentBounds(c){
 const p=ports(c),hx=Math.max(43,...p.map(z=>Math.abs(z[0]-c.x)+5)),hy=Math.max(30,...p.map(z=>Math.abs(z[1]-c.y)+6));
 return [c.x-hx,c.y-hy,c.x+hx,c.y+hy];
}
export function selectionInBox(project,p,q){
 // Top→bottom: full containment. Bottom→top: crossing selection.
 const crossing=q[1]<p[1],box=[Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])];
 const matches=b=>crossing?b[0]<=box[2]&&b[2]>=box[0]&&b[1]<=box[3]&&b[3]>=box[1]:b[0]>=box[0]&&b[1]>=box[1]&&b[2]<=box[2]&&b[3]<=box[3];
 const bounds=w=>[Math.min(w.a[0],w.b[0]),Math.min(w.a[1],w.b[1]),Math.max(w.a[0],w.b[0]),Math.max(w.a[1],w.b[1])];
 return {components:project.components.filter(c=>matches(groupComponentBounds(c))).map(c=>c.id),wires:project.wires.filter(w=>matches(bounds(w))).map(w=>w.id),crossing};
}
const shiftPoint=(p,dx,dy)=>[p[0]+dx,p[1]+dy];
function allocateGroupTags(project,components){
 const used=new Set(project.components.map(c=>c.tag)),result=new Map(),owners=new Map();
 function allocate(c){
  const base=profileTag(c.type,project.profile);
  if(!base||catalog[c.type].kind==='source')return c.tag;
  let i=1;while(used.has(base+i))i++;const tag=base+i;used.add(tag);return tag;
 }
 // One new logical tag per copied coil/protection owner; associated contacts
 // in the selected group get that same tag rather than referring to the original.
 for(const c of components){
  const d=catalog[c.type];
  if((d.coil||d.kind==='protection')&&c.tag){
   const ownerKey=(d.coil?'coil:':'protection:')+c.tag;
   if(!owners.has(ownerKey))owners.set(ownerKey,allocate(c));
   result.set(c.id,owners.get(ownerKey));
  }else if(d.kind!=='relay')result.set(c.id,allocate(c));
 }
 for(const c of components)if(catalog[c.type].kind==='relay'){
  const d=catalog[c.type],ownerKey=(d.protectionFeedback?'protection:':'coil:')+c.tag;
  result.set(c.id,owners.get(ownerKey)??c.tag);
 }
 return result;
}
// Preserve each original electrical net. Crossings of two interiors remain
// independent; endpoint/contact overlap with a different net is rejected.
function groupGeometryCollides(movingWires,movingPoints,fixedWires,fixedPoints,allowSameNet){
 const conflict=(a,b)=>!allowSameNet||a!==b;
 for(const p of movingPoints){
  if(fixedPoints.some(q=>key(p.p)===key(q.p)&&conflict(p.net,q.net)))return true;
  if(fixedWires.some(w=>pointOnWire(p.p,w)&&conflict(p.net,w.net)))return true;
 }
 for(const w of movingWires)if(fixedPoints.some(p=>pointOnWire(p.p,w)&&conflict(w.net,p.net)))return true;
 return false;
}
export function transformGroup(project,selection,dx,dy,duplicate,idFactory){
 if(!Number.isFinite(dx)||!Number.isFinite(dy)||(!dx&&!dy))return {ok:false,reason:'groupNoMove'};
 const cs=project.components.filter(c=>selection.components.has(c.id)),ws=project.wires.filter(w=>selection.wires.has(w.id));
 if(!cs.length&&!ws.length)return {ok:false,reason:'groupEmpty'};
 if(duplicate&&project.components.length+cs.length>300)return {ok:false,reason:'groupLimit'};
 const fixedC=duplicate?project.components:project.components.filter(c=>!selection.components.has(c.id));
 const fixedW=duplicate?project.wires:project.wires.filter(w=>!selection.wires.has(w.id));
 const {net}=groupGraph(project.wires,project.components),idSet=new Set([...project.components,...project.wires].map(x=>x.id));let seq=0;
 function newId(){let id;do{id=idFactory?idFactory():'@group-'+(++seq)}while(idSet.has(id));idSet.add(id);return id}
 const routeMap=new Map(),tagMap=duplicate?allocateGroupTags(project,cs):null;
 const move=p=>shiftPoint(p,dx,dy);
 const movedC=cs.map(c=>({...c,x:c.x+dx,y:c.y+dy,...(duplicate?{id:newId(),tag:tagMap.get(c.id)}:{})}));
 if(movedC.some(c=>fixedC.some(f=>f.x===c.x&&f.y===c.y)))return {ok:false,reason:'groupCollision'};
 const movedW=ws.map(w=>{
  const next={...w,a:move(w.a),b:move(w.b)};
  if(duplicate){next.id=newId();if(w.route){if(!routeMap.has(w.route))routeMap.set(w.route,newId());next.route=routeMap.get(w.route)}}
  return next;
 });
 const pointsFor=(components,wires)=>[...components.flatMap(ports),...wires.flatMap(w=>[w.a,w.b])];
 const fixedPoints=pointsFor(fixedC,fixedW).map(p=>({p,net:net.get(key(p))}));
 const fixedL=fixedW.map(w=>({...w,net:net.get(key(w.a))}));
 const movingPoints=pointsFor(cs,ws).map(p=>({p:move(p),net:net.get(key(p))}));
 const movingL=movedW.map((w,i)=>({...w,net:net.get(key(ws[i].a))}));
 if(groupGeometryCollides(movingL,movingPoints,fixedL,fixedPoints,!duplicate))return {ok:false,reason:'groupCollision'};
 const bridges=[],bridgeL=[];
 if(!duplicate){
  // Boundary nodes shared with a stationary subsystem are held in place.
  // Extend them towards the translated group using an orthogonal path.
  const fixedKeys=new Set(fixedPoints.map(p=>key(p.p))),done=new Set();
  for(const origin of pointsFor(cs,ws)){
   const k=key(origin);if(done.has(k)||!fixedKeys.has(k))continue;done.add(k);
   const dest=move(origin);
   const style=ws.find(w=>key(w.a)===k||key(w.b)===k)||fixedW.find(w=>key(w.a)===k||key(w.b)===k)||{};
   const route=style.route||newId(),network=net.get(k);
   // Try both elbows; preserve geometry, rejecting new electrical joins.
   let resolved=null;
   for(const middle of [[dest[0],origin[1]],[origin[0],dest[1]]]){
    const legs=[[origin,middle],[middle,dest]].filter(([a,b])=>key(a)!==key(b)).map(([a,b])=>({a,b,net:network}));
    const pts=legs.flatMap(w=>[{p:w.a,net:network},{p:w.b,net:network}]);
    if(!groupGeometryCollides(legs,pts,[...fixedL,...movingL,...bridgeL],[...fixedPoints,...movingPoints,...bridgeL.flatMap(w=>[{p:w.a,net:w.net},{p:w.b,net:w.net}])],true)){resolved=legs;break}
   }
   if(!resolved)return {ok:false,reason:'groupCollision'};
   for(const leg of resolved){
    const w={id:newId(),a:leg.a,b:leg.b,route};
    if(style.color)w.color=style.color;if(style.role)w.role=style.role;if(style.width!==undefined)w.width=style.width;
    bridges.push(w);bridgeL.push(leg);
   }
  }
 }
 const components=[...fixedC,...movedC],raw=[...fixedW,...movedW,...bridges];
 if(raw.length>600)return {ok:false,reason:'groupLimit'};
 const wires=normalizeWireSegments(raw,components.flatMap(ports),newId);
 if(wires.length>600)return {ok:false,reason:'groupLimit'};
 const candidate={...project,components,wires};
 try{validate(candidate)}catch{return {ok:false,reason:'groupLimit'}}
 return {ok:true,project:candidate,selection:{components:new Set(movedC.map(c=>c.id)),wires:new Set(movedW.map(w=>w.id)),explicit:new Set(movedW.map(w=>w.id))},movedC,movedW,bridges};
}

// Rubber-band a single component's terminal leads from their nearest fixed
// junction or terminal, replacing (not appending to) the old free lead.
const elasticStyle=w=>[w.color??'',w.width??'',w.role??''].join('|');
export function elasticComponentEdit(project,id,changes,newId=(()=>{let n=0;return ()=> '@elastic-'+(++n)})()){
 const c=project.components.find(c=>c.id===id);if(!c)return {ok:false,reason:'groupCollision'};
 const updated={...c,...changes},components=project.components.map(x=>x.id===id?updated:x);
 const old=ports(c),next=ports(updated);
 if(old.length!==next.length)return {ok:false,reason:'groupCollision'};
 if(old.every((p,i)=>key(p)===key(next[i])))return {ok:true,project:{...project,components}};
 const wires=normalizeWireSegments(project.wires,project.components.flatMap(ports),newId),graph=groupGraph(wires,project.components),byId=new Map(wires.map(w=>[w.id,w]));
 const oldKeys=new Map(old.map((p,i)=>[key(p),i])),fixedPins=new Set(project.components.filter(x=>x.id!==id).flatMap(ports).map(key));
 const removed=new Set(),routes=[],processed=new Set();
 for(let i=0;i<old.length;i++){
  const k=key(old[i]);if(processed.has(k)||key(next[i])===k)continue;
  const links=graph.links.get(k)||[];
  if(!links.length&&!fixedPins.has(k))continue;
  const style=links.length?byId.get(links[0].id):{},network=graph.net.get(k);let anchor=old[i],first=links[0],preferVertical=first?old[i][0]===graph.nodes.get(first.to)[0]:false;
  if(links.length===1&&!fixedPins.has(k)&&!removed.has(first.id)){
   let edge=first,from=k;
   while(edge&&!removed.has(edge.id)){
    const dest=edge.to,w=byId.get(edge.id);removed.add(edge.id);anchor=graph.nodes.get(dest);
    if(fixedPins.has(dest)||oldKeys.has(dest)){if(oldKeys.has(dest)&&!fixedPins.has(dest)){anchor=next[oldKeys.get(dest)];processed.add(dest)}break}
    const other=(graph.links.get(dest)||[]).filter(e=>e.id!==edge.id);
    if(other.length!==1||elasticStyle(byId.get(other[0].id))!==elasticStyle(w))break;
    from=dest;edge=other[0];
   }
  }else if(links.length===1&&removed.has(first.id))continue;
  routes.push({start:next[i],anchor,network,style,preferVertical});
 }
 const fixed=wires.filter(w=>!removed.has(w.id)),fixedL=fixed.map(w=>({...w,net:graph.net.get(key(w.a))})),fixedPoints=[...project.components.filter(x=>x.id!==id).flatMap(ports),...fixed.flatMap(w=>[w.a,w.b])].map(p=>({p,net:graph.net.get(key(p))}));
 const movingPoints=next.map((p,i)=>({p,net:graph.net.get(key(old[i]))}));
 if(groupGeometryCollides([],movingPoints,fixedL,fixedPoints,true))return {ok:false,reason:'groupCollision'};
 for(let i=0;i<movingPoints.length;i++)for(let j=i+1;j<movingPoints.length;j++)if(key(movingPoints[i].p)===key(movingPoints[j].p)&&movingPoints[i].net!==movingPoints[j].net)return {ok:false,reason:'groupCollision'};
 const bridges=[],bridgeL=[];
 for(const r of routes){
  const {start:a,anchor:b,network,style,preferVertical}=r;
  if(key(a)===key(b))continue;
  const elbows=preferVertical?[[a[0],b[1]],[b[0],a[1]]]:[[b[0],a[1]],[a[0],b[1]]];
  let chosen=null;
  for(const m of elbows){
   const legs=[[a,m],[m,b]].filter(([a,b])=>key(a)!==key(b)).map(([a,b])=>({a,b,net:network}));
   const pts=legs.flatMap(w=>[{p:w.a,net:network},{p:w.b,net:network}]);
   if(!groupGeometryCollides(legs,pts,[...fixedL,...bridgeL],[...fixedPoints,...movingPoints,...bridgeL.flatMap(w=>[{p:w.a,net:w.net},{p:w.b,net:w.net}])],true)){chosen=legs;break}
  }
  if(!chosen)return {ok:false,reason:'groupCollision'};
  const route=style.route||newId();
  for(const l of chosen){const w={id:newId(),a:l.a,b:l.b,route};for(const k of ['color','width','role'])if(style[k]!=null)w[k]=style[k];bridges.push(w);bridgeL.push(l)}
 }
 // Normalize same-net overlap and collapse redundant straight bends; junctions,
 // terminals and changes of style stay explicit. Do not erase free wire ends.
 const normalized=normalizeWireSegments([...fixed,...bridges],components.flatMap(ports),newId),seen=new Set();
 const result=normalized.filter(w=>{const k=[key(w.a),key(w.b)].sort().join('|');if(seen.has(k))return false;seen.add(k);return true});
 const candidate={...project,components,wires:result};
 try{validate(candidate)}catch{return {ok:false,reason:'groupLimit'}}
 return {ok:true,project:candidate,bridges};
}
