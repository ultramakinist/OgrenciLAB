// SPDX-License-Identifier: GPL-3.0-only
import {validate} from './engine.mjs';
export const sheetBookFormat='electrical-lab-sheet-book',sheetBookLimit=32;
export function makeSheetBook(sheets,active=0){
 if(!Array.isArray(sheets)||sheets.length<1||sheets.length>sheetBookLimit||!Number.isInteger(active)||active<0||active>=sheets.length)throw Error('Invalid sheet book');
 return {format:sheetBookFormat,version:1,active,sheets:sheets.map(p=>validate(p))};
}
export function readSheetBook(raw){
 if(raw?.format===sheetBookFormat&&raw.version===1)return makeSheetBook(raw.sheets,raw.active);
 if(raw?.format===sheetBookFormat)throw Error('Unsupported sheet book version');
 return makeSheetBook([validate(raw)],0);
}
