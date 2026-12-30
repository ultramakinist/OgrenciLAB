// SPDX-License-Identifier: GPL-3.0-only
import {catalog,pairList} from './catalog.mjs';
import {displayTerminals} from './profiles.mjs';
const htmlEscape=s=>String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const line=(x1,y1,x2,y2,extra='')=>'<path d="M'+x1+' '+y1+'L'+x2+' '+y2+'" '+extra+'/>';
const txt=(x,y,v,size=10,anchor='middle',fill='#304e66')=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" text-anchor="'+anchor+'" stroke="none" fill="'+fill+'">'+htmlEscape(v)+'</text>';
const upright=(c,x,y,value,size=10,anchor='middle',fill='#1c252b')=>'<g transform="translate('+x+' '+y+') scale(1 '+(c.mirrorY?-1:1)+') rotate('+(-(c.rot||0)*90)+')">'+txt(0,0,value,size,anchor,fill)+'</g>';
const rect=(x,y,w,h,fill='white')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+fill+'"/>';
const circle=(x,y,r,fill='white')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'"/>';
import {symbolReference} from './symbol-reference.mjs';
export function isReferenceReviewed(type,profile='iec'){return symbolReference(type,profile).status==='compared'}
const pathD=(d,extra='')=>'<path d="'+d+'" '+extra+'/>';
// All shapes are defined in local port coordinates, independent of simulation.
function diodeAt(x,y,angle=0,r=8){
 return '<g transform="translate('+x+' '+y+') rotate('+angle+')">'+line(-r*1.5,0,-r,0)+pathD('M'+(-r)+' '+(-r)+'L'+r+' 0 '+(-r)+' '+r+'Z','fill="white"')+line(r,-r,r,r)+line(r,0,r*1.5,0)+'</g>';
}
function timingQualifier(y,off){
 const arc=off?'M-6 '+(y+25)+'Q0 '+(y+14)+' 6 '+(y+25):'M-6 '+(y+20)+'Q0 '+(y+31)+' 6 '+(y+20);
 return line(0,y+8,0,y+24,'stroke-dasharray="3 2"')+'<path d="'+arc+'"/>';
}
function contacts(c,d,profile,state,live){
 let s='',pairs=['motorProt','rcd'].includes(d.shape)?Array.from({length:d.ports.length/2},(_,i)=>[i,i+d.ports.length/2]):pairList(d),ansi=profile==='ansi',off=c.timerMode==='TOF';
 for(const [i,[a,b]] of pairs.entries()){
  const p=d.ports[a],q=d.ports[b],y=p[1],normal=d.normals?.[i]??d.normal??false,on=live?!!state.poleClosed?.[c.id]?.[i]:(['breaker','motorProt','rcd'].includes(d.shape)?false:d.kind==='protection'||d.kind==='conductor'||normal);
  const color=live&&on?'stroke="#17804b" stroke-width="2.5"':'';
  if(d.shape==='changeover'){
   // Common pin at the input, fixed NC and NO terminals separated.
   if(i===0)s+=line(-40,0,-12,0)+(ansi?circle(-12,0,2):'');
   s+=line(12,q[1],40,q[1])+(ansi?circle(12,q[1],2):line(12,q[1]-4,12,q[1]+4));
   if(on)s+=line(-12,0,12,q[1],color);
   continue;
  }
  const lead=line(p[0],y,-13,y)+line(13,y,q[0],q[1]);
  if(d.shape==='fuse'){
    s+=lead+rect(-13,y-5,26,10)+ (ansi?line(-8,y-5,-8,y+5)+line(8,y-5,8,y+5):line(-13,y,13,y));
    if(live&&!on)s+=line(-6,y-7,6,y+7,'stroke="#c22e36" stroke-width="2"');
  }else if(d.shape==='overload'){
    s+=lead+(ansi?'<path d="M-13 '+y+'q7 -12 13 0t13 0 M-5 '+(y+4)+'q5 -9 10 -2"/>':rect(-13,y-10,26,20)+ '<path d="M-13 '+y+'h7v-6h12v6h7"/>');
    if(live&&!on)s+=line(-6,y-7,6,y+7,'stroke="#c22e36"');
  }else if(d.shape==='breaker'||d.shape==='motorProt'||d.shape==='rcd'){
    // Fixed breaker cross/trip qualifier (IEC), contact and trip arc (NEMA).
    s+=lead;
    if(ansi)s+=circle(-13,y,2)+circle(13,y,2)+line(-13,y,on?13:8,on?y:y+10,color)+pathD('M-10 '+(y-4)+'Q0 '+(y-18)+' 10 '+(y-4))+line(-4,y-6,4,y+6);
    else s+=line(13,y,on?-13:-7,on?y:y+12,color)+line(-17,y-4,-9,y+4)+line(-17,y+4,-9,y-4);
    if(d.shape==='motorProt')s+=rect(17,y-6,13,12)+pathD('M17 '+y+'h4v-4h5v4h4');

  }else if(d.shape==='terminal'){
    s+=line(p[0],y,-5,y)+circle(0,y,5)+line(5,y,q[0],q[1]);
  }else if(ansi&&d.timing){
    // NEMA timed contact: two fixed contact dots, operating blade and timing direction.
    s+=lead+circle(-13,y,2)+circle(13,y,2)+line(-13,y,13,on?y:y+9,color);
    s+=line(0,on?y:y+4,0,y+19);
    s+=off?line(-5,y+14,0,y+19)+line(0,y+19,5,y+14):line(-5,y+24,0,y+19)+line(0,y+19,5,y+24);
  }else if(ansi&&d.power){
    // NEMA power contacts: opposed curved contact faces, not ladder bars.
    s+=line(p[0],y,-7,y)+line(7,y,q[0],q[1])+pathD('M-12 '+(y-7)+'Q-2 '+y+' -12 '+(y+7)+' M12 '+(y-7)+'Q2 '+y+' 12 '+(y+7));
    if(live&&on)s+=line(-7,y,7,y,color);
  }else if(ansi&&d.kind==='relay'){
    // NEMA ladder auxiliary/main contacts: parallel bars, diagonal slash for NC.
    s+=lead+line(-13,y-10,-13,y+10)+line(13,y-10,13,y+10);
    if(normal)s+=line(-9,y+13,9,y-13);
    if(live&&on)s+=line(-13,y,13,y,color);
    if(d.protectionFeedback)s+=upright(c,0,y+20,'OL',8);
  }else if(ansi&&d.actuator==='limit'){
    s+=lead+circle(-13,y,2)+circle(13,y,2)+line(-13,y,13,on?y:y+11,color)+circle(0,y+11,3);
  }else if(ansi&&['push','mushroom','selector','sensor'].includes(d.actuator)){
    s+=lead+circle(-13,y,2)+circle(13,y,2);
    const h=on?y:y-11;
    s+=line(-13,h,13,h,color);
    if(i!==0)continue;
    s+=line(0,h,0,y-23);
    if(d.actuator==='mushroom')s+='<path d="M-12 '+(y-23)+'Q0 '+(y-33)+' 12 '+(y-23)+'" />';
    else if(d.actuator==='selector')s+=line(-6,y-26,6,y-20);
    else s+=line(-7,y-23,7,y-23);
  }else{
    // IEC make contact: lower moving blade leans towards the left when open.
    // Break contact: fixed hook reaches right to the normally closed blade.
    s+=lead;
    if(normal){
      s+=line(-13,y,-13,y-12)+line(13,y,-13,on?y-12:y+12,color);
    }else{
      s+=line(13,y,on?-13:-7,on?y:y+12,color);
    }
    if(d.actuator&&i===0){
      const side=c.mirrorY?-1:1,yy=v=>y+side*v;
      const edge=yy(22);
      s+=line(0,yy(6),0,edge,'stroke-dasharray="3 2"');
      if(d.actuator==='mushroom'){
       s+='<path d="M-8 '+edge+'Q0 '+yy(33)+' 8 '+edge+'Z" fill="white"/>';
       s+='<path d="M-3 '+yy(13)+'l3 '+(side*4)+' 3 '+(-side*4)+'"/>';
      }else if(d.actuator==='limit')s+=circle(0,yy(25),3.5);
      else if(d.actuator==='selector')s+=line(-6,yy(22),6,yy(28));
      else if(d.actuator==='push'){
       // E-like push actuator qualifying mark; separate from the contact blade.
       s+=line(-7,edge,7,edge)+line(-7,edge,-7,yy(27))+line(0,edge,0,yy(27))+line(7,edge,7,yy(27));
      }else s+=line(-7,edge,7,edge);
    }
    if(d.timing)s+=timingQualifier(y,off);
    if(d.protectionFeedback)s+=upright(c,0,y+22,profile==='iec'?'I>':'OL',8);
  }
 }
 if(pairs.length>1&&d.shape!=='changeover'&&!['fuse','terminal'].includes(d.shape))s+=line(0,d.ports[0][1],0,d.ports[pairs.length-1][1],'stroke-dasharray="4 3"');
 if(d.shape==='rcd'){
   // Sense both separate poles; dashed mechanism is not an electrical bridge.
   s+=pathD('M20 -30Q32 -30 32 0Q32 30 20 30Q8 30 8 0Q8 -30 20 -30Z','stroke-width="1.2"')+line(8,0,0,0,'stroke-dasharray="3 2"')+upright(c,23,0,'ΔI',8);
 }
 return s;
}
function sensingMark(c,d,x,y){
 const code=d.sensorCode||d.mark||'';
 if(d.sense==='reed')return '<g transform="translate('+x+' '+y+')">'+pathD('M-9 -4H-2L4 1H9 M-9 4H-2L4 -1H9')+upright(c,0,13,'REED',7)+'</g>';
 const suffix=d.laser?'LZR '+code:(code==='T'?'T / RX':code);
 return '<g transform="translate('+x+' '+y+')">'+pathD('M0 -8L8 0 0 8-8 0Z M-2 -6V6 M2 -6V6')+upright(c,0,-13,suffix,d.laser?6.7:7.5)+'</g>';
}
function sensorSymbol(c,d,profile,state,live){
 const on=live?!!state.closed?.[c.id]:!!d.normal,three=d.shape==='sensor3',ansi=profile==='ansi';
 const ds=live&&on?'stroke="#16834b" stroke-width="2.6"':'';
 // F.1 uses a sensing compartment and an output contact. 3-wire output
 // indicates the switched supply (sourcing PNP or sinking NPN), NOT an isolated relay.
 if(three){
   let s=line(-40,-20,-34,-20)+line(-40,20,-34,20)+line(34,0,40,0)+rect(-34,-27,68,54)+line(-8,-27,-8,27);
   s+=sensingMark(c,d,-21,3);
   const rail=d.output==='PNP'?-20:20,sign=rail<0?-1:1;
   s+=line(-34,rail,12,rail)+line(12,rail,12,sign*13)+line(12,0,34,0);
   // The non-switched supply feeds electronics, never shorted to the other rail.
   s+=line(-34,-rail,-8,-rail);
   if(ansi){
     // Device-level electronic switching representation. Contact qualification
     // kept explicit; not represented as a certified NEMA sensor symbol.
     s+=circle(12,sign*13,1.6)+circle(12,0,1.6)+line(12,0,on?12:22,sign*13,ds);
   }else{
     s+=line(12,sign*13,12,sign*10)+line(12,0,on?12:19,sign*10,ds);
   }
   s+=upright(c,16,-sign*12,d.output,8)+upright(c,16,-sign*21,d.normal?'NC':'NO',7);
   return s;
 }
 if(['pressure','temp','level'].some(x=>d.mark&&({pressure:'P',temp:'T',level:'L'}[x]===d.mark))&&!d.sense){
   // Process-actuated contacts are separate from proximity detectors.
   let s=line(-40,0,-13,0)+line(13,0,40,0);
   if(ansi){s+=line(-13,-10,-13,10)+line(13,-10,13,10);if(d.normal)s+=line(-9,13,9,-13);if(live&&on)s+=line(-13,0,13,0,ds);}
   else if(d.normal)s+=line(-13,0,-13,-12)+line(13,0,-13,on?-12:12,ds);
   else s+=line(13,0,on?-13:-7,on?0:12,ds);
   s+=line(0,7,0,20,'stroke-dasharray="3 2"');
   if(d.mark==='P')s+=pathD('M-8 20H8 M-8 21Q0 32 8 21');
   if(d.mark==='T')s+=pathD('M-7 22H7 M-7 22l4 7 5 -7');
   if(d.mark==='L')s+=circle(0,24,4)+line(-9,24,9,24,'stroke-dasharray="2 2"');
   s+=upright(c,0,37,d.mark==='P'?'PS':d.mark==='T'?'TS':'LS',8);
   return s;
 }
 // Two-terminal ideal sensor: contact in one compartment, sensing in the other.
 // The contact is idealized, not a physical 2-wire semiconductor pinout.
 let s=line(-40,0,-29,0)+line(29,0,40,0)+rect(-29,-13,58,42)+line(-29,12,29,12);
 s+= '<g transform="translate(-12 21)">'+(d.sense==='reed'?pathD('M-7 -4H-2L3 1H7 M-7 4H-2L3 -1H7'):pathD('M0 -7L7 0 0 7-7 0Z '+((c.rot||0)%2?'M-5 -2H5 M-5 2H5':'M-2 -5V5 M2 -5V5')))+'</g>'+upright(c,11,23,d.sense==='reed'?'REED':d.laser?'L·'+d.sensorCode:d.sensorCode==='T'?'T/RX':d.sensorCode||'B',7)+line(-29,0,-13,0)+line(13,0,29,0);
 if(ansi){s+=line(-13,-9,-13,9)+line(13,-9,13,9);if(d.normal)s+=line(-8,10,8,-10);if(live&&on)s+=line(-13,0,13,0,ds);}
 else if(d.normal)s+=line(-13,0,-13,-8)+line(13,0,-13,on?-8:8,ds);
 else s+=line(13,0,on?-13:-7,on?0:8,ds);
 return s;
}
export function renderTerminalLabels(c,profile='iec'){
 const d=catalog[c.type],labels=displayTerminals(c.type,profile);if(d.ports.length<2||['ac1','ac3'].includes(d.shape))return '';
 let s='';
 for(const [i,p] of d.ports.entries()){
   if(!labels[i])continue;
   let [x,y]=p;if(c.mirrorY)y=-y;for(let j=0;j<(c.rot||0);j++)[x,y]=[-y,x];
   // Keep terminal text upright in each orientation; offset from lead.
   if(d.shape==='sensor3'&&!(c.rot||0)){s+=txt(x+(x<0?-4:4),y+3,labels[i],9,x<0?'end':'start','#282828');continue;}
   const portIsVertical=(Math.abs(p[0])===40?(c.rot||0)%2===1:(c.rot||0)%2===0);
   if(!portIsVertical)s+=txt(x+(x<0?2:-2),y-6,labels[i],8.5,x<0?'start':'end','#282828');
   else s+=txt(x+5,y+(y<0?9:-5),labels[i],8.5,'start','#282828');
 }
 return s;
}
export function renderSymbol(c,profile='iec',state={},live=false,mini=false){
 const d=catalog[c.type],shape=d.shape;
 const timerHot=live&&!!(state.timers?.[c.id]?.input||state.timers?.[c.id]?.counting||state.timers?.[c.id]?.output),timerInk=timerHot?'#d72535':'#1c252b';
 const active=live&&(d.timer?timerHot:d.kind==='phaseMonitor'?!!state.relays?.[c.tag]:d.coil?!!state.relays?.[c.tag]:d.kind==='load'?(state.current?Math.abs(state.current?.[c.id]||0)*(c.r??d.r)>=18:Math.abs(state.cvolts?.[c.id]||0)>18):d.kind==='diode'?((state.current?.[c.id]||0)>.001):!!state.closed?.[c.id]);
 const stroke=live&&state.tripped?.[c.id]?'#c22e36':active?'#137e53':'#1c252b',fill=active?'#d9f1e1':'white';
 let s='';
 const label=(x,y,value,size=10,anchor='middle')=>upright(c,x,y,value,size,anchor);
 const centerLabel=(x,y,v,size)=>{for(let j=0;j<(c.rot||0);j++)[x,y]=[y,-x];if(c.mirrorY)y=-y;return label(x,y,v,size)};
 if(shape==='positive' ||shape==='negative'){const p=shape==='positive';s=line(0,p?20:-20,0,0)+line(-10,0,10,0)+label(13,4,p?(c.tag==='L+'?'L+ · ':'')+'+'+(c.voltage??24)+' V':(c.tag==='M'?'M · ':'')+'0 V',11,'start')}
 else if(shape==='pulse'||shape==='servoPulse'){s=line(-40,0,-25,0)+line(25,0,40,0)+rect(-25,-19,50,38,fill)+pathD('M-18 9h8v-18H2V9h8v-18h8')+label(0,-24,(shape==='servoPulse'?'PWM · 50 Hz':(c.frequency??d.frequency)+' Hz'),9)}
 else if(shape==='battery'&&c.elFrequency>0){s=line(-40,0,-18,0)+circle(0,0,18)+line(18,0,40,0)+'<path d="'+({square:'M-12 7 V-7 H0 V7 H12',triangle:'M-12 7 L0 -7 L12 7',saw:'M-12 7 L8 -7 V7 H12',pulse:'M-12 7 H-6 V-7 H4 V7 H12'}[c.elWave]||'M-12 0 Q-6 -12 0 0 T12 0')+'" fill="none" stroke="#1c252b" stroke-width="1.5"/>'+label(0,-25,(c.elAmplitude??c.voltage??24)+' Vpk · '+c.elFrequency+' Hz',10)}
 else if(shape==='battery'){s=line(-40,0,-9,0)+line(9,0,40,0)+line(-9,-13,-9,13)+line(9,-7,9,7)+label(0,-20,((c.elAmplitude??c.voltage??24)+(c.elOffset??0))+' V',10)}
 else if(shape==='earth'||shape==='pe'){s=line(0,-20,0,1)+line(-14,1,14,1)+line(-9,6,9,6)+line(-4,11,4,11);s+=label(18,4,shape==='pe'?'PE':'0 V',9,'start')}
 else if(shape==='ac1'||shape==='ac3'){for(const [i,[x,y]] of d.ports.entries())s+=line(x,y,x,0)+circle(x,0,2.3)+label(x,-7,d.terminals[i],9)}
 else if(shape==='opAmp')s=line(-40,-20,-20,-20)+line(-40,20,-20,20)+pathD('M-20 -36 L29 0 L-20 36 Z')+line(29,0,40,0)+label(-11,-15,'−',12)+label(-11,25,'+',12);
 else if(shape==='electronicRelay'){const n=d.elRelayPoles*3,dy=d.ports[n][1],travel=live?(state.dynamic?.[c.id]?.travel??0):0;for(let j=0;j<n;j+=3){const y=d.ports[j][1];s+=line(-40,y,-14,y)+line(14,y-20,40,y-20)+line(14,y+20,40,y+20)+line(-14,y,14,y-20+40*travel)+circle(14,y-20,2)+circle(14,y+20,2)}s+=line(-20,dy,-20,dy-12)+line(20,dy,20,dy-12)+rect(-20,dy-36,40,24,fill)+label(0,dy-20,'K',12);if(n>3)s+=line(0,d.ports[0][1],0,dy-36,'stroke-dasharray="3 4"');}
 else if(shape==='controlled'){s=rect(-24,-30,48,60,fill);for(const [j,[x,y]] of d.ports.entries()){s+=line(x,y,x<0?-24:24,y)+label(x<0?-20:20,y+3,d.terminals[j],8,x<0?'start':'end')}s+=label(0,4,d.controlOp,10);}
 else if(shape==='numericDisplay'){const h=Math.max(30,...d.ports.map(p=>Math.abs(p[1])+10));s=rect(-24,-h,48,h*2,fill);for(const [j,[x,y]] of d.ports.entries())s+=line(x,y,-24,y)+label(-21,y+3,d.terminals[j],8,'start');s+=rect(-7,-13,27,26,'#d7e9dc')+label(6,5,state.dynamic?.[c.id]?.display??'0',14);}
 else if(shape==='logicGate'){const ins=d.ports.slice(0,-1),h=Math.max(20,...ins.map(p=>Math.abs(p[1])+10));for(const [x,y] of ins)s+=line(x,y,-22,y);s+=rect(-22,-h,44,h*2,fill)+line(22,0,40,0)+label(0,4,({AND:'&',NAND:'&',OR:'≥1',NOR:'≥1',XOR:'=1',XNOR:'=1',NOT:'1'})[d.logicOp],14);if(['NAND','NOR','XNOR','NOT'].includes(d.logicOp))s+=circle(25,0,3);}
 else if(shape==='digitalState'||shape==='timer555'){const h=shape==='timer555'?45:Math.max(26,...d.ports.map(p=>Math.abs(p[1])+10));s=rect(-24,-h,48,h*2,fill);for(const [j,[x,y]] of d.ports.entries()){const px=x<0?-24:x>24?24:x,py=Math.abs(y)>h?Math.sign(y)*h:y;s+=line(x,y,px,py);if(Math.abs(x)>=40)s+=label(x<0?-20:20,y+3,d.terminals[j],7,x<0?'start':'end');else s+=label(x,y<0?-h+9:h-5,d.terminals[j],7)}s+=label(0,4,d.seqOp==='555'?'555':d.seqOp==='counter'?'CTR':d.seqOp,12);if(live)s+=label(0,-h-7,String(state.dynamic?.[c.id]?.logic??0),10);}
 else if(shape==='logicInput'||shape==='logicProbe'){const v=state.dynamic?.[c.id]?.logic??(d.ternary?(c.logicPosition??0):shape==='logicInput'&&c.initialClosed?1:0);s=(shape==='logicInput'?line(20,0,40,0):line(-40,0,-20,0))+rect(-20,-16,40,32,live&&v?'#c7efdb':fill)+label(0,5,String(v),16);}
 else if(shape==='sheetLink')s=line(-40,0,-18,0)+pathD('M-18 -10 H12 L24 0 L12 10 H-18 Z')+label(0,3,'↔',12);
 else if(shape==='junction')s=circle(0,0,3.5,'#294b63');
 else if(['contact','changeover','fuse','breaker','overload','terminal','motorProt','rcd'].includes(shape))s=contacts(c,d,profile,state,live);
 else if(shape==='phaseRelay'){
   s=rect(-18,-32,45,64,fill);for(const [x,y] of d.ports)s+=line(x,y,-18,y);
   s+=label(5,-14,'3~',12)+label(5,1,'U / φ',10)+label(5,17,'L1 L2 L3',7);
   if(live)s+=circle(20,25,3,active?'#20a466':'#d72535');
 }
 else if(shape==='sensor'||shape==='sensor3')s=sensorSymbol(c,d,profile,state,live);
 else if(shape==='coil'||shape==='solenoid'||shape==='timer'){
  if(profile==='ansi'){
    s=line(-40,0,-17,0)+circle(0,0,17,fill)+line(17,0,40,0);
    s+=centerLabel(0,shape==='timer'?-1:4,c.tag|| (shape==='timer'?'TR':shape==='solenoid'?'SOL':'CR'),(c.tag||'').length>4?7:9);
    if(shape==='timer')s+=centerLabel(0,9,d.timer,7)+circle(0,15,2.4,timerInk);
  }else{
    if(shape==='timer'){
      // IEC-style timer: normal coil body plus a side compartment.
      // At the usual IEC rotation (1), the qualifier is on the left.
      s=line(-40,0,-12,0)+rect(-12,-16,24,32,fill)+line(12,0,40,0);
      s+=rect(-12,16,24,12,d.timer==='TOF'?timerInk:fill);
      if(d.timer==='TON')s+=line(-12,16,12,28,'stroke="'+timerInk+'" stroke-width="2.2"')+line(12,16,-12,28,'stroke="'+timerInk+'" stroke-width="2.2"');
    }else s=line(-40,0,-12,0)+rect(-12,-21,24,42,fill)+line(12,0,40,0);
    if(shape==='solenoid')s+=line(-12,20,12,-20);
  }
  if(d.acOnly)s+=centerLabel(0,profile==='ansi'?-9:3,'~',9);
 }
 else if(shape==='lamp'){
  const bulbColor=active?(/^#[0-9a-f]{6}$/i.test(c.lampColor||'')?c.lampColor:d.color||'#ffdb62'):'white';
  s=line(-40,0,-15,0)+line(15,0,40,0)+circle(0,0,15,bulbColor).replace('<circle ','<circle '+(active?'class="lamp-on" ':''));
  if(profile==='iec')s+=line(-10,-10,10,10)+line(-10,10,10,-10);
  else{
   for(const a of [45,135,225,315]){let r=a*Math.PI/180;s+=line(Math.round(18*Math.cos(r)),Math.round(18*Math.sin(r)),Math.round(25*Math.cos(r)),Math.round(25*Math.sin(r)))}

  }
 }
 else if(shape==='buzzer'){s=line(-40,0,-14,0)+line(14,0,40,0)+pathD('M-14 5V-5Q-14 -14 0 -14Q14 -14 14 -5V5Z','fill="'+fill+'"')+pathD('M-9 -19Q0 -25 9 -19 M-13 -23Q0 -33 13 -23')}
 else if(shape==='resistor'||shape==='heater'){
  s=line(-40,0,-22,0)+line(22,0,40,0);
  if(profile==='ansi')s+='<path d="M-22 0l5 -8 7 16 7 -16 7 16 7 -16 7 16 4 -8"/>';else s+=rect(-22,-9,44,18,fill);
  if(shape==='heater')s+=label(0,-13,'ΔT',10);
 }
 else if(shape==='potentiometer'){
   s=line(-40,0,-22,0)+line(22,0,40,0);
   if(profile==='ansi')s+=pathD('M-22 0l5 -8 7 16 7 -16 7 16 7 -16 7 8');
   else s+=rect(-22,-9,44,18);
   s+=line(0,40,0,10)+pathD('M-5 17L0 10 5 17');
 }
 else if(shape==='capacitor')s=line(-40,0,-5,0)+line(5,0,40,0)+line(-5,-14,-5,14)+line(5,-14,5,14);
 else if(shape==='inductor')s=line(-40,0,-20,0)+line(20,0,40,0)+pathD('M-20 0q5 -16 10 0q5 -16 10 0q5 -16 10 0q5 -16 10 0');
 else if(shape==='currentSource'){s=line(-40,0,-18,0)+circle(0,0,18)+line(18,0,40,0)+pathD('M-11 0 H11 M4 -5 L11 0 L4 5')+label(0,-25,(c.elCurrent??d.elCurrent)+' A',10)}
 else if(shape==='diode'||shape==='led'||shape==='zener'){
   s=line(-40,0,-12,0)+diodeAt(0,0,0,8)+line(12,0,40,0);
   if(shape==='zener')s+=pathD('M4 -8 L8 -8 L8 8 L12 8')+label(0,-25,(c.elBreakdown??d.elBreakdown)+' V',10);
   if(shape==='led'){s+=pathD('M1 -13l8 -8m-5 0h5v5 M-7 -18l8 -8m-5 0h5v5',active?'stroke="#d58b26" stroke-width="2.5"':'');if(active)s+=circle(0,0,12,'#ffe289').replace('<circle ','<circle opacity=".35" stroke="none" ');}
 }
 else if(['bjt','mosfet','jfet','scr','triac'].includes(shape)){
  const on=live&&state.dynamic?.[c.id]?.on,ink=on?'#149c75':'#1c252b',extra='stroke="'+ink+'"',p=d.semPolarity||1;
  const arrow=(x,y,dx,dy)=>{const n=Math.hypot(dx,dy),u=dx/n,v=dy/n;return pathD('M'+x+' '+y+'L'+(x-7*u-3*v)+' '+(y-7*v+3*u)+' '+(x-7*u+3*v)+' '+(y-7*v-3*u)+'Z','fill="'+ink+'" '+extra)};
  if(shape==='bjt'){
   s=line(-40,0,-6,0)+line(-6,-16,-6,16)+line(-6,-10,20,-26)+line(20,-26,20,-40)+line(-6,10,20,26,extra)+line(20,26,20,40,extra);
   s+=p===1?arrow(16,23,26,16):arrow(1,14,-26,-16);
  }else if(shape==='mosfet'){
   s=line(-40,0,-11,0)+line(-11,-18,-11,18)+line(-2,-21,-2,-9,extra)+line(-2,-5,-2,5,extra)+line(-2,9,-2,21,extra);
   s+=pathD('M-2 -16H20V-40 M-2 16H20V40 M-2 0H20V16')+arrow(p===1?3:14,0,p===1?-1:1,0);
   if(d.depletion)s+=line(-2,-21,-2,21,extra);if(c.elBodyDiode!==false)s+=pathD('M20 -27H33V-12 M33 12V27H20')+diodeAt(33,0,p===1?-90:90,8);
  }else if(shape==='jfet'){s=line(-40,0,-2,0)+line(-2,-23,-2,23,extra)+pathD('M-2 -20H20V-40 M-2 20H20V40')+arrow(p===1?-2:-15,0,p===1?1:-1,0);
  }else if(shape==='scr'){
   s=line(20,-40,20,-12)+diodeAt(20,0,90,8)+line(20,12,20,40,extra)+pathD('M-40 0H0L12 9',extra);
  }else{
   s=pathD('M20 -40V-23H7V-12 M20 -23H33V-12 M7 12V23H20V40 M33 12V23H20',extra)+diodeAt(7,0,90,7)+diodeAt(33,0,-90,7)+pathD('M-40 0H-8L1 9',extra);
  }
  if(live&&state.dynamic?.[c.id])s+='<circle class="sem-state" data-sem-state="'+(on?'on':'off')+'" cx="-23" cy="-23" r="3" fill="'+(on?'#149c75':'#8298a5')+'" stroke="none"/>';
 }
 else if(shape==='motionDrive'){
   for(const [x,y] of d.ports)s+=line(x,y,x<0?-26:26,y);
   s+=rect(-26,-46,52,92,live&&state.dynamic?.[c.id]?.enabled?'#d9f1e1':fill)+line(-26,-4,26,-4)+centerLabel(0,-20,d.kind==='stepper'?'STEP':d.kind==='pwmServo'?'PWM':'SERVO',10)+circle(0,16,13)+centerLabel(0,20,'M',12);
   if(live&&state.dynamic?.[c.id]){const a=state.dynamic[c.id].angle;s+=line(0,16,10*Math.cos(a),16+10*Math.sin(a),'stroke="#16816a" stroke-width="2.5"');}
 }
 else if(shape==='motor'||shape==='motorAC'||shape==='meter'){
   const rad=shape==='motorAC'?32:shape==='motor'?22:16;
   for(const [i,[x,y]] of d.ports.entries()){
      if(d.terminals[i]==='PE'){s+=line(x,y,x,rad)+pathD('M-5 '+rad+'H5');continue}
      if(shape==='motorAC'){const xx=(x<0?-1:1)*Math.sqrt(Math.max(0,rad*rad-y*y));s+=line(x,y,xx,y);}
      else s+=line(x,y,x<0?-rad:rad,0);
   }
   s+=circle(0,0,rad,fill)+centerLabel(0,shape==='meter'?4:-2,shape==='meter'?d.mark:'M',13);
   if(shape!=='meter')s+=centerLabel(0,11,d.mark==='DC'?'⎓':d.mark||'DC',9);
   // Animated shaft display is an overlay, not a change to the standard
   // motor topology. Leave the M / phase label readable in the centre.
   if(live&&!mini&&(d.kind==='induction'||d.kind==='motor')){
    const m=d.kind==='induction'?state.acMotor?.[c.id]:state.dynamic?.[c.id];
    const rpm=m?(d.kind==='induction'?m.rpm:(m.omega||0)*60/(2*Math.PI)):0;
    if(m&&Math.abs(rpm)>3){
     const r=rad-4,dir=rpm<0?-1:1,a=Number.isFinite(c.visualAngle)?c.visualAngle:(m.angle||0),end=dir*105*Math.PI/180;
     const x=r*Math.cos(end),y=r*Math.sin(end),tx=-dir*Math.sin(end),ty=dir*Math.cos(end),bx=x-6*tx,by=y-6*ty;
     const color=(d.kind==='induction'&&!m.energized)?'#7c9caa':'#149c75';
     s+='<g class="motor-rotor" data-rpm="'+Math.round(rpm)+'" data-angle="'+a.toFixed(4)+'" transform="scale(1 '+(c.mirrorY?-1:1)+') rotate('+(-(c.rot||0)*90)+') rotate('+(a*180/Math.PI)+')" stroke="'+color+'" fill="none"><circle cx="0" cy="0" r="'+r+'" stroke-width="1.3" opacity=".36"/><path d="M'+r+' 0 A'+r+' '+r+' 0 0 '+(dir>0?1:0)+' '+x.toFixed(2)+' '+y.toFixed(2)+'" stroke-width="3.5"/><path d="M'+(bx-3*ty).toFixed(2)+' '+(by+3*tx).toFixed(2)+'L'+x.toFixed(2)+' '+y.toFixed(2)+' '+(bx+3*ty).toFixed(2)+' '+(by-3*tx).toFixed(2)+'" stroke-width="2.5"/><circle cx="'+(-r)+'" cy="0" r="2.5" stroke="none" fill="'+color+'"/></g>';
    }
   }

 }
 else if(shape==='analogSwitch'){s=line(-40,0,-16,0)+line(16,0,40,0)+circle(-16,0,2)+circle(16,0,2)+line(-16,0,16,active?0:-13)+line(0,40,0,12)+pathD('M-5 17L0 10 5 17');}
 else if(shape==='transformer'){
   // Galvanic isolation: two separate windings, each joined to its own two pins.
   s='';for(let phase=0;phase<(d.trPhases||1);phase++){const y=d.trPhases===3?-120+80*phase:-20;s+='<g transform="translate(0 '+(y+20)+')">'+pathD('M-40 -20H-12q13 5 0 10q13 5 0 10q13 5 0 10q13 5 0 10H-40 M40 -20H12q-13 5 0 10q-13 5 0 10q-13 5 0 10q-13 5 0 10H40 M-3 -24V24 M3 -24V24')+circle(-18,-15,1.8)+circle(18,(c.trPolarity??1)>0?-15:15,1.8)+(d.magneticCore?'<path d="M-8 13L8 -13" stroke="currentColor" stroke-width="1.4"/>':'')+'</g>'}
 }
 else if(shape==='rectifier'){
   // Four diodes, all cathodes oriented towards +DC and all anodes from -DC.
   s=line(0,-40,0,-26)+line(0,26,0,40)+line(-40,0,-26,0)+line(26,0,40,0);
   for(const [x1,y1,x2,y2] of [[-26,0,0,-26],[26,0,0,-26],[0,26,-26,0],[0,26,26,0]]){
     const dx=x2-x1,dy=y2-y1,angle=Math.atan2(dy,dx)*180/Math.PI,dist=Math.hypot(dx,dy),u=dx/dist,v=dy/dist,mx=(x1+x2)/2,my=(y1+y2)/2;
     s+=line(x1,y1,mx-u*9,my-v*9)+diodeAt(mx,my,angle,6)+line(mx+u*9,my+v*9,x2,y2);
   }
   
 }
 else if(shape==='psu'){
   for(const [x,y] of d.ports)s+=line(x,y,x<0?-28:28,y);
   s+=rect(-28,-26,56,52)+line(-28,26,28,-26)+label(-15,-6,'~',17)+label(15,14,'⎓',15);
 }
 else if(shape==='vfd'){
   for(const [x,y] of d.ports)s+=line(x,y,x<0?-28:28,y);
   s+=rect(-28,-30,56,60);
   if(profile==='iec')s+=line(-28,30,28,-30)+label(-13,-7,'3~',11)+label(14,15,'3~',11)+label(0,0,'f',8);
   else s+=label(0,-6,'VFD',12)+label(0,9,'AC / AC',9);
 }
 else if(shape==='surge'){
   // Two independent discharge paths; no assumption that all pins share a bus.
   for(const y of [-20,20])s+=line(-40,y,-16,y)+rect(-16,y-8,32,16)+line(16,y,40,y)+pathD('M-11 '+(y+5)+'L11 '+(y-5)+' M-11 '+(y+5)+'v-5 M11 '+(y-5)+'v5');
   s+=label(0,4,profile==='ansi'?'SPD':'U',9);
 }
 else throw new Error('Unmapped symbol: '+c.type+' ('+shape+')');
 return '<g stroke="'+stroke+'" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" fill="none">'+s+'</g>';
}
