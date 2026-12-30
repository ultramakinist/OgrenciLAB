// SPDX-License-Identifier: GPL-3.0-only
// Bounded live DC history. No additional circuit solving is performed here.
export function appendScopeSample(samples,t,v,i,span=10){
 if(!Number.isFinite(t))return samples;
 const last=samples.at(-1),next={t,v:Number.isFinite(v)?v:null,i:Number.isFinite(i)?i:null};
 if(last&&t<last.t)return samples;
 const data=last?.t===t?[...samples.slice(0,-1),next]:[...samples,next];
 const oldest=t-span*1000-150;
 return data.filter(s=>s.t>=oldest).slice(-800);
}
function scopeRange(data,key,minimum){
 const vals=data.map(s=>s[key]).filter(Number.isFinite),lo=Math.min(0,...vals),hi=Math.max(minimum,...vals);
 return [Math.min(lo,hi-1e-9),hi];
}
export function scopePlot(samples,span=10,viewHeight=145){
 const W=760,H=Math.max(120,Math.min(650,viewHeight)),x0=54,x1=705,y0=13,y1=H-29,last=samples.at(-1)?.t??0,start=Math.max(0,last-span*1000);
 const v=scopeRange(samples,'v',span<=1?5:24),i=scopeRange(samples,'i',.1),time=t=>x0+(t-start)/(span*1000)*(x1-x0);
 const colors={v:'#2585d0',i:'#d58b26'},range={v,i}, y=(n,k)=>y1-(n-range[k][0])/(range[k][1]-range[k][0])*(y1-y0);
 const label=n=>Math.abs(n)>=10?n.toFixed(0):Math.abs(n)>=1?n.toFixed(1):n.toFixed(3);
 let s='<svg viewBox="0 0 '+W+' '+H+'" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Voltage and current traces"><rect width="'+W+'" height="'+H+'" fill="#f4f9fc"/>';
 for(let n=0;n<=4;n++){
  const yy=y1-n*(y1-y0)/4;
  s+='<path d="M'+x0+' '+yy+'H'+x1+'" stroke="#d8e5ed"/><text x="'+(x0-6)+'" y="'+(yy+4)+'" text-anchor="end" fill="'+colors.v+'" font-size="10">'+label(v[0]+n*(v[1]-v[0])/4)+'</text><text x="'+(x1+6)+'" y="'+(yy+4)+'" fill="'+colors.i+'" font-size="10">'+label(i[0]+n*(i[1]-i[0])/4)+'</text>';
 }
 for(let n=0;n<=5;n++){const xx=x0+n*(x1-x0)/5;s+='<path d="M'+xx+' '+y0+'V'+y1+'" stroke="#d8e5ed"/><text x="'+xx+'" y="'+(H-13)+'" text-anchor="middle" font-size="10" fill="#486479">'+(span<=1?Math.round(start+n*span*200)+' ms':(start/1000+n*span/5).toFixed(1)+' s')+'</text>'}
 s+='<text x="6" y="12" fill="'+colors.v+'" font-size="10" font-weight="bold">V</text><text x="747" y="12" text-anchor="end" fill="'+colors.i+'" font-size="10" font-weight="bold">A</text>';
 for(const k of ['v','i']){
  let path='',open=false;
  for(const a of samples){if(a.t<start||!Number.isFinite(a[k])){open=false;continue}path+=(open?'L':'M')+time(a.t).toFixed(2)+' '+y(a[k],k).toFixed(2);open=true}
  if(path)s+='<path data-signal="'+k+'" d="'+path+'" stroke="'+colors[k]+'" stroke-width="2.3" fill="none" stroke-linejoin="round"/>';
 }
 return s+'</svg>';
}
