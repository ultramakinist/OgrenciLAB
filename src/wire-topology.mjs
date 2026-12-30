// SPDX-License-Identifier: GPL-3.0-only
// Pure orthogonal wire geometry. Drawing width/color/route never affect connectivity.
const nodeKey=p=>p[0]+','+p[1];
export const MIN_WIRE_WIDTH=.5,MAX_WIRE_WIDTH=8;
export function validWireWidth(value){return typeof value==='number'&&Number.isFinite(value)&&value>=MIN_WIRE_WIDTH&&value<=MAX_WIRE_WIDTH}
export function drawingWireWidth(w){return validWireWidth(w.width)?w.width:w.color==='pe'||w.role==='power'?3:2}
export function pointOnWire(p,w,strict=false){
 const [x,y]=p,[ax,ay]=w.a,[bx,by]=w.b;
 if(ax===bx&&x===ax)return strict?y>Math.min(ay,by)&&y<Math.max(ay,by):y>=Math.min(ay,by)&&y<=Math.max(ay,by);
 if(ay===by&&y===ay)return strict?x>Math.min(ax,bx)&&x<Math.max(ax,bx):x>=Math.min(ax,bx)&&x<=Math.max(ax,bx);
 return false;
}
// An electrically meaningful node is an explicit endpoint or a component terminal,
// not a geometric intersection between the interiors of two wires.
export function normalizeWireSegments(wires,terminalPoints=[],idFactory){
 const rows=new Map(),cols=new Map(),used=new Set(wires.map(w=>w.id));let seq=0;
 const newId=()=>{let id;do{id=idFactory?idFactory():'@segment-'+(++seq)}while(used.has(id));used.add(id);return id};
 const index=(map,k,v)=>{if(!map.has(k))map.set(k,new Set());map.get(k).add(v)};
 for(const p of [...wires.flatMap(w=>[w.a,w.b]),...terminalPoints]){index(rows,p[1],p[0]);index(cols,p[0],p[1])}
 const sorted=m=>new Map([...m].map(([k,v])=>[k,[...v].sort((a,b)=>a-b)]));
 const r=sorted(rows),c=sorted(cols),out=[];
 for(const w of wires){
  const vertical=w.a[0]===w.b[0],axis=vertical?1:0,other=1-axis;
  const x=w.a[axis],y=w.b[axis],constant=w.a[other];
  const candidates=(vertical?c:r).get(constant)||[];
  let middle=candidates.filter(t=>t>Math.min(x,y)&&t<Math.max(x,y));
  if(x>y)middle=middle.reverse();
  if(!middle.length){out.push(w);continue}
  const points=[w.a,...middle.map(t=>vertical?[constant,t]:[t,constant]),w.b];
  for(let i=0;i<points.length-1;i++)out.push({...w,id:i===0?w.id:newId(),a:points[i],b:points[i+1]});
 }
 return out;
}
function ray(a,b){return a[0]===b[0]?(b[1]<a[1]?'U':'D'):(b[0]<a[0]?'L':'R')}
// Unique rays, not segment count: overlapping collinear paths must not invent a dot.
export function wireJunctions(wires,terminalPoints=[]){
 const nodes=new Map(),terminals=new Set(terminalPoints.map(nodeKey));
 for(const w of wires)for(const [p,q] of [[w.a,w.b],[w.b,w.a]]){
  const k=nodeKey(p);if(!nodes.has(k))nodes.set(k,{p,rays:new Set(),width:0,incident:[]});
  const n=nodes.get(k);n.rays.add(ray(p,q));n.width=Math.max(n.width,drawingWireWidth(w));n.incident.push(w.id);
 }
 return [...nodes.values()].filter(n=>n.rays.size>=3||(n.rays.size===2&&terminals.has(nodeKey(n.p)))).map(n=>({...n,radius:Math.max(3.5,n.width/2+1.5)}));
}
// Locate crossings that are not electrically joined. Only interior/interior pairs
// qualify. The renderer puts a small break in the vertical wire as an extra cue.
export function wireCrossings(wires){
 const horizontal=wires.filter(w=>w.a[1]===w.b[1]),vertical=wires.filter(w=>w.a[0]===w.b[0]),crossings=new Map();
 const endpoints=new Set(wires.flatMap(w=>[nodeKey(w.a),nodeKey(w.b)]));
 for(const v of vertical)for(const h of horizontal){
  const p=[v.a[0],h.a[1]];
  if(endpoints.has(nodeKey(p))||!pointOnWire(p,v,true)||!pointOnWire(p,h,true))continue;
  if(!crossings.has(v.id))crossings.set(v.id,[]);
  const gap=Math.max(4,Math.min(12,(drawingWireWidth(v)+drawingWireWidth(h))/2+3));
  const hits=crossings.get(v.id),old=hits.find(g=>g.y===p[1]);
  if(old)old.gap=Math.max(old.gap,gap);else hits.push({y:p[1],gap});
 }
 for(const list of crossings.values())list.sort((a,b)=>a.y-b.y);
 return crossings;
}
export function visibleWirePath(w,crossings=new Map()){
 const hits=crossings.get(w.id)||[];
 if(!hits.length)return `M${w.a[0]} ${w.a[1]}L${w.b[0]} ${w.b[1]}`;
 const x=w.a[0],lo=Math.min(w.a[1],w.b[1]),hi=Math.max(w.a[1],w.b[1]),runs=[];let cursor=lo;
 for(const h of hits){const start=Math.max(lo,h.y-h.gap),end=Math.min(hi,h.y+h.gap);if(start>cursor)runs.push([cursor,start]);cursor=Math.max(cursor,end)}
 if(cursor<hi)runs.push([cursor,hi]);
 if(w.a[1]>w.b[1])return runs.reverse().map(([a,b])=>`M${x} ${b}L${x} ${a}`).join('');
 return runs.map(([a,b])=>`M${x} ${a}L${x} ${b}`).join('');
}

