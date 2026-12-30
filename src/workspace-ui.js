// SPDX-License-Identifier: GPL-3.0-only
// DOM adapters. Viewport and workspace preference functions live in pure modules.
Object.assign(T.tr,{pan:'Kaydır',zoomExtents:'Tüm çizime sığdır',zoomSelection:'Seçilene yaklaş',zoomWindow:'Bölgeye yaklaş',zoomPrevious:'Önceki görünüm',zoomReset:'%100 görünüm',scopeOpen:'Scope',workspaceSettings:'Çalışma alanı',toolbarSettings:'Araç çubuğunu düzenle',license:'GNU GPL v3 lisansı',splash:'Açılışı göster',toolbarReset:'Varsayılanı yükle',dock:'Sabit panel',auto:'Otomatik gizle',float:'Yüzen panel',hidden:'Gizli',swapPanels:'Panel taraflarını değiştir',introEnabled:'Açılış animasyonu',settingsHint:'Panel ayarları ve araç çubuğu bu tarayıcıda saklanır.',zoomWindowHint:'Yaklaşmak için bir dikdörtgen çizin.',zoomSelectionEmpty:'Önce bir veya daha fazla komponent ya da kablo seçin.',introSlogan:'Tasarla • Simüle Et • Öğren',dedication:'İnsanlığın Başöğretmenine ithaf edilmiştir.',introLicense:'Ücretsiz ve açık kaynak · GNU GPL v3',introSkip:'Geç',dockToggle:'Paneli sabitle / yüzer yap',panelHide:'Paneli gizle',toolbarAdd:'Ekle',toolbarRemove:'Kaldır',toolbarUp:'Yukarı',toolbarDown:'Aşağı'});
Object.assign(T.en,{pan:'Pan',zoomExtents:'Fit drawing',zoomSelection:'Zoom selection',zoomWindow:'Zoom window',zoomPrevious:'Previous view',zoomReset:'100% view',scopeOpen:'Scope',workspaceSettings:'Workspace',toolbarSettings:'Customize toolbar',license:'GNU GPL v3 license',splash:'Show startup',toolbarReset:'Restore defaults',dock:'Docked',auto:'Auto-hide',float:'Floating',hidden:'Hidden',swapPanels:'Swap panel sides',introEnabled:'Startup animation',settingsHint:'Panel preferences and toolbar are saved in this browser.',zoomWindowHint:'Drag a rectangle to zoom to the region.',zoomSelectionEmpty:'Select one or more components or wires first.',introSlogan:'Design • Simulate • Learn',dedication:'Dedicated to the Head Teacher of Humanity.',introLicense:'Free and open source · GNU GPL v3',introSkip:'Skip',dockToggle:'Dock / float panel',panelHide:'Hide panel',toolbarAdd:'Add',toolbarRemove:'Remove',toolbarUp:'Up',toolbarDown:'Down'});
Object.assign(iconPaths,{pan:'M12 2v20 M2 12h20 M8 6l4-4 4 4 M8 18l4 4 4-4 M6 8l-4 4 4 4 M18 8l4 4-4 4',zoomExtents:'M3 9V3h6 M15 3h6v6 M21 15v6h-6 M9 21H3v-6 M7 7h10v10H7z',zoomSelection:'M3 3h12v12H3z M15 15l6 6 M6 9h6 M9 6v6',zoomWindow:'M3 3h18v18H3z M7 7h10v10H7z',zoomPrevious:iconPaths.undo,zoomReset:'M3 4h18v16H3z M8 12h8',scopeOpen:'M3 4h18v16H3z M4 12h4l2-5 4 10 2-5h4',workspaceSettings:'M3 3h18v18H3z M8 3v18 M16 3v18',toolbarSettings:'M3 5h18v14H3z M7 9v6 M12 7v10 M17 9v6',language:'M3 3h18v18H3z M7 17l5-10 5 10 M9 13h6'});
const LICENSE_TEXT=/* GPL_LICENSE */;
const panelIds={library:'libraryPanel',properties:'propertiesPanel'};
let drawingFocus=true,autoFocusRun=false;
Object.assign(T.tr,{focusDrawing:'Büyüt (F4)',focusExit:'Paneller (F4)'});Object.assign(T.en,{focusDrawing:'Maximize (F4)',focusExit:'Panels (F4)'});
function setDrawingFocus(value,fit=true){drawingFocus=!!value;autoRevealed.clear();applyWorkspace();if(fit)commitView(fitScreen(pointsForView(false)));if(fit&&typeof requestAnimationFrame==='function')requestAnimationFrame(()=>{if(drawingFocus===!!value)commitView(fitScreen(pointsForView(false)),false)})}
function fullDrawing(){if(document.fullscreenElement){document.exitFullscreen?.();setDrawingFocus(false,true);return}setDrawingFocus(true,true);if(document.documentElement.requestFullscreen)document.documentElement.requestFullscreen().catch(()=>{});}
function startWideScreen(){hideIntro();setDrawingFocus(true,true);if(!document.fullscreenElement&&document.documentElement.requestFullscreen){const result=document.documentElement.requestFullscreen();result?.catch?.(()=>{})}}
Object.assign(T.tr,{wideStart:'Ayrı çalışma penceresinde aç',sameWindow:'Bu pencerede devam et',wideAgain:'Çalışma penceresine dön',wideOpened:'ÖğrenciLab ayrı pencerede çalışıyor.',wideBlocked:'Tarayıcı yeni pencereyi engelledi. Bu pencerede devam edebilir veya tekrar deneyebilirsiniz.'});
Object.assign(T.en,{wideStart:'Open separate workspace window',sameWindow:'Continue in this window',wideAgain:'Return to workspace window',wideOpened:'ÖğrenciLab is running in a separate window.',wideBlocked:'The browser blocked the new window. Continue here or retry.'});
const separateWorkspace=typeof location!=='undefined'&&location.hash==='#ol-app-window';
let startupLaunch=false,applicationWindow=null;
function openSeparateWorkspace(){
 if(applicationWindow&&!applicationWindow.closed){applicationWindow.focus?.();return true}
 if(typeof window.open!=='function'||typeof location==='undefined')return false;
 const url=location.href.split('#')[0]+'#ol-app-window',w=Math.max(800,globalThis.screen?.availWidth||1280),h=Math.max(600,globalThis.screen?.availHeight||800);
 try{applicationWindow=window.open(url,'OgrenciLabWorkspace','popup=yes,resizable=yes,scrollbars=yes,left=0,top=0,width='+w+',height='+h)}catch{applicationWindow=null}
 if(!applicationWindow){$('introMessage').textContent=t('wideBlocked');return false}
 $('introMessage').textContent=t('wideOpened');$('introWide').textContent=t('wideAgain');applicationWindow.focus?.();return true;
}

