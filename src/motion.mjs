// SPDX-License-Identifier: GPL-3.0-only
// Averaged educational motor/drive models, SI internally. No manufacturer constants.
export const motionKinds=['motor','stepper','servo','pwmServo'];
export const motionParameters={
 motorInertia:{min:.00001,max:.1},motorDamping:{min:.0001,max:.2},
 motorTorqueConstant:{min:.005,max:1},loadTorque:{min:0,max:5},
 ratedCurrent:{min:.05,max:20},maxSpeed:{min:10,max:6000},
 stepAngle:{min:.9,max:15},holdingTorque:{min:.02,max:5},
 travelAngle:{min:30,max:3600},frequency:{min:.5,max:250},pulseWidthMs:{min:1,max:2},dutyCycle:{min:20,max:80},
 potContact:{min:.02,max:10},potWatt:{min:.05,max:50}
};
export const motionFields={
 motor:['windingResistance','inductance','motorTorqueConstant','motorInertia','motorDamping','loadTorque','ratedCurrent'],
 stepper:['windingResistance','inductance','ratedCurrent','stepAngle','holdingTorque','motorInertia','motorDamping','loadTorque'],
 pwmServo:['windingResistance','inductance','motorTorqueConstant','motorInertia','motorDamping','ratedCurrent','maxSpeed','travelAngle','loadTorque'],
 servo:['windingResistance','inductance','motorTorqueConstant','motorInertia','motorDamping','ratedCurrent','maxSpeed','travelAngle','loadTorque']
};
const clampMotion=(x,a,b)=>Math.max(a,Math.min(b,x)),TAU_M=2*Math.PI;
const getMotion=(c,d,k)=>c[k]??d[k];
const motionZero=()=>({angle:0,omega:0,i:0,ia:0,ib:0,target:0,steps:0,lastStep:false,busCurrent:0,powered:false,enabled:false,torque:0,emf:0,overload:false,pwmHigh:false,pwmRise:null,pwmLastRise:null,pwmLastValid:null,pwmWidth:null,pwmValid:false});
export const microstepModes=[1,2,4,8,16,32];
export const pulseShape=d=>d?.shape==='pulse'||d?.shape==='servoPulse';
export function pulseTiming(c,d){
 const f=d.shape==='servoPulse'?50:getMotion(c,d,'frequency'),duty=d.shape==='servoPulse'?f*getMotion(c,d,'pulseWidthMs')/1000:getMotion(c,d,'dutyCycle')/100;
 return {f,duty};
}
// Integer-cycle epsilon makes samples at transition boundaries deterministic.
export function pulseLevel(c,d,elapsed=0){
 const {f,duty}=pulseTiming(c,d),cycles=Math.max(0,elapsed)*f,base=Math.floor(cycles+1e-9);
 return cycles-base<duty-1e-9?getMotion(c,d,'voltage'):0;
}
export function nextPulseEdge(c,d,elapsed){
 const {f,duty}=pulseTiming(c,d),cycles=Math.max(0,elapsed)*f,base=Math.floor(cycles+1e-9);
 const edge=(cycles-base<duty-1e-9?base+duty:base+1)/f;
 return edge>elapsed+1e-10?edge:(base+1+duty)/f;
}
// Bound integration to real rising/falling edges rather than aliasing short PWM pulses.
export function motionStepSize(project,catalog,elapsed,remaining,maxStep=.0025){
 let h=Math.min(remaining,maxStep);
 for(const c of project.components){const d=catalog[c.type];if(pulseShape(d))h=Math.min(h,nextPulseEdge(c,d,elapsed)-elapsed)}
 return h;
}
export function decodeServoPWM(previous,input,elapsed,dt){
 const s=previous,high=input>=2.5;
 let rise=s.pwmRise??null,lastRise=s.pwmLastRise??null,width=s.pwmWidth??null,validAt=s.pwmLastValid??null,target=s.target??0;
 if(high&&!s.pwmHigh){lastRise=rise;rise=elapsed}
 if(!high&&s.pwmHigh&&rise!==null){
  const ms=(elapsed-rise)*1000,period=lastRise===null?null:rise-lastRise;
  // Repeated 50 Hz frames, tolerance for sampled electrical signals.
  if(ms>=.9-1e-7&&ms<=2.1+1e-7&&period!==null&&period>=.015&&period<=.025){width=ms;validAt=elapsed;}
 }
 const valid=validAt!==null&&elapsed-validAt<=.1;
 return {pwmHigh:high,pwmRise:rise,pwmLastRise:lastRise,pwmWidth:width,pwmLastValid:validAt,pwmValid:valid};
}
// Motors use the same conductance/offset graph as RC/RL. Drivers expose a
// high-impedance signal load and a lagged averaged DC bus conductance.
// For a passive test, driver input electronics are represented only by input R.
export function motionStamps(c,d,{dt,history:previous={},fault,powered=true}={}){
 const s={...motionZero(),...previous},R=getMotion(c,d,'windingResistance'),f=fault;
 if(f?.kind==='open')return [];
 if(f?.kind==='short'&&d.kind==='motor')return [{a:0,b:1,r:.03,offset:0,pole:0,type:'hard'}];
 const series=f?.kind==='highResistance'?f.value:0;
 if(d.kind==='motor'){
  if(dt==null||!powered)return [{a:0,b:1,r:R+series,offset:0,pole:0,type:'load'}];
  const h=Math.max(dt,.000001),L=getMotion(c,d,'inductance')/1000,K=getMotion(c,d,'motorTorqueConstant'),J=getMotion(c,d,'motorInertia'),B=getMotion(c,d,'motorDamping');
  const z=L/h,den=J/h+B;
  // Implicit electrical + mechanical coupling (viscous friction).
  return [{a:0,b:1,r:R+series+z+K*K/den,offset:K*(J/h*s.omega/den)-z*s.i,pole:0,type:'dynamic'}];
 }
 const busR=powered? Math.max(.05,Math.min(24000,(s.busVoltage||24)/Math.max(.001,s.busCurrent||.015))):1e6;
 const result=[{a:0,b:1,r:busR+series,offset:0,pole:0,type:'load'}];
 for(let p=2;p<d.ports.length;p++)result.push({a:p,b:1,r:100000,offset:0,pole:p-1,type:'load'});
 return result;
}
function mechanicalStep(s,torque,J,B,load,h){
 // Coulomb load always opposes movement, and cannot drive a stopped shaft.
 const momentum=J*s.omega+h*torque,threshold=h*load;
 const omega=Math.sign(momentum)*Math.max(0,Math.abs(momentum)-threshold)/(J+h*B);
 return {omega,angle:s.angle+h*omega};
}
export function evolveMotion(c,d,previous,volts,current,dt,fault,elapsed=0){
 const s={...motionZero(),...previous};
 if(dt==null||dt<=0)return s;
 const h=dt,R=getMotion(c,d,'windingResistance'),L=getMotion(c,d,'inductance')/1000,J=getMotion(c,d,'motorInertia'),B=getMotion(c,d,'motorDamping'),load=getMotion(c,d,'loadTorque'),limit=getMotion(c,d,'ratedCurrent');
 const v=(volts[0]||0)-(volts[1]||0),faulty=fault?.kind==='open'||fault?.kind==='short';
 if(d.kind==='motor'){
  const K=getMotion(c,d,'motorTorqueConstant'),i=faulty?0:(current||0),torque=K*i;
  const next=mechanicalStep(s,torque,J,B,load,h);
  return {...s,...next,i,torque,emf:K*next.omega,powered:!faulty&&Math.abs(v)>.1,enabled:!faulty,busVoltage:v,busCurrent:Math.abs(i),overload:Math.abs(i)>limit*1.05};
 }
 // Integrated drive electronics, common signal return; ENABLE high required.
 const isPWM=d.kind==='pwmServo',input=(volts[2]||0)-(volts[1]||0);
 const powered=!faulty&&(isPWM?v>=4.5&&v<=6.5:v>=6&&v<=60);
 const pwm=isPWM?decodeServoPWM(powered&&s.powered?s:motionZero(),powered?input:0,elapsed,dt):{};
 const enabled=powered&&(isPWM?pwm.pwmValid:((volts.at(-1)||0)-(volts[1]||0))>=2.5);
 const busV=Math.max(0,v);
 const phase=(old,desired,emf)=>{
  if(!enabled)return {i:old/(1+h*R/L),u:0};
  // Averaged current-regulated H bridge. Voltage and current saturation.
  const u=clampMotion(R*desired+emf+(desired-old)*L/.003,-busV,busV);
  const i=clampMotion((old+h/L*(u-emf))/(1+h*R/L),-limit,limit);
  return {i,u};
 };
 if(d.kind==='stepper'){
  const step=getMotion(c,d,'stepAngle')*Math.PI/180,ratio=Math.PI/(2*step),high=input>=2.5,dir=(volts[3]||0)-(volts[1]||0)>=2.5?1:-1;
  const steps=s.steps+(enabled&&high&&!s.lastStep?dir:0),target=steps*step/(c.microsteps??d.microsteps??1);
  const a=s.angle*ratio,b=target*ratio,K=getMotion(c,d,'holdingTorque')/limit;
  const A=phase(s.ia,limit*Math.cos(b),-K*s.omega*Math.sin(a)),D=phase(s.ib,limit*Math.sin(b),K*s.omega*Math.cos(a));
  const torque=enabled?K*(-A.i*Math.sin(a)+D.i*Math.cos(a)):0;
  const next=mechanicalStep(s,torque,J,B,load,h);
  const power=A.u*A.i+D.u*D.i;
  return {...s,...next,ia:A.i,ib:D.i,i:Math.hypot(A.i,D.i),torque,target,steps,lastStep:high,powered,enabled,busVoltage:busV,busCurrent:powered?.015+Math.max(0,power)/Math.max(6,busV):0,overload:enabled&&Math.abs(target-next.angle)>step*2,emf:K*next.omega};
 }
 const K=getMotion(c,d,'motorTorqueConstant'),travel=getMotion(c,d,'travelAngle')*Math.PI/180,maxOmega=getMotion(c,d,'maxSpeed')*TAU_M/60;
 const target=isPWM?(pwm.pwmWidth!==null?clampMotion(pwm.pwmWidth-1,0,1)*travel:s.target):clampMotion(input/10,0,1)*travel;
 const commandedOmega=clampMotion((target-s.angle)*12,-maxOmega,maxOmega);
 const desired=clampMotion((commandedOmega-s.omega)*.10/K,-limit,limit);
 const A=phase(s.i,desired,K*s.omega),torque=enabled?K*A.i:0;
 let next=mechanicalStep(s,torque,J,B,load,h);
 if(next.angle<0||next.angle>travel)next={angle:clampMotion(next.angle,0,travel),omega:0};
 return {...s,...next,...pwm,i:A.i,torque,target,powered,enabled,busVoltage:busV,busCurrent:powered?.015+Math.max(0,A.u*A.i)/Math.max(isPWM?4.5:6,busV):0,overload:enabled&&Math.abs(A.i)>=limit*.99&&Math.abs(target-next.angle)>.03,emf:K*next.omega};
}
export const motionRpm=s=>s.omega*60/TAU_M;
export const motionDegrees=x=>x*180/Math.PI;