// Parallel segment move. A free end follows the segment; a true electrical
// junction/terminal stays fixed, with a new orthogonal leg. A simple bend on the
// same route can slide along its existing perpendicular neighbor instead.
export function dragWireSegment(wires,wireId,delta,terminalPoints=[],idFactory,routeId){
 const w=wires.find(x=>x.id===wireId);
 if(!w||!Number.isFinite(delta)||!delta)return wires;
 const vertical=w.a[0]===w.b[0],axis=vertical?0:1;
 const move=p=>p.map((v,i)=>i===axis?v+delta:v),a=move(w.a),b=move(w.b);
 if([a,b].some(p=>p.some(v=>Math.abs(v)>20000)))return wires;
 const terminalKeys=new Set(terminalPoints.map(nodeKey)),modified=new Map(),legs=[],used=new Set(wires.map(x=>x.id));let seq=0;
 const createId=()=>{let id;do{id=idFactory?idFactory():'@drag-'+(++seq)}while(used.has(id));used.add(id);return id};
 const route=w.route||routeId;
 const style=route?{...w,route}:w;
 for(const [old,next] of [[w.a,a],[w.b,b]]){
  const neighbors=wires.filter(x=>x.id!==w.id&&pointOnWire(old,x));
  const fixed=terminalKeys.has(nodeKey(old));
  if(!fixed&&!neighbors.length)continue;
  if(!fixed&&neighbors.length===1&&w.route&&neighbors[0].route===w.route){
   const n=neighbors[0],isPerpendicular=(n.a[0]===n.b[0])!==vertical;
   const atA=nodeKey(n.a)===nodeKey(old),atB=nodeKey(n.b)===nodeKey(old);
   if(isPerpendicular&&(atA||atB)){
    const nextNeighbor={...n,a:atA?next:n.a,b:atB?next:n.b};
    modified.set(n.id,nodeKey(nextNeighbor.a)===nodeKey(nextNeighbor.b)?null:nextNeighbor);
    continue;
   }
  }
  legs.push({...style,id:createId(),a:old,b:next});
 }
 modified.set(w.id,{...style,a,b});
 return [...wires.map(x=>modified.has(x.id)?modified.get(x.id):x).filter(Boolean),...legs];
}
