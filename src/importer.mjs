// SPDX-License-Identifier: GPL-3.0-only
// Clean-room CADe SIMU 4.2 sample reader. No CADe SIMU program code or artwork.
export function parseCade(text, name = 'untitled') {
  if (typeof text !== 'string' || !text.startsWith('CADe_SIMU*')) throw new Error('Unsupported file / CADe_SIMU header missing');
  const split = text.indexOf('$$$');
  if (split < 0) throw new Error('Missing project boundary');
  const body = text.slice(0,split), records = [], warnings = [];
  const matches = [...body.matchAll(/\*(\d+)\*(\d{4,5})#/g)];
  if (!matches.length || matches[0].index !== 9) throw new Error('Invalid record structure');
  for (let i=0;i<matches.length;i++){
    const m=matches[i], raw=body.slice(m.index, matches[i+1]?.index??body.length);
    const tail=raw.slice(m[0].length), sep=tail.indexOf('*');
    const fields=tail.slice(0,sep).split('#');
    const rest=tail.slice(sep+1), end=rest.indexOf('#');
    const values=rest.slice(0,end).split('*');
    const numeric=values.map(Number);
    const width=values.length-15, valid=(width===8||width===9)&&values.every(v=>/^-?\d+$/.test(v)&&Number.isSafeInteger(Number(v)))&&end>=0&&sep>=0;
    let geometry=null;
    if(valid) geometry={x:numeric[width],y:numeric[width+1],x2:numeric[width+2],y2:numeric[width+3],bounds:numeric.slice(width+4,width+8),viewCode:numeric[width+8],orientationCode:numeric[width+9],remaining:numeric.slice(width+10)};
    else warnings.push({id:Number(m[1]),message:'Unrecognized numeric record layout; raw record preserved'});
    const code=Number(m[2]);
    const record={id:Number(m[1]),code,label:fields[0]??'',fields,flags:valid?numeric.slice(0,width):null,geometry,rawNumeric:values,extension:rest.slice(end+1),raw};
    if(code===9005&&fields.length>=7) {
      const factor={0:1,1:10,3:0.1}[fields[4]], value=Number(fields[5]);
      record.timerSeconds=Number.isFinite(value)&&factor!==undefined?value*factor:null;
      if(record.timerSeconds===null) warnings.push({id:record.id,message:'Unverified timer scale'});
    }
    records.push(record);
  }
  const invalidIds=new Set();
  for(const r of records){if(invalidIds.has(r.id))warnings.push({id:r.id,message:'Duplicate record ID; preserved'});invalidIds.add(r.id);}
  return {schemaVersion:1,format:'CADe_SIMU',sourceName:name,records,warnings,rawText:text,metadataRaw:text.slice(split),wireTopology:buildWireTopology(records)};
}
export function buildWireTopology(records){
  // Scope: only observed 4000 lines + 4001 explicit junctions. Not a complete electrical netlist.
  const wires=records.filter(r=>r.code===4000&&r.geometry);
  const dots=new Map(records.filter(r=>r.code===4001&&r.geometry).map(r=>[`${r.geometry.x},${r.geometry.y}`,[r.geometry.x,r.geometry.y]]));
  const parent=wires.map((_,i)=>i);
  function root(i){while(parent[i]!==i){parent[i]=parent[parent[i]];i=parent[i]}return i}
  function unite(a,b){a=root(a);b=root(b);if(a!==b)parent[b]=a}
  const endpoints=new Map();
  wires.forEach((r,i)=>{const {x,y,x2,y2}=r.geometry; for(const key of [`${x},${y}`,`${x2},${y2}`]){if(endpoints.has(key))unite(i,endpoints.get(key));else endpoints.set(key,i)}});
  function onSegment(x,y,g){return (x-g.x)*(g.y2-g.y)===(y-g.y)*(g.x2-g.x)&&x>=Math.min(g.x,g.x2)&&x<=Math.max(g.x,g.x2)&&y>=Math.min(g.y,g.y2)&&y<=Math.max(g.y,g.y2)}
  for(const [x,y] of dots.values()){let first=null;wires.forEach((r,i)=>{if(onSegment(x,y,r.geometry)){if(first===null)first=i;else unite(first,i)}})}
  const groups=new Map();
  wires.forEach((r,i)=>{const k=root(i);if(!groups.has(k))groups.set(k,[]);groups.get(k).push(r.id)});
  return {scope:'4000/4001 only; not device terminal connectivity',nets:[...groups.values()],junctions:[...dots.values()].map(([x,y])=>({x,y}))};
}
