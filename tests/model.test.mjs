import './comparison.test.mjs';
import './phonetics.test.mjs';
import './atlas-browser.test.mjs';
import './articulation.test.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { sounds } from '../site/assets/data.js';
import { timelineMs, tonguePathFromPose, validatePose } from '../site/assets/anatomy.js';

test('all target and comparison poses contain valid control points', () => {
  Object.values(sounds).forEach((sound) => {
    assert.deepEqual(validatePose(sound.japanese.pose), [], `${sound.id}: japanese pose`);
    Object.entries(sound.candidates).forEach(([profileId, candidate]) => {
      assert.deepEqual(validatePose(candidate.pose), [], `${sound.id}: ${profileId}`);
    });
  });
});

test('playback rate scales every shared timeline duration inversely', () => {
  assert.equal(timelineMs(1000, 1), 1000);
  assert.equal(timelineMs(1000, 0.5), 2000);
  assert.equal(timelineMs(1000, 0.25), 4000);
});

test('tongue path is a closed SVG path', () => {
  const path = tonguePathFromPose(sounds.shi.japanese.pose);
  assert.match(path, /^M /);
  assert.match(path, / Z$/);
  assert.ok(path.length > 80);
});

import {flowEnd,phaseAt,timeAt,nextTime,end,cycle,visibleParts} from '../site/assets/motion.js';
import {anatomy} from '../site/assets/articulation.js';

test('teaching timeline includes a visible consonant, seek, speed, replay and loop',()=>{
  assert.equal(phaseAt(0),0);
  assert.equal(phaseAt(end/2),.5);
  assert.equal(phaseAt(end),1);
  assert.equal(phaseAt(cycle-1),1);
  for(let i=0;i<=100;i++)assert.ok(Math.abs(phaseAt(timeAt(i/100))-i/100)<1e-8);
  for(const speed of [.5,1,1.5]){
    assert.equal(nextTime(0,100,speed,false),100*speed);
    assert.equal(nextTime(end-5,100,speed,false),end);
    assert.equal(nextTime(cycle-5,100,speed,true),100*speed-5);
  }
});
test('whole and lower views keep both sides and the uncut tongue',()=>{
  for(const id of ["a","i","u","e","o","ta","chi","tsu","hi","ma","shi","fu","ra"])for(const t of [0,.5,1]){
    const group=anatomy(id,t,false), enabled=new Set(group.map(m=>m.part));
    const all=visibleParts(group,enabled,'whole');
    assert.equal(all.filter(m=>m.part==='teeth').length,28);
    const lower=visibleParts(group,new Set(['floor','teeth','gum','tongue']),'lower');
    assert.equal(lower.filter(m=>m.part==='teeth').length,14);
    assert.ok(!lower.some(m=>m.name.startsWith('上')));
    const tongue=lower.find(m=>m.part==='tongue');
    assert.equal(tongue.cap.length,0);
    const z=tongue.p.filter((v,i)=>i%3===2);
    assert.ok(Math.min(...z)<-10&&Math.max(...z)>10);
  }
});

test('slow frames preserve contact without slowing each step; preview retains every part',()=>{
  assert.equal(nextTime(0,310,1,false),310);
  assert.equal(phaseAt(nextTime(1000,1400,1,false)),.5);
  for(const cut of [true,false])for(const sound of ["a","i","u","e","o","ta","chi","tsu","hi","ma","shi","fu","ra"]){
    const preview=anatomy(sound,.5,cut,true),full=anatomy(sound,.5,cut);
    assert.deepEqual(preview.map(m=>m.name),full.map(m=>m.name));
    for(const [i,m] of preview.entries()){
      assert.ok(m.p.length<full[i].p.length&&m.p.every(Number.isFinite));
      assert.ok(m.idx.every(h=>h<m.p.length/3));
      assert.ok(m.cap.every(h=>h<m.p.length/3));
    }
  }
});

test('affricates pause for a separate friction stage, including on slow displays',()=>{
  for(let i=0;i<=100;i++)assert.ok(Math.abs(phaseAt(timeAt(i/100,true),true)-i/100)<1e-8);
  assert.equal(phaseAt(2500,true),.7);
  assert.equal(phaseAt(nextTime(2200,1200,1,false,true),true),.7);
  assert.equal(phaseAt(end,true),1);
});

test('continuous demonstration crosses each landmark once without a hold',()=>{
 for(const affricate of [true,false]){
   for(let i=0;i<=100;i++)assert.ok(Math.abs(phaseAt(timeAt(i/100,affricate,true),affricate,true)-i/100)<1e-8);
   let ms=0;
   for(const value of affricate?[.5,.7,1]:[.5,1]){
     ms=nextTime(ms,5000,1,false,affricate,true);
     assert.equal(phaseAt(ms,affricate,true),value);
     if(value<1)assert.ok(phaseAt(nextTime(ms,16,1,false,affricate,true),affricate,true)>value);
   }
   assert.equal(ms,flowEnd);
   assert.equal(nextTime(ms-5,10,1,true,affricate,true),5);
 }
});
