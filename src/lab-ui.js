// SPDX-License-Identifier: GPL-3.0-only
// UI for the DC model, multifunction meter and fault-exercise overlay.
Object.assign(T.tr,{lab:'Laboratuvar',dcExamples:'DC deneyleri',faultLab:'Arıza laboratuvarı',faultDemo:'Hazır arıza deneyi',meter:'Avometre',measureR:'Ω · Direnç',measureContinuity:'Süreklilik',measureDiode:'Diyot testi',meterV:'V DC',meterA:'A DC',meterOff:'Gücü durdurun: Ω, süreklilik ve diyot testi enerjisiz, kaynakları ayrılmış eşdeğerde yapılır.',meterOn:'V ve A ölçümleri için simülasyonu çalıştırın.',meterPick:'Ölçüm için kırmızı ve siyah uçları sırayla yerleştirin.',meterRecord:'Ölçümü kaydet',meterLog:'Ölçüm günlüğü',meterClear:'Probları kaldır',meterAudio:'Süreklilik sesi',meterOpen:'OL · Açık devre',meterInvalid:'— · Ölçüm yok',meterBeep:'SÜREKLİLİK VAR',meterNoBeep:'SÜREKLİLİK YOK',meterUnsupported:'Devre henüz desteklenmeyen eleman içeriyor.',meterOther:'Test kararlı değil',powerValue:'Güç (W)',supplyVoltage:'Besleme gerilimi (V)',potPosition:'Sürgü konumu (%)',capacitance:'Kapasite (µF)',inductance:'Endüktans (mH)',windingResistance:'Sargı direnci (Ω)',forwardVoltage:'İleri eşik (V)',dcDivider:'Gerilim bölücü · potansiyometre',dcLed:'Diyot / LED ve seri direnç',dcRC:'RC şarj deneyi',dcRL:'RL akım yükselmesi',dcExampleHint:'Önce devreyi açın, Çalıştır’a basın, şalteri kullanın ve V/A problarını bağlayın. Scope üzerinden değişimi izleyin.',dcLivePot:'Çalışırken sürgüyü ayarlayın; durunca kayıtlı başlangıç değerine döner.',faultTeacher:'Öğretmen',faultStudent:'Öğrenci',faultPrepare:'Bu devreyle arıza çalışması hazırla',faultTitle:'Deney başlığı',faultTask:'Öğrenciye görev',faultTarget:'Arızalı eleman veya kablo',faultKind:'Arıza türü',faultOpen:'Açık devre / kopuk',faultHighResistance:'Ek yüksek direnç',faultStuckOpen:'Kontak açık takılı',faultStuckClosed:'Kontak kapalı takılı',faultShort:'Eleman kısa devre olmuş',faultSourceOff:'Besleme kesik',faultAdd:'Arıza ekle / güncelle',faultRemove:'Kaldır',faultNone:'Henüz arıza yok',faultPin:'Öğretmen kodu (en az 4 karakter)',faultStudentView:'Öğrenci moduna geç',faultExport:'Öğrenci deney dosyasını kaydet',faultUnlock:'Öğretmen görünümünü aç',faultWrongPin:'Kod yanlış veya tarayıcı kodu doğrulayamadı.',faultLocalNotice:'Çevrimdışı eğitim kilidi: arızalar arayüzde gizlenir, dosyadan veya geliştirici araçlarından teknik olarak okunabilir. Güvenli sınav sistemi değildir.',faultLocked:'Arıza çalışmasında şemayı değiştirme kapalı. Ölçüm, kumanda ve Scope kullanılabilir.',faultStop:'Arıza ayarlarını değiştirmek için simülasyonu durdurun.',faultExit:'Arıza çalışmasından çık',faultDefaultTitle:'Kumanda devresi — arıza arama',faultDefaultTask:'START komutuyla beklenen çalışma gerçekleşmiyor. Gerilim, akım ve enerjisiz süreklilik ölçümleriyle sorunu bulun ve gerekçenizi kaydedin.',faultDemoTask:'START komutuna rağmen röle ve lamba beklenen şekilde çalışmıyor. Ölçümler yaparak arızalı yeri ve arıza türünü belirleyin.',faultNeedCircuit:'Önce bir devre hazırlayın veya örnek devreyi açın.',faultNeedOne:'Önce en az bir arıza ekleyin.',faultDiagName:'Öğrenci adı (isteğe bağlı)',faultDiagnosis:'Teşhis ve gerekçe',faultReport:'Teşhis raporunu kaydet',faultReportSaved:'Ölçüm günlüğü ve teşhis raporu kaydedildi.',faultTeacherHint:'Öğretmen görünümünde arızalı elemanlar çizimde kesikli uyarıyla gösterilir.',faultStudentHint:'Arızayı ölçüm yaparak bulun. Otomatik potansiyel, akım ve ayrıntılı elektriksel değerler gizlendi.',faultCloseFirst:'Önce arıza çalışmasından çıkın.',faultInvalid:'Bu arıza türü/parametresi geçersiz.',faultLabel:'Arıza',faultLogEmpty:'Henüz ölçüm kaydı yok.',faultSaveKey:'Öğretmen kodunuzu unutmayın.',ledWarning:'LED modelinde nominal akım aşıldı (20 mA).',dcModelNote:'24 V kumanda elemanları sabit çekme/bırakma eşikleriyle; kaynaklar ortak 0 V referanslıdır. DC motor eşdeğer dirençtir. Diyot/LED doğrusal parçalı, RLC sayısal eğitim modelleridir.',dcSourceCurrent:'Kaynak ucu akımı',labNormal:'Normal çalışma',faultWire:'Kablo',labActive:'Arıza çalışması etkin',faultExitStudent:'Çalışmayı kapat / önceki çizime dön'});
Object.assign(T.en,{lab:'Laboratory',dcExamples:'DC experiments',faultLab:'Fault laboratory',faultDemo:'Sample fault exercise',meter:'Multimeter',measureR:'Ω · Resistance',measureContinuity:'Continuity',measureDiode:'Diode test',meterV:'V DC',meterA:'A DC',meterOff:'Stop power: Ω, continuity and diode tests use the de-energized, disconnected-source equivalent.',meterOn:'Run simulation for voltage and current measurements.',meterPick:'Place the red and black test leads in sequence.',meterRecord:'Record measurement',meterLog:'Measurement log',meterClear:'Clear probes',meterAudio:'Continuity sound',meterOpen:'OL · Open circuit',meterInvalid:'— · No reading',meterBeep:'CONTINUITY',meterNoBeep:'NO CONTINUITY',meterUnsupported:'Circuit contains unsupported models.',meterOther:'Test did not converge',powerValue:'Power (W)',supplyVoltage:'Supply voltage (V)',potPosition:'Wiper position (%)',capacitance:'Capacitance (µF)',inductance:'Inductance (mH)',windingResistance:'Winding resistance (Ω)',forwardVoltage:'Forward threshold (V)',dcDivider:'Voltage divider · potentiometer',dcLed:'Diode / LED and series resistor',dcRC:'RC charging experiment',dcRL:'RL current rise',dcExampleHint:'Open the experiment, run simulation, operate the switch and place V/A probes. Observe the changes on Scope.',dcLivePot:'Adjust the wiper while running; stopping restores the saved starting value.',faultTeacher:'Teacher',faultStudent:'Student',faultPrepare:'Create exercise from this circuit',faultTitle:'Exercise title',faultTask:'Student task',faultTarget:'Faulty component or wire',faultKind:'Fault type',faultOpen:'Open circuit / broken',faultHighResistance:'Added high resistance',faultStuckOpen:'Contact stuck open',faultStuckClosed:'Contact stuck closed',faultShort:'Component shorted',faultSourceOff:'Supply disconnected',faultAdd:'Add / update fault',faultRemove:'Remove',faultNone:'No faults yet',faultPin:'Teacher passcode (4+ characters)',faultStudentView:'Enter student mode',faultExport:'Save student exercise file',faultUnlock:'Open teacher view',faultWrongPin:'Incorrect passcode or local hashing unavailable.',faultLocalNotice:'Offline educational lock: faults are hidden in the UI but can technically be read from the file or developer tools. Not a secure examination system.',faultLocked:'Editing is disabled in the fault exercise. Measurement, controls and Scope are available.',faultStop:'Stop simulation to change faults.',faultExit:'Exit fault exercise',faultDefaultTitle:'Control circuit — fault finding',faultDefaultTask:'The expected operation fails on START. Locate the fault with voltage, current and de-energized continuity measurements; record your reasoning.',faultDemoTask:'The relay and lamp do not operate as expected on START. Find the location and type of fault by measurement.',faultNeedCircuit:'First create or open a circuit.',faultNeedOne:'Add at least one fault first.',faultDiagName:'Student name (optional)',faultDiagnosis:'Diagnosis and reasoning',faultReport:'Save diagnosis report',faultReportSaved:'Measurement log and diagnosis saved.',faultTeacherHint:'In teacher view, faulty objects have dashed warning outlines.',faultStudentHint:'Find the fault by measurement. Automatic potential/current and detailed electrical readouts are hidden.',faultCloseFirst:'Exit the fault exercise first.',faultInvalid:'Invalid fault type or parameter.',faultLabel:'Fault',faultLogEmpty:'No recorded measurements yet.',faultSaveKey:'Keep your teacher passcode.',ledWarning:'LED model exceeds nominal current (20 mA).',dcModelNote:'24 V control devices use fixed pickup/dropout thresholds. Sources have a common 0 V reference. DC motor is a resistive equivalent. Diode/LED are piecewise-linear; RLC uses numerical educational models.',dcSourceCurrent:'Source terminal current',labNormal:'Normal work',faultWire:'Wire',labActive:'Fault exercise active',faultExitStudent:'Close exercise / return to previous drawing'});
T.tr.simLimit=T.tr.dcModelNote;T.en.simLimit=T.en.dcModelNote;
Object.assign(iconPaths,{dcExamples:'M3 5h18v14H3z M6 12h3l2-4 2 8 2-4h3',faultLab:'M4 4h16v16H4z M12 7v6 M12 16h.1',faultDemo:'M3 4h18v16H3z M9 8l6 4-6 4z',meter:'M5 2h14v20H5z M8 6h8v5H8z M9 17h.1 M15 17h.1'});
Object.assign(T.tr,{
 dcMotor:'DC motor · kalkış / yük',dcStep:'Step motor · STEP / DIR',dcServo:'Servo motor · pot ile konum',
 motorInertia:'Rotor atalet momenti (kg·m²)',motorDamping:'Viskoz sürtünme (N·m·s/rad)',motorTorqueConstant:'Motor sabiti (N·m/A = V·s/rad)',loadTorque:'Yük torku (N·m)',ratedCurrent:'Akım sınırı / anma (A)',stepAngle:'Tam adım açısı (°)',holdingTorque:'Tutma torku (N·m)',maxSpeed:'Maksimum hız komutu (rpm)',travelAngle:'Konum aralığı (°)',frequency:'Darbe frekansı (Hz)',dutyCycle:'Darbe doluluk oranı (%)',
 potContact:'Sürgü temas direnci (Ω)',potWatt:'Anma gücü (W)',potTaper:'Direnç eğrisi',linearTaper:'Doğrusal',logTaper:'Logaritmik',reverseLogTaper:'Ters logaritmik',potWiper:'Sürgü gerilimi (2 – 3)',potWiperCurrent:'Sürgü akımı',potOverpower:'Potansiyometre anma gücü aşıldı.',
 motionOverload:'Motor akımı / izleme hatası sınırı aşıldı.',motionSpeed:'Mil hızı',motionAngle:'Gerçek konum',motionTarget:'Hedef konum',motionError:'Konum hatası',motionTorque:'Motor torku',motionCurrent:'Sargı akımı',motionEmf:'Ters EMK',motionSteps:'Komut adımları (net)',motionEnable:'Sürücü etkin',motionPhaseA:'Faz A akımı',motionPhaseB:'Faz B akımı',motionLoadLive:'Yük torkunu simülasyon sırasında değiştirebilirsiniz.',
 stepHint:'6–60 V DC besleme; STEP yükselen kenar, DIR yüksek = ileri, EN yüksek = etkin. Sinyal eşiği 2,5 V; ortak 0 V. Ortalama akım kontrollü tam adım modeli.',
 servoHint:'6–60 V DC; CMD 0–10 V konum, EN ≥ 2,5 V. Ortak 0 V. Geri beslemeli konum kontrolü; sürücü + motor modeli.',
 pulseHint:'0–ayarlanan V darbe çıkışı, ortak 0 V. 0,5–50 Hz. Frekansı durdurup ayarlayın.',
 motionDemoHint:'Motor deneylerinde Çalıştır; DC motor için S1, step/servo için EN şalterini tıkla. Step yönünü DIR ile, servo konumunu R1 sürgüsüyle değiştir. Mil özellikleri için M1’i seç.',
 dcModelNote:'DC eğitim modelleri: ortak 0 V kaynaklar; ideal koruma ve 24 V röle modeli. Motorlar ortalama elektrik/mekanik modeller, üreticiye özgü sürücü ya da PWM analizi değil.'
});
Object.assign(T.en,{
 dcMotor:'DC motor · startup / load',dcStep:'Stepper · STEP / DIR',dcServo:'Servo · potentiometer position',
 motorInertia:'Rotor inertia (kg·m²)',motorDamping:'Viscous friction (N·m·s/rad)',motorTorqueConstant:'Motor constant (N·m/A = V·s/rad)',loadTorque:'Load torque (N·m)',ratedCurrent:'Current limit / rating (A)',stepAngle:'Full step angle (°)',holdingTorque:'Holding torque (N·m)',maxSpeed:'Maximum speed command (rpm)',travelAngle:'Position range (°)',frequency:'Pulse frequency (Hz)',dutyCycle:'Pulse duty cycle (%)',
 potContact:'Wiper contact resistance (Ω)',potWatt:'Rated power (W)',potTaper:'Resistance taper',linearTaper:'Linear',logTaper:'Logarithmic',reverseLogTaper:'Reverse logarithmic',potWiper:'Wiper voltage (2 – 3)',potWiperCurrent:'Wiper current',potOverpower:'Potentiometer exceeds its power rating.',
 motionOverload:'Motor current / tracking error exceeds limit.',motionSpeed:'Shaft speed',motionAngle:'Actual position',motionTarget:'Target position',motionError:'Position error',motionTorque:'Motor torque',motionCurrent:'Winding current',motionEmf:'Back EMF',motionSteps:'Commanded steps (net)',motionEnable:'Drive enabled',motionPhaseA:'Phase A current',motionPhaseB:'Phase B current',motionLoadLive:'Adjust the load torque during simulation.',
 stepHint:'6–60 V DC supply; rising STEP edge, DIR high = forward, EN high = enabled. 2.5 V threshold; common 0 V. Averaged current-controlled full-step model.',
 servoHint:'6–60 V DC; CMD 0–10 V position, EN ≥ 2.5 V. Common 0 V. Closed-loop position drive and motor.',
 pulseHint:'0–set voltage pulse output, common 0 V. 0.5–50 Hz. Stop before changing frequency.',
 motionDemoHint:'Run, then toggle S1 for DC motor or EN for stepper/servo. Change STEP direction with DIR, servo position with R1. Select M1 to see shaft properties.',
 dcModelNote:'DC educational models: common 0 V sources; ideal protection and 24 V relays. Motor models use averaged electrical/mechanical dynamics, not vendor-specific drives or PWM analysis.'
});
T.tr.simLimit=T.tr.dcModelNote;T.en.simLimit=T.en.dcModelNote;
Object.assign(T.tr,{dcMicrostep:'Step motor · mikrostep (1/16)',dcPWM:'PWM servo · 50 Hz',microstepMode:'Mikrostep bölme oranı',microstepResolution:'Komut çözünürlüğü (°/darbe)',pwmWidth:'PWM darbe genişliği (ms)',pwmReceived:'Ölçülen PWM darbesi',pwmSignal:'PWM sinyali',pwmValid:'Geçerli',pwmInvalid:'Sinyal yok / geçersiz',pwmHint:'4,5–6,5 V DC. PWM girişinde 50 Hz tekrarlanan 1–2 ms darbe; yaklaşık 0–180° (ayarlanabilir). Geçerli sinyal kesilince 100 ms sonra tahrik devre dışı kalır.',pwmSourceHint:'50 Hz servo komutu. 1–2 ms darbe genişliğini çalışırken de ayarlayabilirsin.',stepHint:'6–60 V DC besleme; STEP yükselen kenar, DIR yüksek = ileri, EN yüksek = etkin. Sinyal eşiği 2,5 V. Tam adım veya sinüs/kosinüs akımlı mikrostep; ortak 0 V.',pulseHint:'0–ayarlanan V darbe, ortak 0 V, 0,5–250 Hz. Frekansı durdurup ayarlayın.',motionDemoHint:'Çalıştır; DC için S1, step ve analog servo için EN. Mikrostep için M1 bölme oranı ve G1 frekansı; PWM servo için G1 darbe genişliği. R1 ile analog servo konumu.'});
Object.assign(T.en,{dcMicrostep:'Stepper · microstep (1/16)',dcPWM:'PWM servo · 50 Hz',microstepMode:'Microstep subdivision',microstepResolution:'Command resolution (°/pulse)',pwmWidth:'PWM pulse width (ms)',pwmReceived:'Measured PWM pulse',pwmSignal:'PWM signal',pwmValid:'Valid',pwmInvalid:'No / invalid signal',pwmHint:'4.5–6.5 V DC. 50 Hz repeating 1–2 ms PWM pulses; approximately 0–180° (adjustable). Drive disables 100 ms after valid signal is lost.',pwmSourceHint:'50 Hz servo command. Adjust the 1–2 ms width during simulation.',stepHint:'6–60 V DC supply; STEP rising edge, DIR high = forward, EN high = enabled. 2.5 V signal threshold. Full step or sine/cosine microstep; common 0 V.',pulseHint:'0–set voltage pulse, common 0 V, 0.5–250 Hz. Stop before changing frequency.',motionDemoHint:'Run; S1 for DC, EN for step and analog servo. Microstep: M1 subdivision and G1 frequency; PWM servo: G1 pulse width. R1 controls analog servo.'});
const motionReadouts=(d)=>[['motionSpeed','motionSpeed'],['motionAngle','motionAngle'],['motionTorque','motionTorque'],['motionCurrent','motionCurrent'],['motionEmf','motionEmf'],...(d.kind==='motor'?[]:[['motionTarget','motionTarget'],['motionError','motionError'],['motionEnable','motionEnable']]),...(d.kind==='stepper'?[['motionSteps','motionSteps'],['motionPhaseA','motionPhaseA'],['motionPhaseB','motionPhaseB']]:[]),...(d.kind==='pwmServo'?[['pwmReceived','pwmReceived'],['pwmSignal','pwmSignal']]:[])];
let operatingLoads=Object.create(null),operatingPulses=Object.create(null),simulationElapsed=0;
let labReturn=null,placePose=null,placePoint=null,lab=null,labRole='none',labLog=[],labStart=Date.now(),labStudent='',labDiagnosis='',meterMode='V',passiveProbes={red:null,black:null},meterAudio=false,meterAudioContext=null,lastSolveAt=null,operatingPositions=Object.create(null),passivePressed=Object.create(null);
let trainingFaults={};
const studentMode=()=>labRole==='student',labActive=()=>!!lab,activeFaults=()=>lab?.faults||(running?Object.values(trainingFaults):[]);
const passiveModes={measureR:'resistance',measureContinuity:'continuity',measureDiode:'diode'};
const isPassiveMode=m=>Object.hasOwn(passiveModes,m);
const isProbeMode=m=>m==='measureV'||m==='measureI'||isPassiveMode(m);
const meterType=m=>({measureR:'Ω',measureContinuity:'continuity',measureDiode:'diode',measureV:'V',measureI:'A'})[m]||'V';
const faultName=k=>t(({open:'faultOpen',highResistance:'faultHighResistance',stuckOpen:'faultStuckOpen',stuckClosed:'faultStuckClosed',short:'faultShort',sourceOff:'faultSourceOff',phaseL1:'faultPhaseL1',phaseL2:'faultPhaseL2',phaseL3:'faultPhaseL3',lockedRotor:'faultLockedRotor',phaseSag:'faultPhaseSag',phaseReverse:'faultPhaseReverse'})[k]);
function resetMeter(){passiveProbes={red:null,black:null};meterMode='V'}
function modelProject(){
 const base=sheetSimulationProject(),positions=sheetRunInput('operatingPositions',operatingPositions),loads=sheetRunInput('operatingLoads',operatingLoads),pulses=sheetRunInput('operatingPulses',operatingPulses);
 if(!Object.keys(positions).length&&!Object.keys(loads).length&&!Object.keys(pulses).length)return base;
 return {...base,components:base.components.map(c=>({...c,...(Object.hasOwn(positions,c.id)?{position:positions[c.id]}:{}),...(Object.hasOwn(loads,c.id)?{[catalog[c.type].kind==='induction'?'imLoad':'loadTorque']:loads[c.id]}:{}),...(Object.hasOwn(pulses,c.id)?{pulseWidthMs:pulses[c.id]}:{})}))};
}
const isFastDC=d=>motionKinds.includes(d.kind)||pulseShape(d);
function solveLive(){
 const base=sheetSimulationProject();if(electronicMode(base)){solveElectronicLive();return}
 const now=Date.now(),fast=base.components.some(c=>isFastDC(catalog[c.type])),im=base.components.some(c=>catalog[c.type].kind==='induction'||thermalProtection(catalog[c.type])||catalog[c.type].kind==='phaseMonitor'),dynamicModel=fast||im||base.components.some(c=>['capacitor','inductor'].includes(catalog[c.type].kind));
 const elapsed=lastSolveAt==null?(fast?.005:.025):Math.min(.1,Math.max(0,(now-lastSolveAt)/1000));
 lastSolveAt=now;
 const p=modelProject(),budgetStart=Date.now();let remaining=elapsed,count=0;
 do{
  const h=fast?motionStepSize(p,catalog,simulationElapsed,remaining):im?Math.min(.02,remaining):remaining;
  if(fast&&scope.span<=1&&h>1e-7&&state.stable)sampleScope(now,Math.max(0,(simulationElapsed+h)*1000-.001));
  simulationElapsed+=h;remaining=Math.max(0,remaining-h);
  const prior=sheetPrior();sheetApplyState(solve(p,sheetRunInput('pressed',pressed),prior.relays||{},{now:now-remaining*1000,elapsed:simulationElapsed,timers:prior.timers,tripped:prior.tripped,dynamic:prior.dynamic,diodes:prior.diodes,dt:dynamicModel?h:null,faults:sheetRun?sheetRunFaults():activeFaults()}));
  if(fast&&scope.span<=1)sampleScope(now-remaining*1000);
  if(state.short||state.limit||state.blocked||!state.stable)break;
  if((fast||im)&&(Date.now()-budgetStart>24||++count>=400))break;
 }while(remaining>1e-9&&(fast||im));
}

