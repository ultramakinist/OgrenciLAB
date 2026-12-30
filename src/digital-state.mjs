// SPDX-License-Identifier: GPL-3.0-only
// Educational discrete state machines, clocked only on completed time steps.
export function nextDigitalState(c,d,old,v){
 const high=c.logicHigh??d.logicHigh??5,bit=i=>v[i]>high/2,op=d.seqOp;
 if(op==='555'){
  const [dis,trigger,threshold,vcc,control,out,reset,gnd]=v,vs=vcc-gnd;
  let q=!!old.q;
  if(vs<2.5||reset-gnd<.7)q=false;
  else if(trigger-gnd<(control-gnd)/2)q=true;
  else if(threshold>control)q=false;
  return {q};
 }
 if(op==='SR'){const s=bit(0),r=bit(1);return {q:r?false:s?true:!!old.q,invalid:s&&r}}
 const clk=bit(d.seqClock),rise=!!(c.seqFalling??d.seqFalling)?!clk&&!!old.clock:clk&&!old.clock;
 const reset=d.seqReset==null?false:bit(d.seqReset)!==!!(c.seqResetLow??d.seqResetLow);
 if(op==='counter'){return {clock:clk,count:reset?0:rise?((old.count||0)+1)%(2**d.seqOutputs.length):(old.count||0)}}
 if(op==='ring')return {clock:clk,count:reset?0:rise&&!bit(d.seqInhibit)?((old.count||0)+1)%d.seqOutputs.length:(old.count||0)};
 let q=!!old.q;if(reset)q=false;else if(rise){if(op==='D')q=bit(0);else if(op==='JK'){if(bit(0)&&bit(2))q=!q;else if(bit(0))q=true;else if(bit(2))q=false;}}
 return {q,clock:clk};
}
export function digitalOutputs(d,s){return d.seqOp==='counter'?d.seqOutputs.map((_,i)=>!!((s.count||0)&(1<<(d.seqOutputs.length-1-i)))):d.seqOp==='ring'?d.seqOutputs.map((_,i)=>i===(s.count||0)):[!!s.q,!s.q]}
