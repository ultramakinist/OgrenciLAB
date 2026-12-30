import assert from 'node:assert/strict';
import {catalog} from '../src/catalog.mjs';
import {demo,empty,ports,solve,validate} from '../src/engine.mjs';
import {variantGroups,variantGroup,componentTools,componentVariantChange,lampTypes,lampColorOf} from '../src/component-config.mjs';
import {renderSymbol} from '../src/symbols.mjs';
let n=0;function test(name,f){f();console.log('PASS '+name);n++}
test('Every non-sensor variant is visible once via a standalone or shared tool',()=>{
 const tools=componentTools(),covered=new Set();
 for(const tool of tools){
  const group=variantGroup(tool.type),types=group?group.choices.map(x=>x[0]):lampTypes.includes(tool.type)?lampTypes:[tool.type];
  for(const type of types){assert.ok(!covered.has(type),type);covered.add(type)}
 }
 assert.equal(covered.size,Object.values(catalog).filter(d=>d.category!=='sensor').length);
 assert.equal(tools.filter(d=>d.type==='lamp'||d.type==='lampGreen'||d.type==='lampRed').length,1);
 assert.equal(variantGroups.length,31);
});
test('All grouping options resolve to real catalog models and maintain category',()=>{
 for(const g of variantGroups)for(const [type] of g.choices){assert.ok(catalog[type]);assert.equal(catalog[type].category,catalog[g.type].category);assert.equal(variantGroup(type).id,g.id)}
});
test('NO to NC button edit preserves attached wires and device identity',()=>{
 const p=empty(),c={id:'b',type:'no',tag:'S12',x:200,y:200,rot:1};p.components=[c];p.wires=[{id:'w',a:[200,160],b:[100,160]}];
 const result=componentVariantChange(p,c,'nc');assert.deepEqual(result,{ok:true,changes:{type:'nc'}});assert.deepEqual(ports({...c,...result.changes}),ports(c));
 assert.equal(solve(p).closed.b,false);assert.equal(solve({...p,components:[{...c,...result.changes}]}).closed.b,true);
 assert.equal(componentVariantChange(p,c,'comboButton').reason,'variantDisconnect');
});
test('Unwired pole count changes produce correct new terminals, reject collision',()=>{
 const p=empty(),c={id:'q',type:'breaker',x:200,y:200,rot:1,tag:'Q1'};p.components=[c];
 const r=componentVariantChange(p,c,'breaker3');assert.equal(r.ok,true);assert.equal(ports({...c,...r.changes}).length,6);
 p.wires=[{id:'w',a:[180,160],b:[100,160]}];assert.equal(componentVariantChange(p,c,'breaker3').reason,'variantCollision');
});
test('TON/TOF mode edit preserves delay, tag and terminal positions',()=>{
 const p=empty(),c={id:'k',type:'timerOn',tag:'KT4',x:200,y:200,delay:.5,rot:1};p.components=[c];
 const r=componentVariantChange(p,c,'timerOff');const next={...c,...r.changes};assert.equal(next.delay,.5);assert.equal(next.tag,'KT4');assert.deepEqual(ports(c),ports(next));
});
test('Custom lamp color round-trips, changes the lit symbol only and leaves solving unchanged',()=>{
 const p=demo('iec'),c=p.components.find(x=>x.id==='lamp'),old=solve(p,{start:true});c.lampColor='#83c8f8';
 assert.equal(lampColorOf(c),'#83c8f8');assert.deepEqual(solve(p,{start:true}),old);validate(p);
 assert.match(renderSymbol(c,'iec',old,true),/#83c8f8/);assert.doesNotMatch(renderSymbol(c,'iec',{},false),/#83c8f8/);
 assert.equal(lampColorOf({type:'lampGreen'}),'#86d9a3');assert.equal(lampColorOf({type:'lampRed'}),'#ff9c9a');
 c.lampColor='url(bad)';assert.throws(()=>validate(p));
});
console.log('Component configuration tests: '+n);
