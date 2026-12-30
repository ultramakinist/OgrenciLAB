// SPDX-License-Identifier: GPL-3.0-only
import test from 'node:test';
import assert from 'node:assert/strict';
import {circuitJsLessons,circuitJsLessonProject} from '../src/circuitjs-lessons.mjs';
import {readyCircuitEntries} from '../src/electronic-examples.mjs';
import {ElectronicSession} from '../src/electronic-engine.mjs';
import {validate,ports,key} from '../src/engine.mjs';
import {placementFamilies,placementVariant} from '../src/placement.mjs';
import {viewFit,viewBox} from '../src/viewport.mjs';
import {renderSymbol} from '../src/symbols.mjs';
const lesson=id=>circuitJsLessons.find(l=>l[0]===id);
function simulate(p,n,press=true){const e=new ElectronicSession(p),held=Object.fromEntries(p.components.filter(c=>c.type==='switch').map(c=>[c.id,press]));let s,states=[];for(let i=0;i<n;i++){s=e.step(held);assert.ok(s.stable&&!s.short&&!s.limit&&!s.blocked,p.name+' / '+i+' / '+JSON.stringify(s.warnings));assert.ok(Object.values(s.current).every(Number.isFinite));states.push(s)}return states}
test('26 adapted and 41 native lessons, unique IDs',()=>{assert.equal(circuitJsLessons.length,26);assert.equal(readyCircuitEntries.length,255);assert.equal(new Set(readyCircuitEntries.map(e=>e[0])).size,255)});
for(const profile of ['iec','ansi']){
 test(profile+' all 26 adapted projects solve for 120 time steps; visible native pins and wires',()=>{for(const l of circuitJsLessons){const p=circuitJsLessonProject(l,profile);assert.equal(validate(p),p);assert.equal(p.profile,profile);for(const c of p.components)assert.ok(ports(c).every(pin=>p.wires.some(w=>key(w.a)===key(pin)||key(w.b)===key(pin))),l[0]+': '+c.id);simulate(p,120)}});
 test(profile+' Ohm law: 5 V across 100 and 1000 ohm',()=>{const p=circuitJsLessonProject(lesson('ohms'),profile);const s=simulate(p,10).at(-1);assert.ok(Math.abs(Math.abs(s.current.R1)-.05)<.0002);assert.ok(Math.abs(Math.abs(s.current.R2)-.005)<.0001)});
 test(profile+' floating sine source, bridge and filtering',()=>{const p=circuitJsLessonProject(lesson('fullrect'),profile),f=circuitJsLessonProject(lesson('fullrectf'),profile);const x=simulate(p,400).slice(-150).map(s=>s.cvolts.R1),y=simulate(f,400).slice(-150).map(s=>s.cvolts.R1);assert.ok(Math.min(...x)>-.003);assert.ok(Math.max(...x)>3);assert.ok(Math.min(...y)>2);assert.ok(Math.max(...y)-Math.min(...y)<Math.max(...x)-Math.min(...x));assert.match(renderSymbol(p.components.find(c=>c.type==='battery'),profile),/40 Hz/)});
}
test('Sine source persists with validated parameters and is isolated from industrial solver',()=>{const p=circuitJsLessonProject(lesson('capac'));assert.equal(validate(JSON.parse(JSON.stringify(p))).components.find(c=>c.type==='battery').elFrequency,40);assert.throws(()=>validate({...p,solver:'industrial'}));p.components[0].elFrequency=20001;assert.throws(()=>validate(p))});
test('Wheel variant loops within each family, does not modify unrelated components',()=>{for(const f of placementFamilies){assert.equal(placementVariant(f[0],1),f[1]);assert.equal(placementVariant(f[0],-1),f.at(-1));assert.equal(placementVariant(f.at(-1),1),f[0]);}assert.equal(placementVariant('resistor',1),'resistor');assert.equal(placementVariant('timerOn',1),'timerOff');assert.equal(placementVariant('acTimerOff',1),'timerOn')});
test('Fit respects actual portrait/wide aspect and leaves all drawing extents visible',()=>{const ps=[[100,40],[1400,800]];for(const aspect of [4/3,16/9,2.4,.8]){const v=viewFit(ps,32,aspect),[x,y,w,h]=viewBox(v,aspect);assert.ok(x<=100&&y<=40&&x+w>=1400&&y+h>=800)}});
test('Grouped buttons, lamps and sensors support wheel variants',()=>{assert.equal(placementVariant('no',-1),'comboButton');assert.equal(placementVariant('lamp',1),'lampGreen');assert.equal(placementVariant('inductiveNO',1),'capacitiveNO');assert.equal(placementVariant('limitNO',1),'limitNC');assert.equal(placementVariant('pressure',1),'tempNO');assert.equal(placementVariant('inductivePNPNC',1),'capacitivePNPNC');assert.equal(placementVariant('no',0),'no')});
