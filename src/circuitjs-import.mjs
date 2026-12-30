// SPDX-License-Identifier: GPL-3.0-only
// Conservative converter of the documented legacy CircuitJS numeric records.
// Unknown circuit elements are rejected, never silently replaced.
import {catalog,ports,validate} from './engine.mjs';
import {normalizeWireSegments} from './wire-topology.mjs';
import {ElectronicSession} from './electronic-engine.mjs';
const cjKey=p=>p.join(',');
function cjUnion(){const m=new Map();const root=k=>{if(!m.has(k))m.set(k,k);let r=m.get(k);if(r!==k){r=root(r);m.set(k,r)}return r};return {root,join:(a,b)=>m.set(root(a),root(b))}}
const cjNum=(v,def)=>v==null?def:Number(v);
const cjRotate=(d)=>Math.abs(d[0])>=Math.abs(d[1])?(d[0]>=0?0:2):(d[1]>=0?1:3);
const cjSub=(a,b)=>[a[0]-b[0],a[1]-b[1]];
const cjAdd=(a,b)=>[a[0]+b[0],a[1]+b[1]];
const cjMid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];
const cjSnap=p=>p.map(x=>Math.round(x/20)*20);
const cjLen=p=>Math.abs(p[0])+Math.abs(p[1]);
const cjPart=(type,pins,args={})=>({type,pins,args});
function cjWave(o,flags,variable=false){
 if(variable){const value=Number(o[1]);if(!Number.isFinite(value)||Math.abs(value)>60)throw Error('source range');return {voltage:Math.max(0,value),elOffset:Math.min(0,value)}}
 const wf=cjNum(o[0],0),hz=cjNum(o[1],40),amp=cjNum(o[2],5),bias=cjNum(o[3],0),phase=(flags&2)?Math.PI/2:cjNum(o[4],0),duty=wf===5&&!(flags&4)?1/(2*Math.PI):cjNum(o[5],.5);
 if(![0,1,2,3,4,5].includes(wf)||!Number.isFinite(amp)||!Number.isFinite(bias)||Math.abs(amp)>400||Math.abs(bias)>400||(wf!==0&&(!Number.isFinite(hz)||hz<=0||hz>20000)))throw Error('waveform/rate outside native solver');
 if(wf===0){const v=amp+bias; if(Math.abs(v)>400)throw Error('source range');return {voltage:v>=0&&v<=60?v:0,elOffset:v<0||v>60?v:0}}
 if(amp<0&&wf!==1)throw Error('negative waveform amplitude');
 return {voltage:Math.min(60,Math.abs(amp)),...(Math.abs(amp)>60?{elAmplitude:Math.abs(amp)}:{}),elFrequency:hz,elOffset:bias,elPhase:(((phase+(amp<0?Math.PI:0))*180/Math.PI)%360+360)%360,elDuty:duty*100,elWave:['','sine','square','triangle','saw','pulse'][wf]};
}
function cjXmlLegacy(raw){
 if(raw.length>1000000||/<!|<\?/.test(raw))throw Error('XML declaration/entity unsupported');
 const out=[],stack=[];let offset=0;
 const decode=v=>v.replace(/&(amp|lt|gt|quot|apos);/g,(_,x)=>({amp:'&',lt:'<',gt:'>',quot:'"',apos:"'"})[x]);
 for(const match of raw.matchAll(/<([^<>]+)>/g)){
  if(raw.slice(offset,match.index).trim())throw Error('XML text unsupported');offset=match.index+match[0].length;
  let body=match[1].trim();if(body.startsWith('/')){if(stack.pop()!==body.slice(1))throw Error('XML invalid nesting');continue}
  const self=body.endsWith('/');if(self)body=body.slice(0,-1).trim();
  const m=body.match(/^([A-Za-z][\w-]*)(.*)$/s);if(!m)throw Error('XML invalid tag');const type=m[1],a={};let tail=m[2];
  while(tail.trim()){const t=tail.match(/^\s+([\w-]+)="([^"]*)"/);if(!t||Object.hasOwn(a,t[1]))throw Error('XML invalid attribute');a[t[1]]=decode(t[2]);tail=tail.slice(t[0].length)}
  const parent=stack.at(-1);if(!self)stack.push(type);
  if(!parent){if(type!=='cir'||self)throw Error('XML circuit root required');continue}
  if(parent==='o'&&type==='p')continue;
  if(parent!=='cir')throw Error('XML unsupported nested element: '+type);
  if(['o','adj','O','x','p'].includes(type)){continue}
  const xy=a.x?.split(/\s+/).map(Number);if(!xy||xy.length!==4||!xy.every(Number.isFinite))throw Error('XML unsupported: '+type);
  const f=Number(a.f??0);let code=type,args=[];
  if(['w','g'].includes(type)){}
  else if(type==='ln'){if(!a.te)throw Error('XML empty label');code='@ln';args=[encodeURIComponent(a.te)]}
  else if(type==='r')args=[a.r];
  else if(type==='c'||type==='pc'){code='c';args=[a.c,'xml',a.iv??0,a.sr??0]}
  else if(type==='l'){if(Number(a.ic??0)!==0||Number(a.sr??0)!==0||a.isat)throw Error('XML unsupported inductor configuration');args=[a.l,0,0]}
  else if(type==='d'){if(a.mo&&a.mo!=='default')throw Error('XML custom diode');args=[.7];}
  else if(type==='f'){if(a.mo)throw Error('XML custom MOSFET');args=[a.vt??1.5,a.be??.02,0]}
  else if(type==='R'||type==='v'){if(Number(a.riseTime??0)!==0)throw Error('XML finite rise time');args=[a.wf??0,a.fr??40,a.maxv??5,a.bias??0,a.phaseShift??0,a.dutyCycle??.5,'xml',a.ir??0]}
  else if(type==='L')args=[a.p??0,a.m??'false',a.hi??5,a.lo??0];
  else if(type==='M')args=[a.th??2.5];
  else if(type==='I')args=[a.sl??.5,a.hi??5];
  else if(['And','Nand','Or','Nor','Xor'].includes(type)){code=({And:150,Nand:151,Or:152,Nor:153,Xor:154})[type];if(Number(a.pd??0)!==0)throw Error('XML propagation delay');args=[a.in??2,a.o??0,a.hi??5]}
  else if(type==='dd'){code='419';args=[a.bi??4,a.mo??0]}
  else if(type==='Ammeter')code='370';
  else if(type==='i')args=[a.i??.01,0];
  else throw Error('XML unsupported: '+type);
  out.push([code,...xy,type==='d'?1:f,...args].join(' '));
 }
 if(stack.length||raw.slice(offset).trim()||!out.length)throw Error('XML incomplete');
 return out.join('\n');
}
export function parseCircuitJsLegacy(raw){
 if(typeof raw!=='string'||!raw.trim()||raw.trimStart().startsWith('<'))throw Error('XML/new format needs dedicated parser');
 const parts=[],wires=[],u=cjUnion(),observations=[],unsupported=new Set();let rail=0;
 for(const line of raw.trim().split(/\r?\n/)){
  const [code,x,y,X,Y,fl,...o]=line.trim().split(/\s+/);
  if(!code||['$','o','h','38','%','?','x','O','p'].includes(code)){if(['o','O','p','38'].includes(code))observations.push(code);continue}
  const a=[Number(x),Number(y)],b=[Number(X),Number(Y)],flags=Number(fl)||0;
  if(![...a,...b].every(Number.isFinite)){unsupported.add(code);continue}
  const A=cjKey(a),B=cjKey(b),d=cjSub(b,a);
  if(code==='@ln'){u.join(A,'@label:'+o[0]);observations.push('named-node');continue}
  if(code==='w'){u.join(A,B);wires.push([a,b]);continue}
  let part;
  if(code==='g')part=cjPart('earth',[a],{cjDirection:d});
  else if(code==='a'){const norm=Math.hypot(...d);if(!norm||flags&~15)throw Error('op amp configuration');const hs=(flags&2?8:16)*(d[1]===0?Math.sign(d[0]):Math.sign(d[1]))*(flags&1?-1:1),dx=d[1]/norm*hs,dy=-d[0]/norm*hs;const minus=[Math.floor(a[0]+dx+.48),Math.floor(a[1]+dy+.48)],plus=[Math.floor(a[0]-dx+.48),Math.floor(a[1]-dy+.48)];part=cjPart('opAmp',[minus,plus,b],{opMax:cjNum(o[0],15),opMin:cjNum(o[1],-15),opGain:flags&8?cjNum(o[5],100000):flags&4?1000:100000})}
  else if(code==='L'){const ternary=!!(flags&1),position=o[0]==='true'?0:o[0]==='false'?1:Number(o[0]);if(flags&~3||![0,1,...(ternary?[2]:[])].includes(position)||ternary&&o[1]==='true')throw Error('unsupported logic source');part=cjPart(ternary?'logicInput3':'logicInput',[a],{...(ternary?{logicPosition:position}:{initialClosed:position===1}),logicMomentary:o[1]==='true',logicHigh:cjNum(o[2],5),logicLow:cjNum(o[3],0)})}
  else if(code==='M'){if(flags&~7)throw Error('unsupported logic output');part=cjPart(flags&1?'logicProbe3':'logicProbe',[a],{logicThreshold:cjNum(o[0],2.5),logicPullDown:!!(flags&4)})}
  else if(code==='I'){if(flags||cjNum(o[0],.5)<.1)throw Error('inverter slew-rate model');part=cjPart('logicNot',[a,b],{logicHigh:cjNum(o[1],5)})}
  else if(['150','151','152','153','154','431'].includes(code)){const n=Number(o[0]),norm=Math.hypot(...d);if(flags&~1||![2,3,4].includes(n)||!norm)throw Error('unsupported logic gate configuration');const hs=flags&1?8:16,ins=Array.from({length:n},(_,i)=>{const k=(i-Math.floor(n/2)+(n%2===0&&i>=n/2?1:0))*hs;return [Math.floor(a[0]+d[1]/norm*k+.48),Math.floor(a[1]-d[0]/norm*k+.48)]});part=cjPart('logic'+({'150':'AND','151':'NAND','152':'OR','153':'NOR','154':'XOR','431':'XNOR'})[code]+n,[...ins,b],{logicHigh:cjNum(o[2],5)})}
  else if(['155','156','163','164','165','179','419'].includes(code)){
   const s=flags&1?16:32,W=j=>[a[0],a[1]+s*j],E=(j,w=2)=>[a[0]+s*(w+1),a[1]+s*j],N=j=>[a[0]+s*(j+1),a[1]-s],S=(j,h)=>[a[0]+s*(j+1),a[1]+s*h];
   if(code==='155'){if(flags&~11)throw Error('unsupported D flip-flop configuration');const reset=!!(flags&2);part=cjPart(reset?'flipDR':'flipD',[W(0),E(0),E(2),W(1),...(reset?[W(2)]:[])],{seqInitialQ:cjNum(o[0],0)>2.5,seqResetLow:!!(flags&8)})}
   else if(code==='156'){if(flags&~15)throw Error('unsupported JK flip-flop configuration');const reset=!!(flags&2);part=cjPart(reset?'flipJKR':'flipJK',[W(0),W(1),W(2),E(0),E(2),...(reset?[E(1)]:[])],{seqInitialQ:cjNum(o[0],0)>2.5,seqFalling:!(flags&4),seqResetLow:!!(flags&8)})}
   else if(code==='164'){const bits=Number(o[0]);if(flags&~9||![2,3,4,5,6,8].includes(bits)||Number(o[bits+2]||0)!==0)throw Error('unsupported counter configuration');const n=o.slice(1,bits+1).reduce((sum,v,j)=>sum+(Number(v)>2.5?1<<(bits-1-j):0),0);part=cjPart('counter'+bits,[W(0),W(bits-1),...Array.from({length:bits},(_,j)=>E(j))],{seqInitialCount:n,seqFalling:!!(flags&8),seqResetLow:o[bits+1]==null||o[bits+1]==='true'})}
   else if(code==='179'){if(flags&~1||![-1,1].includes(Number(o[0])))throw Error('unsupported CCII configuration');part=cjPart('ccII',[W(0),W(2),E(1)],{elGain:Number(o[0])})}
   else if(code==='419'){const bits=Number(o[0]??4),base=[10,16,8][Number(o[1]??0)];if(flags&~3||!catalog['display'+bits]||!base)throw Error('unsupported display configuration');part=cjPart('display'+bits,Array.from({length:bits},(_,j)=>W(j)),{displayBase:base})}
   else if(code==='163'){const bits=Number(o[0]);if(flags&~7||bits!==10)throw Error('unsupported ring counter configuration');const n=Math.max(0,o.slice(1,11).findIndex(v=>Number(v)>2.5));part=cjPart('ring10',[W(1),S(9,2),(flags&2?S(1,2):[a[0]-s,a[1]+s*3]),...Array.from({length:10},(_,j)=>N(j))],{seqInitialCount:n,seqResetLow:!(flags&4)})}

   else {if(flags&~15||!(flags&4))throw Error('555 explicit ground required');part=cjPart('timer555',[W(1),W(3),W(4),N(1),S(1,5),E(2,3),E(1,3),S(2,5)],{seqInitialQ:cjNum(o[0],0)>2.5})}
  }
  else if(code==='178'){const poles=Number(o[0]),norm=Math.hypot(...d);if(flags!==22||![1,2,3,4].includes(poles)||!norm||d[0]&&d[1]||o.length<9)throw Error('unsupported relay configuration');const sign=Math.sign(d[0]||d[1]),n=[d[1]/norm,-d[0]/norm],hs=-16*sign,offset=(p,k)=>cjAdd(p,n.map(q=>q*k));const pins=[];for(let i=0;i<poles;i++)pins.push(offset(a,-hs*3*i),offset(b,-hs*3*i-hs),offset(b,-hs*3*i+hs));pins.push(offset(a,hs*2),offset(b,hs*2));part=cjPart('elRelay'+poles,pins,{inductance:Number(o[1])*1000,windingResistance:Number(o[6]),elSwitchRon:Number(o[3]),elSwitchRoff:Number(o[4]),elRelayOn:Number(o[5]),elRelayOff:Number(o[7]),elRelayDelay:Number(o[8])})}
  else if(code==='T'){if(flags&~27)throw Error('transformer polarity geometry unsupported');const vertical=!!(flags&8),end=vertical?[a[0],b[1]]:[b[0],a[1]],width=Math.max(32,vertical?Math.abs(d[0]):Math.abs(d[1]))*(flags&16?-1:1),direction=vertical?Math.sign(d[1]):Math.sign(d[0]);if(!direction||cjKey(end)===A)throw Error('invalid transformer geometry');const shift=vertical?[width,0]:[0,width],is=cjNum(o[5],0);part=cjPart(is>0?'transformerSat':'transformer',[a,cjAdd(a,shift),end,cjAdd(end,shift)],{trInductance:Number(o[0]),trRatio:Number(o[1]),trCoupling:Math.min(.999999,cjNum(o[4],.999)),trResistance:.0001,trSecondaryResistance:.0001,...(is>0?{trSatCurrent:is,trCoerciveCurrent:0,trHysteresis:0}:{})})}
  else if(code==='159'){if(flags&~31||!Math.hypot(...d)||d[0]&&d[1])throw Error('unsupported analog switch geometry');const norm=Math.hypot(...d),side=(!!(flags&4)!==!!(flags&8))!==!!(flags&16)?-16:16,mid=cjMid(a,b),ctrl=cjAdd(mid,[-d[1]/norm*side,d[0]/norm*side]);part=cjPart('analogSwitch',[a,b,ctrl],{elSwitchRon:cjNum(o[0],20),elSwitchRoff:cjNum(o[1],1e10),elSwitchThreshold:cjNum(o[2],2.5),elSwitchInvert:!!(flags&1),logicPullDown:!!(flags&2)})}
  else if(code==='r')part=cjPart('resistor',[a,b],{r:Number(o[0])});
  else if(code==='c')part=cjPart('capacitor',[a,b],{capacitance:Number(o[0])*1e6,...(o[1]==='xml'?{elCapInitial:Number(o[2]),elCapESR:Number(o[3])}:{})});
  else if(code==='l'){if(flags&~3 || (o.length>2&&Number(o[2])!==0))throw Error('initial inductor current unsupported');const is=cjNum(o[3],0);part=cjPart(is>0?'inductorSat':'inductor',[a,b],{inductance:Number(o[0])*1000,windingResistance:.01,...(is>0?{trSatCurrent:is,trCoerciveCurrent:0,trHysteresis:0}:{})})}
  else if(code==='i'){if(Number(o[1])>0)throw Error('current source compliance model');part=cjPart('currentSource',[a,b],{elCurrent:Number(o[0])})}
  else if(code==='370')part=cjPart('ammeter',[a,b],{});
  else if(code==='z'){if(flags&2)throw Error('custom zener model');part=cjPart('zener',[a,b],{forwardVoltage:flags&1?Number(o[0]):.8,elBreakdown:Number(o[flags&1?1:0])})}
  else if(code==='d'){if(flags&2)throw Error('custom diode model');part=cjPart('diode',[a,b],{forwardVoltage:flags&1?Number(o[0]):.7})}
  else if(code==='162'){if(flags&2)throw Error('custom LED model');part=cjPart('led',[a,b],{forwardVoltage:flags&1?Number(o[0]):2})}
  else if(code==='S'){const norm=Math.hypot(...d),position=o[0]==='false'?0:o[0]==='true'?1:Number(o[0]);if(flags||!norm||o[1]==='true'||Number(o[2])!==0||!['2','false',undefined].includes(o[3])||![0,1].includes(position))throw Error('unsupported linked/center-off switch');const n=[16*d[1]/norm,-16*d[0]/norm];part=cjPart('spdt',[a,cjAdd(b,n),cjSub(b,n)],{initialClosed:position===1})}
  else if(code==='s')part=cjPart(o[1]==='true'?'no':'switch',[a,b],{initialClosed:o[0]==='false'||o[0]==='0'});
  else if(code==='v'){if(flags&~7)throw Error('custom voltage source');part=cjPart('battery',[b,a],{...cjWave(o,flags),...(o[6]==='xml'?{elSourceR:Number(o[7])}:{})})}
  else if(code==='R'||code==='172'||code==='170'){
   if(code==='R'&&flags&~7)throw Error('custom supply');
   // A rail's second drawing point is NOT an electrical node.
   // Separate its zero reference from other physical wires; it is still at 0 V.
   const k='@rail'+(++rail),args=code==='170'?{voltage:Number(o[2]),elFrequency:Number(o[0]),elWave:'sine'}:cjWave(o,flags,code==='172');
   if(code==='170'&&(!Number.isFinite(args.elFrequency)||args.elFrequency<=0||args.elFrequency>20000))throw Error('sweep starts outside native bandwidth');
   part=cjPart('battery',[a,b],{...args,cjRail:k,...(o[6]==='xml'?{elSourceR:Number(o[7])}:{})});parts.push(part,cjPart('earth',[b],{cjDirection:d,cjRailGround:k}));continue;
  }else if(code==='t'||code==='f'||code==='j'){
   if(d[0]!==0&&d[1]!==0)throw Error('diagonal transistor');
   const sign=d[1]===0?Math.sign(d[0]):Math.sign(d[1]),norm=Math.hypot(...d);
   if(norm===0)throw Error('empty transistor');
   const n=[d[1]/norm,-d[0]/norm];
   if(code==='t'){
    const pol=Number(o[0]);if(![1,-1].includes(pol)||o[4]&&o[4]!=='default')throw Error('custom BJT model');
    const h=16*sign*pol*(flags&1?-1:1),c=cjAdd(b,n.map(x=>x*h)),e=cjAdd(b,n.map(x=>-x*h));
    part=cjPart(pol>0?'bjtNPN':'bjtPNP',[a,c,e],{elBeta:cjNum(o[3],100)});
   }else{
    if(flags&64 || (o[2]&&Number(o[2])!==0))throw Error('MOSFET body/custom model');
    const pol=flags&1?-1:1,h=16*sign*(flags&8?-1:1),p1=cjAdd(b,n.map(x=>-x*h)),p2=cjAdd(b,n.map(x=>x*h));
    const vt=cjNum(o[0],code==='j'?-4:1.5),base=code==='j'?(pol>0?'jfetN':'jfetP'):(pol>0?'mosN':'mosP')+(vt<0?'Depletion':'');
    // Source/drain pins can interchange in the symmetric channel model; lead assignment retains upstream geometry.
    part=cjPart(base,[a,pol>0?p2:p1,pol>0?p1:p2],{semThreshold:Math.abs(vt),elMosK:cjNum(o[1],code==='j'?.00125:.02),...(code==='f'&&flags&4?{elBodyDiode:false}:{})});
   }
  }else if(code==='174'){
   // Legacy potentiometer encodes the wiper offset in the second coordinate.
   // This exact geometry covers ordinary horizontal/vertical pots on a 16px grid.
   const flip=!!(flags&2),horizontal=(Math.abs(d[0])>Math.abs(d[1]))!==flip;
   let end,offset;
   if(horizontal){end=[a[0]+32*Math.sign(d[0])*Math.ceil(Math.abs(d[0])/32),a[1]];offset=d[0]<0?d[1]:-d[1]}
   else{end=[a[0],a[1]+32*Math.sign(d[1])*Math.ceil(Math.abs(d[1])/32)];offset=d[1]>0?d[0]:-d[0]}
   if(!offset)offset=flags&4?-16:16;
   const delta=cjSub(end,a),norm=Math.hypot(...delta);if(!norm)throw Error('pot geometry');
   const wiper=cjAdd(cjMid(a,end),[delta[1]/norm*offset,-delta[0]/norm*offset]);
   part=cjPart('potentiometer',[a,end,wiper],{r:Number(o[0]),position:Number(o[1])*100});
  }else {unsupported.add(code);continue}
  parts.push(part);
 }
 if(unsupported.size)throw Error('unsupported: '+[...unsupported].sort().join(', '));
 if(!parts.length||!parts.some(p=>['battery','currentSource','logicInput','logicInput3'].includes(p.type)))throw Error('no supported generator');
 // Distinguish physical connections from coincident non-terminal drawing endpoints.
 const keys=parts.map(p=>p.pins.map((pin,i)=>p.args.cjRail&&i===1?p.args.cjRail:p.args.cjRailGround||cjKey(pin)));
 return {parts,wires,keys,nets:keys.map(ks=>ks.map(k=>u.root(k))),observations};
}
function cjMakeLayout(parsed,profile,name,bus=false){
 const p={format:'electrical-lab',version:2,profile,name,solver:'electronic',components:[],wires:[]};
 const seq={},cparts=[],map=new Map(),pinsByNet=new Map();let wi=0;
 const wire=(a,b)=>{if(cjKey(a)===cjKey(b))return;if(a[0]!==b[0]&&a[1]!==b[1])throw Error('nonorthogonal');p.wires.push({id:'CJW'+(++wi),a,b})};
 const path=(a,b,verticalFirst=false)=>{const mid=verticalFirst?[a[0],b[1]]:[b[0],a[1]];wire(a,mid);wire(mid,b)};
 const all=parsed.parts.flatMap(q=>q.pins).concat(parsed.wires.flat());
 const min=[Math.min(...all.map(v=>v[0])),Math.min(...all.map(v=>v[1]))];
 const scaled=a=>cjSnap([100+(a[0]-min[0])*5,100+(a[1]-min[1])*5]);
 const add=(type,x,y,rot,mirrorY,args)=>{const designator=catalog[type].tag||({battery:'G',earth:'E',resistor:'R',capacitor:'C',inductor:'L',diode:'D',led:'D',switch:'S',no:'S',potentiometer:'P'}[type]||'Q'),n=seq[designator]=(seq[designator]||0)+1,id='CJ'+designator+n;const c={id,type,x,y,rot,mirrorY,tag:designator+n,...args};p.components.push(c);return c};
 for(let i=0;i<parsed.parts.length;i++){
  const {type,pins,args:raw}=parsed.parts[i],{cjDirection,cjRail,cjRailGround,...args}=raw;
  const target=pins.map(scaled);let c;
  if(bus){
   if(parsed.parts.length>16)throw Error('fallback layout too large');
   c=add(type,140+i*200,140,0,false,args);
  }else if(type==='earth'){
   const dir=cjDirection||[0,16],rot=(cjRotate(dir)+3)%4,offset=ports({type,x:0,y:0,rot})[0];const center=cjSub(target[0],offset);c=add(type,...center,rot,false,args);
  }else{
   
   const poses=[];
   for(let rot=0;rot<4;rot++)for(const mirrorY of [false,true]){
    const offsets=ports({type,x:0,y:0,rot,mirrorY}),base=cjSnap(target.reduce((s,v,k)=>cjAdd(s,cjSub(v,offsets[k])),[0,0]).map(v=>v/target.length));
    const actual=offsets.map(v=>cjAdd(v,base)),cost=actual.reduce((sum,v,k)=>sum+cjLen(cjSub(v,target[k])),0);
    poses.push({base,rot,mirrorY,cost});
   }poses.sort((a,b)=>a.cost-b.cost);
   const best=poses[0];c=add(type,...best.base,best.rot,best.mirrorY,args);
  }
  const ps=ports(c);cparts.push(ps);
  for(let j=0;j<ps.length;j++){
   const k=parsed.keys[i][j],net=parsed.nets[i][j];
   if(bus){if(!pinsByNet.has(net))pinsByNet.set(net,[]);pinsByNet.get(net).push({p:ps[j],type,i,j});}
   else{const xy=target[j];path(ps[j],xy,ps.length===3&&j===1);map.set(k,xy)}
  }
 }
 if(bus){
  let line=0;
  for(const points of pinsByNet.values()){
   if(points.length<2)continue;
   const y=300+60*line++,xs=[];
   for(const {p:pin,type,i,j} of points){
    const cx=140+i*200;
    let xp=pin[0];
    if(type==='earth'){xp=cx-60;path(pin,[xp,pin[1]])}
    else if(['bjtNPN','bjtPNP','mosN','mosP'].includes(type)&&j===1){xp=cx+80;path(pin,[xp,pin[1]])}
    wire([xp,pin[1]],[xp,y]);xs.push(xp)
   }
   xs.sort((a,b)=>a-b);for(let j=1;j<xs.length;j++)wire([xs[j-1],y],[xs[j],y]);
  }
 }else for(const [a,b] of parsed.wires)path(scaled(a),scaled(b));
 p.wires=normalizeWireSegments(p.wires,p.components.flatMap(ports));
 // Prove mapped terminal connectivity is neither lost nor accidentally joined.
 const actual=cjUnion();for(const w of p.wires)actual.join(cjKey(w.a),cjKey(w.b));
 const fwd=new Map(),rev=new Map();
 for(let i=0;i<cparts.length;i++)for(let j=0;j<cparts[i].length;j++){
  const expected=parsed.nets[i][j],found=actual.root(cjKey(cparts[i][j]));
  if(fwd.has(expected)&&fwd.get(expected)!==found||rev.has(found)&&rev.get(found)!==expected)throw Error('layout connectivity mismatch');
  fwd.set(expected,found);rev.set(found,expected);
 }
 return validate(p);
}
// Compact, completely editable named-net layout. A repeated label specifies
// an ideal electrical node; it is not a screenshot or a hidden circuit.
function cjNamedLayout(parsed,profile,name){
 const p={format:'electrical-lab',version:2,profile,name,solver:'electronic',components:[],wires:[]},netNames=new Map(),counts=new Map(),physical=new Map();
 parsed.nets.flat().forEach(n=>counts.set(n,(counts.get(n)||0)+1));
 for(let i=0;i<parsed.parts.length;i++){
  const {type,args:raw}=parsed.parts[i],{cjDirection,cjRail,cjRailGround,...args}=raw;
  const c={type,id:'CJP'+i,tag:(catalog[type].tag||'Q')+(i+1),x:180+360*(i%6),y:180+360*Math.floor(i/6),rot:0,...args};
  p.components.push(c);
  for(const [j,pin] of ports(c).entries()){
   const n=parsed.nets[i][j],k=cjKey(pin);if(physical.has(k)&&physical.get(k)!==n)throw Error('named layout collision');physical.set(k,n);
   if(counts.get(n)<2)continue;
   if(!netNames.has(n))netNames.set(n,'N'+String(netNames.size+1).padStart(3,'0'));
   const rot=cjRotate(cjSub(pin,[c.x,c.y])),offset=ports({type:'sheetLink',x:0,y:0,rot})[0];
   p.components.push({type:'sheetLink',id:'CJN'+i+'_'+j,tag:netNames.get(n),rot,x:pin[0]-offset[0],y:pin[1]-offset[1]});
  }
 }
 return validate(p);
}
export function convertCircuitJsLegacy(raw,profile='iec',name='CircuitJS1'){
 const parsed=parseCircuitJsLegacy(raw.trimStart().startsWith('<')?cjXmlLegacy(raw):raw);
 if(parsed.observations.includes('named-node'))return cjNamedLayout(parsed,profile,name);
 let old,error;
 for(const bus of [false,true]){try{const p=cjMakeLayout(parsed,profile,name,bus);if(!new ElectronicSession(p).overLimit)return p;old??=p}catch(e){error=e}}
 try{return cjNamedLayout(parsed,profile,name)}catch(e){if(old)return old;throw Error((error?.message||'layout')+'; '+e.message)}
}
export function assertCircuitJsRunnable(project,steps=80){
 const run=new ElectronicSession(project);
 for(let i=0;i<steps;i++){const s=run.step();if(!s.stable||s.short||s.limit||s.blocked||!Object.values(s.current).every(Number.isFinite))throw Error('CircuitJS1: '+(s.electronicReason||'invalid circuit'))}
 return project;
}
