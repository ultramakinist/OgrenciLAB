import test from 'node:test';
import assert from 'node:assert/strict';
import {catalog} from '../src/catalog.mjs';
import {solve,validate,ports,key} from '../src/engine.mjs';
import {acExample} from '../src/ac-models.mjs';
import {protAdvance,protColdTime,phaseQuality,phaseAdvance} from '../src/protection.mjs';
import {validateFaults} from '../src/faults.mjs';
import {renderSymbol} from '../src/symbols.mjs';
const step=(p,s={},i=0,pressed={},faults=[])=>solve(p,pressed,s.relays||{},{dt:.02,now:i*20,dynamic:s.dynamic,timers:s.timers,tripped:s.tripped,faults});
const check=s=>assert.ok(s.stable&&!s.short&&!s.blocked&&!s.limit);
const drive=(p,s,a,b,press=()=>({}),faults=[])=>{for(let i=a;i<b;i++){s=step(p,s,i,press(i),faults);check(s);}return s;};
const phase=(m,a)=>[m*Math.cos(a),m*Math.sin(a)];
const balanced=[phase(230,0),phase(230,-2*Math.PI/3),phase(230,2*Math.PI/3)];
test('B/C/D curve thresholds, inverse thermal time and 10/20/30 educational class scaling',()=>{
 const d=catalog.breaker,c={rating:10,protCurve:'B'};
 assert.equal(protAdvance(c,d,[40],{},.02).cause,'magnetic');
 assert.equal(protAdvance({...c,protCurve:'C'},d,[40],{},.02).cause,null);
 assert.equal(protAdvance({...c,protCurve:'D'},d,[150],{},.02).cause,'magnetic');
 assert.ok(protColdTime(2,c,d)>protColdTime(3,c,d));assert.equal(protColdTime(1,c,d),Infinity);
 for(const cls of [10,20,30])assert.ok(Math.abs(protColdTime(7.2,{protClass:cls},catalog.overload)-cls)<1e-8);
});
test('Thermal memory is per pole, cools exponentially and blocks a hot reset',()=>{
 const c={rating:10,protClass:10},d=catalog.motorProt;let a={};
 for(let i=0;i<50;i++)a=protAdvance(c,d,[50,10,10],a,.2,false,true);
 assert.ok(a.heat[0]>a.heat[1]*10);assert.ok(!a.trip);const warm=a.heat[0];
 a=protAdvance(c,d,[0,0,0],a,.2,false,true);assert.ok(a.heat[0]<warm);
 let trip=false;for(let i=0;i<100;i++){a=protAdvance(c,d,[72,72,72],a,.2,false,true);if(a.trip){trip=true;break}}
 assert.ok(trip&&a.cause==='thermal'&&!a.canReset);
 const b=protAdvance(c,d,[0,0,0],a,.2,true,true);assert.equal(b.cause,'thermal');assert.ok(b.thermal<a.thermal);
});
test('Protected AC/DC hard short opens breaker magnetically before final short evaluation',()=>{
 for(const k of ['resistive','timerDCOn']){
  let p=acExample('resistive','iec');
  if(k==='timerDCOn'){p.components[0]={id:'ac',type:'pos',tag:'+24V',x:100,y:100};p.components.push({id:'n',type:'neg',tag:'0V',x:120,y:140});}
  p.components[1]={...p.components[1],type:'breaker',rating:1,protCurve:'C'};
  const s=step(p);check(s);assert.ok(s.tripped.r);assert.equal(s.closed.r,false);assert.equal(s.dynamic.r.cause,'magnetic');assert.ok(s.dynamic.r.tripCurrent>7.5);
 }
});
test('Phase quality from voltage detects sag, reverse sequence and supply loss',()=>{
 const d=catalog.phaseRelay,c={};assert.ok(phaseQuality(c,d,balanced).healthy);
 assert.equal(phaseQuality(c,d,[balanced[0],balanced[2],balanced[1]]).reason,'sequence');
 assert.equal(phaseQuality(c,d,[balanced[0],balanced[1].map(x=>x*.6),balanced[2]]).reason,'imbalance');
 assert.equal(phaseQuality(c,d,[[0,0],[0,0],[0,0]]).reason,'noSupply');
 let a=phaseAdvance(c,d,balanced,0);assert.ok(a.output);
 const reversed=[balanced[0],balanced[2],balanced[1]];
 a=phaseAdvance(c,d,reversed,100,a);assert.ok(a.output&&!a.healthy);
 a=phaseAdvance(c,d,reversed,600,a);assert.ok(!a.output);
 a=phaseAdvance(c,d,balanced,700,a);assert.ok(!a.output);
 a=phaseAdvance(c,d,balanced,1000,a);assert.ok(a.output);
});
test('DOL phase loss: missing line current is zero, higher remaining currents and delayed thermal relay trip',()=>{
 const p=acExample('dol');let s=drive(p,{},0,100,i=>i<4?{start:true}:{});const initial=s.current.imotor;
 const faults=validateFaults(p,[{target:'ac',kind:'phaseL2'}]);s=step(p,s,100,{},faults);check(s);assert.ok(s.acMotor.imotor.phaseLoss);assert.ok(s.acMotor.imotor.terminalCurrents[1]<.01);assert.ok(s.current.imotor>initial);assert.ok(!s.tripped.overload);
 s=drive(p,s,101,250,()=>({}),faults);assert.ok(s.tripped.overload);assert.equal(s.dynamic.overload.cause,'phaseLoss');assert.equal(s.closed.olnc,false);assert.equal(s.relays.KM1,false);
});
test('Phase monitor opens physical contact on phase loss despite motor backfeed, recovery does not restart motor',()=>{
 for(const profile of ['iec','ansi']){
  const p=validate(acExample('phaseProtection',profile));let s=drive(p,{},0,100,i=>i<4?{start:true}:{});assert.ok(s.relays.KPH1);
  const fault=[{target:'ac',kind:'phaseL2'}];s=step(p,s,100,{},fault);check(s);assert.ok(s.phaseStatus.phaseCheck.output&&!s.phaseStatus.phaseCheck.healthy);
  s=drive(p,s,101,127,()=>({}),fault);assert.equal(s.relays.KPH1,false);assert.equal(s.closed.phaseOK,false);assert.equal(s.closed.k1p,false);assert.equal(s.tripped.breaker,undefined);
  s=drive(p,s,127,160);assert.equal(s.relays.KPH1,true);assert.equal(s.closed.k1p,false);
 }
});
test('Actual motor locked rotor fault holds speed at zero, sustained current opens motor protection',()=>{
 const p=acExample('phaseProtection');let s=drive(p,{},0,60,i=>i<4?{start:true}:{});const faults=validateFaults(p,[{target:'imotor',kind:'lockedRotor'}]);s=step(p,s,60,{},faults);check(s);assert.equal(s.acMotor.imotor.rpm,0);assert.ok(s.current.imotor>40);assert.ok(!s.tripped.breaker);
 let tripped=false;for(let i=61;i<1100;i++){s=step(p,s,i,{},faults);check(s);if(s.tripped.breaker){tripped=true;break}}
 assert.ok(tripped);assert.equal(s.dynamic.breaker.cause,'thermal');assert.equal(s.closed.k1p,false);
});
test('Single open pole device fault leaves two actual closed poles; malformed fault rejected',()=>{
 const p=acExample('dol'),faults=validateFaults(p,[{target:'breaker',kind:'phaseL3'}]);
 const s=step(p,{},0,{start:true},faults);check(s);assert.deepEqual(s.poleClosed.breaker,[true,true,false]);assert.ok(s.acMotor.imotor.terminalCurrents[2]<.01);
 assert.throws(()=>validateFaults(p,[{target:'coil',kind:'phaseL3'}]));
});
test('Timer maintained-switch examples count 0.5, 5, 10 and 25 seconds, both AC/DC, both profiles and modes',()=>{
 for(const profile of ['iec','ansi'])for(const k of ['timerDCOn','timerDCOff','timerACOn','timerACOff'])for(const delay of [.5,5,10,25]){
  const p=validate(acExample(k,profile)),c=p.components.find(x=>x.id==='coil');c.delay=delay;
  let s=solve(p,{switch:true},{},{now:0});check(s);
  const on=k.endsWith('On');if(!on)s=solve(p,{},s.relays,{now:100,timers:s.timers});
  const pressed=on?{switch:true}:{},since=on?0:100;
  s=solve(p,pressed,s.relays,{now:since+delay*500,timers:s.timers});check(s);assert.equal(s.timers.coil.elapsed,delay*500);assert.ok(s.timers.coil.counting);
  s=solve(p,pressed,s.relays,{now:since+delay*1000,timers:s.timers});check(s);assert.ok(s.timers.coil.completed);assert.equal(s.timers.coil.elapsed,delay*1000);assert.equal(s.timers.coil.output,on);
 }
});
test('IEC TON cross and TOF box are red as soon as triggered, black at rest',()=>{
 for(const type of ['timerOn','timerOff','acTimerOn','acTimerOff']){
  const c={id:'t',type,tag:'KT1',rot:1},idle=renderSymbol(c,'iec',{},true),live=renderSymbol(c,'iec',{timers:{t:{input:true,output:false,counting:true}}},true);
  assert.doesNotMatch(idle,/#d72535/);assert.match(live,/#d72535/);
  if(type.endsWith('On'))assert.match(live,/stroke="#d72535" stroke-width="2.2"/);else assert.match(live,/fill="#d72535"/);
 }
});
