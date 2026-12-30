// SPDX-License-Identifier: GPL-3.0-only
import {catalog} from './catalog.mjs';
import {ports,key} from './engine.mjs';
import {displayTerminals} from './profiles.mjs';
// Rectangles are in world units. Spatial buckets keep placement local and
// deterministic even in a large sheet. The model/terminal geometry never changes.
export const annotationIntersects=(a,b)=>a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;
const rectAround=(x,y,w,h)=>({x:x-w/2,y:y-h/2,w,h});
function symbolCoreEnvelope(c){
 const d=catalog[c.type],ps=ports(c),shape=d.shape;
 const ex=d.kind==='semiconductor'?36:shape==='motionDrive'?30:shape==='sensor3'?31:shape==='motorAC'?34:shape==='motor'?24:shape==='sensor'?33:shape==='timer'?30:25;
 const ey=d.kind==='semiconductor'?28:shape==='motionDrive'?49:shape==='sensor3'?35:shape==='motorAC'?34:shape==='motor'?24:shape==='sensor'?36:shape==='timer'?30:shape==='changeover'?25:shape==='contact'?32:25;
 const [rx,ry]=(c.rot||0)%2?[ey,ex]:[ex,ey];
 return rectAround(c.x,c.y,2*rx+2,2*ry+2);
}
export function symbolEnvelope(c){
 const b=symbolCoreEnvelope(c),ps=ports(c);
 const xs=[b.x,b.x+b.w,...ps.map(p=>p[0])],ys=[b.y,b.y+b.h,...ps.map(p=>p[1])];
 return {x:Math.min(...xs)-3,y:Math.min(...ys)-3,w:Math.max(...xs)-Math.min(...xs)+6,h:Math.max(...ys)-Math.min(...ys)+6};
}
function annotationIndex(){
 const cells=new Map(),size=80;
 const keys=r=>{const a=[];for(let i=Math.floor(r.x/size);i<=Math.floor((r.x+r.w)/size);i++)for(let j=Math.floor(r.y/size);j<=Math.floor((r.y+r.h)/size);j++)a.push(i+','+j);return a};
 return {add(r){for(const k of keys(r)){if(!cells.has(k))cells.set(k,[]);cells.get(k).push(r)}},clear(r,ignore=null){return keys(r).every(k=>(cells.get(k)||[]).every(b=>(ignore!==null&&b.owner===ignore&&b.type==='symbol')||!annotationIntersects(r,b)))}};
}
const estimate=(s,font)=>Math.max(font*.8,String(s).length*font*.68+4);
export function layoutAnnotations(project){
 const index=annotationIndex(),result={},boxes=[],bounds=new Map();
 for(const c of project.components){const box={...symbolEnvelope(c),owner:c.id,type:'symbol'};bounds.set(c.id,box);index.add(box);index.add({...symbolCoreEnvelope(c),owner:c.id,type:'core'});result[c.id]={terminals:{},potentials:{}}}
 for(const w of project.wires){const pad=Math.max(2,(w.width||2)/2+1);index.add({x:Math.min(w.a[0],w.b[0])-pad,y:Math.min(w.a[1],w.b[1])-pad,w:Math.abs(w.a[0]-w.b[0])+2*pad,h:Math.abs(w.a[1]-w.b[1])+2*pad,type:'wire'});}
 function reserve(c,kind,candidates,ignoreOwn=false){
  const chosen=candidates.find(r=>index.clear(r,ignoreOwn?c.id:null));if(!chosen)return null;
  const r={...chosen,type:'annotation',owner:c.id,kind};index.add(r);boxes.push(r);return r;
 }
 function external(c,w,h,preferred='right'){
  const b=bounds.get(c.id),sides=[preferred,...['right','left','bottom','top'].filter(x=>x!==preferred)],found=[];
  for(const gap of [5,13,25])for(const side of sides)for(const offset of [0,-16,16,-32,32]){
    const cy=c.y+offset,cx=c.x+offset;
    found.push(side==='right'?rectAround(b.x+b.w+gap+w/2,cy,w,h):side==='left'?rectAround(b.x-gap-w/2,cy,w,h):side==='top'?rectAround(cx,b.y-gap-h/2,w,h):rectAround(cx,b.y+b.h+gap+h/2,w,h));
  }return found;
 }
 // Terminal numbers stay close to their own pin. The small per-pin box can
 // occupy its own lead area but never another symbol, wire or annotation.
 for(const c of project.components){
  const d=catalog[c.type],ps=ports(c),names=displayTerminals(c.type,project.profile||'iec');
  if(ps.length<2||['ac1','ac3'].includes(d.shape))continue;
  for(const [i,p] of ps.entries()){
   const name=names[i];if(!name)continue;
   const [x,y]=p,dx=x-c.x,dy=y-c.y,vert=Math.abs(dy)>=Math.abs(dx),w=estimate(name,8.5),h=11,local=[];
   for(const offset of [0,-7,7,13])for(const side of [1,-1]){
    if(vert)local.push(rectAround(x+side*(w/2+3.5),y-Math.sign(dy||1)*offset,w,h));
    else local.push(rectAround(x-Math.sign(dx||1)*offset,y+side*(h/2+4),w,h));
   }
   const r=reserve(c,'terminal',local,true);if(r)result[c.id].terminals[i]={...r,text:name};
  }
 }
 // Tags precede optional live data; use a short canvas label and retain the
 // complete identifier in the component title/properties.
 for(const c of project.components){
  const d=catalog[c.type],a=result[c.id],vertical=(c.rot||0)%2===1;
  if(c.tag&&d.kind!=='source'&&!(project.profile==='ansi'&&d.coil)){
   const full=String(c.tag),text=full.length>24?full.slice(0,23)+'…':full;
   const r=reserve(c,'tag',external(c,estimate(text,12),15,vertical?'left':'top'));if(r)a.tag={...r,text};
  }
 }
 for(const c of project.components){
  const d=catalog[c.type],a=result[c.id];
  if(d.timer)a.timer=reserve(c,'timer',external(c,91,19,'right'));
  else if(['induction','motor','stepper','servo','pwmServo','potentiometer','load','ammeter','semiconductor'].includes(d.kind)||d.shape==='meter'){
   const w=d.kind==='induction'?128:d.kind==='semiconductor'?84:d.kind==='stepper'||d.kind==='servo'||d.kind==='pwmServo'?90:64;
   a.readout=reserve(c,'readout',external(c,w,15,'right'));
  }
  if(['start','stop','startF','startR'].includes(c.id))a.command=reserve(c,'command',external(c,48,13,(c.rot||0)%2?'left':'bottom'));
  if(catalog[c.type].category==='sensor'&&c.id.startsWith('sensor')&&project.name==='Sensors')a.sensor=reserve(c,'sensor',external(c,108,14,'top'));
 }
 // Reserve exposed voltage labels after all required component descriptions.
 const connected=new Set(project.wires.flatMap(w=>[key(w.a),key(w.b)]));
 for(const c of project.components){
  const ps=ports(c);if(ps.length>2)continue;
  for(const [i,p] of ps.entries()){
   if(connected.has(key(p)))continue;
   const [x,y]=p,dx=x-c.x,dy=y-c.y,vert=Math.abs(dy)>=Math.abs(dx),w=64,h=13,rs=[];
   for(const side of [1,-1])for(const gap of [8,18])rs.push(vert?rectAround(x+side*(w/2+gap),y+Math.sign(dy||1)*(h/2+7),w,h):rectAround(x+Math.sign(dx||1)*(w/2+gap),y+side*11,w,h));
   const r=reserve(c,'potential',rs);if(r)result[c.id].potentials[i]=r;
  }
 }
 return {byId:result,boxes};
}
// Slow, direction-preserving visual shaft phase. This is only a display
// speed, not the model rotor angle; prevent stroboscopic 25 Hz aliasing.
export function displayShaftStep(phase,rpm,dt){
 const cps=Math.sign(rpm)*Math.min(2,Math.abs(rpm)/60*.18);
 return ((phase+2*Math.PI*cps*Math.max(0,Math.min(.25,dt)))%(2*Math.PI)+2*Math.PI)%(2*Math.PI);
}
