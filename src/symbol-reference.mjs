// SPDX-License-Identifier: GPL-3.0-only
import {catalog} from './catalog.mjs';
// Plain data, separate from electrical behavior. Each record reports the actual
// scope of comparison, never a manufactured IEC symbol ID or compliance claim.
export const symbolSources={
 EATON:{title:'Eaton — Machinery Equipment for North America, Fig. 15 (2015), Wiring Manual 06/11 pp. 9-30–31',url:'https://www.eaton.com/content/dam/eaton/markets/machinebuilding/protect-personnel-assets-and-machine-reliability/documents/documents-english-language/WP027007en_final_mar2015.pdf#page=25'},
 SIEMENS:{title:'Siemens Industrial Controls Catalog, p. 19/24 — visual comparison',url:'https://www.motorsandcontrol.com/media/document/file/catalogs/siemens_industrial_controls/19_24.pdf'},
 ROCKWELL:{title:'Rockwell Automation IC-AT001B-EN-P (2021), pp. 37–44 — IEC/NEMA cross-reference (text descriptions)',url:'https://literature.rockwellautomation.com/idc/groups/literature/documents/at/ic-at001_-en-p.pdf#page=40'},
 F2007:{title:'IS/IEC 60947-5-2:2007, informative Annex F, Fig. F.1 — superseded edition',url:'https://law.resource.org/pub/in/bis/S05/is.iec.60947.5.2.2007.pdf#page=108'},
 F2019:{title:'IEC 60947-5-2:2019 — Annex F updated; full current text not accessed',url:'https://webstore.iec.ch/en/publication/32517'},
 IECDB:{title:'IEC 60617 official subscription database — normative references not fully accessed',url:'https://std.iec.ch/grasymb/grasymb.nsf/Welcome?OpenPage'}
};
const compared=['no','nc','estop','contact','contactNC','coil','timerOn','timerOff','timerNO','timerNC','fuse','fuse3','overload','limitNO','limitNC','contact2','contact3','contact4','contactCombo','comboButton'];
const ref=(status,sources,tr,en)=>({status,sources,tr,en});
export function symbolReference(type,profile='iec'){
 const d=catalog[type],ansi=profile==='ansi';
 if(!d)throw Error('Unknown symbol '+type);
 if(type==='phaseRelay')return ref('draft',[],'Özgün üç faz izleme bloğu; tam norm şekli ve üretici uç dizilimi doğrulanmadı.','Original three-phase monitoring function block; exact normative symbol and device terminals unverified.');
 if(type==='acCoil')return ref('adapted',['EATON','SIEMENS'],'AC anma gerilimli bobin için bağımsız eğitim uyarlaması; üretici pin ve norm onayı değil.','Independent educational adaptation of a rated AC coil; not a certified manufacturer pinout or symbol.');
 if(['pulseDC','servoPulse','stepper','servoDC','pwmServo'].includes(type))return ref('draft',[],'Özgün eğitim amaçlı fonksiyon bloğu; gerçek cihaz pin dizilimi veya norm belgesi değildir.','Original educational function block; not an actual device pinout or certified symbol.');
 if(d.sense){
    const beam=d.sense.endsWith('Beam'),reed=d.sense==='reed',laser=d.laser;
    const tr=reed?'Manyetik reed: mekanik kontak; F.1 elektronik manyetik algılama ile aynı değildir.':(ansi?'Üreticiye özgü cihaz bloğu; NEMA sensör şekli birebir doğrulanmadı.':'2007 Ek F’deki algılama bölümü ve I/C/M/D/R/T/U işaretleri temel alındı; 2019 eki kontrol bekliyor.')+(laser?' Lazer tanımlayıcısı ek açıklamadır.':'')+(beam?' Yalnız alıcı; ayrı yayıcı modellenmedi.':'')+(d.output==='ideal2'?' İdeal iki uç, gerçek pin dizilimi değil.':' PNP/NPN, anahtarlanan besleme hattıyla gösterildi; gerçek pin dizilimi değil.');
    const en=reed?'Mechanical reed contact, not the electronic magnetic switch in Annex F.':(ansi?'Device-level representation; exact NEMA sensor symbol not verified.':'Detection compartment and I/C/M/D/R/T/U qualifiers based on informative 2007 Annex F; 2019 annex pending.')+(laser?' Laser is a descriptive qualifier.':'')+(beam?' Receiver only; separate emitter not modeled.':'')+(d.output==='ideal2'?' Ideal two terminals, not actual pinout.':' PNP/NPN shown by switched supply; actual pinout unverified.');
    return ref('adapted',reed?['F2007']:['F2007','F2019'],tr,en);
 }
 if(compared.includes(type)){
    const isPower=d.power;
    if(['contact2','contact4'].includes(type)||((type==='comboButton'||type==='contactCombo')&&ansi))return ref('adapted',['EATON','SIEMENS'],'İki kontak, ortak mekanik bağ; iki kutuplu cihaz yerleşimi uyarlaması.','Two contacts with common mechanical linkage; two-pole adaptation.');
    return ref('compared',isPower||d.timing||d.timer||d.shape==='overload'||d.shape==='fuse'?['SIEMENS','EATON']:['EATON','SIEMENS'],'Üretici çizimiyle biçim karşılaştırıldı; resmî norm kimliği/onayı yok.','Geometry compared with manufacturer illustrations; no formal symbol ID or conformity.');
 }
 if(['currentSource','zener'].includes(type))return ref('draft',[],'Yaygın elektronik gösterim; resmî IEC/ANSI kimliği doğrulanmadı.','Conventional electronic notation; formal IEC/ANSI identity not verified.');
 if(d.kind==='semiconductor')return ref('draft',[],'Temel yarı iletken gösterimi; resmî IEC/IEEE sembol kimliği ve pin dizilimi doğrulanmadı.','Basic semiconductor drawing; formal IEC/IEEE symbol identity and device pinout not verified.');
 if(d.shape==='potentiometer')return ref('draft',['IECDB'],'Üç uçlu sürgü ve IEC/ANSI direnç biçimi; tam standart kimliği henüz doğrulanmadı.','Three-terminal wiper and IEC/ANSI resistor form; exact normative identity not verified.');
 if(['rcd','motorProt','surge','psu','vfd','buzzer'].includes(d.shape))
 return ref('draft',d.shape==='surge'?['ROCKWELL']:[],'İşlevsel, uçları ayrı çizim; tam norm şekli ve cihaz varyantı doğrulanmadı.','Functional drawing with explicit terminals; exact standard symbol and variant unverified.');
 if(d.shape==='sensor'){
    return ref('adapted',d.mark?['ROCKWELL']:['F2007','F2019'],d.mark?'Proses şalteri; mekanik kontak ile ölçülen büyüklük ayrıldı, çizim uyarlaması.':'Genel yakınlık algılama bloğu, ideal kontak.','Qualified process switch or generic proximity detection block; ideal contact adaptation.');
 }
 const basic=['positive','negative','battery','earth','pe','ac1','ac3','junction','capacitor','inductor','led'];
 if(basic.includes(d.shape))return ref('adapted',['IECDB',...(d.shape==='capacitor'||d.shape==='inductor'?['ROCKWELL']:[])],'Yaygın devre gösterimi; tam norm referans numarası doğrulanmadı.','Conventional circuit notation; exact normative identity not verified.');
 return ref('adapted',['ROCKWELL',...(d.shape==='contact'||d.shape==='changeover'||d.shape==='breaker'?['EATON','SIEMENS']:[])],'İşlev ve cihaz uçları korunarak kaynak ailesinden bağımsız uyarlama.','Independent adaptation of reference family with preserved function and device terminals.');
}
export const symbolReferenceRecords=()=>Object.keys(catalog).flatMap(type=>['iec','ansi'].map(profile=>({type,profile,...symbolReference(type,profile)})));
