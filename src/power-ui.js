// SPDX-License-Identifier: GPL-3.0-only
Object.assign(T.tr,{
 coilType:'Bobin tipi',wire3:'3 faz kablo',phaseWireStart:'3 faz kablo: L1 veya herhangi bir üçlü terminale tıklayın (boş alanda ilk iletken).',phaseWireEnd:'Hedefte üçlü terminale veya ilk iletkenin yerine tıklayın. ESC: iptal.',phaseWireDone:'L1/L2/L3 ayrı iletkenler olarak bağlandı.',phaseWireRoom:'Üç kablonun yön değiştirmesi için daha fazla mesafe bırakın.',phaseWireCollision:'Bu güzergâh fazları veya başka bir bağlantıyı birleştiriyor. Boş bir güzergâh seçin.',invalidNumber:'Geçerli bir değer girin. Ondalık için virgül veya nokta kullanabilirsiniz.',
 starDeltaDemo:'Yıldız-üçgen deneyi',timerStartDemo:'START–STOP zaman rölesi',timedStartDCOn:'DC START–STOP · TON lamba',timedStartDCOff:'DC START–STOP · TOF lamba',timedStartACOn:'AC START–STOP · TON lamba',timedStartACOff:'AC START–STOP · TOF lamba',
 demoChoose:'Devre örnekleri',powerStart:'START',powerStop:'STOP',powerForward:'İleri',powerReverse:'Geri',powerRun:'Çalıştır',powerHalt:'Simülasyonu durdur',powerAll:'Tümü',motorView:'Motor',powerSide:'Güç',controlSide:'Kumanda',stageReady:'Hazır',stageStar:'Yıldız (Y)',stageOpen:'Açık geçiş',stageDelta:'Üçgen (Δ)',stageStop:'Duruş / boşta',stageFault:'Koruma açtı',stageInvalid:'Devre çözülmedi',
 powerControl:'Elle kumanda',holdPress:'Basılı tut',holdRelease:'Bırak',holdOn:'Kapat',holdOff:'Aç',powerExperimentHint:'Çalıştır → START → Y → açık geçiş → Δ → STOP.',powerTimerHint:'Çalıştır → START; K1 mühürlenir, KT1 süre sayar. TOF ise STOP ile saymaya başlar.',timerSealWarning:'Bu TON kendi gecikmeli kontağıyla mühürlenmeye çalışıyor. START bırakılırsa bobin enerjisi kesilir. Doğru devrede ayrı bir K1 mühürleme rölesi kullanın.',timerOpenCorrect:'Doğru START–STOP + TON devresi',
 convertTitle:'Bobin besleme türü',convertHint:'Bu devredeki DC bobin/zaman rölesi AC beslemeyle uyumlu değil. Bağlantıları ve etiketleri koruyarak AC tipine dönüştürebilirsiniz. Anma gerilimini bobinin bağlı olduğu gerilime göre seçin.',convertHintDC:'Bu devredeki AC bobin/zaman rölesi DC beslemeyle uyumlu değil. Bağlantıları ve etiketleri koruyarak DC tipine dönüştürebilirsiniz.',convertButton:'Bobin tiplerini dönüştür',convertRated:'AC bobin anma gerilimi',timerCoilV:'Bobin gerilimi',timerOutput:'Zamanlı kontak',timerNoPower:'Bobin enerjisiz',timerUndervoltage:'Bobin gerilimi yetersiz; seri lamba/yük veya yanlış anma gerilimini kontrol et',timerFault:'Devre çözülmedi',timerReleased:'Bobin bırakıldı',timerNoLink:'Bağlı kontak yok',timerOnInput:'Giriş enerjili',timerOffInput:'Giriş enerjisiz',duplicateCoil:'Aynı etikette birden fazla bobin / faz rölesi var. Her fiziksel bobine farklı bir etiket verin ve kontakları ilgili bobine bağlayın.',timerSupplyHint:'AC/DC tipi devrenin beslemesine uygun olmalıdır.',dcNominal:'DC bobin anma gerilimi (V)',timerLiveControls:'Test kumandası',timerDemoReplace:'Hazır devre açılır; önceki çizim Geri Al ile geri gelir.'
});
Object.assign(T.en,{
 coilType:'Coil type',wire3:'3-phase wire',phaseWireStart:'3-phase wire: click L1 or any terminal in a bank of three (first conductor on blank grid).',phaseWireEnd:'Click the destination bank or first conductor. Esc: cancel.',phaseWireDone:'L1/L2/L3 connected as separate conductors.',phaseWireRoom:'Leave more space for three conductors to turn.',phaseWireCollision:'This route joins phases or another connection. Choose a clear route.',invalidNumber:'Enter a valid value. Decimal comma or point is accepted.',
 starDeltaDemo:'Star-delta experiment',timerStartDemo:'START–STOP timer relay',timedStartDCOn:'DC START–STOP · TON lamp',timedStartDCOff:'DC START–STOP · TOF lamp',timedStartACOn:'AC START–STOP · TON lamp',timedStartACOff:'AC START–STOP · TOF lamp',
 demoChoose:'Circuit examples',powerStart:'START',powerStop:'STOP',powerForward:'Forward',powerReverse:'Reverse',powerRun:'Run',powerHalt:'Stop simulation',powerAll:'All',motorView:'Motor',powerSide:'Power',controlSide:'Control',stageReady:'Ready',stageStar:'Star (Y)',stageOpen:'Open transition',stageDelta:'Delta (Δ)',stageStop:'Stopped / coasting',stageFault:'Protection tripped',stageInvalid:'Invalid circuit',
 powerControl:'Manual control',holdPress:'Hold down',holdRelease:'Release',holdOn:'Close',holdOff:'Open',powerExperimentHint:'Run → START → Y → open transition → Δ → STOP.',powerTimerHint:'Run → START; K1 seals in and KT1 times. TOF begins timing after STOP.',timerSealWarning:'This TON attempts to seal in through its own delayed contact. Releasing START removes coil power. Use a separate K1 seal-in relay.',timerOpenCorrect:'Correct START–STOP + TON circuit',
 convertTitle:'Coil supply type',convertHint:'A DC coil/timer is incompatible with this AC supply. Convert to AC while retaining wiring and tags. Select the rated voltage for the voltage across the coil.',convertHintDC:'An AC coil/timer is incompatible with this DC supply. Convert to DC while retaining wiring and tags.',convertButton:'Convert coil types',convertRated:'AC coil rated voltage',timerCoilV:'Coil voltage',timerOutput:'Timed contact',timerNoPower:'Coil unpowered',timerUndervoltage:'Insufficient coil voltage; check series lamp/load and coil rating',timerFault:'Circuit not solved',timerReleased:'Coil released',timerNoLink:'No linked contact',timerOnInput:'Input energized',timerOffInput:'Input unpowered',duplicateCoil:'Multiple coils / phase relays have the same tag. Give each physical coil a unique tag and associate its contacts.',timerSupplyHint:'AC/DC type must match the circuit supply.',dcNominal:'DC coil rated voltage (V)',timerLiveControls:'Test controls',timerDemoReplace:'Opens the example. Undo restores the previous circuit.'
});
iconPaths.wire3='M2 6h20 M2 12h20 M2 18h20';
iconPaths.starDeltaDemo='M12 3v8 M12 11l-7 10 M12 11l7 10 M15 3l7 9h-14z';
let heldSwitches={},powerRunGeneration=0,phaseCount=3,phaseToolActive=false;
try{if(localStorage.getItem('ogrencilab-phase-count')==='1')phaseCount=1}catch{}
Object.assign(T.tr,{phaseOne:'1 Faz',phaseThree:'3 Faz',phaseTool:'Hat',phaseWheel:'Faz kablosu · tekerlek: 1 / 3 faz · Ctrl + tekerlek: zoom',variantWheel:'Tekerlek: tür seç · R: döndür',phaseLocked:'Kabloyu bitirin, sonra faz sayısı değiştirilebilir.'});
Object.assign(T.en,{phaseOne:'1 Phase',phaseThree:'3 Phases',phaseTool:'Wire',phaseWheel:'Phase wire · wheel: 1 / 3 phases · Ctrl + wheel: zoom',variantWheel:'Wheel: choose type · R: rotate',phaseLocked:'Finish the wire before changing phase count.'});
function phaseLabel(){return t(phaseCount===3?'phaseThree':'phaseOne')}
function rememberPhase(){try{localStorage.setItem('ogrencilab-phase-count',String(phaseCount))}catch{}}
function startPhaseTool(count=phaseCount){phaseCount=count;act(count===3?'wire3':'wire');phaseToolActive=true;rememberPhase();refresh()}
function phaseToolGhost(){
 if(first||!hover||!phaseToolActive||!['wire','wire3'].includes(mode))return '';
 const [x,y]=hover,colors=phaseCount===3?phaseWireColors:[phaseWireColors[0]];
 return '<g pointer-events="none" opacity=".86">'+colors.map((color,i)=>'<path d="M'+(x-35)+' '+(y+20*i)+'h70" fill="none" stroke="'+color+'" stroke-width="3" stroke-dasharray="6 4"/>').join('')+'<text x="'+(x+45)+'" y="'+(y-10)+'" fill="var(--symbol-ink)" font-size="12">'+esc(phaseLabel())+'</text></g>';
}
function placementWheel(e){
 if(running||labActive()||e.ctrlKey||e.metaKey||!e.deltaY)return false;
 if(phaseToolActive&&['wire','wire3'].includes(mode)){
  if(first){message(t('phaseLocked'));return true}
  phaseCount=phaseCount===3?1:3;mode=phaseCount===3?'wire3':'wire';rememberPhase();refresh();return true;
 }
 if(mode==='place'&&chosen){
  const next=placementVariant(chosen,e.deltaY);
  if(next===chosen)return false;
  chosen=next;placePose=placePose?.manual?placePose:{rot:defaultRotation(chosen,project.profile),mirrorY:defaultMirror(chosen,project.profile),manual:false};refresh();message(catalog[chosen][lang]+' · '+t('variantWheel'));return true;
 }
 return false;
}
const appropriatePlacementType=type=>hasAC(project)?({timerOn:'acTimerOn',timerOff:'acTimerOff',coil:'acCoil'}[type]||type):type;
function phaseWireClick(p){
 if(running||labActive())return;
 if(!first){first=p;hover=p;refresh();return}
 const r=createPhaseCable(project,phaseBankAt(project,first),phaseBankAt(project,p),uid);
 if(!r.ok){message(t(r.reason),true);return}
 snapshot();project.wires=r.wires;first=null;hover=null;
 setGroup([],r.added.map(w=>w.id),false);refresh();message(t('phaseWireDone'));
}
function phaseWireGhost(){
 const r=phaseCablePreview(project,phaseBankAt(project,first),phaseBankAt(project,hover));
 if(!r.paths)return '';
 return '<g class="phase-wire-preview" pointer-events="none">'+r.paths.map((path,i)=>path.map(w=>'<path d="M'+w.a.join(' ')+'L'+w.b.join(' ')+'" fill="none" stroke="'+(r.ok?phaseWireColors[i]:'#d72535')+'" stroke-width="3" stroke-dasharray="7 4"/>').join('')).join('')+'</g>';
}
function openPowerExample(kind){
 if(running||labActive()||assignmentSession){message(t(running?'faultStop':'faultCloseFirst'),true);return}
 snapshot();project=acExample(kind,project.profile||'iec');setSingle(null);mode='select';chosen=null;first=null;resetMeter();resetViewport();commitView(fitScreen(pointsForView(false)));$('modal').hidden=true;refresh();
}
function openStarDeltaDemo(){openPowerExample('starDelta')}
function powerSectionView(section){
 if(section==='motor'){const c=project.components.find(c=>c.id==='imotor')||project.components.find(c=>catalog[c.type].kind==='induction');if(c){commitView(fitScreen([[c.x-130,c.y-110],[c.x+130,c.y+110]],25));return}}
 const all=pointsForView(false);
 if(section==='all'){commitView(fitScreen(all));return}
 const comps=project.components.filter(c=>section==='power'?(c.x<900&&c.id!=='ac'):c.x>=900);
 const wires=project.wires.filter(w=>w.role===section&&(section==='power'||w.a[0]>=900&&w.b[0]>=900));
 const pts=[...comps.flatMap(c=>[...ports(c),[c.x-55,c.y-55],[c.x+55,c.y+55]]),...wires.flatMap(w=>[w.a,w.b])];
 if(pts.length)commitView(fitScreen(pts));
}
function powerPulse(id){
 if(!running||!project.components.some(c=>c.id===id))return;
 const generation=powerRunGeneration;pressed[id]=true;refresh();
 setTimeout(()=>{if(running&&generation===powerRunGeneration&&!heldSwitches[id]){delete pressed[id];refresh()}},180);
}
function isStarDeltaCircuit(){return ['imotor','k1p','k2p','k3p','timer','deadTimer','starCoil','deltaCoil'].every(id=>project.components.some(c=>c.id===id))}
function sealProblem(){
 // Detect the specific START–STOP starter wiring, even if the learner has
 // replaced the coil in the original demo with a timer.
 const c=project.components.find(c=>c.id==='coil'&&catalog[c.type].timer==='TON'),h=project.components.find(c=>c.id==='hold'&&catalog[c.type].kind==='relay');
 return !!(c&&h&&c.tag===h.tag&&project.components.some(c=>c.id==='start'&&catalog[c.type].actuator==='push'));
}
function renderPowerStrip(){
 const root=$('powerStrip');if(!root)return;
 const yd=isStarDeltaCircuit(),timerExample=project.name.includes('START–STOP')&&project.components.some(c=>c.id==='time-relay'),hasTimer=project.components.some(c=>catalog[c.type].timer),student=studentMode();
 let html='',controls=[];
 if(!running){
  html='<div class="power-controls"><button id="quickWire3" class="power-btn phase-pick '+(phaseToolActive&&['wire','wire3'].includes(mode)?'chosen':'')+'" title="'+esc(t('phaseWheel'))+'" '+(labActive()?'disabled':'')+'><span class="phase-icon"><span class="phase-lines">'+('<i></i>'.repeat(phaseCount))+'</span></span><span class="phase-caption">'+t('phaseTool')+'</span><span class="phase-count">'+phaseLabel()+'</span></button></div>';
 }else{
  controls=project.components.filter(c=>catalog[c.type].kind==='switch'&&!['start','stop','startF','startR'].includes(c.id)).slice(0,10);
  if(hasTimer&&!student){const start=project.components.find(c=>c.id==='start'&&catalog[c.type].actuator==='push');if(start&&!yd&&!timerExample)controls.unshift(start)}
  html='<div class="power-controls"><button id="quickStopSim" class="power-btn stop-control">'+t('powerHalt')+'</button>'+[['start','powerStart'],['startF','powerForward'],['startR','powerReverse'],['stop','powerStop']].filter(([id])=>project.components.some(c=>c.id===id)).map(([id,label])=>'<button class="power-btn '+(id==='stop'?'stop-control':'start-control')+'" id="powerPulse-'+id+'">'+t(label)+'</button>').join('')+(yd&&!student?'<span id="ydStage" class="stage-pill">—</span><span id="ydValues" class="power-hint"></span>':'')+(controls.length?'<label class="power-manual-label">'+t('powerControl')+'</label>'+controls.map((c,i)=>'<button id="powerSwitch'+i+'" class="power-btn '+(pressed[c.id]?'chosen':'')+'">'+esc(c.tag||c.id)+' · '+t(catalog[c.type].latched?(pressed[c.id]?'holdOff':'holdOn'):(pressed[c.id]?'holdRelease':'holdPress'))+'</button>').join(''):'')+'</div>';
 }
 if(yd&&running)html+='<div class="power-views"><button id="viewPower" class="power-btn">'+t('powerSide')+'</button><button id="viewControl" class="power-btn">'+t('controlSide')+'</button><button id="viewBoth" class="power-btn">'+t('powerAll')+'</button><button id="viewMotor" class="power-btn">'+t('motorView')+'</button></div>' ;
 if(!running&&sealProblem())html+='<div class="power-hint warning-note">'+esc(t('timerSealWarning'))+'</div>';
 root.innerHTML=html;
 if(!running){$('quickWire3').onclick=()=>startPhaseTool()}
 else{
  $('quickStopSim').onclick=()=>act('stop');
  for(const id of ['start','startF','startR','stop'])if(project.components.some(c=>c.id===id)&&$('powerPulse-'+id))$('powerPulse-'+id).onclick=()=>powerPulse(id);
  controls.forEach((c,i)=>{$('powerSwitch'+i).onclick=()=>{const d=catalog[c.type],next=!pressed[c.id];if(d.latched||d.category==='sensor')pressed[c.id]=next;else{heldSwitches[c.id]=next;if(next)pressed[c.id]=true;else delete pressed[c.id]}refresh()}});
 }
 if(yd&&running){$('viewPower').onclick=()=>powerSectionView('power');$('viewControl').onclick=()=>powerSectionView('control');$('viewBoth').onclick=()=>powerSectionView('all');$('viewMotor').onclick=()=>powerSectionView('motor')}
 updatePowerStrip();
}
function updatePowerStrip(){
 if(!running||!isStarDeltaCircuit()||studentMode())return;
 const m=state.acMotor?.imotor;
 const stage=!state.stable||state.short||state.limit||state.blocked?'stageInvalid':Object.keys(state.tripped||{}).length?'stageFault':state.closed?.k2p?'stageStar':state.closed?.k3p?'stageDelta':state.closed?.k1p?'stageOpen':m&&Math.abs(m.rpm)>10?'stageStop':'stageReady';
 const el=$('ydStage');if(el){el.textContent=t(stage);el.dataset.stage=stage;}
 if($('ydValues'))$('ydValues').textContent=m?Math.round(m.rpm)+' rpm  ·  '+Math.max(...m.terminalCurrents).toFixed(1)+' A  ·  '+Math.max(...m.windingVoltage).toFixed(0)+' V / '+(lang==='tr'?'sargı':'winding'):'—';
}
function coilConversionDialog(ac,unsupported){
 const map=ac?{coil:'acCoil',timerOn:'acTimerOn',timerOff:'acTimerOff'}:{acCoil:'coil',acTimerOn:'timerOn',acTimerOff:'timerOff'};
 const cs=project.components.filter(c=>unsupported.includes(c.id));
 if(!cs.length||cs.some(c=>!map[c.type])||labActive()||assignmentSession)return false;
 dialog(t('convertTitle'),'');$('modalBody').innerHTML='<p>'+t(ac?'convertHint':'convertHintDC')+'</p><p>'+esc(cs.map(c=>c.tag).join(', '))+'</p>'+(ac?'<label>'+t('convertRated')+'</label><select id="convertRated">'+[12,24,48,110,230,400].map(n=>'<option value="'+n+'" '+(n===230?'selected':'')+'>'+n+' V</option>').join('')+'</select>':'')+'<button class="simbtn start" id="convertCoils">'+t('convertButton')+'</button>';
 $('convertCoils').onclick=()=>{if(running)return;const nominal=ac?Number($('convertRated').value):24;snapshot();project.components=project.components.map(c=>{if(!unsupported.includes(c.id))return c;const type=map[c.type],d=catalog[type],next={...c,type,r:d.r};if(ac){next.acNominal=nominal;delete next.dcNominal}else{next.dcNominal=nominal;delete next.acNominal}return next});$('modal').hidden=true;refresh()};
 return true;
}

