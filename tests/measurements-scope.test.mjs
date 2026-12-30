import {test} from 'node:test';
import assert from 'node:assert/strict';
import {empty,solve} from '../src/engine.mjs';
import {probeAt,probePotential,probeVoltage,probeCurrent} from '../src/measurements.mjs';
import {appendScopeSample,scopePlot} from '../src/scope.mjs';
import {renderSymbol,isReferenceReviewed} from '../src/symbols.mjs';
const p=empty();p.components=[{id:'v',type:'pos',x:0,y:0,tag:'V'},{id:'n',type:'neg',x:160,y:40,tag:'N'},{id:'r',type:'resistor',x:80,y:20,tag:'R',r:120},{id:'floating',type:'resistor',x:80,y:100,tag:'R2'}];
p.wires=[{id:'w1',a:[0,20],b:[40,20]},{id:'w2',a:[120,20],b:[160,20]}];
test('DC red-black signed differential and wire current match solver; no circuit edits',()=>{
 const raw=JSON.stringify(p),s=solve(p),red=probeAt(p,[0,20]),black=probeAt(p,[160,20]);
 assert.equal(probeVoltage(p,s,red,black),24);assert.equal(probeVoltage(p,s,black,red),-24);
 assert.ok(probeCurrent(p,s,'w1')>.19);assert.equal(JSON.stringify(p),raw);
});
test('Wire interior potential follows the selected line, floating/invalid points do not report zero falsely',()=>{
 const s=solve(p),half=probeAt(p,[20,20],'w1');
 assert.ok(probePotential(p,s,half)<24&&probePotential(p,s,half)>23.99);
 assert.equal(probePotential(p,s,probeAt(p,[40,100])),null);
 assert.equal(probeAt(p,[999,999]),null);assert.equal(probeCurrent(p,{...s,short:true},'w1'),null);
});
test('Scope bounded time window and capacity; both traces in one SVG',()=>{
 let samples=[];for(let n=0;n<1000;n++)samples=appendScopeSample(samples,n*100,n%2===0?24:0,.2,10);
 assert.ok(samples.length<=102);assert.ok(samples[0].t>=samples.at(-1).t-10150);
 const svg=scopePlot(samples,10);assert.match(svg,/data-signal="v"/);assert.match(svg,/data-signal="i"/);
 assert.match(svg,/#2585d0/);assert.match(svg,/#d58b26/);assert.doesNotMatch(svg,/NaN|Infinity/);
});
test('Scope does not connect gaps in unavailable measurement',()=>{
 const svg=scopePlot([{t:0,v:24,i:null},{t:100,v:null,i:null},{t:200,v:0,i:null}],5);
 assert.match(svg,/data-signal="v" d="M[^"]+M/);assert.doesNotMatch(svg,/data-signal="i"/);
});
test('Reference-reviewed core symbols show IEC NC fixed hook and ANSI NC slash; unreviewed sensors still draft',()=>{
 const no=renderSymbol({type:'contact'},'iec'),nc=renderSymbol({type:'contactNC'},'iec'),ansi=renderSymbol({type:'contactNC'},'ansi');
 assert.match(no,/M13 0L-7 12/);assert.match(nc,/M-13 0L-13 -12/);assert.match(ansi,/M-9 13L9 -13/);
 assert.ok(isReferenceReviewed('contact','iec'));assert.equal(isReferenceReviewed('laserRetroPNPNC','iec'),false);
 assert.match(renderSymbol({type:'coil',tag:'CR5'},'ansi'),/>CR5</);
});
test('Series ammeter reads modeled current; parallel voltmeter reads voltage',()=>{
 const q=empty();q.components=[
 {id:'pos',type:'pos',x:0,y:0,tag:'+'},{id:'neg',type:'neg',x:280,y:40,tag:'0'},
 {id:'a',type:'ammeter',x:60,y:20,tag:'A1'},{id:'r',type:'resistor',x:180,y:20,tag:'R1',r:120},
 {id:'v',type:'voltmeter',x:180,y:100,tag:'V1'}];
 q.wires=[{id:'w1',a:[0,20],b:[20,20]},{id:'w2',a:[100,20],b:[140,20]},{id:'w3',a:[220,20],b:[280,20]},{id:'v1',a:[140,20],b:[140,100]},{id:'v2',a:[220,100],b:[220,20]}];
 const s=solve(q);assert.equal(s.short,false);assert.ok(s.current.a>.19&&s.current.a<.21);assert.ok(s.cvolts.v>23.9&&s.cvolts.v<24);
});
