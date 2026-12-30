import assert from 'node:assert/strict';
import {catalog} from '../src/catalog.mjs';
import {demo,empty,ports,solve,validate} from '../src/engine.mjs';
import {sensorKinds,opticalModes,libraryTools,readSensorConfig,sensorType,sensorChange,sensorOutputOptions} from '../src/sensor-config.mjs';
let n=0;function test(name,f){f();console.log('PASS '+name);n++}
test('Three library sensor tools replace 72 individual sensor entries',()=>{
 const entries=libraryTools();
 assert.equal(entries.length,80);assert.equal(entries.filter(e=>e.category==='sensor').length,3);
 assert.equal(Object.values(catalog).filter(d=>d.category==='sensor').length,72);
 assert.equal(entries.filter(d=>d.category==='sensor'&&d.search.includes('PNP')).length,1);
 assert.equal(entries.filter(d=>d.search.includes('Laser')).length,1);
});
test('Every stable V0.4 legacy or new sensor type round-trips via configuration',()=>{
 for(const [type,d] of Object.entries(catalog))if(d.category==='sensor'){
   const cfg=readSensorConfig(type);assert.ok(cfg,type);assert.equal(sensorType(cfg),type);
 }
});
test('Every supported kind, optical mode, output, NO/NC combination resolves',()=>{
 for(const k of sensorKinds)for(const mode of k.optical?opticalModes.map(m=>m.id):['Diffuse'])for(const output of sensorOutputOptions(k.id))for(const normal of ['NO','NC']){
  const cfg={kind:k.id,mode,output,normal},type=sensorType(cfg);assert.equal(catalog[type].category,'sensor');assert.equal(readSensorConfig(type).output,output);assert.equal(readSensorConfig(type).normal,normal);assert.equal(readSensorConfig(type).kind,k.id);
 }
});
test('Reed and mechanical/process switches cannot receive fictitious PNP/NPN outputs',()=>{
 for(const kind of ['reed','limit','pressure','temp','level','prox']){assert.deepEqual(sensorOutputOptions(kind),['ideal2']);assert.equal(readSensorConfig(sensorType({kind,output:'PNP',normal:'NC'})).output,'ideal2')}
});
test('Connected two-terminal family/contact changes preserve coordinates, IDs and every wire',()=>{
 const p=empty();const c={id:'b',type:'inductiveNO',x:200,y:200,tag:'B8',rot:1,mirrorY:true};
 p.components=[c];p.wires=[{id:'w',a:[200,160],b:[100,160]}];const before=JSON.stringify(p),old=ports(c);
 const r=sensorChange(p,c,{kind:'laser',mode:'Retro',output:'ideal2',normal:'NC'});assert.equal(r.ok,true);assert.equal(r.changes.type,'laserRetroNC');assert.equal(JSON.stringify(p),before);
 const next={...c,...r.changes};assert.deepEqual(ports(next),old);assert.equal(next.tag,'B8');assert.equal(next.id,'b');
});
test('Connected three-terminal PNP/NPN/NO/NC changes use identical logical port geometry',()=>{
 const p=empty(),c={id:'s',type:'photoBeamPNPNO',tag:'B1',x:200,y:200,rot:3,mirrorY:true};p.components=[c];const [a]=ports(c);p.wires=[{id:'w',a,b:[a[0]+100,a[1]]}];
 const r=sensorChange(p,c,{kind:'capacitive',output:'NPN',normal:'NC'});assert.equal(r.ok,true);assert.deepEqual(ports({...c,...r.changes}),ports(c));assert.equal(r.changes.type,'capacitiveNPNNC');
});
test('Connected 2 to 3 or 3 to 2 topology changes refuse without modifying design',()=>{
 for(const type of ['inductiveNO','inductivePNPNO']){
  const p=empty(),c={id:'s',type,tag:'B1',x:200,y:200,rot:0};p.components=[c];const [a]=ports(c);p.wires=[{id:'w',a,b:[a[0]-40,a[1]]}];const before=JSON.stringify(p);
  const r=sensorChange(p,c,{kind:'inductive',output:type==='inductiveNO'?'PNP':'ideal2',normal:'NO'});
  assert.deepEqual(r,{ok:false,reason:'sensorDisconnect'});assert.equal(JSON.stringify(p),before);
 }
});
test('Unwired terminal topology can change and new port collisions are rejected',()=>{
 const p=empty(),c={id:'s',type:'inductiveNO',tag:'B1',x:200,y:200,rot:1};p.components=[c];
 const cfg={kind:'inductive',output:'PNP',normal:'NC'},r=sensorChange(p,c,cfg);assert.equal(r.ok,true);assert.equal(r.changes.rot,0);assert.equal(ports({...c,...r.changes}).length,3);
 p.wires=[{id:'w',a:[160,180],b:[100,180]}];assert.deepEqual(sensorChange(p,c,cfg),{ok:false,reason:'sensorCollision'});
});
test('New process NO/NC complements change ideal contact output',()=>{
 for(const type of ['pressureNC','tempNO','levelNC']){const p=empty();p.components=[{id:'s',type,x:200,y:200,tag:'B1'}];assert.equal(solve(p).closed.s,catalog[type].normal);assert.equal(solve(p,{s:true}).closed.s,!catalog[type].normal)}
});
test('Wire color and route metadata round-trip without changing the solver',()=>{
 const p=demo('iec');const old=solve(p,{start:true});p.wires[0].color='#ab1234';p.wires[0].route='route-a';p.wires[1].color='pe';
 assert.deepEqual(validate(JSON.parse(JSON.stringify(p))),p);assert.deepEqual(solve(p,{start:true}),old);
 assert.throws(()=>validate({...p,wires:[{...p.wires[0],color:'url(bad)'}]}));
});
console.log('Sensor configuration tests: '+n);
