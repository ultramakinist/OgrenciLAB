// SPDX-License-Identifier: GPL-3.0-only
// RMS positive/negative/zero sequence induction machine equivalent circuit.
// Mechanical integration uses the torque of both rotating fields.
export const imParameters={imPoles:{min:2,max:12},imR1:{min:.01,max:1000},imR2:{min:.01,max:1000},imX1:{min:.01,max:1000},imX2:{min:.01,max:1000},imXm:{min:.01,max:10000},imInertia:{min:.001,max:100},imFriction:{min:0,max:10},imLoad:{min:0,max:1000}};
export const imDefaults={imPoles:4,imR1:2.5,imR2:2.1,imX1:5.8,imX2:5.8,imXm:150,imInertia:.12,imFriction:.015,imLoad:8,imConnection:'delta'};
const imAdd=(a,b)=>[a[0]+b[0],a[1]+b[1]],imSub=(a,b)=>[a[0]-b[0],a[1]-b[1]],imMul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]],imScale=(a,k)=>[a[0]*k,a[1]*k],imAbs=a=>Math.hypot(...a),imInv=a=>{const n=a[0]**2+a[1]**2;return [a[0]/n,-a[1]/n]},imConj=a=>[a[0],-a[1]];
const imA=[-.5,Math.sqrt(3)/2],imB=[-.5,-Math.sqrt(3)/2];
function imSeq([a,b,c]){return [imScale(imAdd(imAdd(a,b),c),1/3),imScale(imAdd(imAdd(a,imMul(imA,b)),imMul(imB,c)),1/3),imScale(imAdd(imAdd(a,imMul(imB,b)),imMul(imA,c)),1/3)]}
function imPhases([z,p,n]){return [imAdd(imAdd(z,p),n),imAdd(imAdd(z,imMul(imB,p)),imMul(imA,n)),imAdd(imAdd(z,imMul(imA,p)),imMul(imB,n))]}
export function imModel(c,f,omega=0,extraR=0){
 const d={...imDefaults,...c},ws=4*Math.PI*f/d.imPoles,s=1-omega/ws,negative=1+omega/ws,scale=f/50,z1=[d.imR1+extraR,d.imX1*scale],zm=[0,d.imXm*scale];
 const field=slip=>{const e=Math.abs(slip)<1e-6?(slip<0?-1e-6:1e-6):slip,zr=[d.imR2/e,d.imX2*scale],zp=imInv(imAdd(imInv(zm),imInv(zr))),y=imInv(imAdd(z1,zp));return {y,rotor:imMul(imMul(y,zp),imInv(zr)),slip:e}};
 const pos=field(s),neg=field(negative),ys=[imInv(z1),pos.y,neg.y];
 const currents=v=>imPhases(imSeq(v).map((a,i)=>imMul(a,ys[i])));
 const cols=Array.from({length:3},(_,j)=>currents(Array.from({length:3},(_,i)=>[i===j?1:0,0]))),Y=Array.from({length:3},(_,i)=>cols.map(col=>col[i]));
 return {Y,ws,d,currents,calculate(v){
  const seq=imSeq(v),i=currents(v),rotP=imAbs(imMul(seq[1],pos.rotor)),rotN=imAbs(imMul(seq[2],neg.rotor)),torque=3*d.imR2*(rotP**2/pos.slip-rotN**2/neg.slip)/ws;
  const pq=v.reduce((a,z,j)=>imAdd(a,imMul(z,imConj(i[j]))),[0,0]);
  return {i,pq,torque,positive:imAbs(seq[1]),negative:imAbs(seq[2]),windingVoltage:v.map(imAbs)};
 }};
}
export function imAdvance(model,voltages,old={},dt=0,connection='external',terminalCurrents=[]){
 const {d,ws}=model,a=model.calculate(voltages),omega=old.omega||0,load=d.imLoad,drive=a.torque-d.imFriction*omega;
 let acceleration=(drive-(Math.abs(omega)>1e-6?Math.sign(omega)*load:Math.sign(drive)*Math.min(load,Math.abs(drive))))/d.imInertia;
 let next=omega+acceleration*Math.min(.05,Math.max(0,dt||0));
 if(omega*next<0&&Math.abs(drive)<=load)next=0;
 const peak=Math.max(old.peakCurrent||0,...terminalCurrents),energized=Math.max(...a.windingVoltage)>1,seq=a.positive>a.negative?1:-1;
 return {omega:next,angle:((old.angle||0)+next*(dt||0))%(Math.PI*2),rpm:next*60/(2*Math.PI),syncRPM:ws*60/(2*Math.PI),slip:energized?1-seq*next/ws:null,torque:a.torque,load,shaftPower:(a.torque-d.imFriction*omega)*omega,windingCurrent:a.i.map(imAbs),windingVoltage:a.windingVoltage,terminalCurrents,peakCurrent:peak,connection,energized,sequence:seq,unbalance:energized?Math.min(a.positive,a.negative)/Math.max(1,a.positive,a.negative):0,p:a.pq[0],q:a.pq[1]};
}
