import test from 'node:test';
import assert from 'node:assert/strict';
import {demo,empty,ports,solve,validate,key} from '../src/engine.mjs';
import {timedStartStopExample} from '../src/timer-examples.mjs';
import {acExample,pristineACExample} from '../src/ac-models.mjs';
import {phaseBankAt,phaseCablePreview,createPhaseCable,phaseWireColors} from '../src/three-phase-wire.mjs';
import {componentVariantChange} from '../src/component-config.mjs';
import {workspaceDefaults,workspaceNormalize} from '../src/workspace.mjs';
const step=(p,s,now,pressed={})=>solve(p,pressed,s?.relays||{},{now,timers:s?.timers,dynamic:s?.dynamic,tripped:s?.tripped,dt:.02});
const makeIds=()=>{let n=0;return ()=>'phase-'+(++n)};
const check=s=>assert.ok(s.stable&&!s.short&&!s.blocked&&!s.limit,JSON.stringify({stable:s.stable,short:s.short,blocked:s.blocked,limit:s.limit}));
test('Original START–STOP with its own delayed hold cannot seal on a short START pulse; sustained input times correctly',()=>{
 const p=demo();p.components.find(c=>c.id==='coil').type='timerOn';p.components.find(c=>c.id==='coil').delay=5;
 let s=step(p,{},0,{start:true});assert.equal(s.timers.coil.input,true);
 s=step(p,s,180,{});assert.equal(s.timers.coil.input,false);assert.equal(s.timers.coil.elapsed,0);
 s=step(p,s,200,{start:true});s=step(p,s,5200,{start:true});assert.equal(s.timers.coil.output,true);s=step(p,s,5380);assert.equal(s.timers.coil.input,true);
});
for(const profile of ['iec','ansi'])for(const ac of [false,true])for(const off of [false,true])test(profile+' '+(ac?'AC':'DC')+' START–STOP '+(off?'TOF':'TON')+' separate seal-in and lamp',()=>{
 const p=validate(timedStartStopExample(profile,ac,off)),coil=p.components.find(c=>c.id==='coil'),timer=p.components.find(c=>c.id==='time-relay'),id=timer.id;
 let s=step(p,{},0);check(s);assert.equal(s.relays[coil.tag],false);
 s=step(p,s,20,{start:true});check(s);assert.equal(s.relays[coil.tag],true);assert.equal(s.timers[id].input,true);
 s=step(p,s,200);check(s);assert.equal(s.relays[coil.tag],true);assert.equal(s.timers[id].input,true);
 assert.equal(!!s.closed['lamp-contact'],off);
 s=step(p,s,2520);check(s);if(!off)assert.equal(s.timers[id].elapsed,2500);
 s=step(p,s,5020);check(s);assert.equal(s.closed['lamp-contact'],true);assert.ok(Math.abs(s.current.lamp)>.08);
 s=step(p,s,6000,{stop:true});check(s);assert.equal(s.relays[coil.tag],false);assert.equal(s.timers[id].input,false);
 assert.equal(s.closed['lamp-contact'],off);
 s=step(p,s,6500);check(s);assert.equal(s.relays[coil.tag],false);if(off)assert.equal(s.timers[id].elapsed,500);
 s=step(p,s,11000);check(s);assert.equal(s.closed['lamp-contact'],false);assert.ok(Math.abs(s.current.lamp)<.001);
});
test('DC timer rated voltage is configurable, coil diagnostics indicate actual voltage and pickup',()=>{
 const p=acExample('timerDCOn');const timer=p.components.find(c=>c.id==='coil');p.components.find(c=>c.type==='pos').voltage=12;timer.dcNominal=12;
 let s=step(p,{},0,{switch:true});check(s);assert.equal(s.timers.coil.input,true);assert.ok(s.timers.coil.coilVoltage>11);assert.equal(s.timers.coil.nominal,12);
 timer.dcNominal=24;s=step(p,{},0,{switch:true});assert.equal(s.timers.coil.input,false);assert.ok(s.timers.coil.coilVoltage>11&&s.timers.coil.coilVoltage<s.timers.coil.pickup);
});
test('Supply conversion preserves geometry, tag and delay, resets incompatible winding resistance',()=>{
 const p=empty(),c={id:'a',tag:'KT3',type:'timerOn',x:100,y:100,rot:1,r:120,delay:5,dcNominal:24};p.components=[c];
 const r=componentVariantChange(p,c,'acTimerOn'),a={...c,...r.changes};assert.equal(a.r,2300);assert.equal(a.acNominal,230);assert.equal(a.delay,5);assert.deepEqual(ports(a),ports(c));assert.equal(a.tag,c.tag);
 const b={...a,...componentVariantChange(p,a,'timerOff').changes};assert.equal(b.r,120);assert.equal(b.dcNominal,24);assert.equal(b.delay,5);
});
test('Three phase tool from source bank to breaker to motor gives independent L1/L2/L3 phase currents',()=>{
 const p=empty(),id=makeIds();p.components=[{id:'src',type:'ac3',tag:'X1',x:80,y:60,rot:0},{id:'q',type:'breaker3',tag:'Q1',x:60,y:240,rot:1,mirrorY:true,rating:100},{id:'m',type:'motor3',tag:'M1',x:60,y:420,rot:1,mirrorY:true}];
 const a=ports(p.components[0]),b=ports(p.components[1]),c=ports(p.components[2]);
 let r=createPhaseCable(p,phaseBankAt(p,a[1]),phaseBankAt(p,b[0]),id);assert.equal(r.ok,true,JSON.stringify(r));p.wires=r.wires;assert.equal(r.added.length,3);assert.deepEqual(r.added.map(w=>w.color),phaseWireColors);
 r=createPhaseCable(p,phaseBankAt(p,b[4]),phaseBankAt(p,c[2]),id);assert.equal(r.ok,true,JSON.stringify(r));p.wires=r.wires;validate(p);let s=step(p,{},0);check(s);assert.ok(s.current.m>20);assert.ok(s.acMotor.m.terminalCurrents.slice(0,3).every(x=>x>20));assert.equal(new Set(p.wires.map(w=>w.route)).size,6);
 for(let i=1;i<100;i++)s=step(p,s,i*20);check(s);assert.ok(s.acMotor.m.rpm>1300);
});
test('Three phase cable corner, staggered offset, free endpoints and collision rejection',()=>{
 const p=empty(),id=makeIds();
 const a={points:[[100,100],[100,120],[100,140]],axis:'y'},b={points:[[300,300],[320,300],[340,300]],axis:'x'};
 const corner=phaseCablePreview(p,a,b);assert.ok(corner.ok,JSON.stringify(corner));assert.equal(corner.paths.flat().length,6);
 const free=phaseCablePreview(p,{point:[0,0]},{point:[100,200]});assert.ok(free.ok,JSON.stringify(free));assert.equal(free.paths.length,3);
 p.wires=[{id:'bad',a:[20,0],b:[20,80]}];const reject=createPhaseCable(p,{point:[0,0]},{point:[0,200]},id);assert.equal(reject.ok,false);assert.equal(p.wires.length,1);
});
test('Old default toolbars migrate and keep custom layouts unchanged',()=>{
 const legacy=[...workspaceDefaults().toolbar];legacy.splice(legacy.indexOf('select')+1,0,'wire','wire3');
 assert.deepEqual(workspaceNormalize({toolbar:legacy}).toolbar,workspaceDefaults().toolbar);
 assert.ok(!workspaceDefaults().toolbar.includes('wire3')&&!workspaceDefaults().toolbar.includes('wire'));
 assert.deepEqual(workspaceNormalize({toolbar:['run','stop']}).toolbar,['run','stop']);
});
test('Timed START–STOP examples rebuild on IEC/ANSI profile change',()=>{
 for(const k of ['timedStartDCOn','timedStartDCOff','timedStartACOn','timedStartACOff'])for(const profile of ['iec','ansi'])assert.equal(pristineACExample(acExample(k,profile)),k);
});

