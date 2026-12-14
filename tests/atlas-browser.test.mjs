import {order,kana} from '../site/assets/kana.js';
// Exercise the real atlas in the Chrome installation on the GitHub-hosted
// Linux runner. Serve only the viewer's own files on an ephemeral loopback port.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile,access} from 'node:fs/promises';
import {createServer} from 'node:http';
import {execFile} from 'node:child_process';


function inspect(){
  const get=id=>document.getElementById(id);
  const check=(ok,text)=>{if(!ok)throw Error(text)};
  const report=value=>fetch('/result',{method:'POST',body:value});
  window.addEventListener('load',async()=>{
    try{
      const fit=el=>{
        const r=el.getBoundingClientRect();
        check(r.left>=-1&&r.right<=innerWidth+1&&r.top>=-1&&r.bottom<=innerHeight+1&&r.width>0,el.id+' outside viewport');
      };
      check(!get('panel').open&&get('desc').getClientRects().length===0,'notes visible');
      for(const id of ['play','restart','view','speed','repeat','phase','settings','model','prevSound','currentSound','nextSound','intact','section'])fit(get(id));
      check(get('model').getBoundingClientRect().height>innerHeight*.67,'stage too small');
      for(const id of ['openIndex','terms','byPlace','byManner','effect'])fit(get(id));
      check(get('byPlace').textContent.includes('両唇')&&get('byManner').textContent.includes('摩擦音'),'fu classification');
      check(get('view').value==='whole','initial camera');
      check(document.querySelector('[data-sound="fu"]').getAttribute('aria-pressed')==='true','sound');
      get('settings').click();check(get('panel').open,'dialog');fit(get('dismiss'));
      get('dismiss').click();
      get('view').value='front';get('view').dispatchEvent(new Event('change'));
      get('play').click();check(get('play').dataset.running==='true','play');
      get('section').click();
      check(get('section').getAttribute('aria-pressed')==='true'&&get('play').dataset.running==='true','cut in motion');
      get('play').click();check(get('play').dataset.running==='false','pause');
      get('settings').click();document.querySelector('[data-step="50"]').click();
      check(!get('panel').open&&get('phase').value==='50','seek');
      get('currentSound').click();
      check(get('soundPicker').open,'picker');
      const options=[...document.querySelectorAll('[data-sound]')];
      check(options.length===139,'coverage');
      const group=i=>document.querySelector('button[data-group="'+i+'"]').click();
      const sound=id=>{
        const b=document.querySelector('[data-sound="'+id+'"]');
        for(let n=0;b.hidden&&n<12&&!get('nextPage').hidden&&!get('nextPage').disabled;n++)get('nextPage').click();
        return b;
      };
      const type=text=>{
        get('findSound').value=text;
        get('findSound').dispatchEvent(new Event('input'));
      };
      fit(get('findSound'));
      for(let i=0;i<5;i++){
        group(i);fit(document.querySelector('button[data-group="'+i+'"]'));
        const all=new Set();
        for(let j=0;j<12;j++){
          const shown=options.filter(b=>!b.hidden);
          check(shown.length>0&&shown.length<=5,'row size '+i);
          for(const b of shown){
            all.add(b.dataset.sound);
            b.scrollIntoView({block:'nearest'});fit(b);
            check(b.scrollWidth<=b.clientWidth+1,'clipped '+b.dataset.sound);
          }
          if(get('nextPage').hidden||get('nextPage').disabled)break;
          get('nextPage').click();
        }
        check(all.size===[46,25,33,3,32][i],'group coverage '+i);
      }
      group(0);sound('ra').click();
      check(!get('soundPicker').open&&get('kana').textContent==='ら','pick');
      check(get('section').getAttribute('aria-pressed')==='true'&&get('view').value==='front','section preserved');
      get('intact').click();check(get('intact').getAttribute('aria-pressed')==='true','intact again');
      get('nextSound').click();check(get('kana').textContent==='り','next');
      get('prevSound').click();check(get('kana').textContent==='ら','wrap previous');
      // Keep each Chrome session below its history navigation burst limit.
      // Each batch covers both views. Every switch still checks the real URL.
      const batch=Number(new URLSearchParams(location.search).get('batch'));
      const chunk=options.slice(batch*36,(batch+1)*36);
      for(const mode of ['section','intact']){
        get(mode).click();
        for(const b of chunk){
          const id=b.dataset.sound;
          get('currentSound').click();group(window.meta[id].group);
          check(!sound(id).hidden,'cannot select '+id);b.click();
          const sample=get(window.meta[id].recorded?'hear':'example');
          const vocal=['V','L'].includes(window.meta[id].type);
          check(get('effect').hidden===vocal&&get('byPlace').disabled===vocal,'vowel '+id);
          check(get('symbol').textContent.length>=3,'IPA '+id);
          check(get('summary').scrollWidth<=get('summary').clientWidth+1,'summary '+id);
          if(!vocal){
            fit(get('effect'));fit(get('cueHelp'));
            check(get('effectLabel').textContent.includes('＝'),'symbol label '+id);
            check(get('effectLabel').scrollWidth<=get('effect').clientWidth,'wide key '+id);
            check(get('cueTools').scrollWidth<=get('cueTools').clientWidth+1,'wide controls '+id);
            if(window.meta[id].affricate||id==='ta'||id==='q'){
              check(get('effect').dataset.event==='seal','closure '+id);
              get('cueNext').click();
              check(get('effect').dataset.event===(window.meta[id].affricate?'friction':'burst'),'release '+id);
              get('cueFirst').click();
              check(get('phase').value==='50','back to closure '+id);
            }
            const data=get('effectCanvas').getContext('2d').getImageData(0,0,336,136).data;
            check(data.some((x,i)=>i%4===3&&x!==0),'missing diagram '+id);
          }
          check(!sample.hidden&&sample.querySelector('b').textContent===b.textContent,'example '+id);
          check(get('hear').hidden!==window.meta[id].recorded,'recording '+id);
          check(get('kana').scrollWidth<=get('kana').clientWidth+1,'clipped header '+id);
          check(get('kana').textContent===b.textContent&&location.hash==='#'+b.dataset.sound,'switch '+b.textContent+' '+location.hash);
          check(get(mode).getAttribute('aria-pressed')==='true'&&get('view').value==='front','mode '+b.textContent);
          get('settings').click();
          const steps=[...document.querySelectorAll('[data-step]:not([hidden])')];
          const affricate=window.meta[id].affricate;
          check(steps.length===(affricate?4:3),'steps');
          if('あいうえお'.includes(b.textContent))check(steps[1].textContent==='母音'&&steps[2].textContent==='戻す','vowel');
          steps[affricate?2:1].click();
          check(get('phase').value===(affricate?'70':'50'),'seek '+b.textContent);
        }
      }
      const click=id=>get(id).click();
      if(batch===0){
        const axis=key=>document.querySelector('[data-axis="'+key+'"]').click();
        const facet=name=>document.querySelector('[data-value="'+name+'"]').click();
        const ids=()=>options.filter(b=>!b.hidden).map(b=>b.dataset.sound).join();
        click('openIndex');type('摩擦音');
        check(options.filter(b=>!b.hidden).length===6&&!get('nextPage').disabled,'limited results');
        click('nextPage');check(!get('prevPage').disabled,'page');
        type('硬口蓋 摩擦音');check(ids()==='hi,hya,hyu,hyo','typed search');
        fit(sound('hi'));check(get('soundPicker').scrollWidth<=get('soundPicker').clientWidth+1,'search width');
        sound('hi').click();click('nextSound');check(get('kana').textContent==='ひゃ','typed subset');
        click('currentSound');check(get('findSound').value==='硬口蓋 摩擦音','restore query');
        click('unfilter');check(get('subset').textContent==='','clear subset');
        type('声門 鼻音');check(!ids()&&get('countFound').textContent.includes('該当なし'),'empty');
        type('ﾋ');
        get('findSound').dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',isComposing:true}));
        check(get('soundPicker').open,'composition');
        get('findSound').dispatchEvent(new KeyboardEvent('keydown',{key:'Enter'}));
        check(!get('soundPicker').open&&get('kana').textContent==='ひ','single result');
        click('compare');type('ふ');sound('fu').click();type('ま');sound('ma').click();
        check(!get('duo').hidden&&get('second').textContent==='ま','typed comparison');click('leave');
        click('openIndex');axis('place');facet('声門');
        check(ids()==='ha,he,ho','glottal group');
        sound('ha').click();check(get('effect').dataset.mode==='glottis','glottis diagram');
        click('nextSound');check(get('kana').textContent==='へ','filtered navigation');
        click('byManner');facet('摩擦音');
        get('otherFacet').value='硬口蓋';get('otherFacet').dispatchEvent(new Event('change'));
        check(ids()==='hi,hya,hyu,hyo','intersect');
        sound('hi').click();check(get('effect').dataset.mode==='摩擦音','oral diagram');
        click('cueHelp');
        check(get('cueKey').open&&get('keyList').firstElementChild.textContent.includes('波線'),'legend');
        click('keyClose');click('effect');
        check(get('effectCanvas').hidden&&!get('cueTools').getClientRects().length,'effect off');click('effect');
        click('terms');check(get('summary').hidden,'terms off');click('terms');
        click('byPlace');facet('両唇');check(!sound('fu').hidden&&sound('hi').hidden,'labials');
        sound('fu').click();check(get('effect').dataset.mode==='lips','lip diagram');
        click('compare');document.querySelector('[data-pair="hi-fu"]').click();click('blind');
        check(get('effect').hidden&&get('summary').hidden,'blind mode leaked');
        click('leave');click('openIndex');group(0);sound('a').click();
        check(get('byPlace').textContent.includes('舌の位置')&&get('subset').textContent==='','reset to kana');
      }
      if(batch<3){await report('passed');return}
      click('currentSound');group(4);sound('fo').click();
      check(get('kana').textContent==='フォ'&&get('example').textContent.includes('フォークリフト'),'loan word');
      click('currentSound');group(4);sound('vyu').click();
      click('nextSound');check(get('kana').textContent==='あ','last wraps');
      click('currentSound');click('scriptMode');group(2);sound('kya').click();
      check(get('kana').textContent==='キャ','katakana');
      click('compare');click('custom');group(2);sound('kya').click();group(0);sound('ka').click();
      check(get('duo').hidden===false&&get('second').textContent==='カ','custom pair');
      fit(get('tail'));click('tail');click('second');
      check(get('phase').value==='100','match final vowel');
      click('seal');click('first');check(get('phase').value==='50','match initial consonant');
      click('second');click('leave');check(get('kana').textContent==='キャ','return to kana');
      click('currentSound');click('scriptMode');group(0);sound('ra').click();
      click('compare');click('custom');group(4);sound('che').click();group(2);sound('cho').click();
      for(const phase of ['tail','narrow','seal']){
        fit(get(phase));click(phase);click('second');
        check(get('phase').value===({tail:'100',narrow:'70',seal:'50'})[phase],'paired '+phase);
        click('first');
      }
      click('leave');
      const snap=()=>JSON.stringify(window.atlasState());
      click('plus');get('model').dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowUp'}));
      for(const key of ['fu-ma','u-o','chi-tsu']){
        const before=snap(),aff=key==='chi-tsu';
        click('compare');const choice=document.querySelector('[data-pair="'+key+'"]');fit(choice);choice.click();
        for(const id of ['first','second','leave','blind','motion','hear','reset'])fit(get(id));
        check(get('view').value==='close'&&get(aff?'section':'intact').getAttribute('aria-pressed')==='true','preset');
        check(get('model').getBoundingClientRect().height>innerHeight*.67,'pair stage');
        if(aff){fit(get('seal'));fit(get('narrow'));click('narrow')}
        for(const rotate of [false,true]){
          if(rotate){click('plus');get('model').dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowLeft'}))}
          const ref=snap();
          for(let i=0;i<5;i++)for(const side of ['second','first']){
            click(side);check(snap()===ref,'drift '+key);
            check(get('phase').value===(aff?'70':'50'),'wrong stage');
            check(get(side).getAttribute('aria-pressed')==='true','wrong side');
            check(get('hear').querySelector('b').textContent===get(side).textContent,'word mismatch');
          }
        }
        click('blind');check(get('listen').hidden&&get('second').textContent==='2'&&!window.atlasState().marks,'blind');
        check(get('settings').hidden&&get('blind').textContent==='かな表示','answer hidden and return labelled');
        const style=getComputedStyle(get('blind'));
        check(style.backgroundColor===getComputedStyle(get('first')).backgroundColor,'blind button contrast');
        click('blind');click('reset');click('play');click('second');
        check(get('play').dataset.running==='false'&&get('phase').value==='50','playing switch');
        click('leave');check(before===snap()&&get('kana').textContent==='ら','restore');
      }
      get('motion').value='flow';get('motion').dispatchEvent(new Event('change'));
      click('play');click('hear');
      check(get('play').dataset.running==='false'&&get('hear').getAttribute('aria-pressed')==='true','word stops motion');
      click('play');check(get('hear').getAttribute('aria-pressed')==='false','stop word');
      click('play');
      if(innerWidth>=1200){
        const ctx=new OfflineAudioContext(1,44100,44100);
        for(const b of options){
          if(!window.meta[b.dataset.sound].recorded)continue;
          const src='assets/audio/public/'+b.dataset.sound+'.mp3';
          const response=await fetch(src);
          const clip=await ctx.decodeAudioData(await response.arrayBuffer());
          check(clip.duration>.10&&clip.duration<6&&clip.getChannelData(0).some(x=>Math.abs(x)>.02),'invalid '+src);
        }
      }
      await report('passed');
    }catch(e){await report(e.message)}
  });
}
test('atlas controls and stage fit a projector and phone', {timeout:420000},async t=>{
  if(process.env.GITHUB_ACTIONS!=='true'||process.platform!=='linux')return t.skip('GitHub Linux only');
  const chrome='/usr/bin/google-chrome';
  try{await access(chrome)}catch{return t.skip('Chrome unavailable')}
  const files=new Map();
  for(const path of ['atlas.html','assets/atlas.css','assets/atlas.js','assets/motion.js','assets/articulation.js','assets/kana.js','assets/gesture.js','assets/phonetics.js','assets/lookup.js']){
    let body=await readFile(new URL('../site/'+path,import.meta.url),'utf8');
    if(path==='assets/atlas.js')body+=`
      window.meta=kana;
      window.atlasState=()=>{
       const {width,height}=canvas.getBoundingClientRect();
       const cam=projection(width,height,yaw,pitch,zoom,focus);
       return {yaw,pitch,zoom,view,phase,focus,cut,enabled:[...enabled],marks:marks(),
         refs:[[.96,1.25,4],[11,11.8,0],[30,19.6,0]].map(v=>cam.point(...v))};
      };`;
    if(path==='atlas.html')body=body.replace('</body>','<script>('+inspect.toString()+')()</script></body>');
    files.set('/'+path,[path.endsWith('.html')?'text/html':path.endsWith('.css')?'text/css':'text/javascript',body]);
  }
  for(const id of order){
    if(!kana[id].recorded)continue;
    const voice='assets/audio/public/'+id+'.mp3';
    files.set('/'+voice,['audio/mpeg',await readFile(new URL('../site/'+voice,import.meta.url))]);
  }
  // Wait for the real decoder. Virtual time can expire between two
  // decodeAudioData promises before Chrome has dispatched the callbacks.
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
    for(const size of ['1280,720','1024,768','390,844'])for(let batch=0;batch<4;batch++){
      const completed=new Promise(resolve=>{finish=resolve});
      const child=execFile(chrome,['--headless','--no-first-run','--disable-background-networking','--disable-gpu','--window-size='+size,'http://127.0.0.1:'+server.address().port+'/atlas.html?batch='+batch+'#fu'],{timeout:130000},err=>finish(err?.message||'early exit'));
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
