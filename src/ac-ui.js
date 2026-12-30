// SPDX-License-Identifier: GPL-3.0-only
Object.assign(T.tr,{
 acExamples:'AC / üç faz deneyleri',acControl:'AC bobin · Röle kumandası',acSourceOverlap:'İki ideal AC kaynak ucu aynı koordinatta; beslemeleri ayrı terminalle yerleştirin.',acResistive:'Tek faz · R',acRL:'Tek faz · RL (endüktif)',acRC:'Tek faz · RC (kapasitif)',acStar:'Üç faz · Yıldız + nötr',acFloating:'Üç faz · Dengesiz yıldız, nötrsüz',acDelta:'Üç faz · Üçgen',
 acDemoHint:'Deney seçip Çalıştır’a basın. Kaynağı ve yükleri seçerek RMS, P/Q/S ve güç faktörünü inceleyin. V~ problarını iki faz arasına veya faz–nötr arasına bağlayın; Scope anlık sinüsleri gösterir.',
 acVoltage:'Gerilim (V RMS)',acLineVoltage:'Fazlar arası gerilim (V RMS)',acFrequency:'Şebeke frekansı (Hz)',acNominal:'Bobin anma gerilimi (V RMS)',acSequence:'Faz sırası',acUnsupported:'AC kararlı sinüs modeli bu elemanları desteklemiyor. SCR, triyak, MOSFET ve BJT anahtarlaması için zaman alanı çözücüsü gerekir. DC kaynak/bobin, doğrultucu, DC motor, elektronik sensör ve tek faz AC motorun modeli ile karma AC/DC devreler sonraki aşamada.',
 acFrequencyConflict:'Bu AC çözümünde tüm kaynaklar aynı frekansta olmalıdır.',
 acModelNote:'AC kararlı durum fazör çözümü: R/L/C, ideal kontaklar, AC zaman rölesi ve AC bobin (anma gerilimine göre); asenkron motor eşdeğer devresi ve mekanik dinamik; açma geçişi, harmonik ve kalibre edilmiş koruma eğrisi yok. PE kaynakta sıfır referans; topraklama güvenlik modeli değil.',
 acScopeInfo:'AC · kararlı sinüsler, anlık örnekler · V/A RMS avometrede',acRms:'RMS',acReal:'Aktif güç P',acReactive:'Reaktif güç Q',acApparent:'Görünür güç S',acPF:'Güç faktörü',acAngle:'Faz farkı φ',acSourceRead:'Kaynak RMS / güç',acPhases:'Fazlar',acNeutral:'N',acWaveNote:'Kararlı durum dalga biçimi; açma-kapama transienti değildir.',acMode:'AC · Fazör / RMS',acNoSource:'AC bobin için AC besleme ekleyin.'
});
Object.assign(T.en,{
 acExamples:'AC / three-phase experiments',acControl:'AC coil · Relay control',acSourceOverlap:'Two ideal AC source terminals overlap; use distinct terminals.',acResistive:'Single-phase · R',acRL:'Single-phase · RL (inductive)',acRC:'Single-phase · RC (capacitive)',acStar:'Three-phase · star + neutral',acFloating:'Three-phase · unbalanced star, no neutral',acDelta:'Three-phase · delta',
 acDemoHint:'Select an experiment and run. Select the source or loads to inspect RMS, P/Q/S and power factor. Connect V~ probes phase-to-phase or phase-to-neutral; Scope shows instantaneous sinusoids.',
 acVoltage:'Voltage (V RMS)',acLineVoltage:'Line-to-line voltage (V RMS)',acFrequency:'Supply frequency (Hz)',acNominal:'Coil rated voltage (V RMS)',acSequence:'Phase sequence',acUnsupported:'The AC sinusoidal model does not support these devices. SCR, TRIAC, MOSFET and BJT switching requires a time-domain solver. DC supplies/coils, rectifiers, DC motors, electronic sensors, single-phase AC motor physics and mixed AC/DC circuits are future work.',
 acFrequencyConflict:'All AC sources must have the same frequency.',
 acModelNote:'Steady-state AC phasor solution: R/L/C, ideal contacts, AC timer and AC coil (rated voltage threshold); induction equivalent circuit and mechanical dynamics; no switching transient, harmonics or calibrated protection curves. PE uses zero reference at supply, not a grounding safety model.',
 acScopeInfo:'AC · steady-state instantaneous sinusoids · RMS on meter',acRms:'RMS',acReal:'Active power P',acReactive:'Reactive power Q',acApparent:'Apparent power S',acPF:'Power factor',acAngle:'Phase difference φ',acSourceRead:'Source RMS / power',acPhases:'Phases',acNeutral:'N',acWaveNote:'Steady-state waveform, not a switching transient.',acMode:'AC · Phasor / RMS',acNoSource:'Add an AC supply for the AC coil.'
});
iconPaths.acExamples='M3 5h18v14H3z M5 12q3 -9 7 0t7 0';
function acPropertyHTML(c){
 const d=catalog[c.type],disabled=running||labActive()?'disabled':'';
 if(d.kind==='acsource'){
  return '<div class="sensor-config"><h5>'+t('acMode')+'</h5><label for="acVoltage">'+t(c.type==='ac3'?'acLineVoltage':'acVoltage')+'</label><input id="acVoltage" type="number" min="0" max="1000" step="any" value="'+(c.acVoltage??d.acVoltage)+'" '+disabled+'><label for="acFrequency">'+t('acFrequency')+'</label><select id="acFrequency" '+disabled+'>'+[50,60].map(f=>'<option value="'+f+'" '+((c.acFrequency??d.acFrequency)===f?'selected':'')+'>'+f+' Hz</option>').join('')+'</select>'+(c.type==='ac3'?'<label for="acSequence">'+t('acSequence')+'</label><select id="acSequence" '+disabled+'>'+['ABC','ACB'].map(v=>'<option value="'+v+'" '+((c.phaseSequence??d.phaseSequence)===v?'selected':'')+'>'+v+'</option>').join('')+'</select>':'')+'<div class="profile-note">'+t('acModelNote')+'</div></div>';
 }
 if(d.coil&&!d.acOnly)return '<div class="sensor-config"><label for="dcNominal">'+t('dcNominal')+'</label><input id="dcNominal" type="number" min="6" max="60" value="'+(c.dcNominal??24)+'" '+disabled+'></div>';
 if(d.coil&&d.acOnly)return '<div class="sensor-config"><label for="acNominal">'+t('acNominal')+'</label><input id="acNominal" type="number" min="12" max="480" value="'+(c.acNominal??d.acNominal)+'" '+disabled+'></div>';
 return '';
}
function wireACProperties(c){
 const d=catalog[c.type];
 for(const k of d.kind==='acsource'?['acVoltage','acFrequency','acSequence']:d.coil?(d.acOnly?['acNominal']:['dcNominal']):[]){
  const e=$(k);if(!e)continue;e.onchange=ev=>{if(running||labActive())return;const v=ev.target.value,n=Number(v);
   if(k==='acSequence'){if(!['ABC','ACB'].includes(v))return;snapshot();c.phaseSequence=v;}
   else {const b=dcParameters[k];if(v===''||!Number.isFinite(n)||n<b.min||n>b.max||(k==='acFrequency'&&![50,60].includes(n))){refresh();return}snapshot();c[k]=n;}refresh();
  };
 }
}
function acNumber(x,unit=''){return Number.isFinite(x)?x.toFixed(2)+(unit?' '+unit:''):'—'}
function acRow(label,value){return '<div class="measure"><span>'+esc(label)+'</span><strong>'+esc(value)+'</strong></div>'}
function acPowerHtml(q){if(!q)return '';return acRow(t('acReal'),acNumber(q.p,'W'))+acRow(t('acReactive'),acNumber(q.q,'var'))+acRow(t('acApparent'),acNumber(q.s,'VA'))+acRow(t('acPF'),acNumber(q.pf))+(q.angle==null?'':acRow(t('acAngle'),acNumber(q.angle,'°')));}
function acPhasePlot(src){
 const traces=src.phasors.slice(0,3),colors=['#a17037','#5178af','#249379'],mx=Math.max(1,...traces.map(acAbs));
 const paths=traces.map((v,j)=>{const d=Array.from({length:121},(_,n)=>{const a=2*Math.PI*n/120,y=50-36*(v[0]*Math.cos(a)-v[1]*Math.sin(a))/mx;return (n?'L':'M')+(12+n*1.9).toFixed(1)+' '+y.toFixed(1)}).join('');return '<path d="'+d+'" stroke="'+colors[j]+'" stroke-width="2" fill="none"/>';}).join('');
 const labels=traces.map((v,i)=>'<span style="color:'+colors[i]+';font-weight:600">L'+(i+1)+' '+(Math.atan2(v[1],v[0])*180/Math.PI).toFixed(0)+'°</span>').join(' · ');
 return '<svg viewBox="0 0 252 100" style="width:100%;max-height:110px" role="img" aria-label="Three phase voltage"><path d="M12 50H240 M12 8V92 M69 8V92 M126 8V92 M183 8V92 M240 8V92" fill="none" stroke="currentColor" opacity=".25"/>'+paths+'</svg><div class="profile-note">'+labels+'</div>';
}
function acDeviceHTML(c){const h=acDeviceContent(c);return h?'<div id="acDeviceLive">'+h+'</div>':'';}
function acDeviceContent(c){
 if(!state.ac||!running||studentMode())return '';
 if(catalog[c.type].kind==='induction')return imDeviceHTML(c);
 if(thermalProtection(catalog[c.type])||catalog[c.type].kind==='phaseMonitor')return '';
 const src=state.acSource?.[c.id],q=state.acPower?.[c.id],d=catalog[c.type];
 if(src){const labels=d.terminals,rows=src.lineVoltages.map((v,i)=>acRow(c.type==='ac3'?['L1–L2','L2–L3','L3–L1'][i]:'L–N',acNumber(v,'V~'))).join('')+src.voltages.map((v,i)=>acRow(labels[i]+' · I',acNumber(src.currents[i],'A~'))).join('');
 return '<div class="sensor-config"><h5>'+t('acSourceRead')+'</h5>'+ (c.type==='ac3'?acPhasePlot(src):'')+rows+acRow(t('acFrequency'),acNumber(state.frequency,'Hz'))+acPowerHtml(src)+'</div>';}
 return '<div class="sensor-config"><h5>'+t('acRms')+'</h5>'+acRow(t('voltage'),acNumber(state.cvolts?.[c.id],'V~'))+acRow(t('current'),acNumber(state.current?.[c.id]??0,'A~'))+acPowerHtml(q)+'</div>';
}
function acPanelHtml(){return '<div id="acLivePanel">'+acPanelContent()+'</div>';}
function acPanelContent(){
 if(!running)return '<div class="profile-note">'+t('acMode')+'</div>';
 if(studentMode())return '<div class="profile-note">'+t('acMode')+'</div>';
 return '<div class="sensor-config"><h5>'+t('acMode')+'</h5>'+acRow(t('acFrequency'),acNumber(state.frequency,'Hz'))+project.components.filter(c=>catalog[c.type].kind==='acsource').map(c=>{const v=state.acSource?.[c.id];return v?'<h5>'+esc(c.tag)+'</h5>'+acRow(c.type==='ac3'?'L1–L2 / L–N':'L–N',c.type==='ac3'?acNumber(v.lineVoltages[0],'V')+' / '+acNumber(v.voltages[0],'V'):acNumber(v.lineVoltages[0],'V'))+acPowerHtml(v)+(c.type==='ac3'?acPhasePlot(v):''):'';}).join('')+'</div>';
}
function acExperimentsDialog(){
 if(labActive()||assignmentSession){message(t('faultCloseFirst'),true);return}
 if(running){message(t('faultStop'),true);return}
 const kinds=[['resistive','acResistive'],['rl','acRL'],['rc','acRC'],['star','acStar'],['starFloating','acFloating'],['delta','acDelta'],['control','acControl'],['dol','imDol'],['reverse','imReverse'],['starDelta','imYD'],['phaseProtection','protExample'],['timerDCOn','timerDCOn'],['timerDCOff','timerDCOff'],['timerACOn','timerACOn'],['timerACOff','timerACOff'],['timedStartDCOn','timedStartDCOn'],['timedStartDCOff','timedStartDCOff'],['timedStartACOn','timedStartACOn'],['timedStartACOff','timedStartACOff']];
 dialog(t('acExamples'),'');$('modalBody').innerHTML='<p>'+t('acDemoHint')+'</p><div class="lab-actions">'+kinds.map(([k,l])=>'<button class="simbtn" id="ac-example-'+k+'">'+t(l)+'</button>').join('')+'</div><p class="profile-note">'+t('acWaveNote')+'</p>';
 for(const [k] of kinds)$('ac-example-'+k).onclick=()=>{snapshot();project=acExample(k,project.profile||'iec');setSingle(null);mode='select';chosen=null;first=null;resetViewport();commitView(fitScreen(pointsForView(false)));resetMeter();$('modal').hidden=true;refresh();};
}

