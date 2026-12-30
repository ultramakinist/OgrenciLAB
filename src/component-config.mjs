// SPDX-License-Identifier: GPL-3.0-only
import {pointOnWire} from './wire-topology.mjs';
import {catalog} from './catalog.mjs';
import {ports,key} from './engine.mjs';
import {defaultRotation,defaultMirror} from './profiles.mjs';

// Each palette item is a functional family. Real variant IDs remain intact
// for model behavior, rendering and existing project compatibility.
export const variantGroups=[
 {id:'bjt',type:'bjtNPN',tr:'Transistör (BJT)',en:'Transistor (BJT)',field:'semPolarityType',choices:[['bjtNPN','NPN','NPN'],['bjtPNP','PNP','PNP']]},
 {id:'mosfet',type:'mosN',tr:'MOSFET',en:'MOSFET',field:'componentModel',choices:[['mosN','N kanal · artırmalı','N-channel · enhancement'],['mosP','P kanal · artırmalı','P-channel · enhancement'],['mosNDepletion','N kanal · azaltmalı','N-channel · depletion'],['mosPDepletion','P kanal · azaltmalı','P-channel · depletion']]},

 {id:'jfet',type:'jfetN',tr:'JFET',en:'JFET',field:'componentModel',choices:[['jfetN','N kanal','N-channel'],['jfetP','P kanal','P-channel']]},
 {id:'diodes',type:'diode',tr:'Diyot',en:'Diode',field:'componentModel',choices:[['diode','Doğrultucu diyot','Rectifier diode'],['zener','Zener','Zener'],['led','LED','LED']]},
 {id:'thyristor',type:'scr',tr:'Tristör / triyak',en:'SCR / TRIAC',field:'componentModel',choices:[['scr','Tristör (SCR)','Thyristor (SCR)'],['triac','Triyak','TRIAC']]},
 {id:'inductors',type:'inductor',tr:'Endüktans',en:'Inductor',field:'componentModel',choices:[['inductor','Lineer','Linear'],['inductorSat','Doyumlu / histerezis','Saturable / hysteresis']]},
 {id:'transformers',type:'transformer',tr:'Transformatör',en:'Transformer',field:'componentModel',choices:[['transformer','Tek faz · lineer','Single phase · linear'],['transformerSat','Tek faz · doyumlu','Single phase · saturable'],['transformer3','Üç faz · lineer','Three phase · linear'],['transformer3Sat','Üç faz · doyumlu','Three phase · saturable']]},
 {id:'logicInput',type:'logicInput',tr:'Mantık girişi',en:'Logic input',field:'componentModel',choices:[['logicInput','0/1','0/1'],['logicInput3','0/1/2','0/1/2']]},
 {id:'logicProbe',type:'logicProbe',tr:'Mantık göstergesi',en:'Logic probe',field:'componentModel',choices:[['logicProbe','0/1','0/1'],['logicProbe3','0/1/2','0/1/2']]},
 ...['AND','NAND','OR','NOR','XOR','XNOR'].map(g=>({id:'gate'+g,type:'logic'+g+'2',tr:g+' kapısı',en:g+' gate',field:'componentModel',choices:[2,3,4].map(n=>['logic'+g+n,n+' giriş',n+' inputs'])})),
 {id:'electronicRelay',type:'elRelay1',tr:'Elektronik röle',en:'Electronic relay',field:'componentModel',choices:[1,2,3,4].map(n=>['elRelay'+n,n+' değiştirici',n+' changeovers'])},
 {id:'controlled',type:'vcvs',tr:'Kontrollü kaynaklar',en:'Controlled sources',field:'componentModel',choices:[['vcvs','VCVS · V/V','VCVS · V/V'],['vccs','VCCS · A/V','VCCS · A/V'],['ccvs','CCVS · V/A','CCVS · V/A'],['cccs','CCCS · A/A','CCCS · A/A'],['ccII','CCII akım taşıyıcı','CCII current conveyor']]},
 {id:'binaryCounter',type:'counter4',tr:'İkili sayaç',en:'Binary counter',field:'componentModel',choices:[2,3,4,5,6,8].map(n=>['counter'+n,n+' bit',n+' bits'])},
 {id:'numericDisplay',type:'display4',tr:'Sayısal gösterge',en:'Numerical display',field:'componentModel',choices:[2,3,4,5,6,8].map(n=>['display'+n,n+' bit',n+' bits'])},
 {id:'flipD',type:'flipD',tr:'D flip-flop',en:'D flip-flop',field:'componentModel',choices:[['flipD','Standart','Standard'],['flipDR','Reset girişli','With reset']]},
 {id:'flipJK',type:'flipJK',tr:'JK flip-flop',en:'JK flip-flop',field:'componentModel',choices:[['flipJK','Standart','Standard'],['flipJKR','Reset girişli','With reset']]},
 {id:'pushbutton',type:'no',tr:'Buton',en:'Pushbutton',field:'contactArrangement',choices:[['no','NO','NO'],['nc','NC','NC'],['comboButton','NO + NC','NO + NC']]},
 {id:'maintained',type:'switch',tr:'Kalıcı şalter',en:'Maintained switch',field:'poles',choices:[['switch','1 kutup','1 pole'],['switch2','2 kutup','2 poles'],['switch3','3 kutup','3 poles'],['spdt','Değiştirici','Changeover']]},
 {id:'auxiliary',type:'contact',tr:'Yardımcı kontak',en:'Auxiliary contact',field:'contactArrangement',choices:[['contact','NO','NO'],['contactNC','NC','NC'],['contactCombo','NO + NC','NO + NC'],['contactCO','Değiştirici','Changeover']]},
 {id:'contactor',type:'contact3',tr:'Kontaktör ana kontakları',en:'Contactor main contacts',field:'poles',choices:[['contact2','2 kutup','2 poles'],['contact3','3 kutup','3 poles'],['contact4','4 kutup','4 poles']]},
 {id:'coil',type:'coil',tr:'Röle / kontaktör bobini',en:'Relay / contactor coil',field:'coilType',choices:[['coil','DC bobin','DC coil'],['acCoil','AC bobin','AC coil']]},
 {id:'timer',type:'timerOn',tr:'Zaman rölesi',en:'Timer relay',field:'timerMode',choices:[['timerOn','DC TON – Çekmede gecikmeli','DC TON – On-delay'],['timerOff','DC TOF – Bırakmada gecikmeli','DC TOF – Off-delay'],['acTimerOn','AC TON – Çekmede gecikmeli','AC TON – On-delay'],['acTimerOff','AC TOF – Bırakmada gecikmeli','AC TOF – Off-delay']]},
 {id:'timerContact',type:'timerNO',tr:'Zaman rölesi kontağı',en:'Timer relay contact',field:'contactArrangement',choices:[['timerNO','NO','NO'],['timerNC','NC','NC']]},
 {id:'fuse',type:'fuse',tr:'Sigorta',en:'Fuse',field:'poles',choices:[['fuse','1 kutup','1 pole'],['fuse3','3 kutup','3 poles']]},
 {id:'breaker',type:'breaker',tr:'Otomatik sigorta',en:'Circuit breaker',field:'poles',choices:[['breaker','1 kutup','1 pole'],['breaker2','2 kutup','2 poles'],['breaker3','3 kutup','3 poles']]},
 {id:'overloadContact',type:'overloadNC',tr:'Termik yardımcı kontağı',en:'Overload auxiliary contact',field:'contactArrangement',choices:[['overloadNC','NC 95–96','NC 95–96'],['overloadNO','NO 97–98','NO 97–98']]}
];
export function variantGroup(type){return variantGroups.find(g=>g.choices.some(([k])=>k===type))||null}
export const lampTypes=['lamp','lampGreen','lampRed'];
export const lampColors=[
 ['#ffdd68','Sarı','Yellow'],['#86d9a3','Yeşil','Green'],['#ff9c9a','Kırmızı','Red'],
 ['#83c8f8','Mavi','Blue'],['#ffb779','Turuncu','Orange'],['#ffffff','Beyaz','White']
];
export function lampColorOf(c){return c.lampColor||catalog[c.type]?.color||'#ffdd68'}
export function componentTools(){
 const grouped=new Set([...variantGroups.flatMap(g=>g.choices.map(([k])=>k)),...lampTypes]);
 const other=Object.entries(catalog).filter(([type,d])=>d.category!=='sensor'&&!grouped.has(type)).map(([type,d])=>({type,tr:d.tr,en:d.en,category:d.category,model:d.model,search:d.tr+' '+d.en+' '+type}));
 const groups=variantGroups.map(g=>({...g,category:catalog[g.type].category,model:'sim',configurable:true,search:g.tr+' '+g.en+' '+g.choices.map(([k])=>catalog[k].tr+' '+catalog[k].en+' '+k).join(' ')}));
 const lamp={type:'lamp',tr:'Sinyal lambası',en:'Pilot lamp',category:'signal',model:'sim',configurable:true,search:'Sinyal lambası Pilot lamp '+lampTypes.map(k=>catalog[k].tr+' '+catalog[k].en).join(' ')+' '+lampColors.map(x=>x.slice(1).join(' ')).join(' ')};
 return [...other,...groups,lamp];
}
export function componentVariantChange(project,c,type){
 const g=variantGroup(c.type);if(!g||!g.choices.some(([k])=>k===type))return {ok:false,reason:'badVariant'};
 if(type===c.type)return {ok:true,changes:null};
 const current=catalog[c.type],next=catalog[type];
 const same=current.ports.length===next.ports.length&&current.ports.every((p,i)=>key(p)===key(next.ports[i]));
 if(same){const changes={type};if(current.coil&&next.coil&&!!current.acOnly!==!!next.acOnly){changes.r=next.r;changes.acNominal=next.acOnly?(next.acNominal??230):undefined;changes.dcNominal=next.acOnly?undefined:24;}return {ok:true,changes};}
 const oldPorts=ports(c),touches=p=>project.wires.some(w=>pointOnWire(p,w));
 const nearby=new Set(project.components.filter(x=>x.id!==c.id).flatMap(x=>ports(x).map(key)));
 if(oldPorts.some(p=>touches(p)||nearby.has(key(p))))return {ok:false,reason:'variantDisconnect'};
 const changes={type,rot:defaultRotation(type,project.profile),mirrorY:defaultMirror(type,project.profile)};
 if(ports({...c,...changes}).some(p=>touches(p)||nearby.has(key(p))))return {ok:false,reason:'variantCollision'};
 return {ok:true,changes};
}