// Potential is not current: an unloaded terminal can remain at supply potential
// through a finite conductor/load, even though zero current flows in the branch.
Object.assign(T.tr,{terminalPotentialTitle:'Uç potansiyelleri',referenceVoltageHint:'Simülasyon referansına göre; iki uç arasında gerilim düşümü ayrı ölçülür.',floatingTerminal:'Referans yok (boşta)',voltageOnly:'Gerilim var, akım olmayabilir'});
Object.assign(T.en,{terminalPotentialTitle:'Terminal potentials',referenceVoltageHint:'Relative to simulation reference; voltage drop between terminals is a separate measurement.',floatingTerminal:'Unreferenced (floating)',voltageOnly:'Voltage may exist without current'});
function terminalPotentialAt(p){
 return probePotential(project,state,{point:p});
}
function terminalPotentialText(p){
 if(!state.stable||state.short||state.limit||state.blocked)return '—';
 const v=terminalPotentialAt(p);
 return v===null?t('floatingTerminal'):v.toFixed(1)+' V'+(state.ac?' RMS':'');
}
function terminalPotentialMarks(c,ps,connected,a){
 if(!running||studentMode()||!state.stable||state.short||state.limit||state.blocked)return '';
 let s='';
 for(const [i,p] of ps.entries()){
  // Connected terminals already have wire voltage coloring. Display an
  // exposed terminal at nonzero potential, including the unloaded load outlet.
  if(connected.has(key(p)))continue;
  const v=terminalPotentialAt(p);
  if(v===null||Math.abs(v)<.15)continue;
  const [x,y]=p,r=a?.potentials?.[i];
  s+='<g class="terminal-potential" data-terminal-potential="'+esc(c.id)+'-'+i+'" pointer-events="none"><circle cx="'+x+'" cy="'+y+'" r="4.8" stroke-width="2" fill="var(--paper)" class="potential-ring"/><circle cx="'+x+'" cy="'+y+'" r="1.8" class="potential-dot"/>'+annotationText(r,v.toFixed(1)+' V'+(state.ac?'~':''),10,'#c63d46',true,'potential-label')+'</g>';

 }
 return s;
}
function potentialInspector(c){
 if(!running||studentMode())return '';
 const ps=ports(c),names=displayTerminals(c.type,project.profile);
 return '<div class="sensor-config"><h5>'+t('terminalPotentialTitle')+'</h5>'+ps.map((p,i)=>'<div class="row potential-readout"><span>'+esc(names[i]||catalog[c.type].terminals?.[i]||String(i+1))+'</span><strong id="terminalPotential'+i+'">'+esc(terminalPotentialText(p))+'</strong></div>').join('')+'<div class="profile-note">'+t('referenceVoltageHint')+'</div></div>';
}
function updateTerminalPotentials(c){
 if(!running||studentMode())return;
 for(const [i,p] of ports(c).entries())if($('terminalPotential'+i))$('terminalPotential'+i).textContent=terminalPotentialText(p);
}

