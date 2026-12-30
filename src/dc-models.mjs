// SPDX-License-Identifier: GPL-3.0-only
import {motionKinds,motionStamps,pulseLevel,pulseShape,motionParameters} from './motion.mjs';
import {semiconductorParameters} from './semiconductors.mjs';
// Physical parameters have explicit units; the original 24 V controls stay compatible.
export const dcParameters={elRelayOn:{min:.000001,max:10},elRelayOff:{min:.000001,max:10},elRelayDelay:{min:0,max:10},elGain:{min:-1000000,max:1000000},elCapInitial:{min:-400,max:400},elCapESR:{min:0,max:1000000},elSourceR:{min:0,max:1000000},elSwitchRon:{min:.001,max:1e7},elSwitchRoff:{min:1,max:1e12},elSwitchThreshold:{min:-60,max:60},trSatCurrent:{min:.00001,max:10000},trCoerciveCurrent:{min:0,max:10000},trHysteresis:{min:0,max:.95},trInductance:{min:.000001,max:1e6},trRatio:{min:.001,max:1000},trCoupling:{min:0,max:.999999},trResistance:{min:.000001,max:1e6},trSecondaryResistance:{min:.000001,max:1e6},trPolarity:{min:-1,max:1},opGain:{min:1,max:1000000},opMax:{min:-30,max:60},opMin:{min:-60,max:30},logicHigh:{min:0,max:24},logicLow:{min:-24,max:24},logicThreshold:{min:-24,max:24},elCurrent:{min:-10,max:10},elBreakdown:{min:1,max:60},elFrequency:{min:0,max:20000},elPhase:{min:0,max:360},elAmplitude:{min:0,max:400},elOffset:{min:-400,max:400},elDuty:{min:0,max:100},elBeta:{min:5,max:1000},elMosK:{min:.000001,max:50},...semiconductorParameters,dcNominal:{min:6,max:60},
 ...motionParameters, acVoltage:{min:0,max:1000}, acFrequency:{min:50,max:60}, acNominal:{min:12,max:480}, voltage:{min:0,max:60}, position:{min:0,max:100}, capacitance:{min:.000001,max:1000000},
 inductance:{min:.1,max:100000}, windingResistance:{min:.01,max:100000},
 forwardVoltage:{min:.1,max:5}
};
export function modelParameter(c,d,k){return c[k]??d[k]}
export function sourceVoltages(c,d,options={}){if(pulseShape(d))return [pulseLevel(c,d,options.elapsed??(options.now??0)/1000),0];return d.voltageAdjustable?[c.voltage??d.voltage??24,...(d.sourceValues?[0]:[])]:d.sourceValues||[d.v]}
export function potentiometerParts(c,d){
 // Wiper percentage from terminal 1 towards terminal 3; finite wiper-end floor.
 const r=c.r??d.r,p=(c.position??d.position)/100,taper=c.potTaper??d.potTaper;const f=taper==='log'?(Math.pow(100,p)-1)/99:taper==='reverseLog'?1-(Math.pow(100,1-p)-1)/99:p;const first=Math.max(.02,Math.min(r-.02,r*f));
 return [first,r-first];
}
export function passiveStamps(c,d,options={}){
 const f=options.fault,kind=d.kind,active=!!options.diodeOn,dt=options.dt,history=options.history||{};
 if(motionKinds.includes(kind))return motionStamps(c,d,options);
 if(f?.kind==='open')return [];
 if(f?.kind==='short'&&d.ports.length===2)return [{a:0,b:1,r:.03,offset:0,type:'hard',pole:0}];
 const series=f?.kind==='highResistance'?f.value:0;
 const stamp=(a,b,r,offset=0,pole=0,type='load')=>({a,b,r:r+series,offset,pole,type});
 if(kind==='load')return [stamp(0,1,Math.max(1,c.r??d.r))];
 if(kind==='ammeter')return [stamp(0,1,.03,0,0,series?'load':'hard')];
 if(kind==='potentiometer'){const [r1,r2]=potentiometerParts(c,d);return [stamp(0,3,r1,0,0),stamp(3,1,r2,0,1),stamp(3,2,c.potContact??d.potContact,0,2)]}
 if(kind==='diode'){
  // PWL forward drop; reverse branch is numerically open (1 GΩ).
  return [stamp(0,1,active?d.onResistance:1e9,active?(c.forwardVoltage??d.forwardVoltage):0,0,'diode')];
 }
 if(kind==='capacitor'){
  if(dt==null)return []; // steady-state DC or unpowered, discharged resistance test
  const C=(c.capacitance??d.capacitance)*1e-6,h=Math.max(1e-7,dt);
  return [stamp(0,1,Math.max(1e-6,h/C),history.v??0,0,'dynamic')];
 }
 if(kind==='inductor'){
  const R=c.windingResistance??d.windingResistance;
  if(dt==null)return [stamp(0,1,R)];
  const L=(c.inductance??d.inductance)/1000,h=Math.max(1e-7,dt),z=L/h;
  return [stamp(0,1,R+z,-z*(history.i??0),0,'dynamic')];
 }
 return [];
}
// Small original teaching circuits, with different IEC and ANSI current paths.
export function dcExample(type,profile='iec'){
 const p={format:'electrical-lab',version:2,profile,name:({divider:'DC Voltage Divider',led:'DC LED',rc:'DC RC',rl:'DC RL'})[type]||'DC',components:[],wires:[]};
 const c=(id,type,x,y,tag,attrs={})=>p.components.push({id,type,x,y,tag,rot:['pos','neg'].includes(type)?0:1,...attrs});
 const w=(...points)=>{for(let i=0;i<points.length-1;i++)p.wires.push({id:'w'+(p.wires.length+1),a:points[i],b:points[i+1]})};
 c('supply','pos',80,40,'+24V');c('return','neg',80,520,'0V');
 if(type==='divider'){
  c('pot','potentiometer',300,240,'R1',{mirrorY:true,r:1000,position:50,potWatt:1});c('load','resistor',520,360,'R2',{r:10000});
  w([80,60],[300,60],[300,200]);w([80,500],[300,500],[520,500]);w([300,280],[300,500]);w([340,240],[520,240],[520,320]);w([520,400],[520,500]);
 }else{
  c('switch','switch',300,140,'S1');
  c('resistor','resistor',300,280,'R1',{r:type==='led'?1200:type==='rl'?100:1000});
  c('load',type==='led'?'led':type==='rl'?'inductor':'capacitor',300,420,type==='led'?'D1':type==='rl'?'L1':'C1',type==='rl'?{inductance:100000,windingResistance:1}:type==='rc'?{capacitance:1000}:{});
  w([80,60],[300,60],[300,100]);w([300,180],[300,240]);w([300,320],[300,380]);w([300,460],[300,500],[80,500]);
 }
 if(profile==='ansi'){
  const transform=([x,y])=>[y+120,600-x];
  for(const o of p.components){[o.x,o.y]=transform([o.x,o.y]);o.rot=(o.rot+3)%4}
  for(const v of p.wires){v.a=transform(v.a);v.b=transform(v.b)}
 }
 return p;
}

