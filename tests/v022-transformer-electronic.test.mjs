// SPDX-License-Identifier: GPL-3.0-only
import test from 'node:test';
import assert from 'node:assert/strict';
import {transformerExample,digitalExample} from '../src/v022-examples.mjs';
import {ElectronicSession,electronicRecommendedStep} from '../src/electronic-engine.mjs';
import {nextDigitalState} from '../src/digital-state.mjs';
import {catalog} from '../src/catalog.mjs';
import {empty,solve,validate,ports,key} from '../src/engine.mjs';
import {probeVoltage} from '../src/measurements.mjs';
const near=(a,b,t)=>assert.ok(Math.abs(a-b)<t,a+' vs '+b);
function tick(e,inputs){const s=e.step(inputs);assert.ok(s.stable&&!s.short&&!s.blocked&&!s.limit,JSON.stringify(s.warnings));return s}
for(const profile of ['iec','ansi']){
 test(profile+' transformer isolated secondary has differential voltage, not fictitious ground reference',()=>{
  const p=validate(transformerExample('single',profile)),s=solve(p),ps=ports(p.components.find(c=>c.id==='tr'));assert.ok(s.stable&&!s.short);
  near(s.dynamic.tr.windingVoltages[1],24,.1);near(s.current.r,.1,.001);
  near(probeVoltage(p,s,{point:ps[2]},{point:ps[3]}),24,.1);
  assert.equal(probeVoltage(p,s,{point:ps[0]},{point:ps[2]}),null);assert.ok(!s.referenced[key(ps[2])]);
  assert.ok(s.dynamic.tr.windingCurrents[0]>0)
 });
 test(profile+' three-phase Y/Y bank phase voltages and balanced currents',()=>{
  const p=validate(transformerExample('three',profile)),s=solve(p),ps=ports(p.components.find(c=>c.id==='tr'));assert.ok(s.stable&&!s.short);
  for(const v of [1,3,5]){near(s.dynamic.tr.windingVoltages[v],400/Math.sqrt(3)*.25,.2);near(s.dynamic.tr.windingCurrents[v],.577,.003)}
  near(probeVoltage(p,s,{point:ps[6]},{point:ps[7]}),57.65,.2);assert.equal(probeVoltage(p,s,{point:ps[0]},{point:ps[6]}),null)
 });
}
test('Linear transformer time-domain waveform converges to expected secondary RMS voltage',()=>{
 const p=validate(transformerExample('transient')),e=new ElectronicSession(p),ps=ports(p.components.find(c=>c.id==='tr')),v=[];
 for(let i=0;i<1100;i++){const s=tick(e);if(i>=1000){v.push(probeVoltage(p,s,{point:ps[2]},{point:ps[3]}));assert.equal(probeVoltage(p,s,{point:ps[0]},{point:ps[2]}),null)}}
 near(Math.sqrt(v.reduce((a,b)=>a+b*b,0)/v.length),24,1.2)
});
test('Native D flip-flop samples on rising edge and holds until next rising edge',()=>{
 const e=new ElectronicSession(validate(digitalExample('flip')));assert.equal(tick(e,{d:true,clk:false}).dynamic.ff.q,false);assert.equal(tick(e,{d:true,clk:true}).dynamic.ff.q,true);assert.equal(tick(e,{d:false,clk:true}).dynamic.ff.q,true);assert.equal(tick(e,{d:false,clk:false}).dynamic.ff.q,true);assert.equal(tick(e,{d:false,clk:true}).dynamic.ff.q,false)
});
test('555 astable periodically charges/discharges and toggles output',()=>{
 const e=new ElectronicSession(validate(digitalExample('timer')));let changes=0,last;
 for(let i=0;i<1800;i++){const s=tick(e),q=s.dynamic.timer.q;if(last!==undefined&&last!==q)changes++;last=q}
 assert.ok(changes>=4,changes)
});
for(const type of ['jfetN','mosNDepletion'])test(type+' conducts at Vgs=0 and cuts off at -5 V',()=>{
 const p={...empty('iec'),solver:'electronic',components:[{id:'v',type:'pos',x:220,y:140,voltage:5,tag:'V'},{id:'g',type:'earth',x:220,y:260,tag:'G'},{id:'gate',type:'logicInput',x:120,y:200,tag:'IN',logicHigh:0,logicLow:-5,initialClosed:true},{id:'q',type,x:200,y:200,tag:'Q'}]};
 const e=new ElectronicSession(validate(p));assert.ok(tick(e,{gate:true}).dynamic.q.mainCurrent>.001);assert.ok(Math.abs(tick(e,{gate:false}).dynamic.q.mainCurrent)<1e-6)
});
test('High frequency source uses at least 80 steps per cycle',()=>{
 const p={...empty('iec'),solver:'electronic',components:[{id:'v',type:'battery',x:100,y:100,tag:'V',elAmplitude:5,elFrequency:10000,elWave:'sine'}]};near(electronicRecommendedStep(p),1/800000,1e-10);validate(p);assert.throws(()=>validate({...p,components:[{...p.components[0],elFrequency:20001}]}))
});
