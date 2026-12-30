import test from 'node:test';
import assert from 'node:assert/strict';
import {webcrypto} from 'node:crypto';
import {empty,solve,ports,key,demo,validate} from '../src/engine.mjs';
import {dcExample,potentiometerParts} from '../src/dc-models.mjs';
import {catalog} from '../src/catalog.mjs';
import {measurePassive} from '../src/multimeter.mjs';
import {probeVoltage,probeCurrent,probeAt} from '../src/measurements.mjs';
import {validateFaults} from '../src/faults.mjs';
import {makeLesson,validateLesson,lessonLock,checkLessonLock,appendLabMeasurement,diagnosisReport} from '../src/lesson.mjs';
import {placementPose,inlinePlacement} from '../src/placement.mjs';
import {normalizeWireSegments} from '../src/wire-topology.mjs';
const near=(a,b,tol=.01)=>assert.ok(Math.abs(a-b)<=tol,a+' != '+b);
const point=p=>({point:p});
const comp=(id,type,x,y,attrs={})=>({id,type,x,y,tag:id,...attrs});
const wire=(id,a,b)=>({id,a,b});
function two(type,r=100,voltage=24,reverse=false){
 const p=empty('ansi');p.components=[comp('s','battery',0,-80,{voltage}),comp('r','resistor',-40,0,{r}),comp('d',type,40,80,{rot:reverse?2:0})];
 p.wires=[wire('s1',[-40,-80],[-80,-80]),wire('s2',[-80,-80],[-80,0]),wire('m1',[0,0],[0,80]),wire('end',[80,80],[80,-80]),wire('return',[80,-80],[40,-80])];return p;
}
const lone=(type,attrs={})=>({...empty(),components:[comp('c',type,100,100,attrs)]});
test('Adjustable shared-reference DC source: 5 / 12 / 24 V, load current and power',()=>{
 for(const voltage of [5,12,24]){const p=two('resistor',100,voltage);p.components[2].r=100;validate(p);let s=solve(p);
 assert.ok(s.stable&&!s.short);near(s.current.r,voltage/200.1,.0002);near(s.power.r,s.current.r**2*100,.0001)}
 assert.throws(()=>validate(two('resistor',100,61)));
});
test('Potentiometer is 3 terminal with conserved resistance, divider and load in both profiles',()=>{
 for(const profile of ['iec','ansi']){
  const p=dcExample('divider',profile),s=solve(p),pot=p.components.find(c=>c.id==='pot'),ps=ports(pot);
  assert.equal(ps.length,3);assert.ok(s.stable&&!s.short);const w=s.voltage[key(ps[2])];assert.ok(w>11.5&&w<12);
  pot.position=0;const hi=solve(p).voltage[key(ps[2])];assert.ok(hi>23.9);
  pot.position=100;assert.ok(solve(p).voltage[key(ps[2])]<.01);
 }
 const [a,b]=potentiometerParts({r:1000,position:0},catalog.potentiometer);near(a+b,1000,1e-9);assert.ok(a>0&&b>0);
});
test('LED forward / reverse, nominal current, voltage and overcurrent warning',()=>{
 let p=two('led',1200,24),s=solve(p);assert.ok(s.stable&&!s.short);near(s.current.d,22/1202.1,.0001);assert.ok(s.diodes.d);near(s.cvolts.d,2.0366,.005);
 p=two('led',1200,24,true);s=solve(p);assert.ok(!s.diodes.d&&Math.abs(s.current.d)<1e-6);
 p=two('led',100,24);s=solve(p);assert.ok(s.warnings.some(w=>w.id==='d'&&w.kind==='ledOvercurrent'));
});
test('RC transient follows backward-Euler charging and DC steady capacitor open',()=>{
 const p=dcExample('rc','iec');let s={};
 for(let n=0;n<100;n++)s=solve(p,{switch:true},{},{dt:.01,dynamic:s.dynamic,diodes:s.diodes});
 assert.ok(s.stable&&!s.short);near(s.cvolts.load,24*(1-Math.exp(-1)),.13);
 const steady=solve(p,{switch:true});near(steady.cvolts.load,24,.001);near(steady.current.load||0,0,.0001);
});
test('RL transient current rises, winding resistance retained at steady DC',()=>{
 const p=dcExample('rl','ansi');let s={};
 for(let n=0;n<100;n++)s=solve(p,{switch:true},{},{dt:.01,dynamic:s.dynamic});
 assert.ok(s.stable&&!s.short);near(s.current.load,(24/101)*(1-Math.exp(-1.01)),.003);
 near(solve(p,{switch:true}).current.load,24/101,.0004);
});
test('Relay coil with open winding has terminal voltage but cannot activate linked contacts',()=>{
 const p=demo(),faults=[{target:'coil',kind:'open'}],healthy=solve(p,{start:true}),bad=solve(p,{start:true},{},{faults});
 assert.equal(healthy.relays.K1,true);assert.equal(bad.relays.K1,false);assert.equal(bad.closed.hold,false);assert.ok(bad.cvolts.coil>23);assert.equal(bad.current.coil||0,0);assert.equal(bad.cvolts.lamp,0);
 assert.equal(measurePassive(p,...ports(p.components.find(c=>c.id==='coil')).map(point),'resistance',{faults}).status,'open');
});
test('Wire break overlay keeps schematic, zero current, endpoint probe detects potential difference',()=>{
 const p={...empty(),components:[comp('s','pos',0,0),comp('r','resistor',80,20),comp('n','neg',160,40)],wires:[wire('bad',[0,20],[40,20]),wire('ret',[120,20],[160,20])]},before=JSON.stringify(p);
 const faults=[{target:'bad',kind:'open'}],s=solve(p,{}, {},{faults});assert.equal(JSON.stringify(p),before);assert.equal(probeCurrent(p,s,'bad'),0);near(probeVoltage(p,s,point([0,20]),point([40,20])),24,.001);
 assert.equal(measurePassive(p,point([0,20]),point([40,20]),'continuity',{faults}).status,'open');
 assert.equal(measurePassive(p,{point:[10,20],wireId:'bad'},point([0,20]),'continuity',{faults}).beep,true);
 assert.equal(measurePassive(p,{point:[10,20],wireId:'bad'},{point:[30,20],wireId:'bad'},'resistance',{faults}).status,'open');
});
test('Stuck contact and high wire resistance affect electrical solution',()=>{
 const p=demo(),normal=solve(p,{start:true}),open=solve(p,{start:true},{},{faults:[{target:'start',kind:'stuckOpen'}]});
 assert.ok(normal.relays.K1);assert.ok(!open.relays.K1);
 const stuck=solve(p,{}, {},{faults:[{target:'start',kind:'stuckClosed'}]});assert.ok(stuck.relays.K1);
 const high=solve(p,{start:true},{},{faults:[{target:'supply-0',kind:'highResistance',value:1000}]});assert.ok(!high.relays.K1);
});
test('Shorted load clears ideal fuse, unfused short trips source conflict detector',()=>{
 const p=empty();p.components=[comp('v','pos',0,0),comp('f','fuse',80,20,{rating:1}),comp('r','resistor',200,20),comp('n','neg',280,40)];p.wires=[wire('w1',[0,20],[40,20]),wire('w2',[120,20],[160,20]),wire('w3',[240,20],[280,20])];
 const faults=[{target:'r',kind:'short'}],s=solve(p,{}, {},{faults});assert.ok(s.tripped.f&&!s.short);
 const q={...p,components:p.components.filter(c=>c.id!=='f'),wires:[wire('bypass',[0,20],[160,20]),p.wires[2]]};assert.ok(solve(q,{}, {},{faults}).short);
});
test('Resistance, continuity and diode modes use the disconnected-source passive circuit',()=>{
 let p=lone('resistor',{r:470}),[a,b]=ports(p.components[0]).map(point);
 near(measurePassive(p,a,b,'resistance').value,470,1e-4);
 assert.ok(!measurePassive(p,a,b,'continuity').beep);assert.equal(measurePassive(p,a,b,'resistance',{running:true}).status,'energized');
 p=lone('resistor',{r:10});[a,b]=ports(p.components[0]).map(point);assert.ok(measurePassive(p,a,b,'continuity').beep);
 p=lone('battery');[a,b]=ports(p.components[0]).map(point);assert.equal(measurePassive(p,a,b,'resistance').status,'open');
 p=lone('diode');[a,b]=ports(p.components[0]).map(point);near(measurePassive(p,a,b,'diode').value,.7026,.005);assert.equal(measurePassive(p,b,a,'diode').status,'open');
 p=lone('led');[a,b]=ports(p.components[0]).map(point);near(measurePassive(p,a,b,'diode').value,2.0026,.005);
 p=lone('potentiometer',{r:1000,position:30});const ps=ports(p.components[0]).map(point);near(measurePassive(p,ps[0],ps[2]).value,300.1,.001);near(measurePassive(p,ps[2],ps[1]).value,700.1,.001);
});
test('Different wire IDs at a crossing measure separately; interior contact interpolates resistance',()=>{
 const p={...empty(),wires:[wire('h',[0,20],[80,20]),wire('v',[40,0],[40,80])]};
 assert.equal(measurePassive(p,{point:[40,20],wireId:'h'},{point:[40,20],wireId:'v'}).status,'open');
 near(measurePassive(p,{point:[20,20],wireId:'h'},{point:[60,20],wireId:'h'}).value,.01,1e-6);
});
test('Fault lesson strict validation, passcode, report excludes fault answers',async()=>{
 const p=demo(),faults=[{target:'coil',kind:'open'}],lock=await lessonLock('1234',webcrypto);
 assert.ok(await checkLessonLock(lock,'1234',webcrypto));assert.equal(await checkLessonLock(lock,'bad!',webcrypto),false);
 const lesson=makeLesson(p,faults,'Exercise','Find the problem',lock);assert.deepEqual(validateLesson(JSON.parse(JSON.stringify(lesson))),lesson);
 assert.throws(()=>validateFaults(p,[{target:'x',kind:'open'}]));assert.throws(()=>validateFaults(p,[...faults,...faults]));assert.throws(()=>validateFaults(p,[{target:'coil',kind:'highResistance',value:-3}]));
 let log=appendLabMeasurement([],{type:'V',value:24,pointA:point([0,0]),pointB:point([100,0]),seconds:2});
 const report=diagnosisReport('Exercise','Student','Open winding',log);assert.ok(!Object.hasOwn(report,'faults'));assert.equal(report.measurements[0].value,24);
});
test('Inline placement removes bypass on horizontal AND vertical wire; preserves width/color',()=>{
 for(const axis of [0,1]){
  const a=axis===0?[0,100]:[100,0],b=axis===0?[200,100]:[100,200],p={...empty('iec'),wires:[{...wire('w',a,b),color:'#ff0000',width:3,role:'control'}]};
  const pose=placementPose(p,'no',[100,100],{});assert.equal(pose.rot%2,axis);
  const c=comp('s','no',100,100,pose),res=inlinePlacement(p,c,()=> 'second');
  assert.equal(res.kind,'series');assert.equal(res.wires.length,2);assert.ok(res.wires.every(w=>w.color==='#ff0000'&&w.width===3&&w.role==='control'));assert.ok(res.wires.some(w=>key(w.a)===key(ports(c)[1])||key(w.b)===key(ports(c)[1])));
  const q={...p,components:[c],wires:res.wires},lead=(point)=>({point});assert.equal(measurePassive(q,lead(a),lead(b),'continuity').status,'open');assert.ok(measurePassive(q,lead(a),lead(b),'continuity',{pressed:{s:true}}).beep);
 }
});
test('Inline insertion refuses branch in cut, voltmeter never cuts, manual placement orientation retained',()=>{
 const p={...empty('iec'),wires:[wire('h',[0,100],[200,100]),wire('b',[100,100],[100,180])]};
 const c=comp('s','nc',100,100,{rot:0});assert.equal(inlinePlacement(p,c).kind,'blocked');
 assert.equal(inlinePlacement(p,comp('m','voltmeter',100,100)).kind,'plain');
 assert.equal(placementPose(p,'no',[100,100],{rot:1,manual:true}).rot,1);
});
