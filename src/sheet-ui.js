// SPDX-License-Identifier: GPL-3.0-only
let sheetTabs=[],activeSheetIndex=0;
Object.assign(T.tr,{sheetAdd:'Sayfa ekle',sheetRename:'Sayfayı adlandır',sheetRemove:'Sayfayı kapat',sheetNumber:'Sayfa',sheetLocked:'Sayfa değiştirmek için simülasyonu veya sınavı kapatın.',sheetDeleteAsk:'Bu sayfa ve çizimi kapatılsın mı?',sheetLimit:'En fazla 32 çizim sayfası.'});
Object.assign(T.en,{sheetAdd:'Add sheet',sheetRename:'Rename sheet',sheetRemove:'Close sheet',sheetNumber:'Sheet',sheetLocked:'Stop the simulation or exit the exam to switch sheets.',sheetDeleteAsk:'Close this sheet and its drawing?',sheetLimit:'Up to 32 drawing sheets.'});
function sheetCapture(){
 if(labActive()||assignmentSession)return;
 sheetTabs[activeSheetIndex]={project,undo:undoStack,redo:redoStack,view:[...viewCenter,zoom],viewHistory:[...viewUndo]};
}
function sheetAllowed(){return !running&&!labActive()&&!assignmentSession}
function renderSheetTabs(){
 if(!sheetTabs.length)sheetCapture();
 const el=$('tab'),locked=!sheetAllowed();
 if(!el)return;
 if(labActive()||assignmentSession){el.textContent=project.name;return}
 el.innerHTML=sheetTabs.map((r,i)=>'<button class="sheet-tab '+(i===activeSheetIndex?'active':'')+'" id="sheet-tab-'+i+'" title="'+esc(i===activeSheetIndex?project.name:r.project.name)+'" aria-selected="'+(i===activeSheetIndex)+'" '+(!sheetCanView(i)?'disabled':'')+'>'+t('sheetNumber')+' '+(i+1)+' · '+esc(i===activeSheetIndex?project.name:r.project.name)+'</button>').join('');
 for(let i=0;i<sheetTabs.length;i++){const b=$('sheet-tab-'+i);if(b)b.onclick=()=>activateSheet(i)}
 for(const id of ['sheetAdd','sheetRename','sheetRemove']){
  const b=$(id);if(b){b.title=t(id);b.disabled=locked||(id==='sheetRemove'&&sheetTabs.length<=1)}
 }
}
function clearSheetTools(){
 setSingle(null);mode='select';chosen=null;first=null;hover=null;drag=null;phaseToolActive=false;placePose=null;placePoint=null;electronicRun=null;passivePressed=Object.create(null);resetMeter();probes={red:null,black:null,wireId:null};scope.samples=[];scope.paused=false;state={};navDrag=null;navTool='';
}
function activateSheet(i,capture=true){
 if(!Number.isInteger(i)||!sheetTabs[i])return false;
 if(!sheetCanView(i)){message(t('sheetLocked'),true);return false}
 if(i===activeSheetIndex&&running)return true;
 if(running&&sheetRun){
  if(drag?.pressed&&!heldSwitches[drag.pressed])delete pressed[drag.pressed];
  for(const c of project.components)if(catalog[c.type].kind==='switch'&&!catalog[c.type].latched)delete pressed[c.id];
  sheetCaptureRunInputs();sheetCapture();powerRunGeneration++;heldSwitches={};
  activeSheetIndex=i;const r=sheetTabs[i];project=r.project;undoStack=r.undo;redoStack=r.redo;
  pressed={...sheetRun.inputs.pressed[i]};operatingPositions={...sheetRun.inputs.operatingPositions[i]};operatingLoads={...sheetRun.inputs.operatingLoads[i]};operatingPulses={...sheetRun.inputs.operatingPulses[i]};trainingFaults={...sheetRun.inputs.trainingFaults[i]};
  setSingle(null);mode='select';chosen=null;first=null;hover=null;drag=null;navDrag=null;navTool='';resetMeter();probes={red:null,black:null,wireId:null};scope.samples=[];scope.paused=false;state=projectSheetState(sheetRun.globalState,i);
 }else{
  if(capture)sheetCapture();
  activeSheetIndex=i;const r=sheetTabs[i];project=r.project;undoStack=r.undo;redoStack=r.redo;clearSheetTools();
 }
 const r=sheetTabs[i];
 viewCenter=r.view.slice(0,2);zoom=r.view[2];viewUndo=r.viewHistory||[];refresh();return true;
}
function addSheet(){
 if(!sheetAllowed())return;if(sheetTabs.length>=sheetBookLimit){message(t('sheetLimit'),true);return}
 sheetCapture();const p=empty(project.profile||'iec');p.name=t('sheetNumber')+' '+(sheetTabs.length+1);
 sheetTabs.push({project:p,undo:[],redo:[],view:[500,280,1],viewHistory:[]});activateSheet(sheetTabs.length-1,false);
}
function renameSheet(){
 if(!sheetAllowed())return;const name=window.prompt(t('sheetRename'),project.name);
 if(name==null||!name.trim())return;snapshot();project={...project,name:name.trim().slice(0,100)};sheetCapture();refresh();
}
function removeSheet(){
 if(!sheetAllowed()||sheetTabs.length<=1||!window.confirm(t('sheetDeleteAsk')))return;
 sheetTabs.splice(activeSheetIndex,1);activateSheet(Math.min(activeSheetIndex,sheetTabs.length-1),false);
}
function exportSheetBook(){sheetCapture();return sheetTabs.length>1?makeSheetBook(sheetTabs.map(s=>s.project),activeSheetIndex):project}
function openSheetBook(raw){
 const book=readSheetBook(raw);const nextTabs=book.sheets.map(p=>({project:validate({...p,wires:normalizeWireSegments(p.wires,p.components.flatMap(ports))}),undo:[],redo:[],view:[500,280,1],viewHistory:[]}));resetLabSession();sheetTabs=nextTabs;
 // Validation occurs before replacing existing tabs.
 activeSheetIndex=book.active;activateSheet(activeSheetIndex,false);commitView(fitScreen(pointsForView(false)),false);
}
let sheetRun=null;
Object.assign(T.tr,{sheetSolverConflict:'Bağlantılı sayfalarda aynı simülasyon motoru kullanılmalıdır.',sheetEmptyLink:'Sayfalar arası bağlantı etiketi boş olamaz.'});
Object.assign(T.en,{sheetSolverConflict:'Connected sheets must use the same solver.',sheetEmptyLink:'Off-page connection label cannot be empty.'});
function sheetPrepareRun(){
 if(labActive()||assignmentSession)return null;
 sheetCapture();const compiled=compileSheetNetwork(sheetTabs.map(s=>s.project),activeSheetIndex);
 if(compiled.indices.length===1&&!compiled.project.virtualLinks.length)return null;
 const inputs={pressed:{},operatingPositions:{},operatingLoads:{},operatingPulses:{},trainingFaults:{}};
 for(const i of compiled.indices)inputs.pressed[i]=Object.fromEntries(sheetTabs[i].project.components.filter(c=>c.initialClosed).map(c=>[c.id,true]));
 return {...compiled,inputs,globalState:{}};
}
function sheetCaptureRunInputs(){
 if(!sheetRun)return;
 for(const [k,v] of Object.entries({pressed,operatingPositions,operatingLoads,operatingPulses,trainingFaults}))sheetRun.inputs[k][activeSheetIndex]={...v};
}
function sheetRunInput(k,local){if(!sheetRun)return local;sheetCaptureRunInputs();return sheetInputMap(sheetRun.inputs[k])}
function sheetSimulationProject(){return sheetRun?.project||project}
function sheetPrior(){return sheetRun?.globalState||state}
function sheetApplyState(result){if(sheetRun){sheetRun.globalState=result;state=projectSheetState(result,activeSheetIndex)}else state=result;return state}
function sheetCanView(i){return sheetAllowed()||!!(running&&sheetRun?.indices.includes(i)&&!labActive()&&!assignmentSession)}

function sheetRunFaults(){sheetCaptureRunInputs();return Object.entries(sheetRun.inputs.trainingFaults).flatMap(([i,fs])=>Object.values(fs).map(f=>({...f,target:sheetPrefix(i)+f.target})));}
