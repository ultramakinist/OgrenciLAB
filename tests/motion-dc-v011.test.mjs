import test from 'node:test';
import assert from 'node:assert/strict';
import {motionExample,dcExample,potentiometerParts} from '../src/dc-models.mjs';
import {empty,validate,solve,ports,key} from '../src/engine.mjs';
import {catalog} from '../src/catalog.mjs';
import {motionDegrees,motionRpm,pulseLevel} from '../src/motion.mjs';
import {measurePassive} from '../src/multimeter.mjs';
import {applyRailTemplate,railTemplateKind} from '../src/rail-template.mjs';
import {workspaceDefaults,workspaceNormalize} from '../src/workspace.mjs';
const dt=.0025;
function run(p,pressed,seconds,initial={},start=0,faults=[]){
 let s=initial;
 for(let j=0;j<Math.round(seconds/dt);j++){
  const elapsed=start+j*dt;
  s=solve(p,pressed,s.relays||{},{dt,elapsed,now:elapsed*1000,dynamic:s.dynamic,diodes:s.diodes,timers:s.timers,tripped:s.tripped,faults});
  assert.ok(s.stable&&!s.short&&!s.blocked&&!s.limit,p.name+' '+j);
  for(const m of Object.values(s.dynamic))for(const v of Object.values(m))if(typeof v==='number')assert.ok(Number.isFinite(v));
 }
 return s;
}
const getMotor=p=>p.components.find(c=>c.id==='motor');
const deg=x=>motionDegrees(x);
test('Brushed motor accelerates, develops back EMF, and draws less current at speed',()=>{
 const p=validate(motionExample('motor'));const a=run(p,{motorSwitch:true},.04),b=run(p,{motorSwitch:true},3,a,.04);
 assert.ok(a.current.motor>b.current.motor*1.5);assert.ok(motionRpm(b.dynamic.motor)>1200);
 assert.ok(b.dynamic.motor.emf>10);assert.ok(b.dynamic.motor.torque>0);
 assert.ok(b.dynamic.motor.angle>a.dynamic.motor.angle);
});
test('Brushed motor load increases current and reduces speed; open switch lets shaft coast',()=>{
 const p=motionExample('motor');let s=run(p,{motorSwitch:true},5),base=s.dynamic.motor;
 getMotor(p).loadTorque=.15; s=run(p,{motorSwitch:true},5,s,5);const loaded=s.dynamic.motor;
 assert.ok(loaded.omega<base.omega&&loaded.i>base.i);
 const free=run(p,{},.5,s,10).dynamic.motor;
 assert.ok(free.omega>0&&free.omega<loaded.omega);assert.ok(Math.abs(free.i)<1e-4);
});
test('Brushed winding can be measured de-energized; reversed terminals reverse shaft',()=>{
 const p=motionExample('motor');getMotor(p).rot=(getMotor(p).rot+2)%4;
 const s=run(p,{motorSwitch:true},2);assert.ok(s.dynamic.motor.omega<0&&s.current.motor<0);
 const m={...empty(),components:[{id:'m',type:'motorDC',x:100,y:100,tag:'M',windingResistance:6}]};
 const [a,b]=ports(m.components[0]).map(point=>({point}));const r=measurePassive(m,a,b);
 assert.equal(r.status,'ok');assert.ok(Math.abs(r.value-6)<.001);
});
test('Pulse generator obeys frequency, duty and adjustable amplitude',()=>{
 const d=catalog.pulseDC,c={frequency:10,dutyCycle:30,voltage:5};
 assert.equal(pulseLevel(c,d,0),5);assert.equal(pulseLevel(c,d,.02),5);assert.equal(pulseLevel(c,d,.04),0);assert.equal(pulseLevel(c,d,.101),5);
});
test('STEP/DIR motor: one rising edge per pulse, exact requested full steps, real tracking',()=>{
 const p=validate(motionExample('stepper'));const s=run(p,{enable:true,dir:true},2);
 assert.equal(s.dynamic.motor.steps,40);
 assert.ok(Math.abs(deg(s.dynamic.motor.target)-72)<1e-7);
 assert.ok(Math.abs(deg(s.dynamic.motor.angle-s.dynamic.motor.target))<2);
 assert.ok(s.dynamic.motor.busCurrent>0&&s.dynamic.motor.i>0);
});
test('STEP DIR reversal, disable and holding behavior with pulse source off',()=>{
 const p=motionExample('stepper');let s=run(p,{enable:true,dir:true},1);
 s=run(p,{enable:true},1,s,1);assert.equal(s.dynamic.motor.steps,0);
 const held=run(p,{enable:true},.5,s,2,[{target:'pulse',kind:'sourceOff'}]);assert.equal(held.dynamic.motor.steps,0);
 assert.ok(Math.abs(deg(held.dynamic.motor.angle))<2&&held.dynamic.motor.enabled);
 const off=run(p,{},.5,held,2.5);assert.equal(off.dynamic.motor.steps,0);assert.equal(off.dynamic.motor.enabled,false);
 assert.ok(off.dynamic.motor.i<.01);
});
test('Stepper excessive mechanical load produces physical lag and tracking warning',()=>{
 const p=motionExample('stepper');getMotor(p).loadTorque=.6;
 const s=run(p,{enable:true,dir:true},1);
 assert.equal(s.dynamic.motor.steps,20);assert.ok(Math.abs(s.dynamic.motor.angle)<.1);
 assert.ok(s.warnings.some(w=>w.kind==='motionOverload'));
});
test('Servo follows physical 0–10 V pot command, reverses and respects end stops',()=>{
 const p=validate(motionExample('servo')),pot=p.components.find(c=>c.id==='pot');
 let s=run(p,{enable:true},2);assert.ok(Math.abs(deg(s.dynamic.motor.target)-90)<1);assert.ok(Math.abs(deg(s.dynamic.motor.angle)-90)<2);
 pot.position=0;s=run(p,{enable:true},2,s,2);
 assert.ok(deg(s.dynamic.motor.angle)>177&&deg(s.dynamic.motor.angle)<=180);
 pot.position=100;s=run(p,{enable:true},2,s,4);
 assert.ok(deg(s.dynamic.motor.angle)>=0&&deg(s.dynamic.motor.angle)<3);
 assert.ok(s.dynamic.motor.busCurrent>=0);
});
test('Servo needs real enable and supply; no motion with source-off fault on initially stationary drive',()=>{
 const p=motionExample('servo');let s=run(p,{},.3);assert.equal(s.dynamic.motor.enabled,false);assert.equal(s.dynamic.motor.angle,0);
 s=run(p,{enable:true},.3,{},0,[{target:'supply',kind:'sourceOff'}]);
 assert.equal(s.dynamic.motor.powered,false);assert.equal(s.dynamic.motor.angle,0);
});
test('ANSI and IEC motion examples give equivalent electrical and motion results',()=>{
 for(const k of ['motor','stepper','servo']){
  const p=motionExample(k,'iec'),q=validate(motionExample(k,'ansi')),pressed={motorSwitch:true,enable:true,dir:true};
  const s=run(p,pressed,.25),t=run(q,pressed,.25);
  assert.deepEqual(s.dynamic.motor,t.dynamic.motor,k);
 }
});
test('Pot tapers keep total track resistance; wiper contact adds resistance and load affects output',()=>{
 const d=catalog.potentiometer,lin=potentiometerParts({position:50},d),log=potentiometerParts({position:50,potTaper:'log'},d),rev=potentiometerParts({position:50,potTaper:'reverseLog'},d);
 assert.equal(lin[0],500);assert.ok(log[0]<100&&rev[0]>900);assert.equal(log[0]+log[1],1000);
 const p=dcExample('divider');const pot=p.components.find(c=>c.id==='pot'),wiper=ports(pot)[2];
 const a=solve(p);pot.potContact=10;const b=solve(p);assert.ok(b.voltage[key(wiper)]<a.voltage[key(wiper)]);
 pot.r=100;pot.potWatt=.25;assert.ok(solve(p).warnings.some(w=>w.kind==='potOverpower'));
});
test('Automation rails follow both norms, use real 24 V / 0 V, preserve geometry of edited drawings',()=>{
 let i=0;const id=()=>String(++i);
 const p=validate(applyRailTemplate(empty(),'iec','automation',id));assert.equal(railTemplateKind(p),'automation');
 assert.ok(p.wires.every(w=>w.a[1]===w.b[1]));const s=solve(p);
 assert.equal(s.voltage[key(p.wires[0].a)],24);assert.equal(s.voltage[key(p.wires[1].a)],0);
 const q=validate(applyRailTemplate(p,'ansi','automation',id));assert.equal(railTemplateKind(q),'automation');
 assert.ok(q.wires.every(w=>w.a[0]===w.b[0]));
 assert.equal(q.wires[0].id,p.wires[0].id);
 q.components.push({id:id(),type:'lamp',x:400,y:300,tag:'H1'});assert.equal(applyRailTemplate(q,'iec','control',id),null);
});
test('Default toolbar restores rails but custom lists remain unchanged',()=>{
 assert.ok(workspaceDefaults().toolbar.includes('rails'));const old=workspaceDefaults().toolbar.filter(x=>x!=='rails');
 assert.ok(workspaceNormalize({toolbar:old}).toolbar.includes('rails'));
 assert.deepEqual(workspaceNormalize({toolbar:['run','stop']}).toolbar,['run','stop']);
});
test('DC model configuration rejects malformed taper and out of range speed/frequency',()=>{
 const p=motionExample('stepper');p.components.find(x=>x.id==='pulse').frequency=500;assert.throws(()=>validate(p));
 const q=motionExample('servo');q.components.find(x=>x.id==='pot').potTaper='unknown';assert.throws(()=>validate(q));
 getMotor(q).motorInertia=0;assert.throws(()=>validate(q));
});
