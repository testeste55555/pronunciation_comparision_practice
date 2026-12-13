// Exercise the real atlas in the Chrome installation on the GitHub-hosted
// Linux runner. Serve only the viewer's five files on an ephemeral loopback port.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile,access} from 'node:fs/promises';
import {createServer} from 'node:http';
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';

function inspect(){
  const get=id=>document.getElementById(id);
  const check=(ok,text)=>{if(!ok)throw Error(text)};
  window.addEventListener('load',()=>{
    try{
      const fit=el=>{
        const r=el.getBoundingClientRect();
        check(r.left>=-1&&r.right<=innerWidth+1&&r.top>=-1&&r.bottom<=innerHeight+1&&r.width>0,el.id+' outside viewport');
      };
      check(!get('panel').open&&get('desc').getClientRects().length===0,'notes visible');
      for(const id of ['play','restart','view','speed','repeat','phase','settings','model','prevSound','currentSound','nextSound','intact','section'])fit(get(id));
      check(get('model').getBoundingClientRect().height>innerHeight*.67,'stage too small');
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
      check(options.map(b=>b.textContent).join('')==='あいうえおたちつひましふら','kana');
      options.forEach(fit);
      options.at(-1).click();
      check(!get('soundPicker').open&&get('kana').textContent==='ら','pick');
      check(get('section').getAttribute('aria-pressed')==='true'&&get('view').value==='front','section preserved');
      get('intact').click();check(get('intact').getAttribute('aria-pressed')==='true','intact again');
      get('nextSound').click();check(get('kana').textContent==='あ','wrap next');
      get('prevSound').click();check(get('kana').textContent==='ら','wrap previous');
      for(const mode of ['section','intact']){
        get(mode).click();
        for(const b of options){
          get('currentSound').click();b.click();
          check(get('kana').textContent===b.textContent&&location.hash==='#'+b.dataset.sound,'switch '+b.textContent);
          check(get(mode).getAttribute('aria-pressed')==='true'&&get('view').value==='front','mode '+b.textContent);
          get('settings').click();
          const steps=[...document.querySelectorAll('[data-step]:not([hidden])')];
          const affricate='ちつ'.includes(b.textContent);
          check(steps.length===(affricate?4:3),'steps');
          if('あいうえお'.includes(b.textContent))check(steps[1].textContent==='母音'&&steps[2].textContent==='戻す','vowel');
          steps[affricate?2:1].click();
          check(get('phase').value===(affricate?'70':'50'),'seek '+b.textContent);
        }
      }
      document.body.setAttribute('data-result','passed');
    }catch(e){document.body.setAttribute('data-result',e.message)}
  });
}
test('atlas controls and stage fit a projector and phone', {timeout:125000},async t=>{
  if(process.env.GITHUB_ACTIONS!=='true'||process.platform!=='linux')return t.skip('GitHub Linux only');
  const chrome='/usr/bin/google-chrome';
  try{await access(chrome)}catch{return t.skip('Chrome unavailable')}
  const files=new Map();
  for(const path of ['atlas.html','assets/atlas.css','assets/atlas.js','assets/motion.js','assets/articulation.js']){
    let body=await readFile(new URL('../site/'+path,import.meta.url),'utf8');
    if(path==='atlas.html')body=body.replace('</body>','<script>('+inspect.toString()+')()</script></body>');
    files.set('/'+path,[path.endsWith('.html')?'text/html':path.endsWith('.css')?'text/css':'text/javascript',body]);
  }
  const server=createServer((req,res)=>{
    const file=files.get(req.url.split('?')[0]);
    if(!file){res.writeHead(404).end();return}
    res.writeHead(200,{'Content-Type':file[0]+'; charset=utf-8'}).end(file[1]);
  });
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  try{
    for(const size of ['1280,720','390,844']){
      const {stdout}=await promisify(execFile)(chrome,['--headless','--no-first-run','--disable-background-networking','--disable-gpu','--window-size='+size,'--virtual-time-budget=1800','--dump-dom','http://127.0.0.1:'+server.address().port+'/atlas.html#fu'],{timeout:56000});
      assert.equal(stdout.match(/data-result="([^"]+)"/)?.[1],'passed',size);
    }
  }finally{server.close()}
});
