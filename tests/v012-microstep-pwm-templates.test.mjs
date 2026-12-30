import test from 'node:test';
import assert from 'node:assert/strict';
import {solve,validate,empty,catalog,demo} from '../src/engine.mjs';
import {motionExample} from '../src/dc-models.mjs';
import {motionStepSize,nextPulseEdge,pulseLevel,motionDegrees,microstepModes} from '../src/motion.mjs';
import {makeTemplate,validateTemplate,instantiateTemplate,builtinRailTemplate,loadTemplates,saveTemplates,templateStorageKey} from '../src/templates.mjs';
import {validateTitleBlock} from '../src/title-block.mjs';
import {makeAssignment,validateAssignment,makeAssignmentAnswer,validateAssignmentAnswer} from '../src/assignments.mjs';
import {workspaceDefaults,workspaceNormalize} from '../src/workspace.mjs';
import {railTemplateKind} from '../src/rail-template.mjs';
const near=(x,y,eps)=>assert.ok(Math.abs(x-y)<=eps,x+' != '+y);
function runEdges(p,seconds,pressed={},initial={},time=0,faults=[]){
 let t=time,s=initial,steps=0;
 while(t<time+seconds-1e-9){
  const h=motionStepSize(p,catalog,t,time+seconds-t);
  assert.ok(h>0&&h<=.0025+1e-10);t+=h;
  s=solve(p,pressed,s.relays||{},{dt:h,now:t*1000,elapsed:t,dynamic:s.dynamic,diodes:s.diodes,timers:s.timers,tripped:s.tripped,faults});
  assert.ok(s.stable&&!s.short&&!s.limit&&!s.blocked,p.name+' '+t);
  if(++steps>100000)throw Error('Time step runaway');
 }
 return s;
}
test('PWM source contains exact 1, 1.5 and 2 ms transitions at 20 ms frame',()=>{
 const d=catalog.servoPulse;
 for(const w of [1,1.5,2]){
  const c={pulseWidthMs:w,voltage:5};
  near(nextPulseEdge(c,d,0),w/1000,1e-12);near(nextPulseEdge(c,d,w/1000),.02,1e-12);
  assert.equal(pulseLevel(c,d,w/1000-1e-6),5);assert.equal(pulseLevel(c,d,w/1000),0);assert.equal(pulseLevel(c,d,.02),5);
 }
});
test('Edge-aware solver catches narrow high-frequency STEP pulses',()=>{
 const p=motionExample('microstep');const pulse=p.components.find(c=>c.id==='pulse');pulse.frequency=250;pulse.dutyCycle=20;
 const s=runEdges(p,1,{enable:true,dir:true});assert.ok(Math.abs(s.dynamic.motor.steps-250)<=1);
 near(motionDegrees(s.dynamic.motor.target),s.dynamic.motor.steps*1.8/16,1e-7);
});
test('Full step and all subdivisions scale command; actual phase currents remain bounded',()=>{
 for(const m of microstepModes){
  const p=motionExample('stepper');p.components.find(c=>c.id==='motor').microsteps=m;
  const s=runEdges(p,.3,{enable:true,dir:true});
  near(motionDegrees(s.dynamic.motor.target),s.dynamic.motor.steps*1.8/m,1e-7);
  assert.ok(Math.abs(s.dynamic.motor.ia)<=1.2+1e-9&&Math.abs(s.dynamic.motor.ib)<=1.2+1e-9);
 }
});
test('Microstep motor follows fine command and reverses by wired DIR',()=>{
 const p=motionExample('microstep');let s=runEdges(p,1,{enable:true,dir:true});
 assert.ok(Math.abs(motionDegrees(s.dynamic.motor.angle-s.dynamic.motor.target))<2);
 const n=s.dynamic.motor.steps;s=runEdges(p,1,{enable:true},s,1);assert.ok(Math.abs(s.dynamic.motor.steps)<=2&&s.dynamic.motor.steps<n);
});
test('PWM servo decodes actual pulse, follows center and endpoints in both standards',()=>{
 for(const profile of ['iec','ansi']){
  const p=validate(motionExample('pwm',profile));let s=runEdges(p,1.5);
  assert.equal(s.dynamic.motor.pwmValid,true);near(s.dynamic.motor.pwmWidth,1.5,.0001);near(motionDegrees(s.dynamic.motor.angle),90,2);
  p.components.find(c=>c.id==='pulse').pulseWidthMs=2;s=runEdges(p,1.5,{},s,1.5);near(motionDegrees(s.dynamic.motor.angle),180,2);
  p.components.find(c=>c.id==='pulse').pulseWidthMs=1;s=runEdges(p,1.5,{},s,3);near(motionDegrees(s.dynamic.motor.angle),0,2);
 }
});
test('PWM servo loses command after signal timeout, and refuses overvoltage',()=>{
 const p=motionExample('pwm');let s=runEdges(p,.4);assert.ok(s.dynamic.motor.enabled);
 s=runEdges(p,.2,{},s,.4,[{target:'pulse',kind:'sourceOff'}]);assert.equal(s.dynamic.motor.enabled,false);assert.equal(s.dynamic.motor.pwmValid,false);
 p.components.find(c=>c.id==='supply').voltage=12;s=runEdges(p,.1);assert.equal(s.dynamic.motor.powered,false);
});
test('PWM servo requires recurring valid widths, not a DC voltage',()=>{
 const p=motionExample('pwm');p.components.find(c=>c.id==='pulse').type='battery';
 const s=runEdges(p,.4);assert.ok(!s.dynamic.motor.enabled&&!s.dynamic.motor.pwmValid);
});
test('Fault overlays and input ranges reject malformed PWM / microstep settings',()=>{
 const p=motionExample('pwm');p.components.find(c=>c.id==='pulse').pulseWidthMs=3;assert.throws(()=>validate(p));
 const q=motionExample('microstep');q.components.find(c=>c.id==='motor').microsteps=3;assert.throws(()=>validate(q));
});
test('Template snapshots all drawing components, wires, norm, parameters and title block without aliasing',()=>{
 const p=motionExample('microstep','ansi');p.titleBlock={organization:'Okul',author:'Erdem',drawingNumber:'A-01',revision:'B'};
 const t=makeTemplate(p,'Makine şablonu','rails','t1'),q=instantiateTemplate(t);
 assert.equal(q.profile,'ansi');assert.deepEqual(q.components,p.components);assert.deepEqual(q.wires,p.wires);
 assert.equal(q.titleBlock.author,'Erdem');assert.equal(q.titleBlock.revision,'B');
 q.components[0].tag='CHANGED';q.titleBlock.author='x';assert.notEqual(t.project.components[0].tag,'CHANGED');assert.equal(t.project.titleBlock.author,'Erdem');
 assert.deepEqual(validateTemplate(JSON.parse(JSON.stringify(t))),t);
});
test('Built-in rails remain independent and compatible with IEC / ANSI',()=>{
 for(const n of ['iec','ansi'])for(const k of ['control','automation','power']){
  const p=validate(builtinRailTemplate(n,k));assert.equal(p.profile,n);assert.equal(railTemplateKind(p),k);
 }
});
test('Template persistence and unavailable storage handled without false success',()=>{
 const map=new Map(),storage={getItem:k=>map.get(k),setItem:(k,v)=>map.set(k,v)},r=makeTemplate(demo(),'Start','general','x');
 assert.ok(saveTemplates(storage,[r]));assert.deepEqual(loadTemplates(storage),[r]);
 map.set(templateStorageKey,JSON.stringify([r,{bad:true},r]));assert.deepEqual(loadTemplates(storage),[r]);
 assert.equal(saveTemplates(null,[r]),false);assert.deepEqual(loadTemplates(null),[]);
 assert.throws(()=>validateTemplate({...r,project:{bad:true}}));
});
test('Title block optional for legacy projects; data validated and copied',()=>{
 assert.equal(validateTitleBlock().author,'');assert.equal(validateTitleBlock({author:'Erdem'}).author,'Erdem');
 assert.throws(()=>validate({...empty(),titleBlock:{author:123}}));assert.throws(()=>validateTitleBlock({author:'x'.repeat(161)}));
});
test('Assignment and student answer portable; student drawing and answer independent of teacher starter',()=>{
 const starter=builtinRailTemplate('ansi','control');starter.titleBlock={author:'Öğretmen',drawingNumber:'Q-1'};
 const a=makeAssignment('Q1','Start-stop','Mühürlemeli devreyi çiziniz.',starter);
 assert.deepEqual(validateAssignment(JSON.parse(JSON.stringify(a))),a);
 const student=instantiateTemplate(makeTemplate(a.starter,'copy','general','t'));
 student.components.push({id:'test',type:'lamp',x:500,y:220,tag:'H1',rot:0});
 const ans=makeAssignmentAnswer(a,'Deniz','Mühürleme kontağı',student);
 assert.equal(ans.assignmentId,'Q1');assert.equal(ans.project.components.length,a.starter.components.length+1);assert.equal(ans.project.titleBlock.drawingNumber,'Q-1');
 assert.deepEqual(validateAssignmentAnswer(JSON.parse(JSON.stringify(ans))),ans);
 assert.throws(()=>makeAssignmentAnswer(a,'','',student));assert.throws(()=>makeAssignment('Q2','x','',starter));
});
test('Toolbar migration restores new template and exam buttons without overwriting custom lists',()=>{
 const d=workspaceDefaults().toolbar,old=d.filter(k=>!['templates','railTemplates','assignment'].includes(k));
 assert.ok(d.includes('templates')&&d.includes('railTemplates')&&d.includes('assignment'));
 assert.deepEqual(workspaceNormalize({toolbar:old}).toolbar,d);
 assert.deepEqual(workspaceNormalize({toolbar:['run','stop']}).toolbar,['run','stop']);
});
