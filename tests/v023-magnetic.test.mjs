// SPDX-License-Identifier: GPL-3.0-only
import test from 'node:test';
import assert from 'node:assert/strict';
import {magneticModel,magneticLaw,magneticInitial,magneticCompanion,magneticPlot} from '../src/magnetic.mjs';
import {catalog} from '../src/catalog.mjs';
import {ElectronicSession} from '../src/electronic-engine.mjs';
import {magneticExample} from '../src/v022-examples.mjs';
import {validate,empty,ports,key} from '../src/engine.mjs';
import {parseCircuitJsLegacy} from '../src/circuitjs-import.mjs';
const near=(a,b,t)=>assert.ok(Math.abs(a-b)<t,a+' vs '+b);
test('Magnetic incremental inductance decreases at high drive and remains positive',()=>{
 const w=magneticModel({trHysteresis:0},catalog.transformerSat,[[0,1],[2,3]]),lo=magneticLaw(w,0),hi=magneticLaw(w,w.is*8);
 assert.ok(lo.slope>hi.slope*20);assert.ok(hi.slope>0);assert.ok(hi.saturation>.99)
});
test('Play hysteresis exhibits remanent flux, positive loop energy and distinct ascending/descending branches',()=>{
 const w=magneticModel({},catalog.transformerSat,[[0,1],[2,3]]);let h=0,last,energy=0,up,down;
 for(const m of [...Array.from({length:201},(_,i)=>-w.is*3+i*w.is*6/200),...Array.from({length:200},(_,i)=>w.is*3-(i+1)*w.is*6/200)]){const r=magneticLaw(w,m,h);if(last)energy+=(m+last.magnetizing)/2*(r.lambda-last.lambda);if(Math.abs(m)<1e-10){if(up===undefined)up=r.lambda;else down=r.lambda}last=r;h=r.play}
 assert.ok(up<0&&down>0);assert.ok(energy>0,energy)
});
test('Implicit companion satisfies winding voltage law and does not alter previous hysteresis state',()=>{
 const w=magneticModel({},catalog.transformerSat,[[0,1],[2,3]]),h=.0001,old=magneticInitial(w),saved=JSON.stringify(old),v=[45,-2],m=magneticCompanion(w,h,old,v);assert.equal(JSON.stringify(old),saved);
 for(let i=0;i<2;i++)near(w.R[i]*m.current[i]+(m.flux[i]-old.flux[i])/h,v[i],.001);
 assert.ok(m.Y[0][0]>0);near(m.Y[0][1],m.Y[1][0],1e-10)
});
for(const three of [false,true])test((three?'Three-phase':'Single-phase')+' magnetic circuit completes 300 steps, hysteresis plot bounded',()=>{
 const p=validate(magneticExample('iec',three)),e=new ElectronicSession(p);let peak=0,s;
 for(let i=0;i<300;i++){s=e.step();assert.ok(s.stable&&!s.short&&!s.limit,JSON.stringify(s.warnings));peak=Math.max(peak,s.dynamic.tr.saturation)}
 assert.ok(peak>.9);assert.equal(s.dynamic.tr.cores.length,three?3:1);assert.equal(s.dynamic.tr.coreTrace.length,240);
 assert.match(magneticPlot(s.dynamic.tr.coreTrace),/<path d="M/);assert.doesNotMatch(magneticPlot(s.dynamic.tr.coreTrace),/NaN|Infinity/)
});
test('Legacy transformer actual winding pin pairing; saturation parameter preserved',()=>{
 const p=parseCircuitJsLegacy('$ 1 0.000005\nv 0 80 0 0 0 1 50 20 0\nT 100 100 180 100 0 4 1 0 0 .999 .5');
 const t=p.parts.find(p=>p.type==='transformerSat');assert.deepEqual(t.pins,[[100,100],[100,132],[180,100],[180,132]]);assert.equal(t.args.trSatCurrent,.5);assert.equal(t.args.trHysteresis,0)
});
test('Legacy logic source boolean and momentary, pull-down and small capacitance',()=>{
 const p=parseCircuitJsLegacy('$ 1 .000005\nL 0 0 16 0 0 false true\nM 40 0 56 0 4 2.5\nc 40 0 40 40 0 1e-12 0');
 assert.equal(p.parts[0].args.initialClosed,true);assert.equal(p.parts[0].args.logicMomentary,true);assert.equal(p.parts[1].args.logicPullDown,true);near(p.parts[2].args.capacitance,.000001,1e-12)
});
test('Analog switch finite on/off resistance and electrically separate control',()=>{
 const p={...empty('iec'),solver:'electronic',components:[{id:'v',type:'pos',x:160,y:180,tag:'V',voltage:5},{id:'s',type:'analogSwitch',x:200,y:200,tag:'S'},{id:'r',type:'resistor',x:240,y:240,rot:1,tag:'R',r:100},{id:'g',type:'earth',x:240,y:300,tag:'G'},{id:'ctr',type:'logicInput',x:120,y:240,tag:'C'}],wires:[{id:'w',a:[160,240],b:[200,240]}]};
 const e=new ElectronicSession(validate(p));let s=e.step({ctr:true});assert.ok(s.stable&&s.dynamic.s.on);near(s.current.s,5/120,.001);
 s=e.step({ctr:false});assert.ok(s.stable&&!s.dynamic.s.on);assert.ok(Math.abs(s.current.s)<1e-7)
});

import {variantGroup,paletteCategory,paletteSection,paletteSections} from '../src/component-config.mjs';
import {libraryTools} from '../src/sensor-config.mjs';
import {placementVariant} from '../src/placement.mjs';
import {renderSymbol} from '../src/symbols.mjs';
test('Electronics, supplies and motors are partitioned without losing any palette entries',()=>{
 for(const tool of libraryTools()){const cat=paletteCategory(tool);if(paletteSections[cat])assert.ok(paletteSections[cat].some(([k])=>k===paletteSection(tool)),tool.type)}
 assert.equal(paletteCategory({type:'logicInput',category:'supply'}),'passive');
 assert.equal(paletteSection({type:'mosN',category:'passive'}),'transistors');
 assert.equal(paletteSection({type:'timer555',category:'passive'}),'timing');
});
test('MOSFET four-model wheel cycle and distinct ghost symbol; adjacent families stay separate',()=>{
 const models=['mosN','mosP','mosNDepletion','mosPDepletion'];assert.deepEqual(variantGroup('mosN').choices.map(x=>x[0]),models);
 for(let i=0;i<models.length;i++){assert.equal(placementVariant(models[i],1),models[(i+1)%models.length]);assert.equal(placementVariant(models[i],-1),models[(i+3)%models.length])}
 assert.equal(new Set(models.map(type=>renderSymbol({type},'iec'))).size,4);
 assert.equal(placementVariant('jfetN',1),'jfetP');assert.equal(placementVariant('logicAND2',1),'logicAND3');assert.equal(placementVariant('transformer',1),'transformerSat')
});
