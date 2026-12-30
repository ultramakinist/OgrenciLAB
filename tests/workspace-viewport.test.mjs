import test from 'node:test';
import assert from 'node:assert/strict';
import {defaultView,viewClamp,viewZoom,viewBox,viewFit,viewGrid} from '../src/viewport.mjs';
import {workspaceDefaults,workspaceNormalize,workspaceLoad,workspaceSave,toolbarMove} from '../src/workspace.mjs';
test('Zoom 10% to 5000%, anchor remains fixed in normalized drawing coordinates',()=>{
 const v={x:670,y:-30,zoom:1.4},at=[1050,50],next=viewZoom(v,8,at);
 const coords=(a,v)=>[(a[0]-v.x)*v.zoom,(a[1]-v.y)*v.zoom];
 const [x,y]=coords(at,v),[xx,yy]=coords(at,next);
 assert.ok(Math.abs(x-xx)<1e-9&&Math.abs(y-yy)<1e-9);
 assert.equal(viewClamp(.001),.1);assert.equal(viewClamp(200),50);
 assert.deepEqual(viewBox(defaultView()),[0,0,1000,560]);
});
test('Extents include negative coordinates, components, and distant wires',()=>{
 const pts=[[-1400,-240],[1600,1700],[250,120]];
 const box=viewBox(viewFit(pts));for(const [x,y] of pts)assert.ok(x>=box[0]&&x<=box[0]+box[2]&&y>=box[1]&&y<=box[1]+box[3]);
 assert.deepEqual(viewFit([]),defaultView()); assert.ok(viewFit([[100,200]]).zoom>1);
});
test('Grid is based on the existing 20 unit snap and becomes sparser far away',()=>{
 assert.equal(viewGrid(1),20);assert.equal(viewGrid(50),20);assert.ok(viewGrid(.1)>20);
});
test('Workspace settings validate user-storage data and allow an empty customized toolbar',()=>{
 const v=workspaceNormalize({library:'float',properties:'invalid',swapped:true,language:'en',intro:false,toolbar:['run','unknown','run','scopeOpen'],widths:{library:999,properties:-20}});
 assert.deepEqual(v.toolbar,['run','scopeOpen']);assert.equal(v.library,'float');assert.equal(v.properties,'dock');assert.equal(v.widths.library,480);assert.equal(v.widths.properties,150);assert.equal(v.intro,false);assert.equal(v.swapped,true);assert.equal(v.language,'en');
 assert.deepEqual(workspaceNormalize({toolbar:[]}).toolbar,[]);
});
test('Persistence round-trips and fails safely without storage',()=>{
 const data=new Map(),storage={getItem:key=>data.get(key),setItem:(k,v)=>data.set(k,v)};
 const p={...workspaceDefaults(),library:'auto',swapped:true};assert.ok(workspaceSave(storage,p));assert.deepEqual(workspaceLoad(storage),p);
 assert.deepEqual(workspaceLoad(null),workspaceDefaults());assert.equal(workspaceSave(null,p),false);
});
test('Toolbar can reorder independently, cannot move beyond first/last',()=>{
 const original=['run','stop','pan'];assert.deepEqual(toolbarMove(original,'stop',-1),['stop','run','pan']);assert.deepEqual(toolbarMove(original,'run',-1),original);assert.deepEqual(original,['run','stop','pan']);
});
