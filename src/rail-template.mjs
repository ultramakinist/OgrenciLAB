// SPDX-License-Identifier: GPL-3.0-only
// Rail geometry and roles are drawing metadata, not electrical parameters.
// Regenerate only untouched templates (scope: no added components or wires).
function railGeometry(profile,kind){
 if(kind==='automation'){
   // PLC/automation field supply rails. All ports are actual electrical terminals.
   // Leave the interior clear for I/O, sensors, PLC and motor drives.
   return profile==='ansi'?{components:[{type:'pos',x:80,y:40,tag:'L+',rot:0},{type:'neg',x:920,y:540,tag:'M',rot:0}],wires:[{a:[80,60],b:[80,520],role:'control',width:3},{a:[920,60],b:[920,520],role:'control',width:3}]}:
   {components:[{type:'pos',x:80,y:40,tag:'L+',rot:0},{type:'neg',x:80,y:540,tag:'M',rot:0}],wires:[{a:[80,60],b:[920,60],role:'control',width:3},{a:[80,520],b:[920,520],role:'control',width:3}]};
 }
 if(kind==='power'){
   return {components:[{type:'ac3',x:80,y:140,rot:1,mirrorY:true,tag:'X1'}],
   wires:[100,120,140,160,180].map((y,i)=>({a:[100,y],b:[900,y],role:'power',width:3,color:['#85512e','#303437','#85898e','#286cbd','pe'][i]}))};
 }
 return {components:[{type:'pos',x:100,y:60,tag:'+24V',rot:0},{type:'neg',x:profile==='ansi'?900:100,y:540,tag:'0V',rot:0}],
 wires:profile==='ansi'?[{a:[100,80],b:[100,520],role:'control'},{a:[900,80],b:[900,520],role:'control'}]:[{a:[100,80],b:[900,80],role:'control'},{a:[100,520],b:[900,520],role:'control'}]};
}
export function railTemplateKind(project){
 for(const kind of ['control','automation','power']){
   const shape=railGeometry(project.profile||'iec',kind);
   if(project.components.length!==shape.components.length||project.wires.length!==shape.wires.length)continue;
   const cs=shape.components.every((c,i)=>{const a=project.components[i];return a.type===c.type&&a.x===c.x&&a.y===c.y&&(a.rot||0)===(c.rot||0)&&!!a.mirrorY===!!c.mirrorY});
   const ws=shape.wires.every((w,i)=>{const a=project.wires[i];return a.a.join()===w.a.join()&&a.b.join()===w.b.join()});
   if(cs&&ws)return kind;
 }
 return null;
}
export function applyRailTemplate(project,profile,kind,idFactory){
 const prior=railTemplateKind(project),shape=railGeometry(profile,kind),same=prior===kind;
 if(!prior&&(project.components.length||project.wires.length))return null;
 const components=shape.components.map((c,i)=>({...c,...(same?{...project.components[i],...c,tag:project.components[i].tag}:{id:idFactory()})}));
 const wires=shape.wires.map((w,i)=>same?{...w,...project.wires[i],a:w.a,b:w.b}:{...w,id:idFactory()});
 return {...project,profile,components,wires};
}
