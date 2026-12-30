import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {ElectronicSession,electronicUnsupported,electronicStepSeconds} from '../src/electronic-engine.mjs';
import {electronicExample,readyCircuitEntries} from '../src/electronic-examples.mjs';
import {solve,validate,demo,ports,empty} from '../src/engine.mjs';
import {acExample} from '../src/ac-models.mjs';
import {FalstadLU} from '../src/falstad-core.mjs';
function run(q,n,pressed={}){let s;for(let j=0;j<n;j++){s=q.step(typeof pressed==='function'?pressed(j):pressed);assert.equal(s.stable,true,JSON.stringify({step:j,reason:s.electronicReason,short:s.short,limit:s.limit}))}return s}
test('Upstream GPL-or-later dense LU factors and solves a known matrix',()=>{const a=[[3,1],[1,2]],b=[7,4],p=[];assert.ok(FalstadLU.lu_factor_dense(a,2,p));FalstadLU.lu_solve_dense(a,2,p,b);assert.ok(Math.abs(b[0]-2)<1e-10&&Math.abs(b[1]-1)<1e-10)});
for(const profile of ['iec','ansi']){
 test(profile+' diode rectification and capacitor smoothing; authentic PN solver',()=>{
  for(const k of ['halfWave','filtered']){const q=new ElectronicSession(validate(electronicExample(k,profile))),wave=[];for(let j=0;j<1000;j++){const s=q.step();assert.ok(s.stable);if(j>=900)wave.push(s.cvolts.load)}
   assert.ok(Math.max(...wave)>15&&Math.max(...wave)<17);
   if(k==='halfWave')assert.ok(Math.min(...wave)>-.01&&Math.min(...wave)<.01);else assert.ok(Math.min(...wave)>12);
  }
 });
 test(profile+' nonlinear BJT / MOSFET switch and analog current',()=>{
  for(const k of ['bjt','mosfet']){const p=validate(electronicExample(k,profile)),q=new ElectronicSession(p);let s=run(q,10);assert.ok(Math.abs(s.current.lamp)<1e-5);s=run(q,10,{gate:true});assert.ok(s.current.lamp>.08);assert.ok(s.dynamic.sem.on);s=run(q,10);assert.ok(Math.abs(s.current.lamp)<1e-5)}
 });
 test(profile+' SCR and TRIAC holding (DC) and reset by interrupting current',()=>{
  for(const k of ['scr','triac']){const q=new ElectronicSession(validate(electronicExample(k,profile)));let s=run(q,10,{gate:true});assert.ok(s.dynamic.sem.latched&&s.current.lamp>.08);s=run(q,10);assert.ok(s.dynamic.sem.latched);s=run(q,10,{mainSwitch:true});assert.equal(s.dynamic.sem.latched,false);s=run(q,10);assert.ok(Math.abs(s.current.lamp)<1e-5)}
 });
 test(profile+' TRIAC conducts both AC polarities then commutates after gate release',()=>{
  const q=new ElectronicSession(validate(electronicExample('triacAC',profile))),a=[];
  for(let j=0;j<250;j++){const s=q.step({gate:j<75});assert.ok(s.stable);a.push(s.current.lamp)}
  assert.ok(Math.min(...a.slice(0,75))<-.05&&Math.max(...a.slice(0,75))>.05);assert.ok(a.slice(120).every(i=>Math.abs(i)<1e-5));
 });
}
test('R-C and R-L match backward Euler analytical charging; linear LU reused',()=>{
 const rc=new ElectronicSession(electronicExample('rc')),rl=new ElectronicSession(electronicExample('rl'));const n=500,h=electronicStepSeconds,t=n*h;
 let s=run(rc,n,{switch:true});const expected=24*(1-Math.pow(1+h/(1000*.001),-n));assert.ok(Math.abs(s.cvolts.load-expected)<.02);
 s=run(rl,n,{switch:true});const want=24/101*(1-Math.pow(1+h*101/100,-n));assert.ok(Math.abs(s.current.load-want)<.0002);
 assert.equal(rc.stats.factorizations,1);assert.equal(rl.stats.factorizations,1);
});
test('Separate floating DC voltage source maintains differential voltage',()=>{
 const p=empty();p.solver='electronic';p.components=[{id:'b',type:'battery',tag:'B1',x:100,y:100,rot:0,voltage:12},{id:'r',type:'resistor',tag:'R1',x:100,y:260,rot:0,r:1000}];const a=ports(p.components[0]),b=ports(p.components[1]);
 p.wires=a.flatMap((v,i)=>[{id:'w'+i,a:v,b:b[i]}]);validate(p);const s=solve(p);assert.ok(s.stable);assert.ok(Math.abs(s.cvolts.r-12)<.01);assert.ok(Math.abs(s.current.r-.012)<.0001);
});
test('Opt-in flag preserves industrial DC and star-delta and blocks unsupported mixed mode',()=>{
 assert.equal(solve(demo()).electronic,undefined);const p=acExample('starDelta');assert.equal(solve(p).ac,true);p.solver='electronic';assert.ok(electronicUnsupported(p).length>0);assert.equal(solve(p).blocked,true);
 const q=electronicExample('halfWave');assert.equal(solve(q,{}, {},{faults:[{target:'diode',kind:'open'}]}).blocked,true);
 assert.throws(()=>validate({...q,solver:'bogus'}));
});
test('Ready circuits all validate across both profiles, including electronic examples',()=>{
 assert.ok(readyCircuitEntries.length>=30);for(const profile of ['iec','ansi'])for(const e of readyCircuitEntries)assert.ok(validate(e[5](profile)),e[0]);
});
test('Toolbar moved outside sheet, canvas/status rows explicitly fixed even in focus mode',()=>{
 const h=fs.readFileSync(new URL('../dist/OgrenciLab_V0.24.html',import.meta.url),'utf8');
 assert.match(h,/<div class="toolbar-row">[^\n]*?<div id="simPrimary"[^\n]*?<div id="powerStrip"[^\n]*?<div class="ribbon" id="ribbon"/);
 assert.match(h,/\.app>\.workspace\{grid-row:4;grid-column:1;min-width:0;min-height:0\}/);
 assert.match(h,/\.app>\.statusbar\{grid-row:5;grid-column:1\}/);
 assert.doesNotMatch(h,/autoFocusRun=true;setDrawingFocus\(true,false\)/);
});
