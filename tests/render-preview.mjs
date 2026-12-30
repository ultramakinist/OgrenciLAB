import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
// DOM shim tests top-level rendering and state changes, not real browser rendering.
class Elem {
 constructor(id){this.id=id;this.dataset={};this.style={};this.value='';this.hidden=false;this.classList={add(){},remove(){},toggle(){},contains(){return false}};this.handlers={};this.tagName='DIV';}
 set innerHTML(v){this.html=v;for(const m of v.matchAll(/id="([^"]+)"/g))get(m[1])}
 get innerHTML(){return this.html||''}
 set textContent(v){this.text=String(v)}get textContent(){return this.text||''}
 setAttribute(){}addEventListener(k,f){this.handlers[k]=f}click(){}closest(){return null}contains(){return true}
}
const elems=new Map();function get(id){if(!elems.has(id))elems.set(id,new Elem(id));return elems.get(id)}
const doc={getElementById:get,documentElement:{setAttribute(k,v){this[k]=v}},querySelectorAll:()=>[],activeElement:{tagName:'BODY'},createElement:()=>new Elem()};
const context=vm.createContext({document:doc,window:{addEventListener(){}},console,TextDecoder,Uint8Array,URL,Blob,setTimeout,clearTimeout,setInterval:()=>0});
const html=fs.readFileSync(path.resolve(import.meta.dirname,'../dist/OgrenciLab_V0.10.html'),'utf8');
const script=html.match(/<script>([\s\S]*?)<\/script>/)[1];vm.runInContext(script,context);
const previewDir=process.argv[2]||path.resolve(import.meta.dirname,'../docs/previews');fs.mkdirSync(previewDir,{recursive:true});
function output(name){fs.writeFileSync(path.join(previewDir,name+'.svg'),'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 560" width="1200" height="672"><style>.port{fill:white;stroke:#7593a9;stroke-width:1.1;opacity:.5}.flow{stroke:#ffd151;stroke-width:3.2;stroke-dasharray:.1 13}</style>'+get('paper').innerHTML+'</svg>')}
output('iec');get('ansiPick').onclick();output('ansi');vm.runInContext("act('sensorDemo')",context);output('sensors-ansi');get('iecPick').onclick();output('sensors-iec');
