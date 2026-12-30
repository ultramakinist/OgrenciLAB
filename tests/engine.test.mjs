import assert from 'node:assert/strict';
import {demo,empty,solve,validate,ports} from '../src/engine.mjs';
const tests=[];
function test(name,fn){fn();tests.push(name)}
let p=demo(),s;
test('Default project schema and reviewable circuit',()=>validate(p));
test('Initially unenergized',()=>{s=solve(p);assert.equal(s.relays.K1,false);assert.equal(s.cvolts.lamp,0)});
test('START energizes coil and lamp',()=>{s=solve(p,{start:true},s.relays);assert.equal(s.relays.K1,true);assert.ok(s.cvolts.lamp>23)});
test('Release START: self-holding remains active',()=>{s=solve(p,{},s.relays);assert.equal(s.relays.K1,true);assert.ok(s.current.coil>.19)});
test('STOP opens NC and de-energizes relay',()=>{s=solve(p,{stop:true},s.relays);assert.equal(s.relays.K1,false);assert.equal(s.cvolts.lamp,0)});
test('Release STOP does not restart motor control',()=>{s=solve(p,{},s.relays);assert.equal(s.relays.K1,false)});
test('Direct source short detected before solving',()=>{let p=empty();p.components=[{id:'v',type:'pos',x:0,y:0,tag:'V'},{id:'n',type:'neg',x:0,y:80,tag:'N'}];p.wires=[{id:'w',a:[0,20],b:[0,60]}];assert.equal(solve(p).short,true)});
test('Resistive load: Ohm law within wire tolerance',()=>{let p=empty();p.components=[{id:'v',type:'pos',x:0,y:0,tag:'V'},{id:'n',type:'neg',x:160,y:40,tag:'N'},{id:'r',type:'resistor',x:80,y:20,tag:'R',r:120}];p.wires=[{id:'w1',a:[0,20],b:[40,20]},{id:'w2',a:[120,20],b:[160,20]}];const s=solve(p);assert.ok(Math.abs(s.current.r-.2)<.0001);assert.ok(s.wireCurrent.w1>0.19);assert.equal(s.short,false)});
test('Unconnected lamp remains off',()=>{let p=empty();p.components=[{id:'h',type:'lamp',x:0,y:0,tag:'H'}];assert.equal(solve(p).cvolts.h,0)});
test('Crossing lines do not implicitly connect',()=>{let p=empty();p.components=[{id:'v',type:'pos',x:20,y:-20,tag:'V'},{id:'n',type:'neg',x:0,y:40,tag:'N'}];p.wires=[{id:'vert',a:[20,0],b:[20,80]},{id:'hor',a:[0,20],b:[80,20]}];assert.equal(solve(p).short,false)});
test('Rotation transforms ports',()=>assert.deepEqual(ports({type:'coil',x:100,y:100,rot:1}),[[100,60],[100,140]]));
test('Malformed project rejected',()=>assert.throws(()=>validate({format:'x'})));
test('JSON project round trip',()=>assert.deepEqual(validate(JSON.parse(JSON.stringify(p))),p));
console.log(JSON.stringify({passed:tests.length,tests},null,2));