function lampIsOn(c){return !!(running&&state.stable&&!state.short&&Math.abs(state.current?.[c.id]||0)*(c.r??catalog[c.type].r)>=18)}
function readPassive(which=meterMode){
 const type=which==='Ω'?'resistance':which;
 if(!['resistance','continuity','diode'].includes(type))return {status:'invalid',value:null};
 return measurePassive(project,passiveProbes.red,passiveProbes.black,type,{running,faults:activeFaults(),pressed:passivePressed});
}
function meterReading(type=meterMode){
 if(type==='V'){const val=running?probeVoltage(project,state,probes.red,probes.black):null;return {status:Number.isFinite(val)?'ok':'invalid',value:val,unit:'V'}}
 if(type==='A'){const val=running?probeCurrent(project,state,probes.wireId):null;return {status:Number.isFinite(val)?'ok':'invalid',value:val,unit:'A'}}
 const r=readPassive(type);return {...r,unit:type==='diode'?'V':'Ω'};
}
function formatMeter(r){
 if(r.status==='open')return 'OL';
 if(r.status!=='ok'||!Number.isFinite(r.value))return '—';
 if(r.unit==='Ω'&&Math.abs(r.value)>=1e6)return (r.value/1e6).toFixed(3)+' MΩ';
 if(r.unit==='Ω'&&Math.abs(r.value)>=1000)return (r.value/1000).toFixed(3)+' kΩ';
 if(r.unit==='A'&&Math.abs(r.value)<1)return (r.value*1000).toFixed(2)+' mA';
 return r.value.toFixed(3)+' '+r.unit;
}
function meterStatus(r){
 if(r.status==='open')return t('meterOpen');
 if(r.status==='energized')return t('meterOff');
 if(r.status==='unsupported')return t('meterUnsupported');
 if(r.status==='unstable')return t('meterOther');
 if(meterMode==='continuity'&&r.status==='ok')return t(r.beep?'meterBeep':'meterNoBeep');
 if(meterMode==='continuity'&&r.status==='open')return t('meterNoBeep');
 return r.status==='ok'?'':t('meterInvalid');
}
function captureMeasurement(beep=false){
 const r=meterReading(),passive=!['V','A'].includes(meterMode),pair=passive?passiveProbes:probes;
 if(r.status==='ok'||r.status==='open'){
  labLog=appendLabMeasurement(labLog,{type:meterMode,...(state.ac&&['V','A'].includes(meterMode)?{acRms:true,frequency:state.frequency}:{}),status:r.status,value:r.value,pointA:meterMode==='A'?null:pair.red,pointB:meterMode==='A'?null:pair.black,wire:meterMode==='A'?probes.wireId:null,seconds:(Date.now()-labStart)/1000});
  if(beep&&meterMode==='continuity'&&r.beep&&meterAudio)continuityBeep();
 }
 updateMeterReadout();
}
function continuityBeep(){
 try{
  const Audio=globalThis.AudioContext||globalThis.webkitAudioContext;if(!Audio)return;
  const ctx=meterAudioContext||(meterAudioContext=new Audio());ctx.resume?.();
  const osc=ctx.createOscillator(),gain=ctx.createGain(),now=ctx.currentTime;
  osc.type='sine';osc.frequency.value=1200;gain.gain.setValueAtTime(.035,now);gain.gain.exponentialRampToValueAtTime(.001,now+.13);osc.connect(gain);gain.connect(ctx.destination);osc.start(now);osc.stop(now+.14);
 }catch{}
}
function meterSelect(action){
 if(action==='measureClear'){
  probes={red:null,black:null,wireId:null};resetMeter();mode='select';refresh();return true;
 }
 if(!isProbeMode(action))return false;
 if(isPassiveMode(action)&&running){message(t('meterOff'),true);return true}
 if(!isPassiveMode(action)&&!running){message(t('meterOn'),true);return true}
 navTool='';mode=action;meterMode=meterType(action);group=null;selected=null;first=null;chosen=null;
 if(action==='measureV')probes={...probes,red:null,black:null};
 else if(action==='measureI')probes={...probes,wireId:null};
 else passiveProbes={red:null,black:null};
 refresh();return true;
}
function takeMeterProbe(p,w){
 if(mode==='measureI'){
  if(!w){message(t('measureInvalid'),true);return}
  probes={...probes,wireId:w.dataset.wire};mode='select';refresh();captureMeasurement();return;
 }
 const hit=probeAt(project,p,w?.dataset.wire);if(!hit){message(t('measureInvalid'),true);return}
 const pair=isPassiveMode(mode)?passiveProbes:probes;
 if(!pair.red||pair.black){pair.red=hit;pair.black=null;refresh()}
 else{pair.black=hit;mode='select';refresh();captureMeasurement(true)}
}
function meterPanelHtml(){
 const button=(id,label,action,disabled)=>'<button id="'+id+'" class="meter-option '+(meterMode===meterType(action)?'active':'')+'" '+(disabled?'disabled':'')+'>'+label+'</button>';
 return '<div class="sensor-config elab-meter"><h5>'+t('meter')+'</h5><div class="meter-keypad">'+
 button('probeV',hasAC(sheetSimulationProject())?'V ~ RMS':'V ⎓','measureV',!running)+button('probeI',hasAC(sheetSimulationProject())?'A ~ RMS':'A ⎓','measureI',!running)+button('probeR','Ω','measureR',running)+button('probeBuzzer','♪ '+(lang==='tr'?'Süreklilik':'Continuity'),'measureContinuity',running)+button('probeDiode',lang==='tr'?'Diyot':'Diode','measureDiode',running)+
 '</div><div class="meter-screen"><span id="meterModeLabel"></span><strong id="meterDisplay">—</strong><span id="meterStatus"></span></div><div id="meterBoth" class="meter-both"></div><div class="profile-note">'+t(running?'meterOn':'meterOff')+'</div><div class="profile-note">'+t('meterPick')+'</div><label class="meter-sound"><input id="meterAudio" type="checkbox" '+(meterAudio?'checked':'')+'>'+t('meterAudio')+'</label><div class="meter-keypad"><button class="simbtn" id="probeClear">'+t('meterClear')+'</button><button class="simbtn" id="meterRecord">'+t('meterRecord')+'</button></div><div id="meterLogCount" class="muted"></div></div>';
}
function wireMeterPanel(){
 for(const [id,a] of [['probeV','measureV'],['probeI','measureI'],['probeR','measureR'],['probeBuzzer','measureContinuity'],['probeDiode','measureDiode'],['probeClear','measureClear']])if($(id))$(id).onclick=()=>act(a);
 $('meterRecord').onclick=()=>captureMeasurement();$('meterAudio').onchange=e=>{meterAudio=e.target.checked};
 updateMeterReadout();
}
function updateMeterReadout(){
 const r=meterReading(),el=$('meterDisplay');if(!el)return;
 el.textContent=formatMeter(r);$('meterModeLabel').textContent=meterMode==='continuity'?t('measureContinuity'):meterMode==='diode'?t('measureDiode'):meterMode==='Ω'?t('measureR'):meterMode+(hasAC(sheetSimulationProject())?' AC RMS':' DC');
 $('meterStatus').textContent=meterStatus(r);$('meterBoth').textContent=running?'V: '+formatMeter(meterReading('V'))+'  |  A: '+formatMeter(meterReading('A')):'';
 $('meterLogCount').textContent=t('meterLog')+': '+labLog.length;
 $('meterRecord').disabled=!['ok','open'].includes(r.status);
}
function dcPropertyHTML(c){
 const d=catalog[c.type],s=[];
 const num=(k,label,v,min,max)=>'<label>'+t(label)+'</label><input id="dc-'+k+'" type="number" min="'+min+'" max="'+max+'" step="any" value="'+v+'" '+(running||labActive()?'disabled':'')+'>';
 if(!running&&d.kind==='switch')s.push('<button id="passiveActuation" class="simbtn">'+t(passivePressed[c.id]?'passiveRelease':'passiveOperate')+'</button><div class="profile-note">'+t('passiveActuationHint')+'</div>');
 if(d.voltageAdjustable&&!(c.type==='battery'&&electronicMode(project)&&c.elAmplitude!=null))s.push(num('voltage',c.type==='battery'&&c.elFrequency>0?'elPeak':'supplyVoltage',c.voltage??d.voltage??24,0,60));
 if(c.type==='battery'&&electronicMode(project)){
  s.push(num('elFrequency','elFrequency',c.elFrequency??0,0,20000));
  s.push(num('elOffset','elOffset',c.elOffset??0,-400,400));if(c.elAmplitude!=null)s.push(num('elAmplitude','elPeak',c.elAmplitude,0,400));
  if(c.elFrequency>0){s.push('<label>'+t('elWave')+'</label><select id="elWave">'+['sine','square','triangle','saw','pulse'].map(k=>'<option value="'+k+'" '+((c.elWave??'sine')===k?'selected':'')+'>'+t('elWave_'+k)+'</option>').join('')+'</select>');s.push(num('elPhase','elPhase',c.elPhase??0,0,360));if(['square','pulse'].includes(c.elWave))s.push(num('elDuty','elDuty',c.elDuty??50,0,100))}
 }
 if(d.kind==='transformer')for(const k of ['trInductance','trRatio','trCoupling','trResistance','trSecondaryResistance'])s.push(num(k,k,c[k]??d[k],dcParameters[k].min,dcParameters[k].max));
 if(d.magneticCore)for(const k of ['trSatCurrent','trCoerciveCurrent','trHysteresis'])s.push(num(k,k,c[k]??d[k],dcParameters[k].min,dcParameters[k].max));
 if(d.kind==='analogSwitch')for(const k of ['elSwitchRon','elSwitchRoff','elSwitchThreshold'])s.push(num(k,k,c[k]??d[k],dcParameters[k].min,dcParameters[k].max));
 if(['logicInput','logicGate','logicProbe','opAmp'].includes(d.kind))for(const k of ['logicHigh','logicLow','logicThreshold','opGain','opMin','opMax'])if(d[k]!=null)s.push(num(k,k,c[k]??d[k],dcParameters[k].min,dcParameters[k].max));
 if(d.kind==='electronicRelay')for(const k of ['elRelayOn','elRelayOff','elRelayDelay','elSwitchRon','elSwitchRoff'])s.push(num(k,k,c[k]??d[k],dcParameters[k].min,dcParameters[k].max));
 if(d.kind==='controlled')s.push(num('elGain','elGain',c.elGain??d.elGain,-1000000,1000000));
 if(d.kind==='numericDisplay')s.push(num('logicThreshold','logicThreshold',c.logicThreshold??d.logicThreshold,-24,24));
 if(d.kind==='capacitor'&&project.solver==='electronic')for(const k of ['elCapInitial','elCapESR'])s.push(num(k,k,c[k]??0,dcParameters[k].min,dcParameters[k].max));
 if(d.kind==='source'&&c.type==='battery'&&project.solver==='electronic')s.push(num('elSourceR','elSourceR',c.elSourceR??0,0,1000000));
 if(d.kind==='currentSource')s.push(num('elCurrent','elCurrent',c.elCurrent??d.elCurrent,-10,10));
 if(c.type==='zener')s.push(num('elBreakdown','elBreakdown',c.elBreakdown??d.elBreakdown,1,60));
 if(d.kind==='potentiometer'){
  s.push(num('potR','resistance',c.r??d.r,1,1e7));
  for(const k of ['potContact','potWatt'])s.push(num(k,k,c[k]??d[k],dcParameters[k].min,dcParameters[k].max));
  s.push('<label>'+t('potTaper')+'</label><select id="potTaper" '+(running||labActive()?'disabled':'')+'>'+[['linear','linearTaper'],['log','logTaper'],['reverseLog','reverseLogTaper']].map(([v,l])=>'<option value="'+v+'" '+((c.potTaper??d.potTaper)===v?'selected':'')+'>'+t(l)+'</option>').join('')+'</select>');
  const pos=running?(operatingPositions[c.id]??c.position??d.position):c.position??d.position;
  s.push('<label>'+t('potPosition')+' <strong id="potLabel">'+pos+'%</strong></label><input id="potSlider" type="range" min="0" max="100" step="1" value="'+pos+'" '+(labActive()&&!running?'disabled':'')+'><div class="profile-note">'+t('dcLivePot')+'</div>');
 }
 const fields=d.kind==='semiconductor'?(electronicMode(project)?(d.semKind==='bjt'?[]:['mos','jfet'].includes(d.semKind)?['semThreshold']:['semGateCurrent','semOnResistance','semHolding']):Object.keys(semiconductorParameters)):motionFields[d.kind]||['capacitance','inductance','windingResistance','forwardVoltage','frequency','dutyCycle'];
 for(const k of fields)if(d[k]!=null){const b=dcParameters[k];s.push(num(k,k,c[k]??d[k],b.min,b.max))}
 if(d.kind==='semiconductor'){if(electronicMode(project)&&d.semKind==='bjt')s.push(num('elBeta','elBeta',c.elBeta??100,5,1000));if(electronicMode(project)&&['mos','jfet'].includes(d.semKind))s.push(num('elMosK','elMosK',c.elMosK??d.elMosK??.4,.001,50));s.push('<div class="profile-note">'+t(electronicMode(project)?'elModelNote':'semModelHint')+'</div>')}
 if(d.kind==='stepper'){const div=c.microsteps??d.microsteps??1;s.push('<label>'+t('microstepMode')+'</label><select id="microstepPick" '+(running||labActive()?'disabled':'')+'>'+microstepModes.map(m=>'<option value="'+m+'" '+(m===div?'selected':'')+'>'+ (m===1?'1/1':'1/'+m)+'</option>').join('')+'</select><div class="profile-note">'+t('microstepResolution')+': '+((c.stepAngle??d.stepAngle)/div).toFixed(4)+'</div>');}
 if(d.shape==='servoPulse'){const w=running?(operatingPulses[c.id]??c.pulseWidthMs??d.pulseWidthMs):c.pulseWidthMs??d.pulseWidthMs;s.push('<label>'+t('pwmWidth')+' <strong id="pwmWidthValue">'+w.toFixed(2)+'</strong></label><input type="range" id="pwmWidthSlider" min="1" max="2" step="0.01" value="'+w+'" '+(labActive()&&!running?'disabled':'')+'><div class="profile-note">'+t('pwmSourceHint')+'</div>');}
 if(d.kind==='pwmServo')s.push('<div class="profile-note">'+t('pwmHint')+'</div>');
 if(d.shape==='pulse')s.push('<div class="profile-note">'+t('pulseHint')+'</div>');
 if(d.kind==='stepper'||d.kind==='servo')s.push('<div class="profile-note">'+t(d.kind==='stepper'?'stepHint':'servoHint')+'</div>');
 if(running&&motionKinds.includes(d.kind)&&!studentMode()){const load=operatingLoads[c.id]??c.loadTorque??d.loadTorque;s.push('<label>'+t('loadTorque')+' <strong id="motionLoadValue">'+load.toFixed(3)+'</strong></label><input type="range" id="motionLoad" min="0" max="'+Math.max(load,Math.min(5,d.kind==='stepper'?(c.holdingTorque??d.holdingTorque)*1.5:(c.motorTorqueConstant??d.motorTorqueConstant)*(c.ratedCurrent??d.ratedCurrent)*1.5))+'" step="0.001" value="'+load+'"><div class="profile-note">'+t('motionLoadLive')+'</div>');}
 return s.join('');
}
function wireDCProperties(c){
 if($('elWave'))$('elWave').onchange=e=>{if(running||labActive()||!['sine','square','triangle','saw','pulse'].includes(e.target.value))return;snapshot();c.elWave=e.target.value;refresh()};
 const d=catalog[c.type];if(!running&&d.kind==='switch'&&$('passiveActuation'))$('passiveActuation').onclick=()=>{passivePressed[c.id]=!passivePressed[c.id];refresh()};
 for(const k of ['potR',...Object.keys(dcParameters)]){
  const el=$('dc-'+k);if(!el)continue;
  el.onchange=e=>{if(running||labActive())return;const n=Number(e.target.value),b=k==='potR'?{min:1,max:1e7}:dcParameters[k];if(e.target.value!==''&&Number.isFinite(n)&&n>=b.min&&n<=b.max){snapshot();if(k==='voltage'&&c.type==='pos'&&c.tag==='+'+(c.voltage??24)+'V')c.tag='+'+n+'V';c[k==='potR'?'r':k]=n}refresh()};
 }
 if(d.kind==='stepper'&&$('microstepPick'))$('microstepPick').onchange=e=>{const n=Number(e.target.value);if(running||labActive()||!microstepModes.includes(n))return;snapshot();c.microsteps=n;refresh()};
 if(d.shape==='servoPulse'&&$('pwmWidthSlider')){
  $('pwmWidthSlider').oninput=e=>{const n=Number(e.target.value);if(!Number.isFinite(n)||n<1||n>2)return;$('pwmWidthValue').textContent=n.toFixed(2);if(running){operatingPulses[c.id]=n;solveLive();draw();updateLiveDevice();updateMotionPanel();sampleScope();renderScope()}};
  $('pwmWidthSlider').onchange=e=>{const n=Number(e.target.value);if(running||labActive()||!Number.isFinite(n)||n<1||n>2)return;snapshot();c.pulseWidthMs=n;refresh()};
 }
 if(d.kind==='potentiometer'&&$('potTaper'))$('potTaper').onchange=e=>{if(running||labActive()||!['linear','log','reverseLog'].includes(e.target.value))return;snapshot();c.potTaper=e.target.value;refresh()};
 if(running&&motionKinds.includes(d.kind)&&!studentMode()&&$('motionLoad'))$('motionLoad').oninput=e=>{const n=Number(e.target.value);if(!Number.isFinite(n)||n<0||n>5)return;operatingLoads[c.id]=n;$('motionLoadValue').textContent=n.toFixed(3);solveLive();draw();updateLiveDevice();updateMeterReadout()};
 if(d.kind==='potentiometer'&&$('potSlider')){
  $('potSlider').oninput=e=>{const n=Number(e.target.value);if(!Number.isFinite(n)||n<0||n>100)return;
   if(running){operatingPositions[c.id]=n;$('potLabel').textContent=n+'%';solveLive();draw();updateMeterReadout();updateLiveDevice();sampleScope();renderScope()}
   else if(!labActive())$('potLabel').textContent=n+'%';
  };
  $('potSlider').onchange=e=>{if(running||labActive())return;const n=Number(e.target.value);if(Number.isFinite(n)&&n>=0&&n<=100){snapshot();c.position=n;refresh()}};
 }
}
function deviceReadout(c){
 if(!running||studentMode())return '';
 const d=catalog[c.type];
 if(d.magneticCore||d.kind==='transformer')return (d.magneticCore?'<div class="measure"><span>'+t('coreFlux')+'</span><strong id="coreFlux"></strong></div><div class="measure"><span>'+t('coreMag')+'</span><strong id="coreMag"></strong></div><div class="measure"><span>'+t('coreSat')+'</span><strong id="coreSat"></strong></div><div id="corePlot" class="magnetic-plot"></div>':'')+Array.from({length:d.kind==='magneticInductor'?1:2*(d.trPhases||1)},(_,i)=>'<div class="measure"><span>'+t(i%2?'trSecondary':'trPrimary')+' '+(Math.floor(i/2)+1)+'</span><strong id="tr-read-'+i+'"></strong></div>').join('');
 if(state.ac)return acDeviceHTML(c);
 if(d.kind==='source')return '<div class="measure"><span>'+t('dcSourceCurrent')+'</span><strong id="liveSourceCurrent"></strong></div>';
 const extras=motionKinds.includes(d.kind)?motionReadouts(d).map(([id,label])=>'<div class="measure"><span>'+t(label)+'</span><strong id="'+id+'"></strong></div>').join(''):d.kind==='potentiometer'?'<div class="measure"><span>'+t('potWiper')+'</span><strong id="potWiperReadout"></strong></div><div class="measure"><span>'+t('potWiperCurrent')+'</span><strong id="potWiperCurrentReadout"></strong></div>':'';
 if(d.kind==='semiconductor')return '<div class="sensor-config"><h5>'+t('semLive')+'</h5><div id="semLiveState"></div><div class="row"><span>'+t('semGateV')+'</span><strong id="semGateV"></strong></div><div class="row"><span>'+t('semGateI')+'</span><strong id="semGateI"></strong></div><div class="row"><span>'+t('semMainI')+'</span><strong id="semMainI"></strong></div></div>';
 if(d.ports.length===2||d.kind==='potentiometer'||motionKinds.includes(d.kind))return '<div class="measure"><span>'+t('voltage')+'</span><strong id="liveVoltage"></strong></div><div class="measure"><span>'+t('current')+'</span><strong id="liveCurrent"></strong></div><div class="measure"><span>'+t('powerValue')+'</span><strong id="livePower"></strong></div>'+extras;
 return '';
}
function updateLiveDevice(){
 if(!running||studentMode())return;
 const c=selectedComponent();if(!c)return;updateTerminalPotentials(c);
 const fmt=(n,s)=>state.stable&&!state.short&&Number.isFinite(n)?n.toFixed(3)+' '+s:'—';
 const vals={liveSourceCurrent:fmt(state.sourceCurrent?.[c.id],'A'),liveVoltage:fmt(state.cvolts?.[c.id],'V'),liveCurrent:fmt(state.current?.[c.id]??0,'A'),livePower:fmt(state.power?.[c.id]??0,'W')};
 const m=state.dynamic?.[c.id];
 if(m?.coreTrace&&$('corePlot'))$('corePlot').innerHTML=magneticPlot(m.coreTrace);
 if(m&&catalog[c.type].magneticCore)Object.assign(vals,{coreFlux:fmt(m.flux,'V·s'),coreMag:fmt(m.magnetizing,'A'),coreSat:fmt(100*m.saturation,'%')});
 if(m&&(catalog[c.type].kind==='transformer'||catalog[c.type].magneticCore))for(const [i,v] of (m.windingVoltages||[]).entries())vals['tr-read-'+i]=fmt(v,'V')+' · '+fmt(m.windingCurrents[i],'A');
 if(m&&catalog[c.type].kind==='semiconductor')Object.assign(vals,{semLiveState:t(m.latched?'semLatched':m.on?'on':m.body?'semBody':'off'),semGateV:fmt(m.gateVoltage,'V'),semGateI:fmt(m.gateCurrent*1000,'mA'),semMainI:fmt(m.mainCurrent,'A')});
 if(m&&motionKinds.includes(catalog[c.type].kind))Object.assign(vals,{motionSpeed:fmt(motionRpm(m),'rpm'),motionAngle:fmt(motionDegrees(m.angle),'°'),motionTarget:fmt(motionDegrees(m.target),'°'),motionError:fmt(motionDegrees(m.target-m.angle),'°'),motionTorque:fmt(m.torque,'N·m'),motionCurrent:fmt(m.i,'A'),motionEmf:fmt(m.emf,'V'),motionSteps:fmt(m.steps,''),motionEnable:t(m.enabled?'on':'off'),motionPhaseA:fmt(m.ia,'A'),motionPhaseB:fmt(m.ib,'A'),pwmReceived:fmt(m.pwmWidth,'ms'),pwmSignal:t(m.pwmValid?'pwmValid':'pwmInvalid')});
 if(catalog[c.type].kind==='potentiometer'){const ps=ports(c);const v=state.voltage?.[key(ps[2])]-state.voltage?.[key(ps[1])];vals.potWiperReadout=fmt(v,'V');vals.potWiperCurrentReadout=fmt(state.poleCurrent?.[c.id]?.[2],'A')}
 for(const [id,v] of Object.entries(vals))if($(id))$(id).textContent=v;
 if($('liveTime')&&state.timers?.[c.id])$('liveTime').textContent=(state.timers[c.id].remaining/1000).toFixed(1)+' s';
}
function motionPanelHtml(){
 if(studentMode())return '';
 const devices=project.components.filter(c=>motionKinds.includes(catalog[c.type].kind)).slice(0,8);
 return devices.map((c,i)=>'<div class="motion-card"><svg viewBox="0 0 42 42" aria-hidden="true"><circle cx="21" cy="21" r="17" fill="none" stroke="currentColor"/><path id="shaftDial'+i+'" d="M21 21L21 7" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><circle cx="21" cy="21" r="3" fill="currentColor"/></svg><div><strong>'+esc(c.tag)+'</strong><div id="shaftStatus'+i+'">—</div><span id="shaftAngle'+i+'"></span></div></div>').join('');
}
function updateMotionPanel(){
 if(studentMode())return;
 const devices=project.components.filter(c=>motionKinds.includes(catalog[c.type].kind)).slice(0,8);
 for(const [i,c] of devices.entries()){
 const m=running&&state.stable&&!state.short?state.dynamic?.[c.id]:null,d=catalog[c.type];
 if($('shaftStatus'+i))$('shaftStatus'+i).textContent=m?(motionRpm(m).toFixed(1)+' rpm · '+m.i.toFixed(2)+' A'):t('off');
 if($('shaftAngle'+i))$('shaftAngle'+i).textContent=m?motionDegrees(m.angle).toFixed(1)+'°'+(d.kind!=='motor'?' / '+motionDegrees(m.target).toFixed(1)+'°':''):'';
 if($('shaftDial'+i))$('shaftDial'+i).setAttribute('transform','rotate('+(m?motionDegrees(m.angle)%360:0)+' 21 21)');
 }
}
function labStatusHtml(){
 if(!lab)return '<button class="simbtn" id="labOpen">'+t('faultLab')+'</button>';
 return '<div class="lab-strip '+(studentMode()?'student':'teacher')+'"><strong>'+t(studentMode()?'faultStudent':'faultTeacher')+' · '+esc(lab.title)+'</strong><span>'+t(studentMode()?'faultStudentHint':'faultTeacherHint')+'</span><button id="labOpen" class="simbtn">'+t('faultLab')+'</button></div>';
}
function resetLabSession(){passivePressed=Object.create(null);labReturn=null;lab=null;labRole='none';labLog=[];labStudent='';labDiagnosis='';labStart=Date.now()}
function enterLab(exercise,role='student'){
 passivePressed=Object.create(null);if(!lab)labReturn={project:copy(project),undo:undoStack.slice(),redo:redoStack.slice()};if(running)act('stop');project=copy(exercise.project);project.wires=normalizeWireSegments(project.wires,project.components.flatMap(ports));lab={title:exercise.title,task:exercise.task,faults:validateFaults(project,exercise.faults),lock:exercise.lock||null};labRole=role;labLog=[];labStudent='';labDiagnosis='';labStart=Date.now();undoStack=[];redoStack=[];setSingle(null);mode='select';chosen=null;first=null;resetMeter();resetViewport();refresh();
}
function prepareLab(){
 passivePressed=Object.create(null); if(running){dialog(t('faultLab'),t('faultStop'));return}
 if(!project.components.length&&!project.wires.length){dialog(t('faultLab'),t('faultNeedCircuit'));return}
 // Finish topology normalization before storing target IDs. Freeze editing while active.
 labReturn={project:copy(project),undo:undoStack.slice(),redo:redoStack.slice()};project={...project,wires:normalizeWireSegments(project.wires,project.components.flatMap(ports))};lab={title:t('faultDefaultTitle'),task:t('faultDefaultTask'),faults:[],lock:null};labRole='teacher';labLog=[];labStart=Date.now();setSingle(null);mode='select';chosen=null;first=null;refresh();labDialog();
}
function startFaultDemo(){
 const p=demo(project.profile||'iec'),exercise=makeLesson(p,[{target:'coil',kind:'open'}],t('faultDefaultTitle'),t('faultDemoTask'));
 enterLab(exercise,'student');labDialog();
}
function dcExperimentsDialog(){
 if(labActive()){dialog(t('dcExamples'),t('faultCloseFirst'));return}
 if(running){dialog(t('dcExamples'),t('faultStop'));return}
 dialog(t('dcExamples'),'');$('modalBody').innerHTML='<p>'+t('dcExampleHint')+'</p><div class="lab-actions">'+[['divider','dcDivider'],['led','dcLed'],['rc','dcRC'],['rl','dcRL'],['motor','dcMotor'],['stepper','dcStep'],['servo','dcServo'],['microstep','dcMicrostep'],['pwm','dcPWM'],['bjt','dcBJT'],['mosfet','dcMOSFET'],['scr','dcSCR'],['triac','dcTRIAC']].map(([k,l])=>'<button class="simbtn" id="example-'+k+'">'+t(l)+'</button>').join('')+'</div><div class="profile-note">'+t('motionDemoHint')+'</div>';
 for(const k of ['divider','led','rc','rl','motor','stepper','servo','microstep','pwm','bjt','mosfet','scr','triac'])$('example-'+k).onclick=()=>{snapshot();project=['bjt','mosfet','scr','triac'].includes(k)?semiconductorExample(k,project.profile||'iec'):['motor','stepper','servo','microstep','pwm'].includes(k)?motionExample(k,project.profile||'iec'):dcExample(k,project.profile||'iec');setSingle(null);mode='select';chosen=null;first=null;resetViewport();if(['motor','stepper','servo','microstep','pwm','bjt','mosfet','scr','triac'].includes(k))commitView(fitScreen(pointsForView(false)));resetMeter();$('modal').hidden=true;refresh()};
}
function labTargetText(target){if(!target)return '—';return target.type?target.tag+' · '+catalog[target.type][lang]:t('faultWire')+' · '+target.a.join(',')+' → '+target.b.join(',')}
function rememberLabForm(){
 if(labRole==='teacher'){
  if($('labTitle')?.value)lab.title=$('labTitle').value.slice(0,120);
  if($('labTask'))lab.task=$('labTask').value.slice(0,2000);
 }else if(studentMode()){
  if($('labStudent'))labStudent=$('labStudent').value.slice(0,100);
  if($('labDiagnosis'))labDiagnosis=$('labDiagnosis').value.slice(0,5000);
 }
}
async function prepareLock(pin){
 if(!pin&&lab.lock)return lab.lock;
 if(!pin){throw Error(t('faultPin'))}
 return lessonLock(pin);
}
function exitLab(){
 if(running)act('stop');const back=labReturn;resetLabSession();if(back){project=back.project;undoStack=back.undo;redoStack=back.redo}else{undoStack=[];redoStack=[]}setSingle(null);mode='select';resetMeter();resetViewport();$('modal').hidden=true;refresh();
}
function labFeedback(s){if($('labFeedback'))$('labFeedback').textContent=s;message(s,true)}
function labDialog(){
 dialog(t('faultLab'),'');
 const body=$('modalBody');
 if(!lab){body.innerHTML='<p>'+t('faultLocalNotice')+'</p><div class="lab-actions"><button id="labPrepare" class="simbtn">'+t('faultPrepare')+'</button><button id="labDemo" class="simbtn">'+t('faultDemo')+'</button></div>';$('labPrepare').onclick=prepareLab;$('labDemo').onclick=startFaultDemo;return}
 if(studentMode()){
  body.innerHTML='<h4>'+esc(lab.title)+'</h4><p>'+esc(lab.task)+'</p><p class="profile-note">'+t('faultStudentHint')+'</p><label>'+t('faultDiagName')+'</label><input id="labStudent" maxlength="100" value="'+esc(labStudent)+'"><label>'+t('faultDiagnosis')+'</label><textarea id="labDiagnosis" rows="4" maxlength="5000">'+esc(labDiagnosis)+'</textarea><h5>'+t('meterLog')+' ('+labLog.length+')</h5><div class="lab-history">'+(labLog.length?labLog.slice(-20).map((r,i)=>'<div>'+Math.max(1,labLog.length-19+i)+' · '+esc(r.type)+' · '+(r.status==='open'?'OL':r.value?.toFixed(3)??'—')+' · '+r.seconds+' s</div>').join(''):t('faultLogEmpty'))+'</div><div class="lab-actions"><button class="simbtn" id="labReport">'+t('faultReport')+'</button></div><hr><label>'+t('faultPin')+'</label><input id="labPin" type="password" autocomplete="off"><div class="lab-actions"><button class="simbtn" id="labUnlock">'+t('faultUnlock')+'</button><button class="simbtn" id="labExit">'+t('faultExitStudent')+'</button></div><p class="profile-note">'+t('faultLocalNotice')+'</p>';
  body.innerHTML+='<div id="labFeedback" class="lab-feedback" role="alert"></div>';$('labStudent').oninput=()=>{labStudent=$('labStudent').value.slice(0,100)};$('labDiagnosis').oninput=()=>{labDiagnosis=$('labDiagnosis').value.slice(0,5000)};
  $('labReport').onclick=()=>{rememberLabForm();download(JSON.stringify(diagnosisReport(lab.title,labStudent,labDiagnosis,labLog),null,2),'OgrenciLab_Diagnosis.json');message(t('faultReportSaved'))};
  $('labUnlock').onclick=async()=>{const current=lab;if(!await checkLessonLock(current.lock,$('labPin').value)){labFeedback(t('faultWrongPin'));return}if(lab!==current)return;rememberLabForm();labRole='teacher';refresh();labDialog()};
  $('labExit').onclick=exitLab;return;
 }
 const targets=[...project.components,...project.wires].filter(c=>allowedFaultKinds(c).length),target=targets.find(x=>x.id===selected)||targets[0];
 body.innerHTML='<p class="profile-note">'+t('faultTeacherHint')+'</p><label>'+t('faultTitle')+'</label><input id="labTitle" value="'+esc(lab.title)+'" maxlength="120"><label>'+t('faultTask')+'</label><textarea id="labTask" rows="3" maxlength="2000">'+esc(lab.task)+'</textarea><hr><label>'+t('faultTarget')+'</label><select id="faultTarget" '+(running?'disabled':'')+'>'+targets.map(x=>'<option value="'+esc(x.id)+'" '+(x===target?'selected':'')+'>'+esc(labTargetText(x))+'</option>').join('')+'</select><label>'+t('faultKind')+'</label><select id="faultKind" '+(running?'disabled':'')+'></select><label>'+t('faultHighResistance')+' (Ω)</label><input id="faultValue" type="number" min=".1" max="10000000" value="1000" '+(running?'disabled':'')+'><button id="faultAdd" class="simbtn" '+(running||!targets.length?'disabled':'')+'>'+t('faultAdd')+'</button><div class="lab-fault-list">'+(lab.faults.length?lab.faults.map((f,i)=>'<div><span>'+esc(labTargetText(targets.find(x=>x.id===f.target)))+'<br><strong>'+esc(faultName(f.kind))+(f.kind==='highResistance'?' · '+f.value+' Ω':'')+'</strong></span><button class="simbtn" id="faultRemove'+i+'" '+(running?'disabled':'')+'>×</button></div>').join(''):t('faultNone'))+'</div><label>'+t('faultPin')+(lab.lock?' · '+(lang==='tr'?'Değiştirmek için yazın':'Enter to replace'):'')+'</label><input id="labPin" type="password" autocomplete="off"><div class="lab-actions"><button class="simbtn" id="labStudentView">'+t('faultStudentView')+'</button><button class="simbtn" id="labExport">'+t('faultExport')+'</button><button class="simbtn" id="labExit">'+t('faultExit')+'</button></div><p class="profile-note">'+t('faultLocalNotice')+'</p>';
 body.innerHTML+='<div id="labFeedback" class="lab-feedback" role="alert"></div>';const updateKinds=()=>{const x=targets.find(c=>c.id===$('faultTarget').value)||target,old=lab.faults.find(f=>f.target===x?.id);$('faultKind').innerHTML=allowedFaultKinds(x).map(k=>'<option value="'+k+'" '+(old?.kind===k?'selected':'')+'>'+t(({open:'faultOpen',highResistance:'faultHighResistance',stuckOpen:'faultStuckOpen',stuckClosed:'faultStuckClosed',short:'faultShort',sourceOff:'faultSourceOff',phaseL1:'faultPhaseL1',phaseL2:'faultPhaseL2',phaseL3:'faultPhaseL3',lockedRotor:'faultLockedRotor',phaseSag:'faultPhaseSag',phaseReverse:'faultPhaseReverse'})[k])+'</option>').join('');if(old?.value)$('faultValue').value=String(old.value)};
 $('faultTarget').onchange=updateKinds;updateKinds();
 $('labTitle').oninput=()=>{rememberLabForm();renderTaskPanel()};$('labTask').oninput=()=>{rememberLabForm();renderTaskPanel()};
 $('faultAdd').onclick=()=>{if(running)return;try{rememberLabForm();const id=$('faultTarget').value||target?.id,kind=$('faultKind').value||allowedFaultKinds(target)[0],f={target:id,kind,...(kind==='highResistance'?{value:Number($('faultValue').value)}:{})};lab.faults=validateFaults(project,[...lab.faults.filter(x=>x.target!==id),f]);refresh();labDialog()}catch{labFeedback(t('faultInvalid'))}};
 lab.faults.forEach((f,i)=>{$('faultRemove'+i).onclick=()=>{if(running)return;rememberLabForm();lab.faults=lab.faults.filter(x=>x!==f);refresh();labDialog()}});
 async function finish(asStudent){
  if(!lab.faults.length){labFeedback(t('faultNeedOne'));return}
  try{rememberLabForm();const current=lab,lock=await prepareLock($('labPin').value);if(lab!==current)return;lab.lock=lock;
   const exercise=makeLesson(project,lab.faults,lab.title,lab.task,lock);
   if(asStudent){enterLab(exercise,'student');labDialog()}else{download(JSON.stringify(exercise,null,2),'OgrenciLab_Fault_Exercise.elab-fault.json');if($('labFeedback'))$('labFeedback').textContent=t('faultSaveKey');message(t('faultSaveKey'))}
  }catch(e){labFeedback(e.message||t('faultInvalid'))}
 }
 $('labStudentView').onclick=()=>finish(true);$('labExport').onclick=()=>finish(false);$('labExit').onclick=exitLab;
}
function labAction(a){
 if(a==='acExamples'){acExperimentsDialog();return true}
 if(a==='dcExamples'){dcExperimentsDialog();return true}
 if(a==='faultLab'){labDialog();return true}
 if(a==='faultDemo'){startFaultDemo();return true}
 if(a==='meter'){if(workspacePrefs.properties==='hidden')setPanel('properties','dock');if(workspacePrefs.properties==='auto')revealPanel('properties');return true}
 if(a==='save'&&labActive()){labDialog();return true}
 if(labActive()&&['new','demo','sensorDemo','rails','undo','redo','wire','wire3','starDeltaDemo','join','copy','rotate','mirrorH','mirrorV','delete','selectAll'].includes(a)){message(t('faultLocked'),true);return true}
 return false;
}
function faultMarks(){
 if(labRole!=='teacher')return '';
 return activeFaults().map(f=>{const c=project.components.find(x=>x.id===f.target),w=project.wires.find(x=>x.id===f.target);if(c){const ps=ports(c),hx=Math.max(46,...ps.map(p=>Math.abs(p[0]-c.x)+8)),hy=Math.max(40,...ps.map(p=>Math.abs(p[1]-c.y)+8));return '<rect class="fault-mark" x="'+(c.x-hx)+'" y="'+(c.y-hy)+'" width="'+(2*hx)+'" height="'+(2*hy)+'" rx="5"/>'}if(w)return '<path class="fault-mark" d="M'+w.a.join(' ')+'L'+w.b.join(' ')+'"/>';return ''}).join('');
}
function tickSimulation(){
 if(!running)return;
 if(electronicMode(project)){solveLive();draw();updateLiveDevice();updateMeterReadout();updateSimStatus();updatePowerStrip();return}
 if(state.ac&&!project.components.some(c=>catalog[c.type].timer||catalog[c.type].kind==='induction'||thermalProtection(catalog[c.type])||catalog[c.type].kind==='phaseMonitor')){if(!studentMode()&&state.stable&&!state.short&&Object.values(state.wireCurrent).some(i=>i>.001))draw();return}
 if(!project.components.some(c=>catalog[c.type].timer||isFastDC(catalog[c.type])||['capacitor','inductor','induction'].includes(catalog[c.type].kind)||thermalProtection(catalog[c.type])||catalog[c.type].kind==='phaseMonitor'))return;
 const before=JSON.stringify([state.relays,state.tripped,state.short,state.stable,state.warnings,Object.values(state.timers||{}).map(a=>[a.input,a.counting,a.completed]),Object.values(state.phaseStatus||{}).map(a=>[a.healthy,a.output,a.reason])]);
 solveLive();const after=JSON.stringify([state.relays,state.tripped,state.short,state.stable,state.warnings,Object.values(state.timers||{}).map(a=>[a.input,a.counting,a.completed]),Object.values(state.phaseStatus||{}).map(a=>[a.healthy,a.output,a.reason])]);
 if(before!==after){draw();props();simPanel();updateSimStatus();sampleScope();renderScope()}
 else{draw();updateLiveDevice();updateMeterReadout();updateMotionPanel();updateTimerPanel();updateImPanel();updateProtPanel()}
 updatePowerStrip()
}
Object.assign(T.tr,{collapseAll:'Tümünü kapat',expandAll:'Tümünü aç',placementHint:'Tıkla yerleştir · R döndür',placementSeries:'Seri olarak kabloya bağlanacak',placementBlocked:'Kablo ortasında dal/terminal var. Önce bağlantıyı düzenleyin.',placementDone:'Komponent kabloya seri bağlandı.',relayLink:'Bobin / kontak eşleşmesi',relayNoOwner:'Bu etikette bobin bulunamadı',relayLinked:'Bağlı bobin',relayLinkedContacts:'Bağlı kontak',relayChoose:'Bobin / koruma cihazı seç',relayManual:'Elle etiket'});
Object.assign(T.en,{collapseAll:'Collapse all',expandAll:'Expand all',placementHint:'Click to place · R rotate',placementSeries:'Will insert in series',placementBlocked:'A branch/terminal is inside the cut. Edit the connection first.',placementDone:'Component inserted in series.',relayLink:'Coil / contact association',relayNoOwner:'No coil with this tag',relayLinked:'Linked coil',relayLinkedContacts:'Linked contacts',relayChoose:'Choose coil / protection device',relayManual:'Manual tag'});
function startPlacement(type){
 if(labActive()||running)return;
 type=appropriatePlacementType(type);
 navTool='';phaseToolActive=false;mode='place';chosen=type;first=null;setSingle(null);placePoint=null;placePose={rot:defaultRotation(type,project.profile),mirrorY:defaultMirror(type,project.profile),manual:false};refresh();
}
function rotatePlacement(){
 if(mode!=='place'||!chosen)return false;
 const p=placePoint?placementPose(project,chosen,placePoint,placePose||{}):placePose||{rot:defaultRotation(chosen,project.profile),mirrorY:defaultMirror(chosen,project.profile)};
 placePose={...p,rot:(p.rot+1)%4,manual:true};draw();return true;
}
function placementGhost(){
 if(running||labActive()||mode!=='place'||!chosen||!placePoint)return '';
 const [x,y]=placePoint,pose=placementPose(project,chosen,placePoint,placePose||{}),c={id:'@ghost',type:chosen,x,y,tag:'',...pose};
 const state=inlinePlacement(project,c,()=> '@preview'),color=state.kind==='blocked'?'#d44f5d':state.kind==='series'?'#32a77a':'#2585d0';
 return '<g class="placement-ghost" pointer-events="none" opacity=".82"><g transform="translate('+x+' '+y+')"><g transform="'+geometry(c)+'">'+renderSymbol(c,project.profile,{},false,true)+'</g></g>'+ports(c).map(p=>'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="4" stroke="'+color+'" fill="none" stroke-width="2"/>').join('')+'<text x="'+x+'" y="'+(y+62)+'" text-anchor="middle" font-size="11" fill="'+color+'">'+esc(catalog[chosen][lang]+' · '+t(state.kind==='series'?'placementSeries':state.kind==='blocked'?'placementBlocked':canCyclePlacement(chosen)?'variantWheel':'placementHint'))+'</text></g>';
}
function relayOwners(c){return project.components.filter(x=>x.id!==c.id&&(catalog[c.type].protectionFeedback?catalog[x.type].kind==='protection':catalog[c.type].timing?!!catalog[x.type].timer:(catalog[x.type].coil||catalog[x.type].kind==='phaseMonitor')))}
function renameDevice(c,tag){
 if(running||labActive())return;
 const d=catalog[c.type],old=c.tag,next=String(tag).trim().slice(0,80);if(old===next)return;if((d.coil||d.kind==='phaseMonitor')&&project.components.some(x=>x.id!==c.id&&x.tag===next&&(catalog[x.type].coil||catalog[x.type].kind==='phaseMonitor'))){message(t('duplicateCoil'),true);return}if(!next&&(d.coil||d.kind==='relay'||d.kind==='protection'||d.kind==='phaseMonitor')){message(lang==='tr'?'Bobin ve kontak etiketi boş bırakılamaz.':'Coil and contact tags cannot be empty.',true);return}
 snapshot();
 if((d.coil||d.kind==='protection'||d.kind==='phaseMonitor')&&project.components.filter(x=>x.tag===old&&(d.kind==='phaseMonitor'?catalog[x.type].kind==='phaseMonitor':d.coil?catalog[x.type].coil:catalog[x.type].kind==='protection')).length===1){
  for(const x of project.components)if(x.tag===old&&catalog[x.type].kind==='relay'&&((d.coil||d.kind==='phaseMonitor')?!catalog[x.type].protectionFeedback:catalog[x.type].protectionFeedback))x.tag=next;
 }
 c.tag=next;refresh();
}
function relayAssociation(c){
 const d=catalog[c.type];if(!d.coil&&d.kind!=='relay'&&d.kind!=='protection'&&d.kind!=='phaseMonitor')return '';
 const owner=d.coil||d.kind==='protection'||d.kind==='phaseMonitor',matches=project.components.filter(x=>x.id!==c.id&&x.tag===c.tag&&(owner?catalog[x.type].kind==='relay'&&((d.coil||d.kind==='phaseMonitor')?!catalog[x.type].protectionFeedback:catalog[x.type].protectionFeedback):d.protectionFeedback?catalog[x.type].kind==='protection':(catalog[x.type].coil||catalog[x.type].kind==='phaseMonitor')));
 const list=owner?[]:[...new Set(relayOwners(c).map(x=>x.tag))];
 return '<div class="profile-note"><strong>'+t('relayLink')+'</strong><br>'+t(owner?'relayLinkedContacts':'relayLinked')+' · '+esc(c.tag)+' · '+matches.length+(!owner&&!matches.length?' · '+t('relayNoOwner'):'')+'</div>'+
 (!owner&&list.length?'<label>'+t('relayChoose')+'</label><select id="relayOwnerPick" '+(running||labActive()?'disabled':'')+'><option value="">'+t('relayManual')+'</option>'+list.filter(Boolean).map(tag=>'<option value="'+esc(tag)+'" '+(tag===c.tag?'selected':'')+'>'+esc(tag)+'</option>').join('')+'</select>':'');
}