// Display organization is independent of the component's electrical category.
export function paletteCategory(tool){const d=catalog[tool.type];return ['logicInput','logicProbe'].includes(d.kind)?'passive':tool.category}
export const paletteSections={
 passive:[['passives','Pasif elemanlar','Passive components'],['diodes','Diyotlar','Diodes'],['transistors','Transistörler ve güç elektroniği','Transistors & power electronics'],['analog','Analog ve op-amp','Analog & op-amps'],['logic','Mantık kapıları ve giriş/çıkış','Logic gates & I/O'],['sequential','Flip-flop ve sayaçlar','Flip-flops & counters'],['timing','Zamanlayıcı entegreler','Timer ICs']],
 supply:[['sources','AC / DC beslemeler','AC / DC sources'],['transformer','Transformatör ve güç dönüşümü','Transformers & power conversion'],['signal','Sinyal ve darbe kaynakları','Signal & pulse sources']],
 motor:[['acmotor','AC motorlar','AC motors'],['dcmotor','DC ve adım motorları','DC & stepper motors'],['servo','Servo ve sürücüler','Servo & drives']]
};
export function paletteSection(tool){const d=catalog[tool.type],cat=paletteCategory(tool);if(cat==='passive'){
 if(d.kind==='diode')return 'diodes';if(d.kind==='semiconductor')return 'transistors';if(['opAmp','analogSwitch','controlled','electronicRelay'].includes(d.kind))return 'analog';if(['logicGate','logicInput','logicProbe','numericDisplay'].includes(d.kind))return 'logic';if(d.kind==='digitalState')return d.seqOp==='555'?'timing':'sequential';return 'passives';
 }if(cat==='supply')return d.kind==='transformer'||['rectifier','psu'].includes(tool.type)?'transformer':d.kind==='currentSource'||['pulse','servoPulse'].includes(tool.type)?'signal':'sources';
 if(cat==='motor')return ['servo','pwmServo'].includes(d.kind)||tool.type==='vfd'?'servo':['motor','stepper'].includes(d.kind)?'dcmotor':'acmotor';return null
}
