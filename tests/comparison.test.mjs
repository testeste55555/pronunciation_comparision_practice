import {order,kana} from '../site/assets/kana.js';
// Exercise the comparison atlas in the Chrome installation on the GitHub-hosted
// Linux runner. Serve only the viewer's own files on an ephemeral loopback port.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile,access} from 'node:fs/promises';
import {createServer} from 'node:http';
import {execFile} from 'node:child_process';


import {profiles,levels,references,steps,resolve} from '../site/compare/cases.js';
import {anatomy} from '../site/assets/articulation.js';

test('comparison evidence, recordings, indexed links and mesh alignment',async()=>{
  assert.equal(new Set(profiles.map(p=>p.id)).size,profiles.length);
  assert.equal(resolve('#vi/../../')[1],profiles[0].items[0]);
  assert.match(await readFile(new URL('../compare/index.html',import.meta.url),'utf8'),/destination.hash=location.hash/);
  for(const p of profiles){
    assert.equal(new Set(p.items.map(i=>i.key)).size,p.items.length);
    for(const i of p.items){
      assert.deepEqual(resolve('#'+p.id+'/'+i.key),[p,i]);
      assert.ok(levels[i.level]&&i.note&&i.left&&i.right&&i.cue&&i.say&&i.refs.length);
      assert.ok(kana[i.target].recorded&&kana[i.other]);
      if(i.level==='perception')assert.ok(kana[i.other].recorded);
      for(const r of i.refs)assert.equal(new URL(references[r][1]).protocol,'https:');
      const poses=steps(i).map(s=>s[0]);
      assert.ok(poses.every((v,j)=>v>=0&&v<=1&&(!j||v>poses[j-1])));
      for(const cut of [true,false]){
        for(const time of poses){
          const a=anatomy(i.other,time,cut,true,i.variant);
          const b=anatomy(i.target,time,cut,true);
          for(const [n,m] of a.entries()){
            assert.ok(m.p.every(Number.isFinite)&&m.norm.every(Number.isFinite));
            assert.ok(m.idx.every(v=>v>=0&&v<m.p.length/3));
            if(m.name.startsWith('上歯')||m.part==='roof')assert.deepEqual(m.p,b[n].p);
          }
          if(time===(i.variant==='trill'?.35:.5)){
            const part=['dental','lips'].includes(i.focus)?'lip':'tongue';
            assert.ok(a.some((m,n)=>m.part===part&&m.p.some((v,k)=>Math.abs(v-b[n].p[k])>.01)),p.id+'/'+i.key);
          }
        }
      }
    }
  }
});