Object.assign(T.tr,{passiveOperate:'Enerjisiz mekanik test: bas / kapat',passiveRelease:'Enerjisiz mekanik test: bırak / aç',passiveActuationHint:'Direnç/süreklilik testi sırasında sanal mekanik konumu değiştirir; enerji vermez.'});
Object.assign(T.en,{passiveOperate:'Unpowered mechanical test: actuate',passiveRelease:'Unpowered mechanical test: release',passiveActuationHint:'Changes virtual mechanical state for resistance/continuity testing; does not energize the circuit.'});

Object.assign(T.tr,{semPolarityType:'Yarı iletken tipi',semThreshold:'Geçit açma eşiği (V)',semGateCurrent:'Tetik / baz akım eşiği (A)',semOnResistance:'İletim direnci (Ω)',semHolding:'Tutma akımı (A)',semLive:'Yarı iletken durumu',semGateV:'B/G referans gerilimi',semGateI:'B/G akımı',semMainI:'Ana uç akımı',semLatched:'Kilitli iletim',semBody:'Gövde diyodu iletimde',semModelHint:'DC eğitim anahtarı modeli. BJT analog kazanç/eğri ve MOSFET kapı kapasitesi yoktur. SCR/triyak DC tutma akımıyla kilitlenir; AC faz açısı çözümü henüz desteklenmez.',dcBJT:'NPN transistör anahtarı',dcMOSFET:'N-kanal MOSFET anahtarı',dcSCR:'SCR kilitlenme deneyi',dcTRIAC:'Triyak DC kilitlenme deneyi'});
Object.assign(T.en,{semPolarityType:'Semiconductor type',semThreshold:'Gate turn-on threshold (V)',semGateCurrent:'Trigger / base current threshold (A)',semOnResistance:'On resistance (Ω)',semHolding:'Holding current (A)',semLive:'Semiconductor status',semGateV:'B/G reference voltage',semGateI:'B/G current',semMainI:'Main terminal current',semLatched:'Latched conduction',semBody:'Body diode conducting',semModelHint:'DC educational switching model. No BJT analog gain/curves or MOSFET gate capacitance. SCR/TRIAC latch until DC holding current is lost; AC phase-angle solving is not supported yet.',dcBJT:'NPN transistor switch',dcMOSFET:'N-channel MOSFET switch',dcSCR:'SCR latching experiment',dcTRIAC:'TRIAC DC latching experiment'});

