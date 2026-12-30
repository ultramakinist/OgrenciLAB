// SPDX-License-Identifier: GPL-3.0-only
// Independent, extensible component definitions. Shapes are original conventional
// educational drafts, not copied from an IEC/IEEE publication or proprietary library.
import {imDefaults} from './induction.mjs';
const P2=[[-40,0],[40,0]], P4=[[-40,-20],[-40,20],[40,-20],[40,20]], P6=[[-40,-20],[-40,0],[-40,20],[40,-20],[40,0],[40,20]], P8=[[-40,-40],[-40,-20],[-40,20],[-40,40],[40,-40],[40,-20],[40,20],[40,40]];
const terminalPairs=n=>Array.from({length:n},(_,i)=>[i,i+n]);
const def=(category,tr,en,tag,ports,kind,shape,extra={})=>({category,tr,en,tag,ports,kind,shape,model:kind==='drawing'?'drawing':'sim',...extra});
const names=(n)=>n===1?['1','2']:Array.from({length:n*2},(_,i)=>String(i<n?i*2+1:(i-n)*2+2));
export const catalog={
 pos:def('supply','DC besleme +24 V','DC supply +24 V','V',[[0,20]],'source','positive',{v:24,voltageAdjustable:true,terminals:['+']}),
 neg:def('supply','DC dönüş 0 V','DC return 0 V','0V',[[0,-20]],'source','negative',{v:0,terminals:['−']}),
 pulseDC:def('supply','DC darbe üreteci (0–V)','DC pulse generator (0–V)','G',P2,'source','pulse',{sourceValues:[5,0],voltage:5,frequency:20,dutyCycle:50,voltageAdjustable:true,terminals:['P','0V']}),
 servoPulse:def('supply','PWM servo darbe üreteci (50 Hz)','PWM servo pulse generator (50 Hz)','G',P2,'source','servoPulse',{sourceValues:[5,0],voltage:5,pulseWidthMs:1.5,voltageAdjustable:true,terminals:['PWM','0V']}),
 logicInput:def('supply','Mantık girişi (0/1)','Logic input (0/1)','IN',[[40,0]],'logicInput','logicInput',{electronicOnly:true,logicHigh:5,logicLow:0,latched:true,terminals:['Q']}),
 logicInput3:def('supply','Üç durumlu mantık girişi (0/1/2)','Ternary logic input (0/1/2)','IN',[[40,0]],'logicInput','logicInput',{electronicOnly:true,logicHigh:5,logicLow:0,ternary:true,latched:true,terminals:['Q']}),
 logicProbe3:def('signal','Üç durumlu mantık göstergesi','Ternary logic indicator','OUT',[[-40,0]],'logicProbe','logicProbe',{electronicOnly:true,logicThreshold:2.5,ternary:true,terminals:['I']}),
 logicProbe:def('signal','Mantık göstergesi (0/1)','Logic indicator (0/1)','OUT',[[-40,0]],'logicProbe','logicProbe',{electronicOnly:true,logicThreshold:2.5,terminals:['I']}),
 opAmp:def('passive','İşlemsel yükselteç (Op-Amp)','Operational amplifier','U',[[-40,-20],[-40,20],[40,0]],'opAmp','opAmp',{electronicOnly:true,opGain:100000,opMax:15,opMin:-15,terminals:['−','+','Q']}),
 logicNot:def('passive','NOT · DEĞİL','NOT gate','U',P2,'logicGate','logicGate',{electronicOnly:true,logicOp:'NOT',logicHigh:5,terminals:['I','Q']}),
 ...Object.fromEntries(['AND','NAND','OR','NOR','XOR','XNOR'].flatMap(op=>[2,3,4].map(n=>['logic'+op+n,def('passive',op+' · '+n+' giriş',op+' · '+n+' inputs','U',[...Array.from({length:n},(_,i)=>[-40,(i-Math.floor(n/2)+(n%2===0&&i>=n/2?1:0))*20]),[40,0]],'logicGate','logicGate',{electronicOnly:true,logicOp:op,logicHigh:5,terminals:[...Array.from({length:n},(_,i)=>'I'+(i+1)),'Q']})]))),
 flipD:def('passive','D flip-flop','D flip-flop','U',[[-40,-20],[40,-20],[40,20],[-40,20]],'digitalState','digitalState',{electronicOnly:true,seqOp:'D',seqClock:3,seqOutputs:[1,2],logicHigh:5,terminals:['D','Q','Q̅','CLK']}),
 flipDR:def('passive','D flip-flop (reset)','D flip-flop with reset','U',[[-40,-20],[40,-20],[40,20],[-40,0],[-40,20]],'digitalState','digitalState',{electronicOnly:true,seqOp:'D',seqClock:3,seqReset:4,seqOutputs:[1,2],logicHigh:5,terminals:['D','Q','Q̅','CLK','R']}),
 flipJK:def('passive','JK flip-flop','JK flip-flop','U',[[-40,-20],[-40,0],[-40,20],[40,-20],[40,20]],'digitalState','digitalState',{electronicOnly:true,seqOp:'JK',seqClock:1,seqOutputs:[3,4],logicHigh:5,seqFalling:true,terminals:['J','CLK','K','Q','Q̅']}),
 flipJKR:def('passive','JK flip-flop (reset)','JK flip-flop with reset','U',[[-40,-20],[-40,0],[-40,20],[40,-20],[40,20],[40,0]],'digitalState','digitalState',{electronicOnly:true,seqOp:'JK',seqClock:1,seqReset:5,seqOutputs:[3,4],logicHigh:5,seqFalling:true,terminals:['J','CLK','K','Q','Q̅','R']}),
 latchSR:def('passive','SR mandal','SR latch','U',[[-40,-20],[-40,20],[40,-20],[40,20]],'digitalState','digitalState',{electronicOnly:true,seqOp:'SR',seqOutputs:[2,3],logicHigh:5,terminals:['S','R','Q','Q̅']}),
 counter4:def('passive','4 bit ikili sayaç','4-bit binary counter','U',[[-40,-40],[-40,40],[40,-40],[40,-20],[40,20],[40,40]],'digitalState','digitalState',{electronicOnly:true,seqOp:'counter',seqClock:0,seqReset:1,seqOutputs:[2,3,4,5],logicHigh:5,terminals:['CLK','R','Q3','Q2','Q1','Q0']}),
 ...Object.fromEntries([2,3,5,6,8].map(n=>['counter'+n,def('passive',n+' bit ikili sayaç',n+'-bit binary counter','U',[[-40,-20*(n-1)],[-40,20*(n-1)],...Array.from({length:n},(_,i)=>[40,(2*i-n+1)*20])],'digitalState','digitalState',{electronicOnly:true,seqOp:'counter',seqClock:0,seqReset:1,seqOutputs:Array.from({length:n},(_,i)=>i+2),logicHigh:5,terminals:['CLK','R',...Array.from({length:n},(_,i)=>'Q'+(n-1-i))]})])),
 ring10:def('passive','10 çıkışlı halka sayıcı','10-output ring counter','U',[[-40,-20],[-40,20],[-40,60],...Array.from({length:10},(_,i)=>[40,(i*2-9)*20])],'digitalState','digitalState',{electronicOnly:true,seqOp:'ring',seqClock:0,seqReset:1,seqInhibit:2,seqOutputs:Array.from({length:10},(_,i)=>i+3),logicHigh:5,terminals:['CLK','R','CE',...Array.from({length:10},(_,i)=>'Q'+i)]}),
 timer555:def('passive','555 zamanlayıcı (8 uç)','555 timer (8 pins)','U',[[-40,-20],[-40,20],[-40,40],[0,-60],[0,60],[40,0],[40,-20],[20,60]],'digitalState','timer555',{electronicOnly:true,seqOp:'555',seqOutputs:[5],terminals:['DIS','TRIG','THR','VCC','CTRL','OUT','RESET','GND']}),
 analogSwitch:def('passive','Analog elektronik anahtar','Analog electronic switch','U',[[ -40,0],[40,0],[0,40]],'analogSwitch','analogSwitch',{electronicOnly:true,terminals:['A','B','C'],elSwitchRon:20,elSwitchRoff:1e10,elSwitchThreshold:2.5}),
 ccII:def('passive','CCII akım taşıyıcı','CCII current conveyor','U',[[-40,-20],[-40,20],[40,0]],'controlled','controlled',{electronicOnly:true,controlOp:'CCII',elGain:1,terminals:['X','Y','Z']}),
 vcvs:def('passive','Gerilim kontrollü gerilim kaynağı (VCVS)','Voltage-controlled voltage source','G',P4,'controlled','controlled',{electronicOnly:true,controlOp:'VCVS',elGain:2,terminals:['C+','C−','O+','O−']}),
 vccs:def('passive','Gerilim kontrollü akım kaynağı (VCCS)','Voltage-controlled current source','G',P4,'controlled','controlled',{electronicOnly:true,controlOp:'VCCS',elGain:.01,terminals:['C+','C−','O+','O−']}),
 cccs:def('passive','Akım kontrollü akım kaynağı (CCCS)','Current-controlled current source','G',P4,'controlled','controlled',{electronicOnly:true,controlOp:'CCCS',elGain:2,terminals:['C+','C−','O+','O−']}),
 ccvs:def('passive','Akım kontrollü gerilim kaynağı (CCVS)','Current-controlled voltage source','G',P4,'controlled','controlled',{electronicOnly:true,controlOp:'CCVS',elGain:100,terminals:['C+','C−','O+','O−']}),
 ...Object.fromEntries([1,2,3,4].map(n=>['elRelay'+n,def('passive','Elektronik röle · '+n+' değiştirici','Electronic relay · '+n+' changeovers','K',[...Array.from({length:n},(_,i)=>[[-40,80*i-40*(n-1)],[40,80*i-40*(n-1)-20],[40,80*i-40*(n-1)+20]]).flat(),[-20,40*n+20],[20,40*n+20]],'electronicRelay','electronicRelay',{electronicOnly:true,elRelayPoles:n,inductance:100,windingResistance:50,elRelayOn:.02,elRelayOff:.02,elRelayDelay:.005,elSwitchRon:.05,elSwitchRoff:1e6,terminals:[...Array.from({length:n},(_,i)=>['C'+(i+1),'NC'+(i+1),'NO'+(i+1)]).flat(),'A1','A2']})])),
 spdt:def('control','Değiştirici anahtar (SPDT)','Changeover switch (SPDT)','S',[[-40,0],[40,-20],[40,20]],'switch','changeover',{terminals:['C','1','2'],pairs:[[0,1],[0,2]],normals:[true,false],latched:true,actuator:'selector'}),
 ...Object.fromEntries([2,3,4,5,6,8].map(n=>['display'+n,def('passive',n+' bit sayısal gösterge',n+'-bit numerical display','U',Array.from({length:n},(_,i)=>[-40,(2*i-n+1)*20]),'numericDisplay','numericDisplay',{electronicOnly:true,logicThreshold:2.5,displayBase:10,terminals:Array.from({length:n},(_,i)=>'I'+i)})])),
 currentSource:def('supply','DC akım kaynağı','DC current source','I',P2,'currentSource','currentSource',{elCurrent:.01,electronicOnly:true,terminals:['1','2']}),
 battery:def('supply','Ayarlanabilir DC kaynak','Adjustable DC source','G',P2,'source','battery',{sourceValues:[24,0],voltageAdjustable:true,terminals:['+','−']}),
 earth:def('supply','Toprak referansı','Ground reference','E',[[0,-20]],'source','earth',{v:0,terminals:['E'],note:'0 V eğitim referansı; gerçek PE bağlantısı değildir.'}),
 ac1:def('supply','Tek faz AC besleme','Single-phase AC supply','X',[[0,20],[20,20]],'acsource','ac1',{terminals:['L','N'],acVoltage:230,acFrequency:50}),
 ac3:def('supply','Üç faz AC besleme','Three-phase AC supply','X',[[-40,20],[-20,20],[0,20],[20,20],[40,20]],'acsource','ac3',{terminals:['L1','L2','L3','N','PE'],acVoltage:400,acFrequency:50,phaseSequence:'ABC'}),
 pe:def('supply','Koruyucu toprak PE','Protective earth PE','PE',[[0,-20]],'drawing','pe',{terminals:['PE']}),
 transformer:def('supply','Tek faz transformatör','Single-phase transformer','T',P4,'transformer','transformer',{terminals:['P1','P2','S1','S2'],trInductance:10,trRatio:0.104347826,trCoupling:.9995,trResistance:.5,trSecondaryResistance:.05,trPhases:1}),
 transformerSat:def('supply','Doyumlu transformatör','Saturable transformer','T',P4,'transformer','transformer',{electronicOnly:true,magneticCore:true,trSatCurrent:.08,trCoerciveCurrent:.008,trHysteresis:.35,terminals:['P1','P2','S1','S2'],trInductance:10,trRatio:0.104347826,trCoupling:.9995,trResistance:.5,trSecondaryResistance:.05,trPhases:1}),
 transformer3:def('supply','Üç faz transformatör (12 uç)','Three-phase transformer (12 terminals)','T',[...Array.from({length:6},(_,i)=>[-40,(i-3)*40]),...Array.from({length:6},(_,i)=>[40,(i-3)*40])],'transformer','transformer',{terminals:['U1','U2','V1','V2','W1','W2','u1','u2','v1','v2','w1','w2'],trInductance:10,trRatio:.25,trCoupling:.9995,trResistance:.5,trSecondaryResistance:.05,trPhases:3}),
 transformer3Sat:def('supply','Üç faz doyumlu transformatör','Three-phase saturable transformer','T',[...Array.from({length:6},(_,i)=>[-40,(i-3)*40]),...Array.from({length:6},(_,i)=>[40,(i-3)*40])],'transformer','transformer',{electronicOnly:true,magneticCore:true,trSatCurrent:.08,trCoerciveCurrent:.008,trHysteresis:.35,terminals:['U1','U2','V1','V2','W1','W2','u1','u2','v1','v2','w1','w2'],trInductance:10,trRatio:.25,trCoupling:.9995,trResistance:.5,trSecondaryResistance:.05,trPhases:3}),
 rectifier:def('supply','Köprü doğrultucu','Bridge rectifier','V',[[0,-40],[0,40],[-40,0],[40,0]],'drawing','rectifier',{terminals:['+','−','~','~']}),
 psu:def('supply','AC/DC güç kaynağı','AC/DC power supply','G',P4,'drawing','psu',{terminals:['L','N','+','−']}),
 no:def('control','NO buton','NO pushbutton','S',P2,'switch','contact',{terminals:['13','14'],actuator:'push',normal:false}),
 nc:def('control','NC buton','NC pushbutton','S',P2,'switch','contact',{terminals:['11','12'],actuator:'push',normal:true}),
 comboButton:def('control','NO + NC buton','NO + NC pushbutton','S',P4,'switch','contact',{terminals:['13','11','14','12'],pairs:[[0,2],[1,3]],normals:[false,true],actuator:'push'}),
 estop:def('control','Acil stop (NC)','Emergency stop (NC)','S',P2,'switch','contact',{terminals:['11','12'],actuator:'mushroom',normal:true,latched:true}),
 switch:def('control','Kalıcı şalter','Maintained switch','Q',P2,'switch','contact',{terminals:['1','2'],actuator:'selector',normal:false,latched:true}),
 switch2:def('control','Çift kutuplu şalter','Double-pole switch','Q',P4,'switch','contact',{terminals:names(2),pairs:terminalPairs(2),actuator:'selector',normal:false,latched:true}),
 switch3:def('control','Üç kutuplu şalter','Three-pole switch','Q',P6,'switch','contact',{terminals:names(3),pairs:terminalPairs(3),actuator:'selector',normal:false,latched:true}),
 changeover:def('control','Değiştirici şalter','Changeover switch','S',[[-40,0],[40,-20],[40,20]],'switch','changeover',{terminals:['11','12','14'],pairs:[[0,1],[0,2]],normals:[true,false],latched:true}),
 limitNO:def('sensor','Sınır anahtarı NO','Limit switch NO','B',P2,'switch','contact',{terminals:['13','14'],normal:false,actuator:'limit'}),
 limitNC:def('sensor','Sınır anahtarı NC','Limit switch NC','B',P2,'switch','contact',{terminals:['11','12'],normal:true,actuator:'limit'}),
 proxNO:def('sensor','Yaklaşım sensörü NO','Proximity switch NO','B',P2,'switch','sensor',{terminals:['1','2'],normal:false,actuator:'sensor'}),
 proxNC:def('sensor','Yaklaşım sensörü NC','Proximity switch NC','B',P2,'switch','sensor',{terminals:['1','2'],normal:true,actuator:'sensor'}),
 pressure:def('sensor','Basınç şalteri NO','Pressure switch NO','B',P2,'switch','sensor',{terminals:['1','2'],normal:false,mark:'P',actuator:'sensor'}),
 temp:def('sensor','Sıcaklık şalteri NC','Temperature switch NC','B',P2,'switch','sensor',{terminals:['1','2'],normal:true,mark:'T',actuator:'sensor'}),
 level:def('sensor','Seviye şalteri NO','Level switch NO','B',P2,'switch','sensor',{terminals:['1','2'],normal:false,mark:'L',actuator:'sensor'}),
 contact:def('contact','NO yardımcı kontak','NO auxiliary contact','K',P2,'relay','contact',{terminals:['13','14'],normal:false}),
 contactNC:def('contact','NC yardımcı kontak','NC auxiliary contact','K',P2,'relay','contact',{terminals:['11','12'],normal:true}),
 contactCombo:def('contact','NO + NC yardımcı kontak','NO + NC auxiliary contact','K',P4,'relay','contact',{terminals:['13','11','14','12'],pairs:[[0,2],[1,3]],normals:[false,true]}),
 contactCO:def('contact','Değiştirici yardımcı kontak','Changeover auxiliary contact','K',[[-40,0],[40,-20],[40,20]],'relay','changeover',{terminals:['11','12','14'],pairs:[[0,1],[0,2]],normals:[true,false]}),
 contact2:def('contact','Kontaktör 2 kutup','Contactor 2 poles','K',P4,'relay','contact',{terminals:names(2),pairs:terminalPairs(2),normal:false,power:true}),
 contact3:def('contact','Kontaktör 3 kutup','Contactor 3 poles','K',P6,'relay','contact',{terminals:names(3),pairs:terminalPairs(3),normal:false,power:true}),
 contact4:def('contact','Kontaktör 4 kutup','Contactor 4 poles','K',P8,'relay','contact',{terminals:names(4),pairs:terminalPairs(4),normal:false,power:true}),
 timerNO:def('contact','Zaman rölesi NO kontağı','Timer relay NO contact','KT',P2,'relay','contact',{terminals:['15','18'],normal:false,timing:true}),
 timerNC:def('contact','Zaman rölesi NC kontağı','Timer relay NC contact','KT',P2,'relay','contact',{terminals:['15','16'],normal:true,timing:true}),
 coil:def('relay','Röle bobini','Relay coil','K',P2,'load','coil',{terminals:['A1','A2'],r:120,coil:true}),
 acCoil:def('relay','AC röle / kontaktör bobini','AC relay / contactor coil','K',P2,'load','coil',{terminals:['A1','A2'],r:2300,coil:true,acOnly:true,acNominal:230}),
 solenoid:def('relay','Solenoid bobini 24 V','Solenoid coil 24 V','Y',P2,'load','solenoid',{terminals:['A1','A2'],r:96,coil:true}),
 timerOn:def('relay','Çekmede gecikmeli (TON)','On-delay timer (TON)','KT',P2,'load','timer',{terminals:['A1','A2'],r:120,coil:true,timer:'TON',delay:2}),
 timerOff:def('relay','Bırakmada gecikmeli (TOF)','Off-delay timer (TOF)','KT',P2,'load','timer',{terminals:['A1','A2'],r:120,coil:true,timer:'TOF',delay:2}),
 acTimerOn:def('relay','AC zaman rölesi TON','AC on-delay timer','KT',P2,'load','timer',{terminals:['A1','A2'],r:2300,coil:true,acOnly:true,acNominal:230,timer:'TON',delay:2}),
 acTimerOff:def('relay','AC zaman rölesi TOF','AC off-delay timer','KT',P2,'load','timer',{terminals:['A1','A2'],r:2300,coil:true,acOnly:true,acNominal:230,timer:'TOF',delay:2}),
 fuse:def('protection','Sigorta 1P','Fuse 1P','F',P2,'protection','fuse',{terminals:['1','2'],rating:1,pairs:[[0,1]]}),
 fuse3:def('protection','Sigorta 3P','Fuse 3P','F',P6,'protection','fuse',{terminals:names(3),rating:1,pairs:terminalPairs(3)}),
 breaker:def('protection','Otomatik sigorta 1P','Circuit breaker 1P','Q',P2,'protection','breaker',{terminals:['1','2'],rating:1,pairs:[[0,1]],latched:true}),
 breaker2:def('protection','Otomatik sigorta 2P','Circuit breaker 2P','Q',P4,'protection','breaker',{terminals:names(2),rating:1,pairs:terminalPairs(2),latched:true}),
 breaker3:def('protection','Otomatik sigorta 3P','Circuit breaker 3P','Q',P6,'protection','breaker',{terminals:names(3),rating:1,pairs:terminalPairs(3),latched:true}),
 overload:def('protection','Termik röle (3P)','Overload relay (3P)','F',P6,'protection','overload',{terminals:names(3),rating:1,pairs:terminalPairs(3)}),
 phaseRelay:def('protection','Faz koruma rölesi','Phase monitoring relay','K',[[-40,-20],[-40,0],[-40,20]],'phaseMonitor','phaseRelay',{terminals:['L1','L2','L3'],acOnly:true,phaseNominal:400,phaseUnder:75,phaseOver:120,phaseImbalance:5,phaseDelay:.5,phaseRecovery:.3,phaseExpected:'ABC'}),
 overloadNC:def('protection','Termik NC 95–96','Overload NC 95–96','F',P2,'relay','contact',{terminals:['95','96'],normal:true,protectionFeedback:true}),
 overloadNO:def('protection','Termik NO 97–98','Overload NO 97–98','F',P2,'relay','contact',{terminals:['97','98'],normal:false,protectionFeedback:true}),
 rcd:def('protection','Kaçak akım rölesi 2P','RCD 2P','Q',P4,'drawing','rcd',{terminals:names(2)}),
 motorProt:def('protection','Motor koruma şalteri 3P','Motor protection switch 3P','Q',P6,'protection','motorProt',{terminals:names(3),rating:10,pairs:terminalPairs(3),latched:true,protClass:10,protPhaseSensitive:true}),
 surge:def('protection','Parafudr','Surge protective device','F',P4,'drawing','surge',{terminals:['1','2','3','4']}),
 lamp:def('signal','Sinyal lambası','Pilot lamp','H',P2,'load','lamp',{terminals:['X1','X2'],r:240,color:'#ffdd68'}),
 lampGreen:def('signal','Yeşil sinyal lambası','Green pilot lamp','H',P2,'load','lamp',{terminals:['X1','X2'],r:240,color:'#86d9a3'}),
 lampRed:def('signal','Kırmızı sinyal lambası','Red pilot lamp','H',P2,'load','lamp',{terminals:['X1','X2'],r:240,color:'#ff9c9a'}),
 buzzer:def('signal','Buzzer (görsel durum)','Buzzer (visual status)','H',P2,'load','buzzer',{terminals:['X1','X2'],r:240}),
 resistor:def('passive','Direnç','Resistor','R',P2,'load','resistor',{terminals:['1','2'],r:100}),
 potentiometer:def('passive','Potansiyometre (3 uç)','Potentiometer (3 terminals)','R',[[-40,0],[40,0],[0,40]],'potentiometer','potentiometer',{terminals:['1','3','2'],r:1000,position:50,potContact:.1,potWatt:.25,potTaper:'linear'}),
 heater:def('passive','Isıtıcı (direnç modeli)','Heater (resistive model)','R',P2,'load','heater',{terminals:['1','2'],r:48}),
 capacitor:def('passive','Kondansatör','Capacitor','C',P2,'capacitor','capacitor',{terminals:['1','2'],capacitance:1000}),
 inductor:def('passive','Endüktans','Inductor','L',P2,'inductor','inductor',{terminals:['1','2'],inductance:100,windingResistance:1}),
inductorSat:def('passive','Doyumlu endüktans','Saturable inductor','L',P2,'magneticInductor','inductor',{electronicOnly:true,magneticCore:true,trSatCurrent:.5,trCoerciveCurrent:.05,trHysteresis:.35,terminals:['1','2'],inductance:100,windingResistance:1}),
 zener:def('passive','Zener diyot','Zener diode','D',P2,'diode','zener',{terminals:['A','K'],forwardVoltage:.8,onResistance:1,elBreakdown:5.6,electronicOnly:true}),
 diode:def('passive','Diyot','Diode','D',P2,'diode','diode',{terminals:['A','K'],forwardVoltage:.7,onResistance:1}),
 led:def('passive','LED','LED','D',P2,'diode','led',{terminals:['A','K'],forwardVoltage:2,onResistance:2,maxCurrent:.02}),
 bjtNPN:def('passive','NPN transistör','NPN transistor','Q',[[-40,0],[20,-40],[20,40]],'semiconductor','bjt',{terminals:['B','C','E'],semKind:'bjt',semPolarity:1,semGateCurrent:.002,semOnResistance:2}),
 bjtPNP:def('passive','PNP transistör','PNP transistor','Q',[[-40,0],[20,-40],[20,40]],'semiconductor','bjt',{terminals:['B','C','E'],semKind:'bjt',semPolarity:-1,semGateCurrent:.002,semOnResistance:2}),
 mosN:def('passive','N kanal MOSFET (enhancement)','N-channel enhancement MOSFET','Q',[[-40,0],[20,-40],[20,40]],'semiconductor','mosfet',{terminals:['G','D','S'],semKind:'mos',semPolarity:1,semThreshold:3,semOnResistance:.2}),
 mosP:def('passive','P kanal MOSFET (enhancement)','P-channel enhancement MOSFET','Q',[[-40,0],[20,-40],[20,40]],'semiconductor','mosfet',{terminals:['G','D','S'],semKind:'mos',semPolarity:-1,semThreshold:3,semOnResistance:.2}),
 mosNDepletion:def('passive','N kanal MOSFET (depletion)','N-channel depletion MOSFET','Q',[[-40,0],[20,-40],[20,40]],'semiconductor','mosfet',{electronicOnly:true,terminals:['G','D','S'],semKind:'mos',semPolarity:1,semThreshold:3,semOnResistance:.2,depletion:true}),
 mosPDepletion:def('passive','P kanal MOSFET (depletion)','P-channel depletion MOSFET','Q',[[-40,0],[20,-40],[20,40]],'semiconductor','mosfet',{electronicOnly:true,terminals:['G','D','S'],semKind:'mos',semPolarity:-1,semThreshold:3,semOnResistance:.2,depletion:true}),
 jfetN:def('passive','N kanal JFET','N-channel JFET','Q',[[-40,0],[20,-40],[20,40]],'semiconductor','jfet',{electronicOnly:true,terminals:['G','D','S'],semKind:'jfet',semPolarity:1,semThreshold:4,elMosK:.00125,depletion:true}),
 jfetP:def('passive','P kanal JFET','P-channel JFET','Q',[[-40,0],[20,-40],[20,40]],'semiconductor','jfet',{electronicOnly:true,terminals:['G','D','S'],semKind:'jfet',semPolarity:-1,semThreshold:4,elMosK:.00125,depletion:true}),
 scr:def('passive','Tristör (SCR)','Thyristor (SCR)','V',[[-40,0],[20,-40],[20,40]],'semiconductor','scr',{terminals:['G','A','K'],semKind:'scr',semPolarity:1,semGateCurrent:.005,semHolding:.01,semOnResistance:1}),
 triac:def('passive','Triyak','TRIAC','V',[[-40,0],[20,-40],[20,40]],'semiconductor','triac',{terminals:['G','MT2','MT1'],semKind:'triac',semPolarity:1,semGateCurrent:.005,semHolding:.01,semOnResistance:1}),
 motorDC:def('motor','DC fırçalı motor','Brushed DC motor','M',P2,'motor','motor',{terminals:['A1','A2'],r:48,mark:'DC',windingResistance:4,inductance:20,motorTorqueConstant:.08,motorInertia:.002,motorDamping:.001,loadTorque:.02,ratedCurrent:3}),
 stepper:def('motor','Step motor + sürücü (STEP/DIR)','Stepper motor + STEP/DIR drive','M',[[-40,-40],[-40,40],[40,-40],[40,0],[40,40]],'stepper','motionDrive',{terminals:['V+','0V','STEP','DIR','EN'],windingResistance:2,inductance:5,ratedCurrent:1.2,stepAngle:1.8,microsteps:1,holdingTorque:.4,motorInertia:.00015,motorDamping:.008,loadTorque:.005}),
 servoDC:def('motor','DC servo + konum sürücüsü (0–10 V)','DC servo + position drive (0–10 V)','M',[[-40,-40],[-40,40],[40,-20],[40,20]],'servo','motionDrive',{terminals:['V+','0V','CMD','EN'],windingResistance:3,inductance:10,motorTorqueConstant:.12,motorInertia:.001,motorDamping:.002,ratedCurrent:2,maxSpeed:120,travelAngle:180,loadTorque:.005}),
 pwmServo:def('motor','PWM konum servosu (3 uç)','PWM position servo (3 terminals)','M',[[-40,-40],[-40,40],[40,0]],'pwmServo','motionDrive',{terminals:['V+','0V','PWM'],windingResistance:3,inductance:5,motorTorqueConstant:.15,motorInertia:.001,motorDamping:.003,ratedCurrent:1,maxSpeed:100,travelAngle:180,loadTorque:.005}),
 motor1:def('motor','Tek faz AC motor','Single-phase AC motor','M',[[-40,-20],[-40,20],[0,40]],'drawing','motorAC',{terminals:['U1','V1','PE'],mark:'1~'}),
 motor3:def('motor','Üç faz asenkron motor','Three-phase induction motor','M',[[-40,-20],[-40,0],[-40,20],[0,40]],'induction','motorAC',{terminals:['U1','V1','W1','PE'],mark:'3~',acOnly:true,...imDefaults}),
 motor6:def('motor','Altı uçlu üç faz motor','Six-terminal three-phase motor','M',[...P6,[0,40]],'induction','motorAC',{terminals:['U1','V1','W1','U2','V2','W2','PE'],mark:'3~',acOnly:true,...imDefaults}),
 vfd:def('motor','Frekans konvertörü','Variable frequency drive','G',P6,'drawing','vfd',{terminals:['L1','L2','L3','U','V','W']}),
 voltmeter:def('instrument','Voltmetre (DC / AC RMS)','Voltmeter (DC / AC RMS)','V',P2,'load','meter',{terminals:['+','−'],r:1e7,mark:'V'}),
 ammeter:def('instrument','Ampermetre (DC / AC RMS)','Ammeter (DC / AC RMS)','A',P2,'ammeter','meter',{terminals:['+','−'],r:.03,mark:'A'}),
 terminal:def('connection','Klemens','Terminal','X',P2,'conductor','terminal',{terminals:['1','2']}),
 terminal2:def('connection','İki kutuplu klemens','Two-pole terminal','X',P4,'conductor','terminal',{terminals:names(2),pairs:terminalPairs(2)}),
 sheetLink:def('connection','Sayfalar arası bağlantı','Off-page connection','NET',[[-40,0]],'junction','sheetLink',{terminals:['']}),
 junction:def('connection','Bağlantı noktası','Junction','',[[0,0]],'junction','junction',{terminals:['•']})
};
// Sensor detection principle, output topology and NO/NC are independent fields.
export const sensorFamilies=[
 ['inductive','Endüktif','Inductive','I'],['capacitive','Kapasitif','Capacitive','C'],
 ['magnetic','Manyetik (elektronik)','Magnetic (solid state)','M'],['reed','Manyetik reed','Magnetic reed','M'],
 ['photoDiffuse','Optik cisimden yansımalı','Photoelectric diffuse','D'],
 ['photoRetro','Optik reflektörlü','Photoelectric retro-reflective','R'],
 ['photoBeam','Optik karşılıklı','Photoelectric through-beam','T'],
 ['laserDiffuse','Lazer cisimden yansımalı','Laser diffuse','D'],
 ['laserRetro','Lazer reflektörlü','Laser retro-reflective','R'],
 ['laserBeam','Lazer karşılıklı','Laser through-beam','T'],
 ['ultrasonic','Ultrasonik','Ultrasonic','U']
];
for(const [key,tr,en,sensorCode] of sensorFamilies){
 for(const [suffix,normal] of [['NO',false],['NC',true]]){
  catalog[key+suffix]=def('sensor',tr+' '+suffix+' (2 uç)',en+' '+suffix+' (2 terminals)','B',P2,'switch','sensor',{terminals:['1','2'],normal,actuator:'sensor',sense:key,sensorCode,output:'ideal2',laser:key.startsWith('laser'),note:'Ideal manually actuated switch; no sensing-field or leakage model.'});
  if(key==='reed')continue;
  for(const output of ['PNP','NPN']){
   // 3-wire supply and output are explicit; terminal numbers here represent an illustrative connector.
   catalog[key+output+suffix]=def('sensor',tr+' '+output+' '+suffix,en+' '+output+' '+suffix,'B',[[-40,-20],[-40,20],[40,0]],'sensor3','sensor3',{terminals:['1 / L+','3 / L−',normal?'2 / Q':'4 / Q'],normal,actuator:'sensor',sense:key,sensorCode,output,laser:key.startsWith('laser'),note:'Ideal 24 V switching output; no leakage, voltage drop or sensor field model. Verify actual connector pinout.'});
  }
 }
}
// Complementary process switch variants; preserve old saved type keys.
catalog.pressureNC={...catalog.pressure,tr:'Basınç şalteri NC',en:'Pressure switch NC',normal:true};
catalog.tempNO={...catalog.temp,tr:'Sıcaklık şalteri NO',en:'Temperature switch NO',normal:false};
catalog.levelNC={...catalog.level,tr:'Seviye şalteri NC',en:'Level switch NC',normal:true};
export const groups=['supply','control','sensor','contact','relay','protection','signal','passive','motor','instrument','connection'];
export const profiles={iec:{tr:'IEC / DIN gösterimi',en:'IEC / DIN convention'},ansi:{tr:'ANSI / Kuzey Amerika gösterimi',en:'ANSI / North American convention'}};
export const pairList=d=>d.pairs||[[0,1]];