function inspect(){
  const get=id=>document.getElementById(id);
  const check=(ok,text)=>{if(!ok)throw Error(text)};
  const report=value=>fetch('/result',{method:'POST',body:value});
  window.addEventListener('load',async()=>{
    try{
      const draw=()=>window.paintComparison();
      const state=()=>window.state();
      const click=id=>get(id).click();
      const pauseFrame=()=>new Promise(r=>requestAnimationFrame(r));
      const pixels=c=>c.getContext('2d').getImageData(0,0,c.width,c.height).data;
      check(get('target').textContent==='しゃ','initial');
      const left=get('left'),right=get('right');
      for(const lang of get('languages').children){
        lang.click();
        const keys=[...get('targets').children].map(b=>b.dataset.key);
        for(const key of keys){
          get('targets').querySelector('[data-key="'+key+'"]').click();
          check(location.hash==='#'+lang.dataset.id+'/'+key,'link '+key);
          draw();
          const perception=get('basis').textContent.startsWith('聞き取り');
          check(get('leftEvent').hidden===perception&&get('rightEvent').hidden===perception,'vowel cues '+key);
          if(key==='tsu-su'){
            check(get('leftEvent').dataset.event==='friction'&&get('rightEvent').dataset.event==='seal','contrast');
            get('stages').children[2].click();draw();
            check(get('rightEvent').dataset.event==='friction','release');
            get('stages').children[1].click();draw();
          }
          const a=pixels(left),b=pixels(right);
          check(a.length===b.length&&a.some((v,i)=>v!==b[i])&&a.some(v=>v)&&b.some(v=>v),'render '+key);
          check(Math.abs(left.clientHeight-right.clientHeight)<2&&left.clientWidth>120&&left.clientHeight>80,'alignment '+key);
          check(document.documentElement.scrollWidth<=innerWidth+1,'width '+key);
          check(!document.body.innerText.includes('undefined'),'text '+key);
          click('details');
          check(get('panel').open&&get('sources').children.length>=2,'sources');
          click('close');
          for(const stage of get('stages').children){
            stage.click();check(state().phase===Number(stage.dataset.phase),'stage');
          }
          check(get('otherWord').hidden!==get('basis').textContent.startsWith('聞き取り'),'audio pair');
        }
      }
      for(const view of document.querySelectorAll('[data-view]')){
        view.click();draw();check(state().view===view.dataset.view,'view');
      }
      click('plus');check(state().zoom>1,'zoom');
      right.dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowRight'}));
      const angle=state().yaw;
      click('reset');check(state().zoom===1&&state().yaw!==angle,'reset');
      click('simple');draw();check(get('leftEvent').hidden&&get('leftNote').hidden&&get('jpIpa').hidden,'simple');
      click('simple');click('mark');check(get('mark').getAttribute('aria-pressed')==='false','marks');
      click('start');await pauseFrame();await pauseFrame();
      check(state().playing&&state().phase>0,'play');
      click('play');check(!state().playing,'pause');
      get('time').value=30;get('time').dispatchEvent(new Event('input'));
      check(state().phase===.3,'scrub');
      await report('passed');
    }catch(e){await report(e.message)}
  });
}
test('comparison atlas works at projector and mobile widths', {timeout:420000},async t=>{
  if(process.env.GITHUB_ACTIONS!=='true'||process.platform!=='linux')return t.skip('GitHub Linux only');
  const chrome='/usr/bin/google-chrome';
  try{await access(chrome)}catch{return t.skip('Chrome unavailable')}
  const files=new Map();
  for(const path of ['compare/index.html','compare/style.css','compare/viewer.js','compare/cases.js','assets/articulation.js','assets/kana.js','assets/phonetics.js','assets/gesture.js']){
    let body=await readFile(new URL('../site/'+path,import.meta.url),'utf8');
    if(path==='compare/viewer.js')body+='\nwindow.paintComparison=paint;window.state=()=>({phase,playing,yaw,pitch,zoom,view});';
    if(path==='compare/index.html')body=body.replace('</body>','<script>('+inspect.toString()+')()</script></body>');
    files.set('/'+path,[path.endsWith('.html')?'text/html':path.endsWith('.css')?'text/css':'text/javascript',body]);
  }
  for(const id of order){
    if(!kana[id].recorded)continue;
    const voice='assets/audio/public/'+id+'.mp3';
    files.set('/'+voice,['audio/mpeg',await readFile(new URL('../site/'+voice,import.meta.url))]);
  }
  let finish;
  const server=createServer((req,res)=>{
    if(req.method==='POST'&&req.url==='/result'){
      let result='';
      req.on('data',data=>{if(result.length<300)result+=String(data).slice(0,300)});
      req.on('end',()=>{res.writeHead(204).end();finish(result)});
      return;
    }
    const file=files.get(req.url.split('?')[0]);
    if(!file){res.writeHead(404).end();return}
    res.writeHead(200,{'Content-Type':file[0]+'; charset=utf-8'}).end(file[1]);
  });
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  try{
    for(const size of ['1280,720','1024,768','390,844'])for(let batch=0;batch<1;batch++){
      const completed=new Promise(resolve=>{finish=resolve});
      const child=execFile(chrome,['--headless','--no-first-run','--disable-background-networking','--disable-gpu','--window-size='+size,'http://127.0.0.1:'+server.address().port+'/compare/index.html?batch='+batch+'#vi/sha'],{timeout:130000},err=>finish(err?.message||'early exit'));
      try{
        const result=await completed;
        assert.equal(result,'passed',size+' batch '+batch+' '+result);
      }finally{
        const exited=new Promise(resolve=>child.once('close',resolve));
        if(child.exitCode===null&&child.signalCode===null){child.kill();await exited}
      }
    }
  }finally{server.close()}
});
