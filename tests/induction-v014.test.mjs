import test from 'node:test';
import assert from 'node:assert/strict';
import {imModel,imAdvance} from '../src/induction.mjs';
import {acExample,solveAC,pristineACExample} from '../src/ac-models.mjs';
import {validate,solve,ports,key} from '../src/engine.mjs';
const step=(p,s={},i=0,pressed={},faults=[])=>solve(p,pressed,s.relays||{},{dt:.02,now:i*20,dynamic:s.dynamic,timers:s.timers,tripped:s.tripped,faults});
const check=s=>assert.ok(s.stable&&!s.short&&!s.blocked&&!s.limit,JSON.stringify({short:s.short,stable:s.stable,limit:s.limit,blocked:s.blocked}));
const advance=(p,s,start,end,press=()=>({}),faults=[])=>{for(let i=start;i<end;i++){s=step(p,s,i,press(i),faults);check(s);}return s;};
const polar=(v,angle)=>[v*Math.cos(angle),v*Math.sin(angle)];
const seq=(v,reverse=false)=>[polar(v,0),polar(v,(reverse?1:-1)*2*Math.PI/3),polar(v,(reverse?-1:1)*2*Math.PI/3)];
test('Sequence circuit: torque changes sign with phase sequence; star reduces torque and line current',()=>{
 const m=imModel({},50,0),a=m.calculate(seq(400)),b=m.calculate(seq(400,true)),c=m.calculate(seq(400/Math.sqrt(3)));
 assert.ok(a.torque>0&&b.torque<0);assert.ok(Math.abs(a.torque+b.torque)<1e-9);
 assert.ok(Math.abs(a.torque/c.torque-3)<1e-9);assert.ok(Math.abs(Math.hypot(...a.i[0])/Math.hypot(...c.i[0])*Math.sqrt(3)-3)<1e-9);
 const rot=imModel({},50,2*Math.PI*1500/60);assert.ok(Math.abs(rot.calculate(seq(400)).torque)<.01);
});
test('Synchronous speed respects frequency and pole count',()=>{
 assert.equal(Math.round(imModel({imPoles:6},60).ws*60/(2*Math.PI)),1200);
});
test('DOL in both profiles: phase current, seal-in, load/slip and coast',()=>{
 for(const profile of ['iec','ansi']){
  const p=validate(acExample('dol',profile));assert.equal(pristineACExample(p),'dol');let s=step(p);check(s);assert.equal(s.acMotor.imotor.rpm,0);
  s=step(p,s,1,{start:true});check(s);const inrush=s.current.imotor;assert.ok(inrush>40);assert.ok(s.acMotor.imotor.torque>20);
  s=advance(p,s,2,100);assert.ok(s.acMotor.imotor.rpm>1400&&s.acMotor.imotor.rpm<1500);assert.ok(s.current.imotor<inrush/5);const speed=s.acMotor.imotor.rpm,lowCurrent=s.current.imotor;
  p.components.find(c=>c.id==='imotor').imLoad=25;s=advance(p,s,100,160);assert.ok(s.acMotor.imotor.rpm<speed);assert.ok(s.current.imotor>lowCurrent);
  s=step(p,s,160,{stop:true});check(s);assert.ok(s.acMotor.imotor.rpm>0&&s.acMotor.imotor.rpm<speed);assert.ok(s.current.imotor<.01);s=advance(p,s,161,300);assert.ok(Math.abs(s.acMotor.imotor.rpm)<1);
 }
});
test('Reverse: simultaneous commands inhibit, cross auxiliary contact and group prevent overlap, phase sequence reverses',()=>{
 for(const profile of ['iec','ansi']){
  const p=validate(acExample('reverse',profile)),tags=p.components.filter(c=>c.id==='coilF'||c.id==='coilR').map(c=>c.tag);
  let s=step(p,{},0,{startF:true,startR:true});check(s);assert.ok(!s.relays[tags[0]]&&!s.relays[tags[1]]);
  s=advance(p,s,1,100,i=>i<4?{startF:true}:i===30?{startR:true}:{});assert.ok(s.relays[tags[0]]&&!s.relays[tags[1]]&&s.acMotor.imotor.rpm>1400);
  s=step(p,s,100,{stop:true});check(s);s=advance(p,s,101,200,i=>i<104?{startR:true}:{});assert.ok(!s.relays[tags[0]]&&s.relays[tags[1]]&&s.acMotor.imotor.rpm< -1400);
 }
});
test('Star-delta: all three physical winding ends connected, dead time, then delta; power never overlaps',()=>{
 for(const profile of ['iec','ansi']){
  const p=validate(acExample('starDelta',profile));let s={},hadOpen=false,hadStar=false,hadDelta=false;
  for(let i=0;i<260;i++){s=step(p,s,i,i<4?{start:true}:{});check(s);
   assert.ok(!(s.closed.k2p&&s.closed.k3p));
   const a=s.acMotor.imotor;
   if(i<200){assert.equal(a.connection,'star');hadStar=true;assert.ok(a.windingVoltage.every(v=>v>200&&v<240));}
   if(i>=200&&i<210){assert.equal(a.connection,'external');assert.ok(s.current.imotor<.01);hadOpen=true}
   if(i>=210){assert.equal(a.connection,'delta');hadDelta=true;assert.ok(a.windingVoltage.every(v=>v>350&&v<410));}
  }
  assert.ok(hadOpen&&hadStar&&hadDelta);assert.ok(s.acMotor.imotor.rpm>1450);
 }
});
test('Open phase fault creates opposing sequence; open motor coasts without current',()=>{
 const p=acExample('dol'),s=advance(p,{},0,80,i=>i<3?{start:true}:{});
 const wire=p.wires.find(w=>key(w.a)==='100,120');
 let z=step(p,s,81,{},[{target:wire.id,kind:'open'}]);check(z);assert.ok(z.acMotor.imotor.unbalance>.05);
 z=step(p,s,81,{},[{target:'imotor',kind:'open'}]);check(z);assert.ok(z.current.imotor<.01&&z.acMotor.imotor.rpm<s.acMotor.imotor.rpm);
});
test('Thermal overload delays startup, trips sustained locked rotor and opens feedback',()=>{
 const p=acExample('dol');p.components.find(c=>c.id==='imotor').imLoad=300;
 let s=step(p,{},0,{start:true});check(s);assert.equal(s.tripped.overload,undefined);
 let tripped=false;for(let i=1;i<1200;i++){s=step(p,s,i);check(s);if(s.tripped.overload){tripped=true;break}}
 assert.ok(tripped);assert.equal(s.closed.overload,false);assert.equal(s.relays.KM1,false);assert.ok(s.dynamic.overload.thermal>=.99);
});
test('AC motor without an AC supply blocked; invalid parameters rejected',()=>{
 const p=acExample('dol');p.components=p.components.filter(c=>c.id!=='ac');assert.ok(solve(p).blocked);
 p.components.find(c=>c.id==='imotor').imPoles=3;assert.throws(()=>validate(p));
});
