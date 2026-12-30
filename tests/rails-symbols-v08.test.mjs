import assert from 'node:assert/strict';
import {test} from 'node:test';
import {empty,ports,validate,demo,solve} from '../src/engine.mjs';
import {railTemplateKind,applyRailTemplate} from '../src/rail-template.mjs';
import {catalog} from '../src/catalog.mjs';
import {symbolReferenceRecords,symbolSources} from '../src/symbol-reference.mjs';
import {renderSymbol,renderTerminalLabels} from '../src/symbols.mjs';
import {defaultRotation,defaultMirror,displayTerminals} from '../src/profiles.mjs';
import {scopePlot} from '../src/scope.mjs';
import {drawingWireWidth} from '../src/wire-topology.mjs';
let n=0;const id=()=>String(++n);
test('Control template follows profile, keeps IDs and appearance',()=>{
 let p=applyRailTemplate(empty('iec'),'iec','control',id);p.wires[0].color='#ff7000';p.wires[0].width=5;
 assert.equal(railTemplateKind(p),'control');assert.ok(p.wires.every(w=>w.a[1]===w.b[1]));
 const a=applyRailTemplate(p,'ansi','control',id);
 assert.ok(a.wires.every(w=>w.a[0]===w.b[0]));assert.equal(a.wires[0].id,p.wires[0].id);assert.equal(a.wires[0].color,'#ff7000');assert.equal(a.wires[0].width,5);
 assert.deepEqual(a.components.flatMap(ports),[[100,80],[900,520]]);
 assert.equal(solve(a).short,false);
 assert.deepEqual(applyRailTemplate(a,'iec','control',id).wires,p.wires);
});
test('Three-phase power rails independently meet every port in both conventions',()=>{
 for(const profile of ['iec','ansi']){
  const p=validate(applyRailTemplate(empty(profile),profile,'power',id));
  assert.equal(railTemplateKind(p),'power');assert.equal(p.wires.length,5);
  assert.deepEqual(ports(p.components[0]),p.wires.map(w=>w.a));
  assert.ok(p.wires.every(w=>w.role==='power'&&drawingWireWidth(w)===3));
  assert.equal(new Set(p.wires.map(w=>w.a[1])).size,5);assert.equal(solve(p).blocked,undefined);
 }
});
test('Legacy control rail auto-detection and edited project preservation',()=>{
 const p=applyRailTemplate(empty(),'iec','control',id);
 p.wires.forEach(w=>delete w.role);
 assert.equal(railTemplateKind(p),'control');
 p.components.push({id:id(),type:'lamp',tag:'H1',x:300,y:300,rot:1});assert.equal(railTemplateKind(p),null);assert.equal(applyRailTemplate(p,'ansi','control',id),null);
});
test('Wire roles are valid metadata and change no electrical result',()=>{
 const a=demo(),b=JSON.parse(JSON.stringify(a));b.wires.forEach(w=>w.role='power');
 assert.deepEqual(solve(validate(b),{start:true}),solve(a,{start:true}));b.wires[0].role='bad';assert.throws(()=>validate(b));
});
test('Every one of 430 variants has independent reference status and source record',()=>{
 const r=symbolReferenceRecords();assert.equal(r.length,430);assert.equal(new Set(r.map(s=>s.type+':'+s.profile)).size,430);
 for(const x of r){assert.ok(['compared','adapted','draft'].includes(x.status));assert.ok(x.tr&&x.en);for(const k of x.sources)assert.ok(symbolSources[k]);}
});
test('Both profiles, all rotational and mirrored orientations without invalid SVG',()=>{
 for(const type in catalog)for(const profile of ['iec','ansi'])for(const rot of [0,1,2,3])for(const mirrorY of [false,true]){
  const c={type,rot,mirrorY};const svg=renderSymbol(c,profile)+renderTerminalLabels(c,profile);assert.ok(!/NaN|undefined|Infinity/.test(svg),type);
 }
});
test('All 3-pole protection and power devices draw each of their actual terminal leads',()=>{
 for(const type of ['motorProt','rcd','contact3','breaker3','fuse3','overload'])for(const profile of ['iec','ansi']){
  const d=catalog[type],c={type,rot:defaultRotation(type,profile),mirrorY:defaultMirror(type,profile)},s=renderSymbol(c,profile);
  for(const [x,y] of d.ports)assert.ok(new RegExp('(?:M|L)'+x+' '+y+'(?:[L" ])').test(s),type+' '+profile+' '+x+','+y);
  assert.equal(displayTerminals(type,profile).length,d.ports.length);
 }
});
test('Rectifier four diode symbols and separate no generic fallback',()=>{
 for(const prof of ['iec','ansi'])assert.equal((renderSymbol({type:'rectifier'},prof).match(/M-6 -6L6 0 -6 6Z/g)||[]).length,4);
});
test('Scope two traces remain blue and orange at resized plot height',()=>{
 const svg=scopePlot([{t:0,v:24,i:.1},{t:100,v:0,i:.0}],5,280);
 assert.match(svg,/viewBox="0 0 760 280"/);assert.match(svg,/data-signal="v"[^>]*#2585d0/);assert.match(svg,/data-signal="i"[^>]*#d58b26/);
});