import {applyRailTemplate} from '../src/rail-template.mjs';
test('Tap three supply rails into a breaker, then drive a motor without joining phases',()=>{
 const id=makeIds(),p=applyRailTemplate(empty(),'iec','power',id);
 p.components.push({id:'q',type:'breaker3',tag:'Q1',x:300,y:300,rot:1,mirrorY:true,rating:100},{id:'m',type:'motor3',tag:'M1',x:300,y:500,rot:1,mirrorY:true});
 const b=ports(p.components[1]),m=ports(p.components[2]);
 const bank=phaseBankAt(p,[300,120]);assert.ok(bank.rail);
 let r=createPhaseCable(p,bank,phaseBankAt(p,b[0]),id);assert.ok(r.ok,JSON.stringify(r));p.wires=r.wires;
 r=createPhaseCable(p,phaseBankAt(p,b[4]),phaseBankAt(p,m[0]),id);assert.ok(r.ok,JSON.stringify(r));p.wires=r.wires;validate(p);
 const s=step(p,{},0);check(s);assert.ok(s.current.m>20);assert.ok(s.acMotor.m.terminalCurrents.slice(0,3).every(x=>x>20));
});
for(const ac of [false,true])test((ac?'AC':'DC')+' series lamp undervoltage correctly prevents TON; removing series lamp restores timing',()=>{
 const p=acExample(ac?'timerACOn':'timerDCOn');
 p.wires=p.wires.filter(w=>w.id!=='acw6');
 p.components.push({id:'series-lamp',type:'lamp',x:300,y:280,rot:1,tag:'H2',r:ac?2300:240});
 p.wires.push({id:'sl1',a:[300,220],b:[300,240]},{id:'sl2',a:[300,320],b:[300,340]});
 let s=step(p,{},0,{switch:true});check(s);
 s=step(p,s,6000,{switch:true});check(s);
 assert.ok(s.timers.coil.coilVoltage>1);
 assert.ok(s.timers.coil.coilVoltage<s.timers.coil.pickup);
 assert.equal(s.timers.coil.input,false);assert.equal(s.timers.coil.elapsed,0);
 console.log('Series lamp '+(ac?'AC':'DC')+': '+s.timers.coil.coilVoltage.toFixed(2)+' V across coil; pickup '+s.timers.coil.pickup.toFixed(2)+' V');
 p.components=p.components.filter(c=>c.id!=='series-lamp');p.wires=p.wires.filter(w=>!['sl1','sl2'].includes(w.id));p.wires.push({id:'direct',a:[300,220],b:[300,340]});
 s=step(p,{},7000,{switch:true});check(s);assert.equal(s.timers.coil.input,true);
 s=step(p,s,12000,{switch:true});check(s);assert.equal(s.timers.coil.output,true);assert.ok(s.current.lamp>.08);
});