Object.assign(T.tr,{logicHigh:'Mantık HIGH (V)',logicLow:'Mantık LOW (V)',logicThreshold:'Algılama eşiği (V)',opGain:'Açık çevrim kazancı',opMin:'Alt çıkış sınırı (V)',opMax:'Üst çıkış sınırı (V)'});
Object.assign(T.en,{logicHigh:'Logic HIGH (V)',logicLow:'Logic LOW (V)',logicThreshold:'Detection threshold (V)',opGain:'Open-loop gain',opMin:'Lower output limit (V)',opMax:'Upper output limit (V)'});

Object.assign(T.tr,{trInductance:'Primer endüktansı (H)',trRatio:'Sarım oranı Ns/Np',trCoupling:'Manyetik kuplaj k',trResistance:'Primer direnci (Ω)',trSecondaryResistance:'Sekonder direnci (Ω)'});
Object.assign(T.en,{trInductance:'Primary inductance (H)',trRatio:'Turns ratio Ns/Np',trCoupling:'Magnetic coupling k',trResistance:'Primary resistance (Ω)',trSecondaryResistance:'Secondary resistance (Ω)'});

Object.assign(T.tr,{trPrimary:'Primer',trSecondary:'Sekonder'});Object.assign(T.en,{trPrimary:'Primary',trSecondary:'Secondary'});

