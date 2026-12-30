// SPDX-License-Identifier: GPL-3.0-only
// Compile named off-page terminals into a solver-only network. The drawing
// remains unchanged: sheet-local objects and virtual wires never leak to disk.
import {catalog} from './catalog.mjs';
import {ports} from './engine.mjs';
const sheetNetName=c=>c.tag.trim().toUpperCase();
const sheetPrefix=i=>'@sheet'+i+':';
const sheetOffset=i=>i*50000;
const sheetPoint=(p,i)=>[p[0]+sheetOffset(i),p[1]];
export function compileSheetNetwork(sheets,active){
 const matches=new Map(),owners=new Map(),contacts=new Map();
 const append=(m,k,i)=>{if(k){if(!m.has(k))m.set(k,new Set());m.get(k).add(i)}};
 sheets.forEach((p,i)=>p.components.forEach(c=>{
  if(c.type==='sheetLink')append(matches,sheetNetName(c),i);
  if(catalog[c.type].coil||['phaseMonitor','protection'].includes(catalog[c.type].kind))append(owners,c.tag,i);
  if(catalog[c.type].kind==='relay')append(contacts,c.tag,i);
 }));
 const groups=[...matches.values(),...Array.from(contacts,([tag,set])=>new Set([...set,...(owners.get(tag)||[])]))];
 const include=new Set([active]);let changed=true;
 while(changed){changed=false;for(const g of groups)if([...g].some(i=>include.has(i)))for(const i of g)if(!include.has(i)){include.add(i);changed=true}}
 const indices=[...include].sort((a,b)=>a-b),primary=sheets[active],components=[],wires=[],links=new Map();
 const modes=new Set(indices.map(i=>sheets[i].solver||'industrial'));if(modes.size>1)throw Error('sheetSolverConflict');
 for(const i of indices){const p=sheets[i],prefix=sheetPrefix(i);
  for(const c of p.components){const [x,y]=sheetPoint([c.x,c.y],i),nc={...c,id:prefix+c.id,x,y};components.push(nc);
   if(c.type==='sheetLink'){const name=sheetNetName(c);if(!name)throw Error('sheetEmptyLink');if(!links.has(name))links.set(name,[]);links.get(name).push(ports(nc)[0])}
  }
  for(const w of p.wires)wires.push({...w,id:prefix+w.id,a:sheetPoint(w.a,i),b:sheetPoint(w.b,i)});
 }
 // Same-point aliases need no edge. Connect as a star to avoid quadratic wiring.
 const virtualLinks=[];for(const list of links.values())for(const p of list.slice(1))if(p[0]!==list[0][0]||p[1]!==list[0][1])virtualLinks.push({id:'@link:'+virtualLinks.length,a:list[0],b:p});
 return {indices,project:{...primary,components,wires,virtualLinks}};
}
export function sheetInputMap(pages){const out={};for(const [i,values] of Object.entries(pages))for(const [id,v] of Object.entries(values||{}))out[sheetPrefix(i)+id]=v;return out}
export function projectSheetState(result,i){
 const out={...result},prefix=sheetPrefix(i);
 for(const k of ['closed','poleClosed','current','cvolts','poleCurrent','wireCurrent','sourceCurrent','timers','tripped','sensorPowered','diodes','dynamic','power','wireFaults','phasorWireCurrent','phasorCurrent','acPower','acSource','acMotor','phaseStatus']){
  if(result[k])out[k]=Object.fromEntries(Object.entries(result[k]).filter(([id])=>id.startsWith(prefix)).map(([id,v])=>[id.slice(prefix.length),v]));
 }
 for(const k of ['voltage','referenced','phasorVoltage','potentialDomains']){
  if(result[k])out[k]=Object.fromEntries(Object.entries(result[k]).flatMap(([id,v])=>{const [x,y]=id.split(',').map(Number),q=x-sheetOffset(i);return Number.isFinite(q)&&Number.isFinite(y)&&Math.abs(q)<=20100&&Math.abs(y)<=20100?[[q+','+y,v]]:[]}));
 }
 if(result.warnings)out.warnings=result.warnings.map(w=>w.id?.startsWith(prefix)?{...w,id:w.id.slice(prefix.length)}:w);
 return out;
}
// Built-in teaching example: a sealed-in relay on sheet 1 drives sheet 2 lamp.
export function sheetStarterExample(){
 const p={format:'electrical-lab',version:2,profile:'iec',name:'1 · Kumanda / Control',components:[],wires:[]},q={...p,name:'2 · Sinyal / Signal',components:[],wires:[]};
 const c=(p,id,type,tag,x,y,rot=0)=>p.components.push({id,type,tag,x,y,rot});
 const w=(p,id,...pts)=>pts.slice(1).forEach((b,i)=>p.wires.push({id:id+i,a:pts[i],b}));
 c(p,'p','pos','+24V',100,60);c(p,'n','neg','0V',100,540);c(p,'stop','nc','S0',300,160,1);c(p,'start','no','S1',300,300,1);c(p,'hold','contact','K1',480,300,1);c(p,'coil','coil','K1',300,440,1);c(p,'out1','sheetLink','DC24',580,80);c(p,'out2','sheetLink','DC0',580,520);
 w(p,'t',[100,80],[300,80],[540,80]);w(p,'b',[100,520],[300,520],[540,520]);w(p,'supply',[300,80],[300,120]);w(p,'s0',[300,200],[300,220],[300,260]);w(p,'s1',[300,340],[300,380],[300,400]);w(p,'c',[300,480],[300,520]);w(p,'h1',[300,220],[480,220],[480,260]);w(p,'h2',[480,340],[480,380],[300,380]);
 c(q,'in1','sheetLink','DC24',140,80);c(q,'in2','sheetLink','DC0',140,520);c(q,'k','contact','K1',300,220,1);c(q,'lamp','lamp','H1',300,440,1);
 w(q,'t',[100,80],[300,80],[300,180]);w(q,'m',[300,260],[300,400]);w(q,'b',[300,480],[300,520],[100,520]);
 return {format:'electrical-lab-sheet-book',version:1,active:0,sheets:[p,q]};
}
