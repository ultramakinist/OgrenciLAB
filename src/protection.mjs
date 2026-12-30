// SPDX-License-Identifier: GPL-3.0-only
// Original educational thermal memory and magnetic pickup. Not a manufacturer curve.
export const protParameters={protMagnetic:{min:1.1,max:40},protThermalTime:{min:1,max:10000},protPhaseTime:{min:.05,max:60},phaseNominal:{min:10,max:1000},phaseUnder:{min:40,max:99},phaseOver:{min:101,max:160},phaseImbalance:{min:1,max:50},phaseDelay:{min:0,max:60},phaseRecovery:{min:0,max:60}};
export const protCurves={B:4,C:7.5,D:15};
export const thermalProtection=d=>['breaker','overload','motorProt'].includes(d?.shape)&&d.kind==='protection';
export const protIsMotor=d=>['overload','motorProt'].includes(d?.shape);
export function protSettings(c,d){
 const motor=protIsMotor(d),magnetic=d.shape!=='overload',curve=c.protCurve??d.protCurve??'C',cls=c.protClass??d.protClass??10;
 // Motor thermal model normalized to a nominal cold trip at 7.2 In in cls seconds.
 const threshold=motor?1.15:1.2,tau=c.protThermalTime??(motor?-cls/Math.log(1-(threshold/7.2)**2):600);
 return {motor,magnetic,curve,cls,threshold,tau,mag:c.protMagnetic??(motor?13:protCurves[curve]??7.5),phaseTime:c.protPhaseTime??3,phaseSensitive:c.protPhaseSensitive??motor,rating:c.rating??d.rating??1};
}
export function protColdTime(mult,c,d){
 const s=protSettings(c,d);if(s.magnetic&&mult>=s.mag)return .001;
 const eq=(mult/s.threshold)**2;return eq<=1?Infinity:-s.tau*Math.log1p(-1/eq);
}
export function protAdvance(c,d,poles,old={},dt=0,tripped=false,ac=false){
 const s=protSettings(c,d),n=d.pairs?.length||1,amps=Array.from({length:n},(_,i)=>Math.abs(poles?.[i]||0)),ratios=amps.map(i=>i/s.rating),peak=Math.max(...ratios),min=Math.min(...ratios);
 const h=Math.max(0,Math.min(.2,dt||0)),eq=ratios.map(r=>(r/s.threshold)**2);
 const heat=eq.map((q,i)=>{const prev=Math.max(0,Math.min(1,old.heat?.[i]??old.thermal??0)),tau=q<prev?s.tau*1.5:s.tau;return Math.max(0,Math.min(1,q+(prev-q)*Math.exp(-h/tau)));});
 const phaseLost=ac&&s.phaseSensitive&&n===3&&peak>.1&&min/peak<.12;
 // Differential phase-loss response, not a direct copy of a device's bimetal geometry.
 const phaseElapsed=phaseLost?Math.min(s.phaseTime,(old.phaseElapsed||0)+h):0;
 const thermal=Math.max(...heat);
 const cause=tripped?old.cause||'thermal':s.magnetic&&peak>=s.mag?'magnetic':phaseLost&&phaseElapsed>=s.phaseTime-1e-9?'phaseLoss':thermal>=1-1e-9?'thermal':null;
 return {heat,thermal,phaseElapsed,phaseLost,amps,peak,tripCurrent:cause&&!tripped?Math.max(...amps):old.tripCurrent??null,cause,canReset:thermal<=.85,trip:!tripped&&!!cause};
}
const prAdd=(a,b)=>[a[0]+b[0],a[1]+b[1]],prSub=(a,b)=>[a[0]-b[0],a[1]-b[1]],prMul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]],prAbs=a=>Math.hypot(...a);
const prAlpha=[-.5,Math.sqrt(3)/2],prBeta=[-.5,-Math.sqrt(3)/2];
export function phaseQuality(c,d,vs){
 const [a,b,z]=vs,plus=prAbs(prAdd(prAdd(a,prMul(prAlpha,b)),prMul(prBeta,z)))/3,minus=prAbs(prAdd(prAdd(a,prMul(prBeta,b)),prMul(prAlpha,z)))/3;
 const volts=[prAbs(prSub(a,b)),prAbs(prSub(b,z)),prAbs(prSub(z,a))],min=Math.min(...volts),max=Math.max(...volts),nom=c.phaseNominal??d.phaseNominal??400,sequence=plus>=minus?'ABC':'ACB',expected=c.phaseExpected??d.phaseExpected??'ABC',imbalance=100*Math.min(plus,minus)/Math.max(1e-9,plus,minus);
 const reason=max<nom*.1?'noSupply':min<nom*(c.phaseUnder??d.phaseUnder??75)/100?'undervoltage':max>nom*(c.phaseOver??d.phaseOver??120)/100?'overvoltage':imbalance>(c.phaseImbalance??d.phaseImbalance??5)?'imbalance':expected!=='any'&&sequence!==expected?'sequence':null;
 return {volts,sequence,imbalance,reason,healthy:!reason};
}
export function phaseAdvance(c,d,vs,now,old){
 const q=phaseQuality(c,d,vs),same=old?.healthy===q.healthy,since=same&&Number.isFinite(old.since)?old.since:now,elapsed=Math.max(0,now-since)/1000;
 const delay=q.healthy?(c.phaseRecovery??d.phaseRecovery??.3):(c.phaseDelay??d.phaseDelay??.5);
 // Initial healthy voltage energizes immediately. Loss and subsequent recovery are delayed; no supply drops immediately.
 const output=q.reason==='noSupply'?false:q.healthy?(old==null||!!old.output||elapsed>=delay):!!old?.output&&elapsed<delay;
 return {...q,since,elapsed,delay,output};
}
