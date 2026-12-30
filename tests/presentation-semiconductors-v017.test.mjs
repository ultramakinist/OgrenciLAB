import test from 'node:test';
import assert from 'node:assert/strict';
import {layoutAnnotations,annotationIntersects,symbolEnvelope,displayShaftStep} from '../src/annotation-layout.mjs';
import {semiconductorExample} from '../src/semiconductors.mjs';
import {solve,validate,ports,empty} from '../src/engine.mjs';
import {acExample,acUnsupported} from '../src/ac-models.mjs';
import {catalog} from '../src/catalog.mjs';
import {renderSymbol} from '../src/symbols.mjs';
const step=(p,s={},pressed={})=>solve(p,pressed,s.relays||{},{diodes:s.diodes,dynamic:s.dynamic,dt:.02});
const check=s=>assert.ok(s.stable&&!s.short&&!s.blocked&&!s.limit,JSON.stringify({stable:s.stable,short:s.short,blocked:s.blocked,limit:s.limit}));
const current=s=>Math.abs(s.current.lamp);
for(const profile of ['iec','ansi']){
 test(profile+' star/delta annotations avoid other symbols and one another',()=>{
  const p=acExample('starDelta',profile),before=JSON.stringify(p),a=layoutAnnotations(p);
  assert.equal(JSON.stringify(p),before);
  for(const [i,r] of a.boxes.entries()){
   for(const b of a.boxes.slice(i+1))assert.equal(annotationIntersects(r,b),false,JSON.stringify([r,b]));
   for(const c of p.components.filter(c=>c.id!==r.owner))assert.equal(annotationIntersects(r,symbolEnvelope(c)),false);
  }
  for(const c of p.components.filter(c=>c.tag&&catalog[c.type].kind!=='source'&&!(profile==='ansi'&&catalog[c.type].coil)))assert.ok(a.byId[c.id].tag,c.id);
  for(const c of p.components.filter(c=>catalog[c.type].timer))assert.equal(a.byId[c.id].timer?.w,91,c.id);
 });
 for(const k of ['bjt','mosfet','scr','triac'])test(profile+' '+k+' gate switching and holding / interruption',()=>{
  const p=validate(semiconductorExample(k,profile)),latch=['scr','triac'].includes(k);
  let s=step(p);check(s);assert.ok(current(s)<1e-6);
  s=step(p,s,{gate:true});check(s);assert.ok(current(s)>.08);assert.equal(s.dynamic.sem.on,true);
  s=step(p,s,{});check(s);assert.equal(s.dynamic.sem.on,latch);assert.ok(latch?current(s)>.08:current(s)<1e-6);
  s=step(p,s,{mainSwitch:true});check(s);assert.ok(current(s)<1e-6);assert.equal(s.dynamic.sem.latched,false);
  s=step(p,s,{});check(s);assert.ok(current(s)<1e-6);
 });
}
function reversed(k,type){const p=semiconductorExample(k);const by=id=>p.components.find(c=>c.id===id);
 Object.assign(by('supply'),{type:'neg',y:80,tag:'0V'});Object.assign(by('return'),{type:'pos',y:480,tag:'+24V'});Object.assign(by('gateSupply'),{voltage:19,tag:'+19V'});by('sem').type=type;return validate(p)}
for(const [k,type] of [['bjt','bjtPNP'],['mosfet','mosP'],['triac','triac']])test(type+' reversed main voltage and negative control relative to source',()=>{
 const p=reversed(k,type);let s=step(p);check(s);assert.ok(current(s)<1e-6);
 s=step(p,s,{gate:true});check(s);assert.ok(current(s)>.08);assert.equal(s.dynamic.sem.on,true);assert.ok(s.dynamic.sem.gateVoltage<0);assert.ok(s.dynamic.sem.mainCurrent<0);
 s=step(p,s);check(s);assert.equal(s.dynamic.sem.on,k==='triac');
});
test('N channel reverse body diode conducts without turning on the channel',()=>{
 const p=reversed('mosfet','mosN'),s=step(p);check(s);assert.ok(current(s)>.08);assert.equal(s.dynamic.sem.on,false);assert.equal(s.dynamic.sem.body,true);
});
test('Reverse biased SCR does not switch on',()=>{const p=reversed('scr','scr'),s=step(p,{}, {gate:true});check(s);assert.ok(current(s)<1e-6);assert.equal(s.dynamic.sem.on,false)});
test('AC RMS solver explicitly blocks semiconductor circuits instead of inventing switching results',()=>{
 const p=acExample('resistive');p.components.push({id:'sem',type:'triac',x:1000,y:1000,tag:'Q1',rot:0});
 assert.ok(acUnsupported(p).includes('sem'));assert.ok(solve(p).blocked);
});
test('Motor shaft animation is visible, reversible and speed limited without moving terminals',()=>{
 const c={id:'m',type:'motor6',x:100,y:100,rot:1,mirrorY:true,visualAngle:.7};
 const s={acMotor:{m:{rpm:1400,angle:3,energized:true}},current:{m:8}};
 const ps=ports(c),html=renderSymbol(c,'iec',s,true);
 assert.match(html,/motor-rotor/);assert.match(html,/data-angle="0.7000"/);assert.match(html,/r="32"/);assert.deepEqual(ports(c),ps);
 assert.ok(displayShaftStep(1,1400,.02)>1);assert.ok(displayShaftStep(1,-1400,.02)<1);assert.equal(displayShaftStep(1,1400,.02),displayShaftStep(1,3000,.02));
});
