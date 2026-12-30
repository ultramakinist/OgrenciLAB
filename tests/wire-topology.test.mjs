import {test} from 'node:test';
import assert from 'node:assert/strict';
import {normalizeWireSegments,wireJunctions,wireCrossings,visibleWirePath,drawingWireWidth,dragWireSegment} from '../src/wire-topology.mjs';
import {empty,solve,validate} from '../src/engine.mjs';
import {renderSymbol} from '../src/symbols.mjs';
const h={id:'h',a:[0,40],b:[100,40],width:5.5,color:'#216ac6',route:'r'};
const v={id:'v',a:[40,0],b:[40,80]};
const t={...v,b:[40,40]};
test('T branch normalizes in either insertion order, preserving metadata',()=>{
 for(const input of [[h,t],[t,h]]){const n=normalizeWireSegments(input);assert.equal(n.length,3);assert.deepEqual(wireJunctions(n).map(x=>x.p),[[40,40]]);assert.ok(n.filter(w=>w.route==='r').every(w=>w.color===h.color&&w.width===h.width));assert.equal(new Set(n.map(w=>w.id)).size,3);assert.deepEqual(normalizeWireSegments(n),n)}
});
test('Unconnected X, no junction, vertical path gap',()=>{
 const n=normalizeWireSegments([h,v]);assert.equal(n.length,2);assert.equal(wireJunctions(n).length,0);assert.equal(wireCrossings(n).get('v').length,1);assert.equal((visibleWirePath(v,wireCrossings(n)).match(/M/g)||[]).length,2);
});
test('Explicit four-way junction splits both axes',()=>{
 const n=normalizeWireSegments([h,v],[[40,40]]);assert.equal(n.length,4);assert.equal(wireJunctions(n)[0].rays.size,4);assert.equal(wireCrossings(n).size,0);
});
test('Elbow and duplicate overlapping rays have no junction',()=>{
 assert.equal(wireJunctions(normalizeWireSegments([{id:'a',a:[0,0],b:[40,0]},{id:'b',a:[40,0],b:[40,40]}])).length,0);
 assert.equal(wireJunctions(normalizeWireSegments([h,{...h,id:'h2'}])).length,0);
});
test('Terminal on wire interior becomes a real node',()=>{
 const n=normalizeWireSegments([h],[[40,40]]);assert.equal(n.length,2);assert.deepEqual(wireJunctions(n,[[40,40]])[0].p,[40,40]);
});
test('Electrical solver connects T ends and keeps plain X separate',()=>{
 const p=empty();p.components=[{id:'v+',type:'pos',x:40,y:-20,tag:'V'},{id:'v-',type:'neg',x:0,y:60,tag:'N'}];p.wires=[h,v];assert.equal(solve(p).short,false);
 p.wires=[h,t];assert.equal(solve(p).short,true);
 p.wires=normalizeWireSegments([h,v],[[40,40]]);assert.equal(solve(p).short,true);
});
test('Drawing widths round-trip, never change current and reject out-of-range',()=>{
 const p=empty();p.components=[{id:'v',type:'pos',x:0,y:0,tag:'V'},{id:'n',type:'neg',x:160,y:40,tag:'N'},{id:'r',type:'resistor',x:80,y:20,tag:'R',r:120}];p.wires=[{id:'w1',a:[0,20],b:[40,20]},{id:'w2',a:[120,20],b:[160,20]}];
 const original=solve(p);p.wires=p.wires.map(w=>({...w,width:5.5}));assert.deepEqual(solve(p),original);assert.deepEqual(validate(JSON.parse(JSON.stringify(p))),p);
 for(const width of [0,8.5,'4',null]){p.wires[0].width=width;assert.throws(()=>validate(p))}
 assert.equal(drawingWireWidth({}),2);assert.equal(drawingWireWidth({color:'pe'}),3);
});
test('IEC timer has distinct crossed TON and filled TOF coil compartments; ANSI distinct circle',()=>{
 const on=renderSymbol({type:'timerOn',rot:1},'iec'),off=renderSymbol({type:'timerOff',rot:1},'iec');
 assert.match(on,/M-12 16L12 28/);assert.match(off,/y="16" width="24" height="12" fill="#1c252b"/);assert.doesNotMatch(off,/M-12 16L12 28/);
 for(const [type,mark] of [['timerOn','TON'],['timerOff','TOF']]){const ansi=renderSymbol({type},'ansi');assert.match(ansi,/<circle/);assert.ok(ansi.includes('>'+mark+'</text>'));}
});

test('Free cable moves in parallel, retains width color and ID',()=>{
 const n=dragWireSegment([h],'h',20);assert.deepEqual(n,[{...h,a:[0,60],b:[100,60]}]);assert.equal(dragWireSegment(n,'h',0),n);
});
test('Fixed terminals and T branch remain connected with two new legs',()=>{
 const original=normalizeWireSegments([h,t],[[0,40],[100,40]]);
 const n=dragWireSegment(original,'h',20,[[0,40],[100,40]]);
 assert.equal(n.length,5);assert.ok(n.some(w=>w.id==='h'&&w.a[1]===60&&w.b[1]===60));
 const normalized=normalizeWireSegments(n);assert.ok(wireJunctions(normalized).some(j=>j.p[0]===40&&j.p[1]===40));
 assert.ok(n.filter(w=>w.route==='r').every(w=>w.width===5.5&&w.color===h.color));
});
test('Same route simple elbow slides without adding a redundant stub',()=>{
 const a={id:'a',a:[0,0],b:[100,0],route:'r'},b={id:'b',a:[100,0],b:[100,100],route:'r'};
 const n=dragWireSegment([a,b],'a',20,[[0,0],[100,100]]);
 assert.equal(n.length,3);assert.deepEqual(n.find(w=>w.id==='b').a,[100,20]);assert.ok(n.some(w=>w.a[0]===0&&w.a[1]===0&&w.b[1]===20));
});
test('Moving a connected wire retains simulated load continuity',()=>{
 const p=empty();p.components=[{id:'v',type:'pos',x:0,y:0,tag:'V'},{id:'n',type:'neg',x:160,y:40,tag:'N'},{id:'r',type:'resistor',x:80,y:20,tag:'R',r:120}];p.wires=[{id:'w1',a:[0,20],b:[40,20]},{id:'w2',a:[120,20],b:[160,20]}];
 const terminals=[[0,20],[40,20],[120,20],[160,20]];
 p.wires=normalizeWireSegments(dragWireSegment(p.wires,'w1',40,terminals),terminals);assert.ok(solve(p).current.r>.19);assert.equal(solve(p).short,false);validate(p);
});