// Original DC motion exercises. Explicit return and signal ports: no hidden
// control link from the UI into a motor. The profiles rotate only drawing geometry.
export function motionExample(type,profile='iec'){
 const p={format:'electrical-lab',version:2,profile,name:{motor:'DC Motor',stepper:'STEP / DIR',servo:'DC Servo',microstep:'Microstep STEP / DIR',pwm:'PWM Servo'}[type],components:[],wires:[]};
 const c=(id,type,x,y,tag,attrs={})=>p.components.push({id,type,x,y,tag,rot:0,...attrs});
 const w=(...ps)=>{for(let i=1;i<ps.length;i++)p.wires.push({id:'w'+(p.wires.length+1),a:ps[i-1],b:ps[i]})};
 c('supply','pos',100,80,type==='pwm'?'+5V':'+24V',type==='pwm'?{voltage:5}:{});c('return','neg',100,500,'0V');
 if(type==='motor'){
  c('motorSwitch','switch',300,180,'S1',{rot:1});c('motor','motorDC',300,340,'M1',{rot:1});
  w([100,100],[300,100],[300,140]);w([300,220],[300,300]);w([300,380],[300,480],[100,480]);
 }else if(type==='pwm'){
  c('motor','pwmServo',500,260,'M1');c('pulse','servoPulse',780,140,'G1');
  w([100,100],[460,100],[460,220]);w([100,480],[460,480],[460,300]);
  w([740,140],[600,140],[600,260],[540,260]);w([820,140],[920,140],[920,480],[460,480]);
 }else{
  const stepper=type==='stepper'||type==='microstep';
  c('motor',stepper?'stepper':'servoDC',500,260,'M1',type==='microstep'?{microsteps:16}:{});
  w([100,100],[460,100],[460,220]);w([100,480],[460,480],[460,300]);
  c('controlSupply','pos',900,180,'+24V');c('enable','switch',760,360,'EN');
  w([900,200],[900,260],[900,360],[800,360]);w([720,360],[600,360],[600,stepper?300:280],[540,stepper?300:280]);
  if(stepper){
   c('pulse','pulseDC',780,100,'G1',type==='microstep'?{frequency:160}:{});c('dir','switch',760,260,'DIR');
   w([740,100],[600,100],[600,220],[540,220]);w([820,100],[960,100],[960,480],[460,480]);
   w([900,260],[800,260]);w([720,260],[540,260]);
  }else{
   c('analogSupply','pos',740,60,'+10V',{voltage:10});c('pot','potentiometer',780,140,'R1',{position:50});
   w([740,80],[740,140]);w([820,140],[820,480],[460,480]);w([780,180],[600,180],[600,240],[540,240]);
  }
 }
 if(profile==='ansi'){
  const transform=([x,y])=>[y+120,1000-x];
  for(const o of p.components){[o.x,o.y]=transform([o.x,o.y]);o.rot=(o.rot+3)%4}
  for(const v of p.wires){v.a=transform(v.a);v.b=transform(v.b)}
 }
 return p;
}
