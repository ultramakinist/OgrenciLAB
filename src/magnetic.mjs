// SPDX-License-Identifier: GPL-3.0-only
// Smooth saturation and scalar rate-independent play hysteresis.
// m is the primary-referred magnetizing current; lambda is flux linkage (V s).
// The play operator is updated only after an accepted implicit time step.
export function magneticModel(c,d,pairs){
 const is=c.trSatCurrent??d.trSatCurrent,hc=c.trCoerciveCurrent??d.trCoerciveCurrent,weight=c.trHysteresis??d.trHysteresis;
 if(pairs.length===1){const L=(c.inductance??d.inductance)/1000;return {pairs,a:[1],leak:[L*.001],Lm:L*.999,R:[c.windingResistance??d.windingResistance],is,hc,weight}}
 const L=c.trInductance??d.trInductance,n=c.trRatio??d.trRatio,k=c.trCoupling??d.trCoupling;
 return {pairs,a:[1,n*(c.trPolarity??1)],leak:[L*(1-k),L*(1-k)*n*n],Lm:L*k,R:[c.trResistance??d.trResistance,c.trSecondaryResistance??d.trSecondaryResistance],is,hc,weight};
}
export function magneticLaw(w,m,previousPlay=0){
 const p=Math.max(m-w.hc,Math.min(m+w.hc,previousPlay)),t=Math.tanh(m/w.is),u=Math.tanh(p/w.is),moving=p!==previousPlay||w.hc===0;
 // Small reversible air-core slope keeps incremental inductance positive.
 const lambda=w.Lm*(.015*m+.985*w.is*((1-w.weight)*t+w.weight*u));
 const slope=w.Lm*(.015+.985*((1-w.weight)*(1-t*t)+w.weight*(moving?1-u*u:0)));
 return {lambda,slope,play:p,magnetizing:m,saturation:Math.abs(t)};
}
export function magneticInitial(w){const law=magneticLaw(w,0);return {play:0,flux:w.a.map(a=>a*law.lambda),current:w.a.map(()=>0),...law}}
export function magneticCompanion(w,h,history,v){
 const D=w.R.map((r,j)=>r+w.leak[j]/h),u=v.map((x,j)=>(x+history.flux[j]/h)/D[j]);
 const K=w.a.reduce((s,a,j)=>s+a*u[j],0),B=w.a.reduce((s,a,j)=>s+a*a/(D[j]*h),0);
 // Solve monotone scalar equation m+B*lambda(m)=K using bracketed Newton.
 let bound=Math.abs(K)+B*w.Lm*w.is+Math.abs(history.play)+1,lo=-bound,hi=bound,m=Math.max(lo,Math.min(hi,history.magnetizing??0)),law;
 for(let i=0;i<60;i++){
  law=magneticLaw(w,m,history.play);const f=m+B*law.lambda-K;
  if(Math.abs(f)<1e-10*(1+Math.abs(K)))break;
  if(f>0)hi=m;else lo=m;
  const next=m-f/(1+B*law.slope);m=next>lo&&next<hi?next:(lo+hi)/2;
 }
 law=magneticLaw(w,m,history.play);
 const current=u.map((x,j)=>x-w.a[j]*law.lambda/(D[j]*h));
 const Y=D.map((r,j)=>D.map((s,k)=>(j===k?1/r:0)-w.a[j]*w.a[k]*law.slope/(h*r*s*(1+B*law.slope))));
 const offset=current.map((x,j)=>x-Y[j].reduce((sum,g,k)=>sum+g*v[k],0));
 return {Y,offset,current,flux:current.map((i,j)=>w.leak[j]*i+w.a[j]*law.lambda),...law};
}
// Live flux-linkage / magnetizing-current curve; normalized axes remain labeled.
export function magneticPlot(samples=[]){
 const a=samples.filter(p=>Number.isFinite(p.magnetizing)&&Number.isFinite(p.flux)),mx=Math.max(.001,...a.map(p=>Math.abs(p.magnetizing))),my=Math.max(.00001,...a.map(p=>Math.abs(p.flux)));
 const path=a.map((p,i)=>(i?'L':'M')+(110+94*p.magnetizing/mx).toFixed(2)+' '+(64-47*p.flux/my).toFixed(2)).join('');
 return '<svg viewBox="0 0 220 136" role="img" aria-label="Flux linkage versus magnetizing current"><path d="M12 64H208 M110 12V116" stroke="currentColor" opacity=".35" fill="none"/><path d="'+path+'" fill="none" stroke="#14a981" stroke-width="1.8"/><g fill="currentColor" font-size="9"><text x="114" y="10">λ (V·s)</text><text x="218" y="77" text-anchor="end">iₘ (A)</text><text x="205" y="128" text-anchor="end">'+mx.toPrecision(2)+' A</text><text x="8" y="13">'+my.toPrecision(2)+' V·s</text></g></svg>';
}
