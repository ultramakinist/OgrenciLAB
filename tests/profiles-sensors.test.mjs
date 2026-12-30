import assert from 'node:assert/strict';
import {catalog,sensorFamilies} from '../src/catalog.mjs';
import {demo,sensorDemo,empty,solve,validate,ports} from '../src/engine.mjs';
import {defaultRotation,defaultMirror,displayTerminals,profileTag,isPristineDemo} from '../src/profiles.mjs';
import {renderSymbol,renderTerminalLabels} from '../src/symbols.mjs';
let n=0;function test(name,f){f();console.log('PASS '+name);n++}
for(const profile of ['iec','ansi']){
 test(profile+' native sample: start, seal-in, stop and lamp',()=>{
  const p=validate(demo(profile)),tag=p.components.find(c=>c.id==='coil').tag;let s=solve(p);
  assert.equal(s.relays[tag],false);s=solve(p,{start:true},s.relays);assert.equal(s.relays[tag],true);assert.ok(s.cvolts.lamp>23);
  s=solve(p,{},s.relays);assert.equal(s.relays[tag],true);assert.ok(s.cvolts.lamp>23);
  s=solve(p,{stop:true},s.relays);assert.equal(s.relays[tag],false);assert.ok(s.cvolts.lamp<.01);assert.equal(s.short,false);
 });
}
test('Native sample geometry and reference designations differ',()=>{
 const a=demo('iec'),b=demo('ansi');
 assert.notDeepEqual(a.wires,b.wires);assert.equal(a.components.find(c=>c.id==='coil').rot,1);assert.equal(b.components.find(c=>c.id==='coil').rot,0);
 assert.equal(a.components.find(c=>c.id==='coil').tag,'K1');assert.equal(b.components.find(c=>c.id==='coil').tag,'CR1');
 assert.equal(isPristineDemo(a,demo),true);a.components[0].x+=20;assert.equal(isPristineDemo(a,demo),false);
});
test('Default 3-pole power paths: ordered left to right, vertical both conventions',()=>{
 for(const profile of ['iec','ansi']){
  const c={type:'contact3',x:100,y:100,rot:defaultRotation('contact3',profile),mirrorY:defaultMirror('contact3',profile)};
  assert.deepEqual(ports(c),[[80,60],[100,60],[120,60],[80,140],[100,140],[120,140]]);
 }
 assert.deepEqual(displayTerminals('contact3','iec'),['1','3','5','2','4','6']);
 assert.deepEqual(displayTerminals('contact3','ansi'),['L1','L2','L3','T1','T2','T3']);
});
test('Pushbuttons, coils, contacts, fuse, breaker, overload and indicators use separate geometry',()=>{
 for(const type of ['no','nc','coil','contact','contactNC','fuse','breaker','overload','lamp','resistor'])
  assert.notEqual(renderSymbol({type},'iec'),renderSymbol({type},'ansi'),type);
});
test('Both profiles produce valid symbol and upright terminal text for every new default placement',()=>{
 for(const type of Object.keys(catalog))for(const profile of ['iec','ansi']){
  const c={type,x:100,y:100,rot:defaultRotation(type,profile),mirrorY:defaultMirror(type,profile)};
  assert.ok(!/undefined|NaN/.test(renderSymbol(c,profile)+renderTerminalLabels(c,profile)),type);
 }
});
test('All sensor families have unique sensing marks and separate NO / NC types',()=>{
 for(const [key] of sensorFamilies){
   const no=catalog[key+'NO'],nc=catalog[key+'NC'];
   assert.equal(no.normal,false);assert.equal(nc.normal,true);
   assert.notEqual(renderSymbol({type:key+'NO'},'iec'),renderSymbol({type:key+'NC'},'iec'));
 }
 for(const profile of ['iec','ansi']){
   const symbols=sensorFamilies.map(([key])=>renderSymbol({type:key+'NO'},profile));
   assert.equal(new Set(symbols).size,sensorFamilies.length);
 }
});
function circuit(type,omit){
 const p=empty(),d=catalog[type];const pnp=d.output==='PNP';
 p.components=[
  {id:'v',type:'pos',x:100,y:60,tag:'+24V'},
  {id:'n',type:'neg',x:100,y:340,tag:'0V'},
  {id:'b',type,x:300,y:200,tag:'B1'},
  {id:'l',type:'lamp',x:500,y:200,tag:'H1'}];
 let j=0;const w=(...points)=>{for(let i=0;i<points.length-1;i++)p.wires.push({id:'w'+(++j),a:points[i],b:points[i+1]})};
 if(omit!=='plus')w([100,80],[260,80],[260,180]);
 if(omit!=='minus')w([100,320],[260,320],[260,220]);
 w([340,200],[460,200]);
 if(pnp)w([540,200],[540,320],[260,320],[100,320]);
 else w([540,200],[540,80],[260,80],[100,80]);
 // Collapse repeated segments and preserve reference endpoints.
 const seen=new Set();p.wires=p.wires.filter(w=>{const k=[w.a.join(','),w.b.join(',')].sort().join('/');if(seen.has(k))return false;seen.add(k);return true});
 return validate(p);
}
for(const [key] of sensorFamilies.filter(x=>x[0]!=='reed'))for(const output of ['PNP','NPN'])for(const suffix of ['NO','NC']){
 const type=key+output+suffix;
 test(type+' switches and loses output if either supply is missing',()=>{
  const p=circuit(type),off=solve(p),on=solve(p,{b:true}),normal=suffix==='NC';
  assert.equal(off.sensorPowered.b,true,type);assert.equal(on.sensorPowered.b,true,type);
  assert.equal(Math.abs(off.cvolts.l)>18,normal,type);assert.equal(Math.abs(on.cvolts.l)>18,!normal,type);
  for(const terminal of ['plus','minus']){const s=solve(circuit(type,terminal),{b:!normal});assert.equal(s.sensorPowered.b,false,type+' '+terminal);assert.ok(Math.abs(s.cvolts.l)<.01,type+' '+terminal)}
 });
}
for(const profile of ['iec','ansi'])test(profile+' sensor example: each of six switches independently operates its lamp',()=>{
 const p=validate(sensorDemo(profile));assert.equal(solve(p).short,false);
 for(let i=0;i<6;i++){const s=solve(p,{['sensor'+i]:true});for(let j=0;j<6;j++)assert.equal(Math.abs(s.cvolts['light'+j])>18,i===j);}
});
console.log('Additional tests: '+n);
