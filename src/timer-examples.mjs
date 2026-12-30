// SPDX-License-Identifier: GPL-3.0-only
// A conventional seal-in circuit, separate time relay and timed lamp contact.
// The timed output never feeds back into its own coil's holding branch.
import {ports,key} from './engine.mjs';
import {normalizeWireSegments} from './wire-topology.mjs';
export function timedStartStopExample(profile='iec',ac=false,off=false){
 const p={format:'electrical-lab',version:2,profile,name:(ac?'AC':'DC')+' · START–STOP · '+(off?'TOF':'TON'),components:[],wires:[]};
 const k=profile==='ansi'?'CR1':'K1',kt=profile==='ansi'?'TR1':'KT1',sw=profile==='ansi'?'PB':'S';
 const c=(id,type,x,y,tag,rot=1,attrs={})=>p.components.push({id,type,x,y,tag,rot,...attrs});
 const w=(...ps)=>{for(let i=1;i<ps.length;i++)if(key(ps[i-1])!==key(ps[i]))p.wires.push({id:'tsw'+(p.wires.length+1),a:ps[i-1],b:ps[i],role:'control',width:2})};
 if(ac){c('ac','ac1',80,60,'X1',0);w([80,80],[80,100]);w([100,80],[100,600]);}
 else {c('p','pos',80,80,'+24V',0);c('n','neg',100,620,'0V',0);}
 c('stop','nc',280,200,sw+'0');c('start','no',280,340,sw+'1');
 c('hold','contact',440,340,k);c('coil',ac?'acCoil':'coil',280,500,k);
 c('timer-enable','contact',640,240,k);
 c('time-relay',ac?(off?'acTimerOff':'acTimerOn'):(off?'timerOff':'timerOn'),640,500,kt,1,{delay:5});
 c('lamp-contact','timerNO',900,240,kt);
 c('lamp','lamp',900,500,profile==='ansi'?'PL1':'H1',1,{r:ac?2300:240});
 w([80,100],[280,100],[640,100],[900,100]);w([100,600],[280,600],[640,600],[900,600]);
 w([280,100],[280,160]);w([280,240],[280,260],[280,300]);w([280,380],[280,420],[280,460]);w([280,540],[280,600]);
 w([280,260],[440,260],[440,300]);w([440,380],[440,420],[280,420]);
 w([640,100],[640,200]);w([640,280],[640,460]);w([640,540],[640,600]);
 w([900,100],[900,200]);w([900,280],[900,460]);w([900,540],[900,600]);
 if(profile==='ansi'){
  const swap=p=>[p[1],p[0]];
  p.components=p.components.map(c=>({...c,x:c.y,y:c.x,rot:(5-c.rot)%4,mirrorY:!c.mirrorY}));
  p.wires=p.wires.map(w=>({...w,a:swap(w.a),b:swap(w.b)}));
 }
 p.wires=normalizeWireSegments(p.wires,p.components.flatMap(ports));return p;
}
