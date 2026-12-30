// SPDX-License-Identifier: GPL-3.0-only
Object.assign(T.tr,{imDol:'Asenkron · Direkt yol verme',imReverse:'Asenkron · İleri / geri',imYD:'Asenkron · Yıldız / üçgen',imHeading:'Asenkron motor · canlı model',imParams:'Motor eşdeğer devresi (faz başına)',imConnection:'Sargı bağlantısı',imPoles:'Kutup sayısı',imR1:'Stator direnci R₁ (Ω)',imR2:'Rotor direnci R₂′ (Ω)',imX1:'Stator reaktansı X₁ (Ω / 50 Hz)',imX2:'Rotor reaktansı X₂′ (Ω / 50 Hz)',imXm:'Mıknatıslanma Xₘ (Ω / 50 Hz)',imInertia:'Atalet J (kg·m²)',imFriction:'Sürtünme B (N·m·s/rad)',imLoad:'Yük torku (N·m)',imStar:'Yıldız (Y)',imDelta:'Üçgen (Δ)',imExternal:'Harici / açık',imForward:'İleri',imBackward:'Geri',imSync:'Senkron hız',imSlip:'Kayma',imTorque:'Elektromanyetik tork',imShaft:'Mil gücü (yaklaşık)',imWinding:'Sargı V / I (RMS)',imLine:'Hat akımı (RMS)',imPeak:'Tepe RMS hat akımı',imUnbalance:'Ters bileşen / baskın bileşen',imInterlock:'Mekanik kilit grubu (opsiyonel)',imThermal:'Termik birikim',imMotion:'Hız / akım eğilimi',imModelNote:'Fazör eşdeğer devre + mekanik dinamik; 50 Hz eğitim parametreleri. Doyum, anahtarlama darbesi ve gerçek koruma eğrisi yok.',imControlNote:'Önce Çalıştır. İleri/geri için önce STOP; yıldız-üçgen otomatik geçer.'});
Object.assign(T.en,{imDol:'Induction · Direct-on-line',imReverse:'Induction · Forward / reverse',imYD:'Induction · Star / delta',imHeading:'Induction motor · live model',imParams:'Motor equivalent circuit (per winding)',imConnection:'Winding connection',imPoles:'Pole count',imR1:'Stator resistance R₁ (Ω)',imR2:'Rotor resistance R₂′ (Ω)',imX1:'Stator reactance X₁ (Ω / 50 Hz)',imX2:'Rotor reactance X₂′ (Ω / 50 Hz)',imXm:'Magnetizing Xₘ (Ω / 50 Hz)',imInertia:'Inertia J (kg·m²)',imFriction:'Friction B (N·m·s/rad)',imLoad:'Load torque (N·m)',imStar:'Star (Y)',imDelta:'Delta (Δ)',imExternal:'External / open',imForward:'Forward',imBackward:'Reverse',imSync:'Synchronous speed',imSlip:'Slip',imTorque:'Electromagnetic torque',imShaft:'Shaft power (approx.)',imWinding:'Winding V / I (RMS)',imLine:'Line current (RMS)',imPeak:'Peak RMS line current',imUnbalance:'Opposing / dominant sequence',imInterlock:'Mechanical interlock group (optional)',imThermal:'Thermal accumulation',imMotion:'Speed / current trend',imModelNote:'Phasor equivalent circuit + mechanical dynamics; educational parameters at 50 Hz. No saturation, switching impulse or real protection curve.',imControlNote:'Run first. For reversing, STOP first; star-delta transfers automatically.'});
function imPropertyHTML(c){
 const d=catalog[c.type],disabled=running||labActive()?'disabled':'';
 if(d.kind!=='induction')return d.coil&&d.acOnly?'<label>'+t('imInterlock')+'</label><input id="imInterlock" maxlength="80" value="'+esc(c.interlockGroup||'')+'" '+disabled+'>':'';
 const fields=Object.entries(imParameters).map(([k,b])=>'<label for="'+k+'">'+t(k)+'</label>'+(k==='imPoles'?'<select id="'+k+'" '+disabled+'>'+[2,4,6,8,10,12].map(n=>'<option value="'+n+'" '+((c[k]??d[k])===n?'selected':'')+'>'+n+'</option>').join('')+'</select>':'<input id="'+k+'" type="number" min="'+b.min+'" max="'+b.max+'" step="any" value="'+(c[k]??d[k])+'" '+disabled+'>')).join('');
 const conn=c.type==='motor3'?'<label for="imConnection">'+t('imConnection')+'</label><select id="imConnection" '+disabled+'>'+['delta','star'].map(k=>'<option value="'+k+'" '+((c.imConnection??d.imConnection)===k?'selected':'')+'>'+t(k==='delta'?'imDelta':'imStar')+'</option>').join('')+'</select>':'';
 return '<div class="sensor-config"><h5>'+t('imParams')+'</h5>'+conn+fields+(running&&!studentMode()?'<label>'+t('imLoad')+' · live</label><input id="imLiveLoad" type="range" min="0" max="'+Math.max(60,2*(c.imLoad??d.imLoad))+'" step=".5" value="'+(operatingLoads[c.id]??c.imLoad??d.imLoad)+'"><span id="imLoadRead">'+(operatingLoads[c.id]??c.imLoad??d.imLoad)+' N·m</span>':'')+'<p class="profile-note">'+t('imModelNote')+'</p></div>';
}
function wireImProperties(c){
 for(const [k,b] of Object.entries(imParameters)){if($(k))$(k).onchange=e=>{if(running||labActive())return;const n=Number(e.target.value);if(!e.target.value||!Number.isFinite(n)||n<b.min||n>b.max||k==='imPoles'&&n%2){refresh();return}snapshot();c[k]=n;refresh()}}
 if($('imConnection'))$('imConnection').onchange=e=>{if(running||labActive())return;snapshot();c.imConnection=e.target.value;refresh()};
 if($('imInterlock'))$('imInterlock').onchange=e=>{if(running||labActive())return;snapshot();c.interlockGroup=e.target.value.trim().slice(0,80);refresh()};
 if($('imLiveLoad'))$('imLiveLoad').oninput=e=>{if(!running)return;operatingLoads[c.id]=Number(e.target.value);$('imLoadRead').textContent=e.target.value+' N·m';};
}
const imFmt=(x,unit='')=>Number.isFinite(x)?x.toFixed(2)+(unit?' '+unit:''):'—';
function imReadout(a){
 if(!a)return '—';
 const conn=t(a.connection==='star'?'imStar':a.connection==='delta'?'imDelta':'imExternal');
 let s=(a.locked?acRow(t('faultLockedRotor'),t('on')):a.phaseLoss?acRow(t('protReason_phaseLoss'),t('on')):'')+acRow(t('imConnection'),conn)+acRow('rpm',imFmt(a.rpm,'rpm'))+acRow(t('imSync'),imFmt(a.syncRPM,'rpm'))+acRow(t('imSlip'),imFmt(a.slip==null?NaN:a.slip*100,'%'))+acRow(t('imTorque'),imFmt(a.torque,'N·m'))+acRow(t('imLoad'),imFmt(a.load,'N·m'))+acRow(t('imShaft'),imFmt(a.shaftPower,'W'))+acRow(t('imPeak'),imFmt(a.peakCurrent,'A'))+acRow(t('imUnbalance'),imFmt(a.unbalance*100,'%'));
 for(let i=0;i<3;i++)s+=acRow(['U','V','W'][i]+' · '+t('imWinding'),imFmt(a.windingVoltage[i],'V')+' / '+imFmt(a.windingCurrent[i],'A'))+acRow('L'+(i+1)+' · '+t('imLine'),imFmt(a.terminalCurrents[i],'A'));
 return s;
}
function imDeviceHTML(c){return '<div class="sensor-config"><h5>'+t('imHeading')+'</h5><div id="imReadout">'+imReadout(state.acMotor?.[c.id])+'</div></div>'}
let imTrend={},imLast=-1;
function imPanelHTML(){
 const items=project.components.filter(c=>catalog[c.type].kind==='induction').slice(0,8);
 if(!items.length)return '';
 const buttons=project.components.some(c=>c.id==='startF')?'<div class="lab-actions"><button id="imF" class="simbtn start" '+(!running?'disabled':'')+'>'+t('imForward')+'</button><button id="imR" class="simbtn start" '+(!running?'disabled':'')+'>'+t('imBackward')+'</button></div>':'';
 const hint=project.components.some(c=>c.id==='imotor'&&c.type.startsWith('motor'))?'<div class="profile-note">'+t('imControlNote')+'</div>':'';
 return buttons+hint+(studentMode()?'':items.map((c,i)=>'<div class="sensor-config"><h5>'+esc(c.tag)+' · '+t('imHeading')+'</h5><div class="motion-card"><svg viewBox="0 0 42 42"><circle cx="21" cy="21" r="17" fill="none" stroke="currentColor"/><path id="imDial'+i+'" d="M21 21L21 7" stroke="#218d78" stroke-width="3" stroke-linecap="round"/><circle cx="21" cy="21" r="3" fill="currentColor"/></svg><div id="imStatus'+i+'">—</div></div><div class="profile-note">'+t('imMotion')+'</div><div id="imPlot'+i+'"></div></div>').join(''));
}
function wireImPanel(){for(const [id,c] of [['imF','startF'],['imR','startR']])if($(id))$(id).onclick=()=>{if(!running)return;powerPulse(c)};updateImPanel()}
function imGraph(samples){
 if(!samples?.length)return '';
 const start=samples[0].t,end=Math.max(start+.1,samples.at(-1).t),rpmMax=Math.max(1500,...samples.map(a=>Math.abs(a.rpm))),ampMax=Math.max(1,...samples.map(a=>a.amp));
 const trace=(key,max,color)=>'<path d="'+samples.map((a,i)=>(i?'L':'M')+(8+224*(a.t-start)/(end-start)).toFixed(1)+' '+(key==='rpm'?50-39*a.rpm/max:90-78*a.amp/max).toFixed(1)).join('')+'" fill="none" stroke="'+color+'" stroke-width="1.7"/>';
 return '<svg viewBox="0 0 240 100" style="width:100%;max-height:130px"><path d="M8 10H232 M8 50H232 M8 90H232" stroke="currentColor" opacity=".2" fill="none"/>'+trace('rpm',rpmMax,'#219b80')+trace('amp',ampMax,'#d68b2c')+'</svg><div class="profile-note"><span style="color:#219b80">rpm ±'+Math.round(rpmMax)+'</span> · <span style="color:#d68b2c">A 0–'+ampMax.toFixed(1)+'</span> · '+start.toFixed(1)+'–'+end.toFixed(1)+' s</div>';
}
function updateImPanel(){
 if(!running){imTrend={};imLast=-1;}if(studentMode())return;
 const items=project.components.filter(c=>catalog[c.type].kind==='induction').slice(0,8);
 if(running&&simulationElapsed<imLast){imTrend={};imLast=-1;}
 const append=running&&simulationElapsed-imLast>=.1;
 for(const [i,c] of items.entries()){
  const a=running&&state.stable&&!state.short?state.acMotor?.[c.id]:null;
  if(a&&append){const list=imTrend[c.id]??=[];list.push({t:simulationElapsed,rpm:a.rpm,amp:Math.max(...a.terminalCurrents)});while(list.length>100)list.shift()}
  if($('imStatus'+i))$('imStatus'+i).textContent=a?Math.round(a.rpm)+' rpm · '+Math.max(...a.terminalCurrents).toFixed(1)+' A · '+(a.connection==='star'?'Y':a.connection==='delta'?'Δ':'—'):t('off');
  if($('imDial'+i))$('imDial'+i).setAttribute('transform','rotate('+(a?a.angle*180/Math.PI:0)+' 21 21)');
  if($('imPlot'+i))$('imPlot'+i).innerHTML=imGraph(imTrend[c.id]);
 }
 if(append){imLast=simulationElapsed;if($('acLivePanel')&&state.ac)$('acLivePanel').innerHTML=acPanelContent();}
 const c=selectedComponent();if(append&&c&&catalog[c.type].kind!=='induction'&&c.type!=='overload'&&$('acDeviceLive'))$('acDeviceLive').innerHTML=acDeviceContent(c);if(c&&$('imReadout'))$('imReadout').innerHTML=imReadout(state.acMotor?.[c.id]);if(c&&$('imThermalRead'))$('imThermalRead').textContent=((state.dynamic?.[c.id]?.thermal||0)*100).toFixed(1)+'%';
}
