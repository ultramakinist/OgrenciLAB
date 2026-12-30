import {test} from 'node:test';
import assert from 'node:assert/strict';
import {acExample,acSourcePhasors,acUnsupported,acProbeVoltage,acAbs,acWaveform,pristineACExample} from '../src/ac-models.mjs';
import {solve,ports,validate,empty} from '../src/engine.mjs';
import {probeVoltage,probeCurrent} from '../src/measurements.mjs';
import {applyRailTemplate,railTemplateKind} from '../src/rail-template.mjs';
import {viewBox,viewFit,viewportFrame} from '../src/viewport.mjs';
import {appendLabMeasurement} from '../src/lesson.mjs';
const close=(x,y,t=.01)=>assert.ok(Math.abs(x-y)<=t, x+' vs '+y);
const comp=(id,type,x,y,extra={})=>({id,type,x,y,tag:id,...extra});
const wire=(id,a,b)=>({id,a,b});
test('Single-phase 230 V source and real RMS power, both profiles',()=>{
 for(const profile of ['iec','ansi']){const p=validate(acExample('resistive',profile)),s=solve(p);assert.ok(s.ac&&s.stable&&!s.short);close(s.current.r,2.3,.01);close(s.acPower.r.p,529,2);close(s.acPower.r.pf,1);close(s.acSource.ac.q,0);close(s.acSource.ac.lineVoltages[0],230);}
});
test('R-L and R-C phasor current, signed reactive power and power factor',()=>{
 const l=solve(acExample('rl')),c=solve(acExample('rc'));close(l.current.r,230/Math.hypot(101,100),.01);close(c.current.r,230/Math.hypot(100,100),.01);assert.ok(l.acPower.reactive.q>0&&c.acPower.reactive.q<0);close(c.acSource.ac.pf,Math.SQRT1_2,.01);close(l.acSource.ac.s,Math.hypot(l.acSource.ac.p,l.acSource.ac.q));
});
test('Frequency and phase sequence change actual electrical phasors',()=>{
 const p=acExample('rl'),a=solve(p);p.components[0].acFrequency=60;const b=solve(p);assert.ok(b.current.r<a.current.r);assert.equal(b.frequency,60);
 const q=acExample('star');let v=acSourcePhasors(q.components[0]);assert.ok(v[1][1]<0&&v[2][1]>0);q.components[0].phaseSequence='ACB';v=acSourcePhasors(q.components[0]);assert.ok(v[1][1]>0&&v[2][1]<0);
});
test('Three phase probe uses vector difference, reads 400 V across L1–L2',()=>{
 const p=acExample('star'),s=solve(p),[l1,l2,l3,n]=ports(p.components[0]),at=point=>({point});
 for(const x of [l1,l2,l3])close(probeVoltage(p,s,at(x),at(n)),400/Math.sqrt(3),.001);
 close(probeVoltage(p,s,at(l1),at(l2)),400,.001);close(probeVoltage(p,s,at(l2),at(l3)),400,.001);
});
test('Balanced star and delta phase/line current relationship and neutral current',()=>{
 for(const profile of ['iec','ansi']){const y=solve(acExample('star',profile)),d=solve(acExample('delta',profile));close(y.current.r1,400/Math.sqrt(3)/100,.02);close(y.acSource.ac.currents[3],0,.01);close(d.current.r1,4,.02);close(d.acSource.ac.currents[0],Math.sqrt(3)*4,.02);close(d.acSource.ac.p/y.acSource.ac.p,3,.02);}
});
test('Floating unbalanced star: neutral shift and source-line current imbalance',()=>{
 const p=acExample('starFloating'),s=solve(p);assert.ok(s.stable&&!s.short);assert.equal(s.acSource.ac.currents[3],0);assert.ok(Math.abs(s.cvolts.r1-s.cvolts.r2)>10);const star=ports(p.components[1])[1],neutral=ports(p.components[0])[3];assert.ok(probeVoltage(p,s,{point:star},{point:neutral})>20);
});
test('Open conductor phase loss changes currents without hiding other loads',()=>{
 const p=acExample('star'),id=p.wires.find(w=>w.a[0]===100&&w.a[1]===100).id;const s=solve(p,{},{},{faults:[{target:id,kind:'open'}]});assert.ok(s.stable&&!s.short);close(s.current.r1,0,.0001);assert.ok(s.current.r2>2.2&&s.current.r3>2.2);
});
test('Source off clears reference and invalidates AC voltage measurement',()=>{
 const p=acExample('resistive'),s=solve(p,{},{},{faults:[{target:'ac',kind:'sourceOff'}]});assert.equal(s.acSource.ac,undefined);const [a,b]=ports(p.components[0]);assert.equal(probeVoltage(p,s,{point:a},{point:b}),null);
});
test('Direct phase-phase fault is recognized even when RMS magnitudes match',()=>{
 const p=empty();p.components=[comp('ac','ac3',100,100)];const [a,b]=ports(p.components[0]);p.wires=[wire('short',a,b)];assert.equal(solve(p).short,true);
});
test('Ideal AC fuse trips, protecting downstream resistance branch',()=>{
 const p=empty();p.components=[comp('ac','ac1',100,100),comp('f','fuse',300,200,{rot:1,rating:.5}),comp('r','resistor',300,360,{rot:1,r:100})];p.wires=[wire('a',[100,120],[100,160]),wire('b',[100,160],[300,160]),wire('c',[300,240],[300,320]),wire('d',[300,400],[120,400]),wire('e',[120,400],[120,120])];const s=solve(p);assert.equal(s.tripped.f,'f');assert.equal(s.closed.f,false);close(s.current.r,0,.001);
});
test('AC coil contact synchronizes; unsupported DC coil/supply is explicitly blocked',()=>{
 for(const profile of ['iec','ansi']){const p=acExample('control',profile),k=p.components.find(c=>c.id==='coil').tag;let s=solve(p);assert.equal(s.relays[k],false);s=solve(p,{switch:true},s.relays);assert.equal(s.relays[k],true);assert.ok(s.current.lamp>.09);s=solve(p,{},s.relays);assert.equal(s.relays[k],false);}
 const p=acExample('control');p.components.find(c=>c.id==='coil').type='coil';assert.ok(acUnsupported(p).includes('coil'));assert.equal(solve(p).blocked,true);
 const q=acExample('resistive');q.components.push(comp('dc','pos',600,600));assert.equal(solve(q).blocked,true);
});
test('Mismatched frequency is blocked, invalid AC params fail validation',()=>{
 const p=acExample('resistive');p.components.push(comp('second','ac1',800,100,{acFrequency:60}));assert.equal(solve(p).acReason,'acFrequencyConflict');p.components[1].acFrequency=55;assert.throws(()=>validate(p));p.components[1].acFrequency=60;p.components[1].acVoltage=1001;assert.throws(()=>validate(p));
});
test('AC scope instantaneous peak is √2×RMS with correct 90-degree reactance',()=>{
 const p=acExample('rc'),s=solve(p),[a,b]=ports(p.components[0]),probes={red:{point:a},black:{point:b},wireId:p.wires[0].id};const data=acWaveform(p,s,probes,.1,100);
 close(Math.max(...data.map(x=>x.v)),Math.SQRT2*230,1);close(Math.min(...data.map(x=>x.v)),-Math.SQRT2*230,1);
 close(Math.max(...data.map(x=>x.i)),Math.SQRT2*probeCurrent(p,s,probes.wireId),.02);assert.ok(data.length<=800&&data.every(x=>Number.isFinite(x.v)&&Number.isFinite(x.i)));
});
test('Portable power rail template is live AC and preserves phase mapping',()=>{
 for(const profile of ['iec','ansi']){let n=0,p=applyRailTemplate(empty(profile),profile,'power',()=>String(++n));assert.equal(railTemplateKind(p),'power');assert.deepEqual(p.wires.map(w=>w.a),ports(p.components[0]));assert.equal(p.wires[4].color,'pe');const s=solve(p);assert.ok(s.ac&&s.stable&&!s.short);close(s.acSource[p.components[0].id].lineVoltages[0],400,.001)}
});
test('Pristine AC examples reflow across profile but modified ones do not',()=>{
 for(const profile of ['iec','ansi'])for(const k of ['resistive','rl','rc','star','starFloating','delta','control']){const p=acExample(k,profile);assert.equal(pristineACExample(p),k);p.components.find(c=>c.id==='ac').acVoltage=120;assert.equal(pristineACExample(p),null);}
});
test('Viewport and frame fill wide/tall aspect ratios without changing coordinate scale',()=>{
 for(const a of [.7,1,1.778,2.7]){const b=viewBox({x:500,y:280,zoom:1},a),f=viewportFrame(b);close(b[2]/b[3],a,1e-8);assert.ok(f.x>b[0]&&f.y>b[1]);assert.ok(f.width/b[2]>.93&&f.height/b[3]>.93);let v=viewFit([[100,100],[900,180]],65,a);const z=viewBox(v,a);assert.ok(z[0]<=35&&z[0]+z[2]>=965);}
});
test('AC RMS measurement records retain mode and frequency',()=>{
 const logs=appendLabMeasurement([],{type:'V',value:400,acRms:true,frequency:50});assert.equal(logs[0].acRms,true);assert.equal(logs[0].frequency,50);
});
test('DC TON counter waits, counts from true input edge, completes and resets',()=>{
 const p=acExample('control'); // convert its source/timer to 24 V DC layout via explicit DC demo
 const q=empty();q.components=[comp('v','pos',100,60),comp('n','neg',100,540),comp('timer','timerOn',300,260,{rot:1,delay:2})];q.wires=[wire('a',[100,80],[300,80]),wire('b',[300,80],[300,220]),wire('c',[300,300],[300,520]),wire('d',[300,520],[100,520])];
 let s=solve(q,{},{},{now:0});assert.equal(s.timers.timer.elapsed,0);assert.equal(s.timers.timer.counting,true);
 s=solve(q,{},s.relays,{now:1250,timers:s.timers});close(s.timers.timer.elapsed,1250,0);close(s.timers.timer.remaining,750,0);assert.equal(s.relays.timer,false);
 s=solve(q,{},s.relays,{now:2000,timers:s.timers});assert.equal(s.relays.timer,true);assert.equal(s.timers.timer.completed,true);
 s=solve(q,{},s.relays,{now:2200,timers:s.timers,faults:[{target:'v',kind:'sourceOff'}]});assert.equal(s.timers.timer.elapsed,0);assert.equal(s.relays.timer,false);assert.equal(s.timers.timer.counting,false);
});
test('AC TON and TOF counters control associated contacts at exact delay edges',()=>{
 for(const type of ['acTimerOn','acTimerOff']){
  const p=acExample('control');const c=p.components.find(c=>c.id==='coil');c.type=type;c.delay=2;const k=c.tag;
  let s=solve(p,{switch:true},{},{now:100});assert.equal(s.timers.coil.elapsed,0);
  if(type==='acTimerOn'){
   assert.equal(s.relays[k],false);s=solve(p,{switch:true},s.relays,{now:1100,timers:s.timers});assert.equal(s.timers.coil.elapsed,1000);assert.equal(s.timers.coil.counting,true);
   s=solve(p,{switch:true},s.relays,{now:2100,timers:s.timers});assert.equal(s.relays[k],true);assert.equal(s.timers.coil.completed,true);
  }else{
   assert.equal(s.relays[k],true);s=solve(p,{},s.relays,{now:1000,timers:s.timers});assert.equal(s.timers.coil.counting,true);assert.equal(s.timers.coil.elapsed,0);
   s=solve(p,{},s.relays,{now:2000,timers:s.timers});assert.equal(s.relays[k],true);assert.equal(s.timers.coil.elapsed,1000);
   s=solve(p,{},s.relays,{now:3000,timers:s.timers});assert.equal(s.relays[k],false);assert.equal(s.timers.coil.completed,true);
  }
 }
});