test('Mechanical switch and terminal conduct in either terminal direction; open contact does not pass current',()=>{
 for(const rev of [false,true]){
  const p=empty();p.components=[{id:'pos',type:'pos',x:100,y:60},{id:'neg',type:'neg',x:100,y:540},
  {id:'sw',type:'switch',x:300,y:200,rot:rev?3:1},{id:'term',type:'terminal',x:300,y:320,rot:rev?3:1},{id:'lamp',type:'lamp',x:300,y:440,rot:1}];
  p.wires=[{a:[100,80],b:[300,80]},{a:[300,80],b:[300,160]},{a:[300,240],b:[300,280]},{a:[300,360],b:[300,400]},{a:[300,480],b:[300,520]},{a:[300,520],b:[100,520]}].map((w,i)=>({...w,id:'w'+i}));
  let s=step(p,{},0);check(s);assert.ok(Math.abs(s.current.lamp)<1e-6);
  s=step(p,s,20,{sw:true});check(s);assert.ok(s.current.lamp>.09);
  assert.ok(Math.abs(s.current.sw)>.09&&Math.abs(s.current.term)>.09);
  assert.equal(Math.sign(s.current.sw),rev?-1:1);assert.equal(Math.sign(s.current.term),rev?-1:1);
 }
});

import {probeVoltage,probePotential} from '../src/measurements.mjs';
for(const ac of [false,true])test((ac?'AC':'DC')+' open lamp terminal maintains source potential but no current or lamp voltage drop',()=>{
 const p=empty();
 p.components=ac?[{id:'s',type:'ac1',tag:'X1',x:100,y:60},{id:'l',tag:'H1',type:'lamp',x:300,y:240,rot:1,r:2300}]:
 [{id:'s',type:'pos',tag:'+',x:100,y:60},{id:'n',type:'neg',tag:'0',x:120,y:540},{id:'l',tag:'H1',type:'lamp',x:300,y:240,rot:1,r:240}];
 p.wires=[{id:'w1',a:[100,80],b:[100,200]},{id:'w2',a:[100,200],b:[300,200]}];
 const s=step(p,{},0);check(s);
 const ps=ports(p.components.at(-1)),ret=ac?ports(p.components[0])[1]:ports(p.components[1])[0],expected=ac?230:24;
 assert.ok(Math.abs(probePotential(p,s,{point:ps[1]})-expected)<.01);
 assert.ok(Math.abs(probeVoltage(p,s,{point:ps[1]},{point:ret})-expected)<.01);
 assert.ok(Math.abs(probeVoltage(p,s,{point:ps[0]},{point:ps[1]}))<.001);
 assert.ok(Math.abs(s.current.l)<1e-6);assert.ok(Object.values(s.wireCurrent).every(i=>Math.abs(i)<1e-6));
 p.wires=[];const floating=step(p,{},0);check(floating);assert.equal(probePotential(p,floating,{point:ps[1]}),null);
});
