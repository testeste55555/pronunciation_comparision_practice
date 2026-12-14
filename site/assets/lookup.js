import {kana,order} from './kana.js?v=12';
import {phonetics} from './phonetics.js?v=14';

// Keep kana rows together, including the three ヤ行 and the final ん.
const sizes=[[5,5,5,5,5,5,5,3,5,3],Array(5).fill(5),Array(11).fill(3),[3],[5,5,5,5,5,5,2]];
export const rowsByGroup=sizes.map((sizes,group)=>{
 const members=order.filter(id=>kana[id].group===group);
 let i=0;
 return sizes.map(n=>{
   const groupRow=members.slice(i,i+n);
   i+=n;
   return groupRow;
 });
});
const fold=s=>s.normalize('NFKC').toLowerCase()
 .replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96))
 .replace(/[͜͡]/g,'').replaceAll('ɡ','g');
const rows=new Map(rowsByGroup.slice(0,2).flat().map(ids=>[kana[ids[0]].label+'行',ids]));
const spellings=new Set(order.map(id=>kana[id].label));
const readings={
 '両唇':'りょうしん','歯茎':'しけい','歯茎硬口蓋':'しけいこうこうがい',
 '硬口蓋':'こうこうがい','軟口蓋':'なんこうがい','声門':'せいもん',
 '摩擦音':'まさつおん','破擦音':'はさつおん','破裂音':'はれつおん',
 '鼻音':'びおん','はじき音':'はじきおん','接近音':'せっきんおん',
 '有声':'ゆうせい','無声':'むせい','母音':'ぼいん','子音':'しいん'
};
const aliases=new Map(Object.entries({
 '弾き音':'はじき音','弾音':'はじき音','閉鎖音':'破裂音','へいさおん':'破裂音',
 '半母音':'接近音','唇':'両唇','くちびる':'両唇','のど':'声門','喉':'声門',
 '歯ぐき':'歯茎','はぐき':'歯茎','促音':'っ','撥音':'ん','長音':'ー'
}));
for(const [term,reading] of Object.entries(readings)){
 aliases.set(term,term);aliases.set(reading,term);
 if(term.endsWith('音')&&term.length>2){
   aliases.set(term.slice(0,-1),term);
   aliases.set(reading.slice(0,-2),term);
 }else if(!term.endsWith('音')){
   aliases.set(term+'音',term);aliases.set(reading+'おん',term);
 }
}
for(const [name] of rows)aliases.set(name,name);
const keys=[...aliases.keys()].sort((a,b)=>b.length-a.length);
function terms(token){
 if(spellings.has(token))return [token];
 if(aliases.has(token))return [aliases.get(token)];
 // Parse long place names before their parts, e.g. 歯茎硬口蓋摩擦音.
 const list=[];
 while(token){
   const key=keys.find(key=>token.startsWith(key));
   if(!key){list.push(token);break}
   list.push(aliases.get(key));token=token.slice(key.length);
 }
 return list;
}
function matches(id,term){
 const k=kana[id],p=phonetics[id];
 if(spellings.has(term))return k.label===term;
 if(rows.has(term))return rows.get(term).includes(id);
 if(term==='子音'||term==='母音')return !!p.place===(term==='子音');
 if(term==='拗音')return k.group===2;
 if(term==='外来音')return k.group===4;
 if(term==='口蓋化')return k.pal;
 const fields=[p.place,p.manner,p.modifier,p.voice,p.height,p.position,p.lips].filter(Boolean);
 if(Object.hasOwn(readings,term))return fields.includes(term);
 const ipa=fold(p.ipa).slice(1,-1);
 if(term===ipa||term==='['+ipa+']'||term==='/'+ipa+'/')return true;
 return fields.some(f=>f.includes(term))||fold(k.word)===term;
}
export function searchIndex(raw){
 const parts=fold(raw).split(/[\s、。,・+＋&＆:：]+/).filter(Boolean).flatMap(terms);
 return parts.length?order.filter(id=>parts.every(t=>matches(id,t))):[];
}
