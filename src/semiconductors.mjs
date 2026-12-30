// SPDX-License-Identifier: GPL-3.0-only
// Educational piecewise-linear DC switches, not SPICE transistor models.
// Terminals: 0 control, 1 collector/drain/anode/MT2, 2 emitter/source/cathode/MT1.
export const semiconductorParameters={semThreshold:{min:.1,max:15},semGateCurrent:{min:.0001,max:.2},semOnResistance:{min:.05,max:100},semHolding:{min:.0001,max:1}};
const semKey=(c,k)=>'@semi:'+c.id+':'+k;
const semFlag=(flags,c,k)=>!!flags?.[semKey(c,k)];
const GATE_R=20,GATE_V=.65,OFF_R=1e9;
export function semiconductorStamps(c,d,flags={},fault=null){
 if(fault?.kind==='open')return [];
 const kind=d.semKind,pol=d.semPolarity||1,mos=kind==='mos',triac=kind==='triac',bjt=kind==='bjt';
 const main=semFlag(flags,c,'main'),gate=semFlag(flags,c,'gate'),body=semFlag(flags,c,'body'),negative=semFlag(flags,c,'negative');
 const series=fault?.kind==='highResistance'?fault.value:0;
 const stamp=(a,b,r,offset,pole)=>({a,b,r:r+series,offset,pole,type:'semiconductor'});
 if(fault?.kind==='short')return [stamp(1,2,.05,0,0)];
 const gatePol=triac?(negative?-1:1):pol;
 const out=[stamp(1,2,main?(c.semOnResistance??d.semOnResistance):OFF_R,main&&!mos&&!triac?(bjt?.18:1)*pol:0,0),
 stamp(0,2,mos?OFF_R:gate?GATE_R:OFF_R,mos?0:gate?gatePol*GATE_V:0,1)];
 if(mos)out.push(stamp(pol===1?2:1,pol===1?1:2,body?.8:OFF_R,body?.7:0,2));
 return out;
}
export function semiconductorAdvance(c,d,flags,v,currents,referenced,fault){
 const {semKind:kind}=d,pol=d.semPolarity||1,mos=kind==='mos',triac=kind==='triac',bjt=kind==='bjt';
 const {0:g,1:p,2:n}=v,vg=g-n,vm=p-n,gateRef=referenced[0]&&referenced[2],mainRef=referenced[1]&&referenced[2];
 const prevMain=semFlag(flags,c,'main'),prevGate=semFlag(flags,c,'gate'),prevBody=semFlag(flags,c,'body'),i=currents?.[0]||0,ig=currents?.[1]||0,ib=currents?.[2]||0;
 const negative=triac&&vg<0,gateDiff=triac?Math.abs(vg):pol*vg;
 const gate=!mos&&gateRef&&(prevGate?gateDiff>=GATE_V-1e-7:gateDiff>GATE_V+1e-7);
 const gateTriggered=gate&&(triac?Math.abs(ig):pol*ig)>=(c.semGateCurrent??d.semGateCurrent);
 const forward=pol*vm>(bjt?.15:.9);
 let main=false;
 if(mos) main=gateRef&&pol*vg>=(c.semThreshold??d.semThreshold);
 else if(bjt)main=mainRef&&gateTriggered&&forward;
 else if(triac)main=mainRef&&((gateTriggered&&(prevMain||Math.abs(vm)>.001))||(prevMain&&Math.abs(i)>=(c.semHolding??d.semHolding)));
 else main=mainRef&&forward&&(gateTriggered||prevMain&&i>=(c.semHolding??d.semHolding));
 // If a gate stays active, SCR/TRIAC may remain on below holding current;
 // once released, main current below holding unlatches it.
 const bodyDiff=-pol*vm,body=mos&&mainRef&&(prevBody?bodyDiff>=.7-1e-7:bodyDiff>.7+1e-7);
 const valid=fault?.kind!=='open'&&fault?.kind!=='short',next={};
 for(const [bit,val] of Object.entries({main,gate,body,negative:gate&&negative}))next[semKey(c,bit)]=valid&&!!val;
 const mainI=i+(mos?-pol*ib:0);
 return {next,data:{on:valid&&main,body:valid&&body,gateVoltage:vg,gateCurrent:ig,mainVoltage:vm,mainCurrent:mainI,latched:valid&&main&&!mos&&!bjt,triggered:gateTriggered}};
}
// Four original, explicitly wired DC teaching circuits. Gate supply is 5 V.
export function semiconductorExample(k,profile='iec'){
 const type={bjt:'bjtNPN',mosfet:'mosN',scr:'scr',triac:'triac'}[k];
 if(!type)throw Error('Unknown semiconductor experiment');
 const p={format:'electrical-lab',version:2,profile,name:'DC · '+({bjt:'NPN',mosfet:'N-MOSFET',scr:'SCR',triac:'TRIAC'}[k]),components:[],wires:[]};
 const c=(id,type,x,y,tag,attrs={})=>p.components.push({id,type,x,y,tag,rot:0,...attrs});
 const w=(...ps)=>{for(let i=1;i<ps.length;i++)p.wires.push({id:'e'+(p.wires.length+1),a:ps[i-1],b:ps[i]})};
 c('supply','pos',100,40,'+24V');c('return','neg',100,520,'0V');
 c('gateSupply','pos',80,120,'+5V',{voltage:5});
 c('mainSwitch','nc',680,100,'S0',{rot:1});c('lamp','lamp',680,220,'H1',{rot:1,r:240});
 c('gate','switch',220,140,'S1');c('gateR','resistor',340,140,'R1',{r:k==='bjt'?1000:k==='mosfet'?100:470});
 c('sem',''+type,660,360,'Q1');c('pull','resistor',520,440,'R2',{rot:1,r:100000});
 w([100,60],[680,60]);w([680,140],[680,180]);w([680,260],[680,320]);w([680,400],[680,500],[520,500],[100,500]);
 w([80,140],[180,140]);w([260,140],[300,140]);w([380,140],[520,140],[520,360],[620,360]);w([520,360],[520,400]);w([520,480],[520,500]);
 if(profile==='ansi'){const turn=([x,y])=>[y+120,800-x];for(const o of p.components){[o.x,o.y]=turn([o.x,o.y]);o.rot=(o.rot+3)%4}for(const v of p.wires){v.a=turn(v.a);v.b=turn(v.b)}}
 return p;
}
