// Classification of the gesture shown, not a dictionary of allophones.
// See sources/PHONETICS.md for variant and context decisions.
import {kana,order} from './kana.js?v=12';

export const places={
  '両唇':'上唇と下唇を使う。',
  '歯茎':'上の前歯のすぐ後ろに、舌先や舌端を近づける。',
  '歯茎硬口蓋':'歯茎の奥から硬口蓋の前部にかけて、舌の前部を上げる。',
  '硬口蓋':'上あごの硬い部分に舌の前部を近づける。',
  '軟口蓋':'上あごの奥の柔らかい部分に舌の後部を近づける。',
  '声門':'声帯の間で息の通り道を狭める。模型には後続母音の口形を示す。'
};
export const manners={
  '破裂音':'口の中で息をいったん止め、開放する。閉鎖音とも呼ぶ。',
  '摩擦音':'狭いすきまを息が通り、摩擦の音が出る。',
  '破擦音':'一度閉じ、すぐに狭いすきまを作って摩擦を起こす。',
  '鼻音':'口の中を閉じ、軟口蓋を下げて鼻へ息を通す。',
  'はじき音':'舌先が歯茎のあたりに一度だけ短く触れる。弾き音とも書く。',
  '接近音':'摩擦の音が出ない程度に狭める。ここでは半母音の例。'
};
const classes={
  p:['p','両唇','破裂音',false], b:['b','両唇','破裂音',true],
  m:['m','両唇','鼻音',true], f:['ɸ','両唇','摩擦音',false],
  t:['t','歯茎','破裂音',false], d:['d','歯茎','破裂音',true],
  ts:['t͡s','歯茎','破擦音',false], z:['d͡z','歯茎','破擦音',true],
  s:['s','歯茎','摩擦音',false], n:['n','歯茎','鼻音',true],
  r:['ɾ','歯茎','はじき音',true],
  sh:['ɕ','歯茎硬口蓋','摩擦音',false],
  ch:['t͡ɕ','歯茎硬口蓋','破擦音',false], j:['d͡ʑ','歯茎硬口蓋','破擦音',true],
  ny:['ɲ','硬口蓋','鼻音',true], hy:['ç','硬口蓋','摩擦音',false],
  y:['j','硬口蓋','接近音',true],
  k:['k','軟口蓋','破裂音',false], g:['ɡ','軟口蓋','破裂音',true],
  kw:['kʷ','軟口蓋','破裂音',false], gw:['ɡʷ','軟口蓋','破裂音',true],
  w:['ɰᵝ','軟口蓋','接近音',true], h:['h','声門','摩擦音',false],
  N:['ŋ','軟口蓋','鼻音',true], Q:['tː','歯茎','破裂音',false]
};
const vowels={
  a:['a','中央','低い','丸めない'],
  i:['i','前寄り','高い','横に引く'],
  u:['ɯ','後ろ寄り','高い','丸めが弱い'],
  e:['e','前寄り','中くらい','丸めない'],
  o:['o','後ろ寄り','中くらい','丸める']
};
const context={
 N:'てんき',Q:'きって',L:'ビーだま',B:'ブの例'
};
function describe({id,type,pal,v}){
  if(type==='V'||type==='L'){
    const [symbol,position,height,lips]=vowels[v];
    return {ipa:'['+symbol+(type==='L'?'ː':'')+']',position,height,lips,
      scope:context[type]||(id==='wo'?'助詞':'母音')};
  }
  const [symbol,place,manner,voiced]=classes[type==='B'?'b':type];
  const modifier=pal?'口蓋化':type==='kw'||type==='gw'?'唇音化':'';
  return {ipa:'['+symbol+(pal?'ʲ':'')+']',place,manner,voice:voiced?'有声':'無声',
    scope:context[type]||'子音',modifier};
}
export const phonetics=Object.fromEntries(order.map(id=>[id,describe(kana[id])]));
export function related(place='',manner=''){
  return order.filter(id=>{
    const p=phonetics[id];
    return p.place&&(!place||p.place===place)&&(!manner||p.manner===manner);
  });
}
