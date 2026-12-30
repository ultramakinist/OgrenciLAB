// SPDX-License-Identifier: GPL-3.0-only
// Pure viewport math, independent of circuit models and rendering.
export const VIEW_MIN=.1, VIEW_MAX=50;
export const defaultView=()=>({x:500,y:280,zoom:1});
export function viewClamp(z){return Math.max(VIEW_MIN,Math.min(VIEW_MAX,z))}
export function viewBox(v,aspect=1000/560){
 // Preserve scale without stretching symbols. Expand whichever dimension is
 // needed to fill the actual viewport rather than leaving SVG letterboxing.
 const a=Number.isFinite(aspect)&&aspect>0?aspect:1000/560;
 const w=Math.max(1000,560*a)/v.zoom,h=Math.max(560,1000/a)/v.zoom;
 return [v.x-w/2,v.y-h/2,w,h];
}
export function viewportFrame(box,padding=14){
 const [x,y,w,h]=box,margin=Math.min(w,h)*padding/560;
 return {x:x+margin,y:y+margin,width:w-2*margin,height:h-2*margin,margin};
}
export function viewZoom(v,z,at=[v.x,v.y]){
 const zoom=viewClamp(z),ratio=v.zoom/zoom;
 return {x:at[0]+(v.x-at[0])*ratio,y:at[1]+(v.y-at[1])*ratio,zoom};
}
export function viewFit(points,padding=65,aspect=1000/560){
 if(!points.length)return defaultView();
 const xs=points.map(p=>p[0]),ys=points.map(p=>p[1]);
 const minX=Math.min(...xs),maxX=Math.max(...xs),minY=Math.min(...ys),maxY=Math.max(...ys);
 return {x:(minX+maxX)/2,y:(minY+maxY)/2,zoom:viewClamp(Math.min(Math.max(1000,560*aspect)/Math.max(1,maxX-minX+2*padding),Math.max(560,1000/aspect)/Math.max(1,maxY-minY+2*padding)))};
}
export function viewGrid(z){let n=20;while(n*z<8)n*=5;while(n*z>180&&n>20)n/=5;return Math.max(20,n)}
