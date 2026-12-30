// SPDX-License-Identifier: GPL-3.0-only
// Run with the user-supplied CircuitJS1 tree. Only metadata and validated
// ÖğrenciLab circuit records are emitted, not the original example text.
import fs from 'node:fs';
import path from 'node:path';
import {circuitJsArchive as previousArchive,circuitJsConvertedProjects as previousProjects} from '../src/circuitjs-catalog.mjs';
import {circuitJsLessons} from '../src/circuitjs-lessons.mjs';
import {convertCircuitJsLegacy} from '../src/circuitjs-import.mjs';
import {ElectronicSession} from '../src/electronic-engine.mjs';
const root=process.argv[2];if(!root)throw Error('Usage: node scripts/build-circuitjs-catalog.mjs /path/to/ts/public');
const src=path.join(root,'circuits'),meta=new Map(),stack=[];
for(const l of fs.readFileSync(path.join(root,'setuplist.txt'),'utf8').split(/\r?\n/)){
 if(l.startsWith('+'))stack.push(l.slice(1).trim());else if(l.startsWith('-'))stack.pop();
 else {const m=l.match(/^>?([^\s]+\.txt)\s+(.+)/);if(m&&!meta.has(m[1]))meta.set(m[1],{title:m[2].trim(),categories:[...stack]})}
}
const prev=new Set(circuitJsLessons.map(l=>l[0]+'.txt'));
const topic=(cs)=>({'Basics':'dc','A/C Circuits':'ac','Passive Filters':'filters','Other Passive Circuits':'passive','Diodes':'diodes','Op-Amps':'opamp','Transistors':'bjt','MOSFETs':'mosfet','555 Timer Chip':'timing','Active Filters':'filters','Logic Families':'logic','Combinational Logic':'logic','Sequential Logic':'logic','Analog/Digital':'mixed','Power Converters':'powerElectronics','Phase-Locked Loops':'timing','Transmission Lines':'transmission','Controlled Sources':'controlled','Subcircuits':'subcircuits','Misc Devices':'misc','2-D Scope':'mixed'}[cs[0]]||'misc');
const titleTR={
 "capmult":"Kapasitans çarpanı",
 "cmosff":"CMOS flip-flop",
 "cmosinverter":"CMOS evirici",
 "cmosinverterslow":"CMOS evirici (yavaş geçiş)",
 "cmosnand":"CMOS NAND",
 "cmosnor":"CMOS NOR",
 "cmosxor":"CMOS XOR",
 "dac":"Sayısal-analog dönüştürücü",
 "decoder":"Kod çözücü",
 "delayrc":"RC gecikmesi",
 "digcompare":"Sayısal karşılaştırıcı",
 "dtlinverter":"DTL evirici",
 "dtlnand":"DTL NAND",
 "dtlnor":"DTL NOR",
 "filt-vcvs-hipass":"Aktif yüksek geçiren filtre",
 "fulladd":"Tam toplayıcı",
 "halfadd":"Yarım toplayıcı",
 "inductkick-block":"Endüktif gerilim sıçraması · diyot",
 "inductkick-snub":"Endüktif gerilim sıçraması · snubber",
 "inductkick":"Endüktif gerilim sıçraması",
 "invertamp":"Tersleyen yükselteç",
 "majority":"Çoğunluk mantığı",
 "multivib-bi":"Bistabil multivibratör",
 "mux3state":"Üç durumlu çoklayıcı",
 "nmosinverter":"NMOS evirici",
 "nmosnand":"NMOS NAND",
 "rtlinverter":"RTL evirici",
 "rtlnand":"RTL NAND",
 "rtlnor":"RTL NOR",
 "satcore-comparison":"Düşük ve yüksek uyartım · AC doyum",
 "satcore-inductor":"Doyumlu ve lineer endüktans · DC",
 "satcore-transformer":"Doyumlu nüve transformatörü",
 "switchedcap":"Anahtarlamalı kondansatör filtresi",
 "transformer":"Transformatör",
 "transformerup":"Yükseltici transformatör",
 "ttlinverter":"TTL evirici",
 "ttlnand":"TTL NAND",
 "ttlnor":"TTL NOR",
 "voltinvert":"Anahtarlamalı kondansatör ile gerilim evirici",
 "xor":"XOR mantığı",
 "satcore-transformer":"Doyumlu nüve transformatörü","satcore-inductor":"Doyumlu ve lineer endüktans (DC)","satcore-comparison":"Düşük ve yüksek uyartım (AC doyum)","cmosinverter":"CMOS evirici","cmosnand":"CMOS NAND","cmosnor":"CMOS NOR","voltinvert":"Anahtarlamalı kondansatör ile gerilim evirici","switchedcap":"Anahtarlamalı kondansatör filtresi","transformer":"Transformatör","transformerup":"Yükseltici transformatör",
 "3-invert":"Tümleyen (F210)",
 "amp-schmitt":"Schmitt tetikleyici (op-amp)",
 "butter10hi":"Butterworth yüksek geçiren filtre (10 kutup)",
 "classd":"D sınıfı yükselteç",
 "dcrestoration":"DC seviye geri kazanımı",
 "divideby3":"3’e bölücü",
 "jfetamp":"Ortak kaynaklı JFET yükselteci",
 "jfetcurrentsrc":"JFET akım kaynağı",
 "jfetfollower-nooff":"Sıfır ofsetli JFET izleyici",
 "jfetfollower":"JFET izleyici",
 "lambda-diode":"Lambda diyot",
 "longdist":"Uzun mesafe enerji iletimi",
 "nmosinverter2":"Yalnız MOSFET ile evirici",
 "nmosinverter3":"Depletion yüklü NMOS evirici",
 "phasecompint":"Faz karşılaştırıcı iç devresi",
 "schmitt":"Schmitt tetikleyici",
 "sipo-sr":"Seri giriş, paralel çıkış",
 "trans-diffamp-cursrc":"Akım kaynaklı ortak mod",
 "transformerdc":"DC ile transformatör",
 "transformerdown":"Gerilim düşürücü transformatör",
 "volume":"Ses seviyesi kontrolü",
 'allpass1':'Tüm geçiren filtre','allpass2':'Kare dalga ile tüm geçiren filtre','amp-dfdx':'Türev alıcı (tersleyen)','amp-diff':'Fark yükselteci','amp-follower':'Gerilim izleyici','amp-fullrect':'Tam dalga doğrultucu','amp-integ':'İntegral alıcı','amp-invert':'Tersleyen yükselteç','amp-noninvert':'Terslemeyen yükselteç','amp-rect':'Yarım dalga doğrultucu (tersleyen)','amp-sum':'Toplayıcı yükselteç','cc2imp':'CCII+ akım taşıyıcı','filt-vcvs-lopass':'VCVS alçak geçiren filtre','gyrator':'Jiratör','howland':'Howland akım kaynağı','itov':'Akım-gerilim dönüştürücü','logconvert':'Logaritmik yükselteç','nic-r':'Negatif empedans dönüştürücü','opamp-regulator':'Gerilim regülatörü','opamp':'İşlemsel yükselteç','opampfeedback':'Op-amp geri besleme','peak-detect':'Tepe algılayıcı','priencoder':'Öncelikli kodlayıcı','xorphasedet':'XOR faz algılayıcı',
 'lrc':'RLC devresi','lrc-critical':'Kritik sönümlü RLC','pot':'Potansiyometre','potdivide':'Potansiyometreli gerilim bölücü','impedance':'Eşit empedans büyüklükleri','powerfactor1':'Güç faktörü','powerfactor2':'Güç faktörü düzeltme','phaseseq':'Faz sırası ağı','3phasewye':'Dengeli yıldız-yıldız üç faz yükü','besselbutter':'Bessel ve Butterworth filtreleri','butter10lo':'10 kutuplu Butterworth alçak geçiren filtre','butterbandstop':'Butterworth bant durduran filtre','twint':'İkiz T filtre','ringing':'Filtrede geçici salınım','diff':'Türev alıcı RC devresi','diodevar':'Diyot karakteristiği','diodecurve':'Diyot akım-gerilim eğrisi','diodeclip':'Diyot dalga kırpıcı','spikegen':'Darbe üreteci','voltdouble':'Gerilim iki katlayıcı','voltdouble2':'Gerilim iki katlayıcı (2)','volttriple':'Gerilim üç katlayıcı','voltquad':'Gerilim dört katlayıcı','zeneriv':'Zener akım-gerilim eğrisi','zenerref':'Zener gerilim referansı','zenerreffollow':'Zener referansı ve izleyici','wheatstone':'Wheatstone köprüsü','npn':'NPN transistör','pnp':'PNP transistör','ceamp':'Ortak emetör yükselteci','follower':'Emetör izleyici','darlington':'Darlington çifti','mirror':'Akım aynası','currentsrc':'Transistörlü akım kaynağı','currentsrcramp':'Akım rampası','phasesplit':'Faz ayırıcı','pushpull':'İtme-çekme çıkış katı','pushpullxover':'İtme-çekme geçiş bozulması','trans-diffamp':'Diferansiyel yükselteç','trans-diffamp-common':'Diferansiyel yükselteç · ortak mod','transrectifier':'Transistörlü doğrultucu','nmosfet':'N kanal MOSFET','pmosfet':'P kanal MOSFET','mosswitch':'MOSFET anahtar','mosfetamp':'MOSFET yükselteç','mosfollower':'MOSFET izleyici','mosmirror':'MOSFET akım aynası','moscurrentsrc':'MOSFET akım kaynağı','moscurrentramp':'MOSFET akım rampası',
 'thevenin':'Thevenin teoremi','norton':'Norton teoremi','currentsrcelm':'İdeal akım kaynağı'
};
Object.assign(titleTR,{"3way":"İki noktadan aydınlatma (vavien)","555missing":"555 eksik darbe algılama","555monostable":"555 monostabil zamanlayıcı","555pulsemod":"555 darbe genişliği modülasyonu","555saw":"555 testere dişi üreteci","555schmitt":"555 Schmitt tetikleyici","555sequencer":"555 sıralayıcı","555square":"555 kare dalga üreteci","analogrecip":"Analog ters değer devresi","cc2":"CCII+ akım taşıyıcı","cc2impn":"CCII− gerçekleştirim devresi","cc2n":"CCII− akım taşıyıcı","ccdiff":"CCII türev alıcı","cciamp":"CCII akım yükselteci","ccint":"CCII integral alıcı","ccitov":"CCII akım-gerilim dönüştürücü","ccvccs":"CCII gerilim kontrollü akım kaynağı","conv-boost":"Yükseltici DC-DC dönüştürücü (boost)","conv-buck":"Düşürücü DC-DC dönüştürücü (buck)","conv-cuk":"Ćuk DC-DC dönüştürücü","conv-sepic":"SEPIC DC-DC dönüştürücü","counter":"İkili sayaç","counter8":"8 bit ikili sayaç","deccounter":"Onluk sayaç","digsine":"Sayısal sinüs üreteci","divideby2":"İkiye bölücü","dram":"Dinamik RAM hücresi","fanout":"Mantık fan-out","gilbertcell":"Gilbert hücresi","graycode":"Gray kodlu sayaç","grid":"Direnç ağı","johnsonctr":"Johnson sayacı","ladder":"LC merdiven ağı","ledflasher":"LED flaşör","norton":"Norton teoremi","opint-slew":"Op-amp geçiş hızı","opint":"Op-amp iç devresi","phaseseq":"Faz sırası ağı","relay":"Elektromekanik röle","relayar":"Röle mantığı","relayand":"Röleli AND","relayff":"Röleli flip-flop","relaymux":"Röleli çoklayıcı","relayor":"Röleli OR","relaytff":"Röleli T flip-flop","relayxor":"Röleli XOR","ringcascade":"Kaskat halka sayaç","rossler":"Rössler devresi","sinediode":"Üçgen dalgadan sinüs dalgasına dönüştürücü","sram":"Statik RAM hücresi","synccounter":"Senkron sayaç","thevenin":"Thevenin teoremi","updownctr":"İleri-geri sayaç"});
const categoriesTR={'Basics':'Temel elektrik','A/C Circuits':'AC devreleri','Passive Filters':'Pasif filtreler','Other Passive Circuits':'Diğer pasif devreler','Series/Parallel':'Seri / paralel','Transformers':'Transformatörler','Saturable Core':'Doyumlu nüve','Relays':'Röleler',"Coupled LC's":'Bağlaşık LC','Diodes':'Diyotlar','Zener Diodes':'Zener diyotlar','Voltage Multipliers':'Gerilim katlayıcılar','Op-Amps':'İşlemsel yükselteçler','Amplifiers':'Yükselteçler','Oscillators':'Osilatörler','Chaotic Circuits':'Kaotik devreler','Transistors':'BJT transistörler','Multivibrators':'Multivibratörler','Differential Amplifiers':'Diferansiyel yükselteçler','Push-Pull Follower':'İtme-çekme izleyici','MOSFETs':'MOSFET','555 Timer Chip':'555 zamanlayıcı','Active Filters':'Aktif filtreler','Logic Families':'Lojik aileleri','Ternary':'Üçlü lojik','Combinational Logic':'Kombinasyonel lojik','Sequential Logic':'Ardışıl lojik','Flip-Flops':'Flip-flop','Counters':'Sayıcılar','Shift Registers':'Kaydırmalı yazmaçlar','TD4 CPU':'TD4 işlemci','Analog/Digital':'Analog / sayısal','Power Converters':'Güç dönüştürücüleri','Phase-Locked Loops':'Faz kilitlemeli döngüler','Transmission Lines':'İletim hatları','Controlled Sources':'Kontrollü kaynaklar','Subcircuits':'Alt devreler','Misc Devices':'Diğer elemanlar','JFETs':'JFET','Tunnel Diodes':'Tünel diyotlar','Memristors':'Memristörler','Triodes':'Triyotlar','Silicon-Controlled Rectifiers':'Tristörler','Current Conveyor':'Akım taşıyıcı','Spark Gap':'Kıvılcım aralığı','Operational Transconductance Amplifier (OTA)':'OTA yükselteç','Light Bulb':'Ampul','Varactor':'Varaktör','Norton Amplifier':'Norton yükselteci','2-D Scope':'2B osiloskop'};
const records=[],native=[],previousProjectMap=new Map(previousProjects.map(p=>[p.id,p.project]));
const reasonClass=(why)=>why.startsWith('unsupported')?'device':why.includes('XML')?'xml':why.includes('waveform')||why.includes('bandwidth')||why.includes('source range')?'bandwidth':why.includes('Limit')||why.includes('large')?'size':why.includes('simulation')?'simulation':why.includes('oscillation')?'simulation':'model';
for(const f of fs.readdirSync(src).filter(f=>f.endsWith('.txt')).sort()){
 const id=f.slice(0,-4),raw=fs.readFileSync(path.join(src,f),'utf8'),m=meta.get(f)||{title:id,categories:[]};
 const cs=m.categories,category=cs.includes('Transformers')?'transformers':cs.includes('Relays')?'control':cs.includes('Saturable Core')?'transformers':topic(cs);
 const count=raw.trimStart().startsWith('<')?(raw.match(/\bx="/g)||[]).length:raw.split(/\r?\n/).filter(l=>l.trim()&&!/^[wo$h%?xOp]|^38\s/.test(l.trim())).length;
 const level=count<=5&&['dc','ac','passive','diodes','bjt','mosfet','control'].includes(category)?1:count<=14&&!['logic','mixed','opamp','timing','transmission','controlled','subcircuits'].includes(category)?2:3;
 const row={id,file:f,en:m.title,tr:titleTR[id]||m.title,topic:category,level,categories:cs,categoriesTR:cs.map(k=>categoriesTR[k]||k),status:'pending',reason:''};
 if(previousProjectMap.has(id)){const old=previousArchive.find(r=>r.id===id);records.push(old);native.push({id,project:previousProjectMap.get(id)});continue}
 if(prev.has(f)){row.status='adapted';row.reason='previous';records.push(row);continue}
 try{
  // An unseeded oscillator can stay at the DC equilibrium. Don't present that
  // as an oscillating ready lesson solely because the numeric solver converged.
  const oscillator=/oscillator|chaos/i.test(m.title)||cs.includes('Oscillators')||['colpitts','hartley','eclosc'].includes(id);if(oscillator&&!/(^|\n)165\s/.test(raw))throw Error('oscillation startup not validated');
  const p=convertCircuitJsLegacy(raw,'iec','CircuitJS1 · '+m.title);
  for(const profile of ['iec','ansi']){
   const e=new ElectronicSession({...p,profile});
   const osc=p.components.find(c=>c.type==='timer555'),seen=new Set();let changes=0,last;
   for(let i=0;i<500;i++){const s=e.step();if(osc){const q=s.dynamic[osc.id]?.q;seen.add(q);if(last!==undefined&&q!==last)changes++;last=q}if(!s.stable||s.short||s.limit||s.blocked||!Object.values(s.current).every(Number.isFinite))throw Error('simulation '+(s.electronicReason||'short'))}
   if(oscillator&&(seen.size!==2||changes<2))throw Error('oscillation startup not validated');
  }
  const sweep=/(^|\n)170\s/.test(raw);row.status='converted';row.reason=sweep?'fixedSweep':'modelled';row.count=p.components.length;
  native.push({id,project:p});
 }catch(e){row.reason=reasonClass(e.message);row.detail=e.message}
 records.push(row);console.log(id,row.status,row.detail||'');
}
const output='// SPDX-License-Identifier: GPL-3.0-only\n// Generated from user-provided CircuitJS1 catalogue; source titles and IDs for attribution.\nexport const circuitJsArchive='+JSON.stringify(records)+';\nexport const circuitJsConvertedProjects='+JSON.stringify(native)+';\n';
fs.writeFileSync(new URL('../src/circuitjs-catalog.mjs',import.meta.url),output);
const countStatus=Object.fromEntries(['adapted','converted','pending'].map(s=>[s,records.filter(r=>r.status===s).length]));
fs.writeFileSync(new URL('../docs/CIRCUITJS1_INVENTORY_V0.24.json',import.meta.url),JSON.stringify({count:records.length,status:countStatus,records},null,2));
console.log(countStatus);console.log(native.map(n=>n.id).join(', '));