Object.assign(T.tr,{trSatCurrent:'Doyum diz akımı (A)',trCoerciveCurrent:'Koersif akım (A)',trHysteresis:'Histerezis payı (0–0,95)',coreFlux:'Akı bağlanımı',coreMag:'Mıknatıslanma akımı',coreSat:'Doyum göstergesi',elSwitchRon:'Kapalı direnç (Ω)',elSwitchRoff:'Açık direnç (Ω)',elSwitchThreshold:'Kontrol eşiği (V)'});
Object.assign(T.en,{trSatCurrent:'Saturation knee current (A)',trCoerciveCurrent:'Coercive current (A)',trHysteresis:'Hysteresis fraction (0–0.95)',coreFlux:'Flux linkage',coreMag:'Magnetizing current',coreSat:'Saturation indicator',elSwitchRon:'On resistance (Ω)',elSwitchRoff:'Off resistance (Ω)',elSwitchThreshold:'Control threshold (V)'});

Object.assign(T.tr,{elGain:'Kontrollü kaynak kazancı',elCapInitial:'Başlangıç gerilimi (V)',elCapESR:'Seri direnç ESR (Ω)',elSourceR:'İç direnç (Ω)'});Object.assign(T.en,{elGain:'Controlled-source gain',elCapInitial:'Initial voltage (V)',elCapESR:'Series resistance ESR (Ω)',elSourceR:'Internal resistance (Ω)'});

Object.assign(T.tr,{elRelayOn:'Çekme akımı (A)',elRelayOff:'Bırakma akımı (A)',elRelayDelay:'Geçiş süresi (s)'});Object.assign(T.en,{elRelayOn:'Pickup current (A)',elRelayOff:'Dropout current (A)',elRelayDelay:'Transfer time (s)'});
