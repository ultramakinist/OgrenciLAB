import {test} from 'node:test';
import assert from 'node:assert/strict';
import {empty,demo,ports,solve,validate} from '../src/engine.mjs';
import {groupSelection,selectionInBox,transformGroup} from '../src/group-edit.mjs';
const c=(id,type,x,y,tag,extra={})=>({id,type,x,y,tag,rot:0,...extra});
const w=(id,a,b,extra={})=>({id,a,b,...extra});
const copy=x=>JSON.parse(JSON.stringify(x));
function example(){
 const p=empty('ansi');p.components=[c('coil','coil',100,100,'CR1'),c('contact','contact',300,100,'CR1'),c('lamp','lamp',220,240,'PL1',{lampColor:'#83c8f8'})];
 p.wires=[w('a',[140,100],[200,100],{route:'r',color:'#123456',width:5}),w('b',[200,100],[260,100],{route:'r',color:'#123456',width:5}),w('branch',[200,100],[200,200])];return p;
}
test('Manual multi-selection finds between devices, excludes external dangling branches',()=>{
 const p=example(),s=groupSelection(p,['coil','contact']);
 assert.deepEqual([...s.wires].sort(),['a','b']);
 assert.equal(s.components.size,2);
});
test('Downward box encloses full components and wires only; upward includes touch',()=>{
 const p=example();p.components.push(c('edge','lamp',360,150,'PL2'));
 const down=selectionInBox(p,[40,40],[340,140]),up=selectionInBox(p,[40,140],[340,40]);
 assert.deepEqual(down.components,['coil']);assert.deepEqual(down.wires,['a','b']);
 assert.deepEqual(up.components,['coil','contact','edge']);assert.deepEqual(up.wires,['a','b','branch']);
 assert.equal(down.crossing,false);assert.equal(up.crossing,true);
});
test('Strict box selection does not infer extra external wires',()=>{
 const p=example(),s=groupSelection(p,['coil','contact'],['a'],false);assert.deepEqual([...s.wires],['a']);
});
test('Copy preserves internal cable style, isolates route and changes associated tags',()=>{
 const p=example(),before=copy(p),s=groupSelection(p,['coil','contact']),r=transformGroup(p,s,400,0,true);
 assert.ok(r.ok,r.reason);assert.deepEqual(p,before);assert.equal(r.project.components.length,5);assert.equal(r.project.wires.length,5);
 assert.ok(r.movedC.every(c=>c.tag==='CR2'));assert.equal(r.movedW.length,2);
 assert.ok(r.movedW.every(w=>w.width===5&&w.color==='#123456'&&w.route!=='r'));
 assert.equal(r.movedW[0].route,r.movedW[1].route);validate(r.project);
});
test('Copied contact alone retains link to an unselected coil',()=>{
 const p=example(),s=groupSelection(p,['contact','lamp']);const r=transformGroup(p,s,400,0,true);
 assert.ok(r.ok,r.reason);assert.equal(r.movedC.find(c=>c.type==='contact').tag,'CR1');assert.equal(r.movedC.find(c=>c.type==='lamp').lampColor,'#83c8f8');
});
test('Moving group keeps external branch connected while translating internal wires',()=>{
 const p=example(),s=groupSelection(p,['coil','contact']),r=transformGroup(p,s,0,-60,false);
 assert.ok(r.ok,r.reason);assert.equal(r.project.components.length,3);
 assert.deepEqual(r.project.wires.find(w=>w.id==='branch').a,[200,100]);
 assert.ok(r.bridges.some(w=>w.a[0]===200&&w.a[1]===100&&w.b[1]===40));
 assert.equal(r.movedW[0].a[1],40);assert.equal(r.movedC[0].tag,'CR1');validate(r.project);
});
test('Full demo copied independently: original START energizes only original relay',()=>{
 for(const profile of ['iec','ansi']){
  const p=demo(profile),s=groupSelection(p,p.components.map(c=>c.id),p.wires.map(w=>w.id),false),r=transformGroup(p,s,0,640,true);
  assert.ok(r.ok,r.reason);const original=p.components.find(c=>c.id==='coil'),duplicate=r.movedC.find(c=>c.type==='coil');assert.notEqual(duplicate.tag,original.tag);
  let state=solve(r.project,{start:true});assert.equal(state.short,false);assert.equal(state.relays[original.tag],true);assert.equal(state.relays[duplicate.tag],false);
  const clonedStart=r.movedC.find(c=>c.type==='no');
  state=solve(r.project,{[clonedStart.id]:true});assert.equal(state.relays[duplicate.tag],true);assert.equal(state.relays[original.tag],false);
 }
});
test('New accidental contact of moved or copied wire with a different net is blocked',()=>{
 const p=example();p.wires.push(w('unrelated',[140,320],[260,320]));
 const s=groupSelection(p,['coil','contact']);
 for(const duplicate of [false,true]){const r=transformGroup(p,s,0,220,duplicate);assert.equal(r.ok,false);assert.equal(r.reason,'groupCollision')}
});
test('Plain X intersection of interiors remains allowed on copy',()=>{
 const p=empty();p.wires=[w('h',[100,200],[300,200]),w('v',[200,300],[200,500])];
 const s=groupSelection(p,[],['h'],false),r=transformGroup(p,s,0,200,true);assert.ok(r.ok,r.reason);assert.equal(r.project.wires.length,3);
});
test('Moving entire group retains original circuit operation',()=>{
 const p=demo('iec'),s=groupSelection(p,p.components.map(c=>c.id),p.wires.map(w=>w.id),false),r=transformGroup(p,s,120,0,false);
 assert.ok(r.ok,r.reason);assert.equal(solve(r.project,{start:true}).relays.K1,true);
});