// V0.17 drawing annotations are allocated once per geometry and reused on
// simulation ticks. Labels never affect the circuit or port coordinates.
let annotationCache=null,rotorPresentation=new Map();
function drawingAnnotations(){
 const signature=JSON.stringify([project.profile,project.name,project.components.map(c=>[c.id,c.type,c.tag,c.x,c.y,c.rot||0,!!c.mirrorY])]);
 if(annotationCache?.signature!==signature||annotationCache?.wires!==project.wires){
  annotationCache={signature,wires:project.wires,...layoutAnnotations(project)};
 }
 return annotationCache;
}
function annotationText(r,text,font=11,color='#526676',bold=false,cls=''){
 if(!r)return '';
 return '<text class="drawing-text '+cls+'" x="'+(r.x+r.w/2)+'" y="'+(r.y+r.h/2+font*.34)+'" font-size="'+font+'" font-weight="'+(bold?'600':'400')+'" text-anchor="middle" fill="'+color+'" pointer-events="none">'+esc(text)+'</text>';
}
function motorDisplayPhase(c){
 const d=catalog[c.type],m=d.kind==='induction'?state.acMotor?.[c.id]:d.kind==='motor'?state.dynamic?.[c.id]:null;
 if(!running||!m)return undefined;
 const rpm=d.kind==='induction'?m.rpm:motionRpm(m),now=simulationElapsed||0,old=rotorPresentation.get(c.id);
 const phase=displayShaftStep(old&&old.time<=now?old.phase:0,rpm,old&&old.time<=now?now-old.time:0);
 rotorPresentation.set(c.id,{phase,time:now});return phase;
}
function componentAnnotations(c,a){
 if(!a)return '';
 const d=catalog[c.type];let s='';
 for(const r of Object.values(a.terminals))s+=annotationText(r,r.text,8.5,'#282828',false,'terminal-number');
 if(a.tag)s+=annotationText(a.tag,a.tag.text,12,'#1c2830',true,'component-tag');
 if(a.command)s+=annotationText(a.command,c.id==='startF'?t('imForward'):c.id==='startR'?t('imBackward'):c.type==='no'?'START':'STOP',10,'#526676');
 if(a.sensor)s+=annotationText(a.sensor,sensorKinds.find(k=>k.id===readSensorConfig(c.type)?.kind)?.[lang]||d[lang],10,'#263e50');
 if(running){
  let value=null;
  if(!studentMode()&&motionKinds.includes(d.kind)&&state.dynamic?.[c.id]){const m=state.dynamic[c.id];value=d.kind==='motor'?Math.round(motionRpm(m))+' rpm':Math.round(motionDegrees(m.angle))+'° / '+Math.round(motionDegrees(m.target))+'°';}
  else if(!studentMode()&&d.kind==='induction'&&state.acMotor?.[c.id]){const m=state.acMotor[c.id];value=Math.round(m.rpm)+' rpm · '+Math.max(...m.terminalCurrents).toFixed(1)+' A';}
  else if(!studentMode()&&d.kind==='semiconductor'&&state.dynamic?.[c.id]){const m=state.dynamic[c.id];value=(m.latched?'LATCH':m.on?'ON':m.body?'D':'OFF')+' · '+m.mainCurrent.toFixed(2)+' A';}
  else if(d.kind==='potentiometer')value=(operatingPositions[c.id]??c.position??d.position)+'%';
  else if(d.shape==='meter'){const v=c.type==='ammeter'?state.current?.[c.id]:state.cvolts?.[c.id];value=Number.isFinite(v)&&state.stable&&!state.short?v.toFixed(2)+' '+(c.type==='ammeter'?'A':'V')+(state.ac?'~':''):'—';}
  else if(!studentMode()&&d.kind==='load'&&!d.timer)value=Math.abs(state.cvolts?.[c.id]||0).toFixed(1)+(state.ac?' V~':' V');
  if(value!==null)s+=annotationText(a.readout,value,10,'#39776d',false,'live-readout');
  if(d.timer&&!studentMode()&&a.timer)s+=timerCanvas(c,a.timer);
 }
 return s;
}
