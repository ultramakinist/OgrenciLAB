// SPDX-License-Identifier: GPL-3.0-only
import {ports,key} from './engine.mjs';
import {normalizeWireSegments} from './wire-topology.mjs';
export function inductionExample(kind,profile='iec'){
 const p={format:'electrical-lab',version:2,profile,name:{dol:'3~ · DOL',reverse:'3~ · Forward / Reverse',starDelta:'3~ · Star / Delta',phaseProtection:'3~ · Phase / Motor Protection'}[kind],components:[],wires:[]};
 if(!p.name)throw Error('Unknown motor experiment');
 const c=(id,type,x,y,tag,attrs={})=>{const obj={id,type,x,y,tag,rot:0,...attrs};p.components.push(obj);return obj};
 let wireStyle={role:'power',width:2.5};
 const w=(...ps)=>{for(let i=1;i<ps.length;i++)if(key(ps[i-1])!==key(ps[i]))p.wires.push({id:'imw'+(p.wires.length+1),a:ps[i-1],b:ps[i],...wireStyle})};
 const tag=profile==='ansi'?['M1','M2','M3','OL1','TR1','TR2']:['KM1','KM2','KM3','F1','KT1','KT2'],[K1,K2,K3,F,T1,T2]=tag;
 const protectedMotor=kind==='phaseProtection',reverse=kind==='reverse',star=kind==='starDelta',rot={rot:1,mirrorY:true};
 c('ac','ac3',80,140,'X1',rot);
 c('breaker',protectedMotor?'motorProt':'breaker3',320,260,'Q1',{...rot,rating:protectedMotor?10:100});
 c('k1p','contact3',320,440,K1,rot);
 if(!protectedMotor)c('overload','overload',320,640,F,{...rot,rating:10});
 c('imotor',star?'motor6':'motor3',320,800,profile==='ansi'?'MTR1':'M1',{...rot,imLoad:star?5:8});
 const xs=[300,320,340];
 xs.forEach((x,i)=>{
  wireStyle={role:'power',width:2.5,color:['#85512e','#303437','#85898e'][i]};w([100,100+20*i],[x,100+20*i],[x,220]);wireStyle={role:'power',width:2.5};
  w([x,300],[x,400]);if(protectedMotor)w([x,480],[x,760]);else{w([x,480],[x,600]);w([x,680],[x,760]);}
 });
 wireStyle={role:'power',width:2.5,color:'pe'};w([100,180],[760,180],[760,800],[360,800]);wireStyle={role:'power',width:2.5};
 if(protectedMotor){
  c('phaseCheck','phaseRelay',620,300,'KPH1');
  for(let i=0;i<3;i++){const x=500+20*i,y=100+20*i,ty=280+20*i;w([i===0?300:xs[i],y],[x,y],[x,ty],[580,ty]);}
 }
 if(reverse){
  c('k2p','contact3',620,440,K2,rot);
  xs.forEach((x,i)=>{
   const r=600+i*20,y=320+i*20,out=520+i*20,swap=[1,0,2][i];
   w([x,y],[r,y],[r,400]);
   w([r,480],[r,out],[xs[swap],out]);
  });
 }
 if(star){
  c('k2p','contact3',320,960,K2,rot);c('k3p','contact3',620,960,K3,rot);
  xs.forEach((x,i)=>{
   const r=600+i*20,y=860+i*20,yret=1080+i*20,left=160+i*20,top=700+i*20;
   w([x,840],[x,920]);w([x,y],[r,y],[r,920]);
   w([x,1000],[x,1040]);
   w([r,1000],[r,yret],[left,yret],[left,top],[xs[(i+1)%3],top]);
  });
  w([300,1040],[320,1040],[340,1040]);
 }
 // Control section, drawn as horizontal ladder for ANSI, transformed into
 // vertical current paths for IEC/DIN. All contacts share physical devices by tag.
 const rows=star?5:reverse?2:1,H=rows*160+80,baseX=1000,baseY=220;
 const tr=profile==='ansi'?([x,y])=>[baseX+x,baseY+y]:([x,y])=>[baseX+y,baseY+x];
 wireStyle={role:'control',width:1.8};
 const cw=(...ps)=>w(...ps.map(tr));
 const cc=(id,type,x,y,tag,attrs={})=>c(id,type,...tr([x,y]),tag,{rot:profile==='ansi'?0:1,...attrs});
 const ctl=(id,type,x,y,t,attrs={})=>{cc(id,type,x,y,t,attrs);return [[x-40,y],[x+40,y]]};
 const stop=ctl('stop','nc',100,0,'S0'),ol=ctl('olnc','overloadNC',240,0,protectedMotor?'Q1':F);
 cw([0,0],stop[0]);cw(stop[1],ol[0]);cw(ol[1],[340,0]);
 const rung=(row,items,coil,hold=null)=>{
  const y=row*160,edges=items.map(([id,type,x,t])=>ctl(id,type,x,y,t)),last=ctl(coil[0],coil[1],1000,y,coil[2],coil[3]||{});
  cw([340,y],edges[0][0]);for(let i=1;i<edges.length;i++)cw(edges[i-1][1],edges[i][0]);cw(edges.at(-1)[1],last[0]);cw(last[1],[1120,y]);
  if(hold){const h=ctl(hold[0],'contact',440,y+60,hold[1]);cw([380,y],[380,y+60],h[0]);cw(h[1],[500,y+60],[500,y]);}
 };
 if(reverse){
  rung(1,[['startF','no',440,'S1'],['rNC','contactNC',800,K2]],['coilF','acCoil',K1,{interlockGroup:'REV'}],['holdF',K1]);
  rung(2,[['startR','no',440,'S2'],['fNC','contactNC',800,K1]],['coilR','acCoil',K2,{interlockGroup:'REV'}],['holdR',K2]);
 }else{
  rung(1,[['start','no',440,'S1'],...(protectedMotor?[['phaseOK','contact',800,'KPH1']]:[])],['coil','acCoil',K1],['hold',K1]);
  if(star){
   rung(2,[['mainT','contact',440,K1]],['timer','acTimerOn',T1,{delay:4}]);
   rung(3,[['mainD','contact',440,K1],['tNO','timerNO',620,T1]],['deadTimer','acTimerOn',T2,{delay:.2}]);
   rung(4,[['mainS','contact',440,K1],['tNC','timerNC',620,T1],['deltaNC','contactNC',800,K3]],['starCoil','acCoil',K2,{interlockGroup:'YD'}]);
   rung(5,[['mainDelta','contact',440,K1],['deadNO','timerNO',620,T2],['starNC','contactNC',800,K2]],['deltaCoil','acCoil',K3,{interlockGroup:'YD'}]);
  }
 }
 for(let i=1;i<=rows;i++){cw([340,(i-1)*160],[340,i*160]);if(i>1)cw([1120,(i-1)*160],[1120,i*160]);}
 const [lx,ly]=tr([0,0]),[nx,ny]=tr([1120,profile==='ansi'?rows*160:160]);
 // Main source L1-N supplies control. Junction with L1 is explicit.
 wireStyle={role:'control',width:1.8};w([protectedMotor?500:300,100],[lx,100],[lx,ly]);wireStyle={role:'control',width:1.8,color:'#286cbd'};
 if(profile==='ansi')w([100,160],[nx+80,160],[nx+80,ny],[nx,ny]);
 else w([100,160],[940,160],[940,ny],[nx,ny]);
 p.wires=normalizeWireSegments(p.wires,p.components.flatMap(ports));
 return p;
}