let autoRevealed=new Set(),floatPos={},viewUndo=[],navTool='',navDrag=null,spacePan=false,introTimeout=null;
function prefSave(){try{workspaceSave(localStorage,workspacePrefs)}catch{}}
function setLangPref(){workspacePrefs.language=lang;prefSave()}
function setPanel(key,value){
 if(!panelIds[key]||!['dock','auto','float','hidden'].includes(value))return;
 workspacePrefs[key]=value;autoRevealed.delete(key);
 if(value==='float')delete floatPos[key];
 prefSave();applyWorkspace();
}
function panelSide(key){return (key==='library')!==workspacePrefs.swapped?'left':'right'}
function applyWorkspace(){
 const zone=$('workspace');zone.classList.toggle('swapped',workspacePrefs.swapped);
 document.documentElement.setAttribute('data-drawing-focus',String(drawingFocus));const focus=$('focusDrawing');focus.textContent=drawingFocus?'⤡ '+t('focusExit'):'⤢ '+t('focusDrawing');focus.title=t(drawingFocus?'focusExit':'focusDrawing')+' · F4';focus.classList.toggle('active',drawingFocus);focus.setAttribute('aria-pressed',String(drawingFocus));
 for(const key of Object.keys(panelIds)){
  const side=panelSide(key),kind=drawingFocus?'hidden':workspacePrefs[key],el=$(panelIds[key]),gap=kind==='dock'?6:0;
  const width=workspacePrefs.widths[key],other=key==='library'?'properties':'library',zoneWidth=zone.getBoundingClientRect().width||1000,dockWidth=workspacePrefs[other]==='dock'?Math.min(width,Math.max(150,Math.min((zoneWidth-225)/2,zoneWidth*.19))):Math.min(width,Math.max(150,zoneWidth-225));
  zone.style.setProperty('--dock-'+side,kind==='dock'?dockWidth+'px':'0px');
  zone.style.setProperty('--dock-'+side+'-gap',gap+'px');
  zone.style.setProperty(key==='library'?'--left-pane':'--right-pane',width+'px');
  el.style.setProperty('--panel-width',width+'px');
  el.setAttribute('data-dock',kind);el.setAttribute('data-position',side);el.classList.toggle('revealed',autoRevealed.has(key));
  $(key==='library'?'leftSplitter':'rightSplitter').hidden=kind!=='dock';
  const toggle=$('panelToggle'+key);toggle.classList.toggle('active',kind==='dock'||kind==='float'||autoRevealed.has(key));toggle.textContent=t(key)+(kind==='auto'?' ▸':kind==='float'?' ◇':'');
  toggle.title=t(kind);toggle.setAttribute('aria-pressed',String(kind==='dock'||kind==='float'||autoRevealed.has(key)));toggle.setAttribute('aria-label',t(key)+' · '+t(kind));
  if(kind==='float'){
   const rect=zone.getBoundingClientRect(),p=floatPos[key]||[side==='left'?10:Math.max(10,rect.width-width-10),14];
   el.style.left=p[0]+'px';el.style.top=p[1]+'px';el.style.width=width+'px';
  }else{el.style.left='';el.style.top='';el.style.width='';el.style.height=''}
  $('panelFloat'+key).title=t('dockToggle');$('panelHide'+key).title=t('panelHide');
 }
}
function revealPanel(key){
 if(drawingFocus||workspacePrefs[key]!=='auto')return;
 autoRevealed.add(key);applyWorkspace();
}
function hideAutoPanels(){
 if(!autoRevealed.size)return;autoRevealed.clear();applyWorkspace();
}
function panelClick(key){
 if(drawingFocus){autoFocusRun=false;setDrawingFocus(false,false);if(workspacePrefs[key]==='hidden')setPanel(key,'dock');else if(workspacePrefs[key]==='auto')revealPanel(key);draw();return}
 const kind=workspacePrefs[key];
 if(kind==='auto'){revealPanel(key);return}
 setPanel(key,kind==='hidden'?'dock':'hidden');
}
function initPanel(key){
 const p=$(panelIds[key]),h=$('panelHead'+key),button=$('panelToggle'+key);
 button.onclick=()=>panelClick(key);
 button.addEventListener('pointerenter',()=>revealPanel(key));button.addEventListener('focus',()=>revealPanel(key));
 p.addEventListener('pointerleave',()=>{if(workspacePrefs[key]==='auto'){autoRevealed.delete(key);applyWorkspace()}});
 $('panelFloat'+key).onclick=()=>setPanel(key,workspacePrefs[key]==='float'?'dock':'float');
 $('panelHide'+key).onclick=()=>setPanel(key,'hidden');
 let grip=null;
 h.addEventListener('pointerdown',e=>{
  if(workspacePrefs[key]!=='float'||e.button!==0||e.target.closest('button'))return;
  const zone=$('workspace').getBoundingClientRect(),r=p.getBoundingClientRect();
  grip=[e.clientX,e.clientY,r.left-zone.left,r.top-zone.top,r.width,r.height];h.setPointerCapture(e.pointerId);e.preventDefault();
 });
 h.addEventListener('pointermove',e=>{
  if(!grip)return;const z=$('workspace').getBoundingClientRect();
  const x=Math.max(0,Math.min(z.width-Math.min(grip[4],z.width),grip[2]+e.clientX-grip[0])),y=Math.max(0,Math.min(z.height-34,grip[3]+e.clientY-grip[1]));
  floatPos[key]=[x,y];p.style.left=x+'px';p.style.top=y+'px';
 });
 const stop=()=>{grip=null};
 h.addEventListener('pointerup',stop);h.addEventListener('pointercancel',stop);h.addEventListener('lostpointercapture',stop);
}
function workspaceDialog(){
 dialog(t('workspaceSettings'),'');
 $('modalBody').innerHTML='<p>'+t('settingsHint')+'</p>'+Object.keys(panelIds).map(k=>'<label class="settings-row">'+t(k)+'<select id="dockSetting'+k+'">'+['dock','auto','float','hidden'].map(v=>'<option value="'+v+'" '+(workspacePrefs[k]===v?'selected':'')+'>'+t(v)+'</option>').join('')+'</select></label>').join('')+
 '<div class="settings-row"><button id="swapPanels">'+t('swapPanels')+' ↔</button><button id="resetWorkspace">'+t('toolbarReset')+'</button></div><label class="settings-row"><span>'+t('introEnabled')+'</span><input type="checkbox" id="introSetting" '+(workspacePrefs.intro?'checked':'')+'></label>';
 for(const k of Object.keys(panelIds))$('dockSetting'+k).onchange=e=>setPanel(k,e.target.value);
 $('swapPanels').onclick=()=>{workspacePrefs.swapped=!workspacePrefs.swapped;prefSave();applyWorkspace()};
 $('resetWorkspace').onclick=()=>{const d=workspaceDefaults();for(const k of Object.keys(panelIds)){workspacePrefs[k]=d[k];workspacePrefs.widths[k]=d.widths[k]}workspacePrefs.swapped=false;floatPos={};autoRevealed.clear();prefSave();applyWorkspace();workspaceDialog()};
 $('introSetting').onchange=e=>{workspacePrefs.intro=e.target.checked;prefSave()};
}
function toolbarDialog(){
 dialog(t('toolbarSettings'),'');
 const fixed=['run','stop'],current=workspacePrefs.toolbar.filter(k=>!fixed.includes(k)),available=customizationCommands.filter(k=>!fixed.includes(k)&&!current.includes(k));
 $('modalBody').innerHTML='<div class="settings-row"><select id="addTool">'+available.map(k=>'<option value="'+k+'">'+t(k)+'</option>').join('')+'</select><button id="addToolBtn" '+(!available.length?'disabled':'')+'>'+t('toolbarAdd')+'</button></div><div class="custom-list">'+current.map((k,i)=>'<span>'+t(k)+'</span><span><button id="toolUp'+i+'" title="'+t('toolbarUp')+'" '+(!i?'disabled':'')+'>↑</button><button id="toolDown'+i+'" title="'+t('toolbarDown')+'" '+(i===current.length-1?'disabled':'')+'>↓</button><button id="toolRemove'+i+'" title="'+t('toolbarRemove')+'">×</button></span>').join('')+'</div><div class="settings-row"><button id="resetToolbar">'+t('toolbarReset')+'</button></div>';
 const update=()=>{prefSave();chrome();refresh();toolbarDialog()};
 $('addToolBtn').onclick=()=>{const k=$('addTool').value;if(customizationCommands.includes(k)&&!fixed.includes(k)&&!current.includes(k)){workspacePrefs.toolbar=[...current,k];update()}};
 current.forEach((k,i)=>{$('toolUp'+i).onclick=()=>{workspacePrefs.toolbar=toolbarMove(current,k,-1);update()};$('toolDown'+i).onclick=()=>{workspacePrefs.toolbar=toolbarMove(current,k,1);update()};$('toolRemove'+i).onclick=()=>{workspacePrefs.toolbar=current.filter(a=>a!==k);update()}});
 $('resetToolbar').onclick=()=>{workspacePrefs.toolbar=workspaceDefaults().toolbar;update()};
}
function showIntro(launch=false){
 startupLaunch=launch;
 const p=$('intro');$('introSlogan').textContent=t('introSlogan');$('introDedication').textContent=t('dedication');$('introLicense').textContent=t('introLicense');$('introSkip').textContent=t('introSkip');
 $('introWide').textContent=t('wideStart');$('introSkip').textContent=t('sameWindow');p.hidden=false;$('introMessage').textContent='';if(!launch)$('introWide').textContent=lang==='tr'?'Tam ekran başlat':'Start full screen';clearTimeout(introTimeout);if(!launch)introTimeout=setTimeout(hideIntro,4000);
}
function hideIntro(){$('intro').hidden=true;clearTimeout(introTimeout)}
$('intro').onclick=e=>{if(e.target===$('intro')&&!startupLaunch)hideIntro()};$('introSkip').onclick=()=>{if(applicationWindow&&!applicationWindow.closed){applicationWindow.focus?.();return}hideIntro()};$('introWide').onclick=e=>{e?.stopPropagation?.();if(startupLaunch)openSeparateWorkspace();else startWideScreen()};
function paperAspect(){const r=$('paper').getBoundingClientRect();return r.width>0&&r.height>0?r.width/r.height:1000/560}
function fitScreen(points,padding=32){return viewFit(points,padding,paperAspect())}
function currentView(){return {x:viewCenter[0],y:viewCenter[1],zoom}}
function commitView(v,remember=true){
 if(!Number.isFinite(v.x)||!Number.isFinite(v.y)||!Number.isFinite(v.zoom))return;
 if(remember){viewUndo.push(currentView());if(viewUndo.length>40)viewUndo.shift()}
 viewCenter=[v.x,v.y];zoom=viewClamp(v.zoom);draw();updateZoom();
}
function resetViewport(){viewCenter=[500,280];zoom=1;viewUndo=[];navTool='';navDrag=null}
function updateZoom(){$('zoomFit').textContent=Math.round(zoom*100)+'%';$('zoomStatus').textContent=Math.round(zoom*100)+'%';$('paper').classList.toggle('pan-mode',navTool==='pan'||spacePan);$('paper').classList.toggle('zoom-window',navTool==='zoomWindow');$('paper').classList.toggle('panning',navDrag?.type==='pan')}
function worldAt(e){const svg=$('paper'),p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;const z=p.matrixTransform(svg.getScreenCTM().inverse());return [z.x,z.y]}
function pointsForView(onlySelection=false){
 const ids=selectionIds(),cs=onlySelection?project.components.filter(c=>ids.components.includes(c.id)):project.components,ws=onlySelection?project.wires.filter(w=>(ids.allWires||ids.wires).includes(w.id)):project.wires;
 const labels=onlySelection?[]:drawingAnnotations().boxes.flatMap(b=>[[b.x,b.y],[b.x+b.w,b.y+b.h]]);
 return [...labels,...cs.flatMap(c=>[[symbolEnvelope(c).x,symbolEnvelope(c).y],[symbolEnvelope(c).x+symbolEnvelope(c).w,symbolEnvelope(c).y+symbolEnvelope(c).h],...ports(c)]),...ws.flatMap(w=>[w.a,w.b])];
}
function viewAction(a){
 if(a==='pan'||a==='zoomWindow'){navTool=navTool===a?'':a;if(a==='zoomWindow'&&navTool)message(t('zoomWindowHint'));draw();updateZoom();refreshNavButtons();return true}
 if(a==='zoomReset'){commitView(defaultView());return true}
 if(a==='zoomPrevious'){const old=viewUndo.pop();if(old)commitView(old,false);return true}
 if(a==='zoomExtents'||a==='zoomSelection'){const points=pointsForView(a==='zoomSelection');if(!points.length&&a==='zoomSelection'){message(t('zoomSelectionEmpty'));return true}commitView(fitScreen(points));return true}
 return false;
}
function refreshNavButtons(){document.querySelectorAll('[data-action]').forEach(b=>{if(b.dataset.action==='pan'||b.dataset.action==='zoomWindow')b.classList.toggle('active',b.dataset.action===navTool)})}
function navStart(e){
 const type=e.button===1||e.button===0&&(spacePan||navTool==='pan')?'pan':e.button===0&&navTool==='zoomWindow'?'window':'';
 if(!type)return false;
 e.preventDefault?.();if(drag)return true;
 const v=currentView(),m=$('paper').getScreenCTM(),unit=1/(Math.abs(m?.a)||1);
 navDrag={type,x:e.clientX,y:e.clientY,view:v,unit,p:worldAt(e),target:worldAt(e)};
 try{$('paper').setPointerCapture(e.pointerId)}catch{}
 updateZoom();return true;
}
function navMove(e){
 if(!navDrag)return false;const d=navDrag;
 if(d.type==='pan')commitView({x:d.view.x-(e.clientX-d.x)*d.unit,y:d.view.y-(e.clientY-d.y)*d.unit,zoom:d.view.zoom},false);
 else{d.target=worldAt(e);draw()}
 return true;
}
function navFinish(e,cancel=false){
 if(!navDrag)return false;const d=navDrag;navDrag=null;
 if(cancel)commitView(d.view,false);
 else if(d.type==='pan'){
   if(d.view.x!==viewCenter[0]||d.view.y!==viewCenter[1]){viewUndo.push(d.view);if(viewUndo.length>40)viewUndo.shift()}
 }else if(Math.hypot(e.clientX-d.x,e.clientY-d.y)>10){
  commitView(fitScreen([d.p,worldAt(e)],12/d.view.zoom));navTool='';refreshNavButtons();
 }
 draw();updateZoom();return true;
}