Object.assign(T.tr,{timerCounters:'Zaman rölesi sayaçları',timerWaiting:'Bekliyor',timerCounting:'Sayıyor',timerDone:'Süre doldu',timerInputOn:'Bobin enerjili',timerProgress:'Geçen / ayarlanan süre'});
Object.assign(T.en,{timerCounters:'Timer counters',timerWaiting:'Waiting',timerCounting:'Timing',timerDone:'Time complete',timerInputOn:'Coil energized',timerProgress:'Elapsed / preset'});
function timerDisplay(elapsed,preset){const n=preset<1?2:1;return elapsed.toFixed(n)+' / '+preset.toFixed(n)}
function timerInfo(c){
 const d=catalog[c.type],a=running&&state.stable&&!state.short&&!state.blocked?state.timers?.[c.id]:null;
 const preset=(a?.preset??(c.delay??d.delay)*1000)/1000,elapsed=(a?.elapsed??0)/1000;
 const status=!a?'timerWaiting':a.counting?'timerCounting':a.completed?'timerDone':a.input?'timerInputOn':'timerWaiting';
 const actual=a?.coilVoltage??null,nominal=a?.nominal??(d.acOnly?(c.acNominal??d.acNominal):(c.dcNominal??24)),output=!!a?.output,input=!!a?.input,links=project.components.filter(x=>x.id!==c.id&&x.tag===c.tag&&catalog[x.type].kind==='relay').length;
 const diag=!a?'timerFault':a.coilFault?'timerFault':input?'timerOnInput':a.counting?'timerReleased':actual>.5?'timerUndervoltage':'timerNoPower';
 return {preset,elapsed,status,actual,nominal,output,input,links,diag,fraction:preset>0?Math.max(0,Math.min(1,elapsed/preset)):a?.completed?1:0,mode:d.timer};
}
function timerCanvas(c,b){
 const a=timerInfo(c),w=b.w,h=b.h;
 const color=a.status==='timerCounting'||a.status==='timerInputOn'?'#d72535':a.status==='timerDone'?'#21814e':'#8298a5';
 return '<g class="timer-counter" pointer-events="none" transform="translate('+b.x+' '+b.y+')"><rect class="timer-counter-bg" width="'+w+'" height="'+h+'" rx="3" stroke="'+color+'" fill="white"/><text x="'+w/2+'" y="11.5" text-anchor="middle" font-size="10" fill="#1c252b" font-weight="600">'+timerDisplay(a.elapsed,a.preset)+' s</text><rect x="4" y="14" width="'+(w-8)+'" height="3" rx="1.5" fill="#b4c9d8" opacity=".65"/><rect x="4" y="14" width="'+((w-8)*a.fraction).toFixed(1)+'" height="3" rx="1.5" fill="'+color+'"/></g>';
}
function timerDiagnostic(a){return t(a.diag)+' · '+t('timerCoilV')+' '+(Number.isFinite(a.actual)?a.actual.toFixed(1):'—')+' / '+a.nominal+' V · '+t('timerOutput')+' '+t(a.output?'on':'off')+(a.links?'':' · '+t('timerNoLink'))}
function timerPanelHTML(){
 if(studentMode())return '';
 const timers=project.components.filter(c=>catalog[c.type].timer).slice(0,20);
 if(!timers.length)return '';
 return '<div class="sensor-config"><h5>'+t('timerCounters')+'</h5>'+timers.map((c,i)=>'<div class="timer-panel-counter"><div class="measure"><span>'+esc(c.tag)+' · '+catalog[c.type].timer+'</span><strong id="timerCount'+i+'">—</strong></div><progress id="timerBar'+i+'" max="1" value="0" aria-label="'+t('timerProgress')+'"></progress><div id="timerState'+i+'" class="muted"></div></div>').join('')+'</div>';
}
let timerStripExpanded=false;
Object.assign(T.tr,{timerDetailExpand:'Sayaç ayrıntıları',timerDetailCollapse:'Sayaçları küçült'});Object.assign(T.en,{timerDetailExpand:'Timer details',timerDetailCollapse:'Compact timers'});
function updateTimerPanel(){
 const strip=$('liveTimerStrip'),items=project.components.filter(c=>catalog[c.type].timer).slice(0,20);
 if(strip){strip.hidden=!running||studentMode()||!items.length;
  if(!strip.hidden){
   strip.setAttribute('data-expanded',String(timerStripExpanded));
   if(!strip.dataset.built){strip.innerHTML='<button id="timerDetailsToggle" class="power-btn"></button><div id="timerChipList" class="timer-chip-list"></div>';strip.dataset.built='1';}
   const b=$('timerDetailsToggle');b.setAttribute('aria-pressed',String(timerStripExpanded));b.title=t(timerStripExpanded?'timerDetailCollapse':'timerDetailExpand');b.textContent=(timerStripExpanded?'−':'+')+' '+t(timerStripExpanded?'timerDetailCollapse':'timerDetailExpand');b.onclick=()=>{timerStripExpanded=!timerStripExpanded;updateTimerPanel();draw()};
   $('timerChipList').innerHTML=items.map(c=>{const a=timerInfo(c);return '<div class="timer-strip-item '+(a.status==='timerCounting'||a.status==='timerInputOn'?'timing':a.status==='timerDone'?'done':'')+'"><strong>'+esc(c.tag)+' · '+a.mode+'</strong><span>'+timerDisplay(a.elapsed,a.preset)+' s</span><progress max="1" value="'+a.fraction+'"></progress><small>'+esc(t(a.status))+'</small><small class="timer-coil-info">'+esc(timerDiagnostic(a))+'</small></div>'}).join('')+(sealProblem()?'<div class="timer-coil-info warning-note">'+esc(t('timerSealWarning'))+'</div>':'');
  }
 }
 if(studentMode())return;
 for(const [i,c] of project.components.filter(c=>catalog[c.type].timer).slice(0,20).entries()){
  const a=timerInfo(c);if($('timerCount'+i))$('timerCount'+i).textContent=timerDisplay(a.elapsed,a.preset)+' s';
  if($('timerBar'+i))$('timerBar'+i).value=a.fraction;if($('timerState'+i))$('timerState'+i).textContent=t(a.status)+' · '+timerDiagnostic(a);
 }
}
