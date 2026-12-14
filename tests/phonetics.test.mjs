import {searchIndex,rowsByGroup} from '../site/assets/lookup.js';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {order,kana} from '../site/assets/kana.js';
import {places,manners,related,phonetics} from '../site/assets/phonetics.js';
import {cueFor,symbols} from '../site/assets/gesture.js';

test('all 139 illustrations have a consistent index or a vowel description',()=>{
  assert.equal(order.length,139);
  const ids=related();
  assert.equal(ids.length,132);
  for(const id of order){
    const p=phonetics[id],k=kana[id];
    assert.ok(p.ipa&&p.scope,id);
    if(['V','L'].includes(k.type)){
      assert.ok(!p.place&&!p.manner&&p.height&&p.position&&p.lips,id);
      assert.ok(!ids.includes(id));
      continue;
    }
    assert.ok(places[p.place]&&manners[p.manner]&&p.voice,id);
    assert.ok(related(p.place).includes(id)&&related('',p.manner).includes(id));
    assert.ok(related(p.place,p.manner).includes(id));
    assert.equal(k.nasal,p.manner==='鼻音',id);
    assert.equal(k.affricate,p.manner==='破擦音',id);
    for(let i=0;i<=100;i++){
      const cue=cueFor(k,p,i/100);
      assert.ok(cue.label&&cue.site&&cue.gap>=0&&cue.stream>=0&&cue.stream<=1,id);
    }
  }
  assert.deepEqual(related('声門'),['ha','he','ho']);
  assert.deepEqual(related('硬口蓋','摩擦音'),['hi','hya','hyu','hyo']);
  assert.deepEqual(related('両唇','摩擦音'),['fu','fa','fi','fe','fo','fyu']);
  assert.equal(phonetics.n.ipa,'[ŋ]');
  assert.equal(phonetics.q.scope,'きって');
  assert.equal(phonetics.long.ipa,'[iː]');
  assert.equal(phonetics.kya.modifier,'口蓋化');
  assert.equal(phonetics.ka.voice,'無声');
  assert.equal(phonetics.ga.voice,'有声');
});
test('manner diagrams distinguish constriction, release, nasal passage and tap',()=>{
  const cue=(id,t=.5)=>cueFor(kana[id],phonetics[id],t);
  assert.equal(new Set(['ha','hi','fu'].map(id=>cue(id).mode)).size,3);
  assert.equal(cue('ta').gap,0);
  assert.equal(cue('ta').burst,0);
  assert.ok(cue('ta',.63).burst>.9);
  assert.equal(cue('chi').stream,0);
  assert.ok(cue('chi',.7).stream>.9);
  assert.ok(cue('ma').stream>0&&cue('ma').gap===0);
  assert.ok(cue('ya').gap>cue('shi').gap);
  assert.ok(cue('ra',.38).gap>0&&cue('ra').gap===0);
  assert.equal(cue('q',.7).gap,0);
});
test('both Pages layouts start in 3D and retain the old teacher screen',async()=>{
  const read=path=>readFile(new URL('../'+path,import.meta.url),'utf8');
  for(const file of ['index.html','site/index.html']){
    const page=await read(file);
    assert.match(page,/atlas\.html/);
    assert.match(page,/destination.hash=location.hash/);
  }
  assert.match(await read('site/teacher.html'),/openLearnerButton/);
  assert.doesNotMatch(await read('site/atlas.html'),/teacher\.html|compare\//);
});

test('each gesture stop identifies its symbol and matches the selected moment',()=>{
  for(const id of related()){
    const cue=t=>cueFor(kana[id],phonetics[id],t);
    const stops=cue(.5).stops;
    for(const [time] of stops){
      const s=cue(time);
      assert.ok(symbols[s.event][1]&&s.label.includes('＝'),id);
    }
    assert.equal(cue(0).event,'before',id);
    assert.ok(!symbols[cue(1).event][1],id);
    if(kana[id].affricate)assert.deepEqual(stops.map(([t])=>cue(t).event),['seal','friction'],id);
    if(phonetics[id].manner==='破裂音')assert.deepEqual(stops.map(([t])=>cue(t).event),['seal','burst'],id);
  }
  for(const [id,event] of Object.entries({hi:'friction',ha:'friction',fu:'friction',ra:'tap',ma:'nose',ya:'smooth'})){
    assert.equal(cueFor(kana[id],phonetics[id],.5).event,event);
  }
  assert.equal(cueFor(kana.za,phonetics.za,.5,'za-fricative').event,'friction');
  assert.equal(cueFor(kana.ra,phonetics.ra,.35,'trill').event,'trill');
});

test('typed lookup covers kana, exact phonetic classes, compound terms and IPA',()=>{
  assert.deepEqual(rowsByGroup.flat(2),order);
  assert.ok(rowsByGroup.flat().every(ids=>ids.length>0&&ids.length<=5));
  for(const id of order){
    const p=phonetics[id];
    assert.deepEqual(searchIndex(kana[id].label),[id]);
    assert.ok(searchIndex(p.ipa).includes(id));
    if(p.place)assert.deepEqual(searchIndex(p.place+p.manner),related(p.place,p.manner));
  }
  for(const name of Object.keys(places))assert.deepEqual(searchIndex(name),related(name));
  for(const name of Object.keys(manners))assert.deepEqual(searchIndex(name),related('',name));
  for(const term of ['硬口蓋 摩擦音','摩擦　硬口蓋','こうこうがい まさつおん','[ç]']){
    assert.deepEqual(searchIndex(term),['hi','hya','hyu','hyo']);
  }
  assert.deepEqual(searchIndex('ﾌ'),['fu']);
  assert.deepEqual(searchIndex('ハ行'),['ha','hi','fu','he','ho']);
  assert.deepEqual(searchIndex('無声 両唇 破裂音'),['pa','pi','pu','pe','po','pya','pyu','pyo']);
  assert.deepEqual(searchIndex('歯茎 摩擦音'),['sa','su','se','so']);
  assert.deepEqual(searchIndex('声門 鼻音'),[]);
  assert.deepEqual(searchIndex('<b>'),[]);
});
