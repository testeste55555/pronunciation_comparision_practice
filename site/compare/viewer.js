import {cueFor,drawSymbol,symbols} from '../assets/gesture.js?v=16';
import {profiles,references,levels,resolve,steps} from './cases.js?v=1';
import {kana} from '../assets/kana.js?v=12';
import {phonetics} from '../assets/phonetics.js?v=14';
import {anatomy,projection,raster,lipGuide} from '../assets/articulation.js?v=15';

const $=id=>document.getElementById(id);
const pressed=(b,v)=>b.setAttribute('aria-pressed',String(v));
function option(parent,text,action){
 const b=document.createElement('button');
 b.textContent=text;b.onclick=action;$(parent).append(b);return b;
}
const examples={
 'si':['[s]','歯茎摩擦音'],labiodental:['[f]','唇歯摩擦音'],
 'za-fricative':['[z]','歯茎摩擦音'],trill:['[r]','歯茎ふるえ音']
};
function info(id,variant){
 if(variant)return examples[variant];
 const p=phonetics[id];
 return [p.ipa,p.place?p.place+p.manner:p.position+'・'+p.height];
}
let profile,item,stops,view,yaw,pitch,zoom,phase,elapsed=0,playing=false,previous=0,frame=0;
let marks=true,simple=false,drag=null,dirty=false;
const voice=new Audio();
const canvases=[$('left'),$('right')];
const settings=new Map();
const limit=(n,a,b)=>Math.max(a,Math.min(b,n));
const fromStart=()=>seek(0);
function silence(){
 voice.pause();pressed($('hear'),false);pressed($('otherWord'),false);
}
voice.onended=silence;
voice.onerror=()=>{silence();$('hear').title='音声を再生できません'};
function listen(button,id){
 if(button.getAttribute('aria-pressed')==='true'){silence();return}
 pause();silence();voice.src='../assets/audio/public/'+id+'.mp3';
 pressed(button,true);
 voice.play().catch(()=>{if(voice.paused)silence()});
};
$('hear').onclick=()=>listen($('hear'),item.target);
$('otherWord').onclick=()=>{if(item.level==='perception')listen($('otherWord'),item.other)};
function labels(){
 const vowel=item.level==='perception';
 const [leftIPA,leftFeature]=info(item.other,item.variant);
 const [rightIPA,rightFeature]=info(item.target);
 $('altIpa').textContent=leftIPA;$('jpIpa').textContent=rightIPA;
 $('altIpa').hidden=$('jpIpa').hidden=simple;
 $('leftTag').textContent=vowel?'比較する母音':'比較候補';
 $('altText').textContent=vowel?kana[item.other].label:item.heard;
 $('target').textContent=kana[item.target].label;
 $('leftNote').textContent=item.left;$('rightNote').textContent=item.right;
 $('leftNote').hidden=$('rightNote').hidden=simple;
 $('warning').textContent=vowel?'発話の傾向は未確認です。模型は未監修です。':'口の動きは推定です。個人差があります。未監修。';
 $('basis').textContent=levels[item.level][0]+' ↗';
 $('tip').textContent=simple?item.say:item.cue;
 $('simple').textContent=simple?'教師用に戻す':'やさしい日本語';
 pressed($('simple'),simple);
 $('hear').querySelector('span').textContent=kana[item.target].word;
 $('otherWord').hidden=!vowel;
 $('otherWord').querySelector('span').textContent=vowel?kana[item.other].word:'';
 $('hear').title='日本語の単語録音を聞く・止める';
 $('context').textContent=levels[item.level].join('　');
 $('note').textContent=item.note;
 $('region').textContent=profile.region;
 $('explain').textContent=leftIPA+' '+leftFeature+' → '+rightIPA+' '+rightFeature+'。'+item.cue;
 $('eventKey').replaceChildren();
 const events=new Set();
 for(const [id,variant] of [[item.other,item.variant],[item.target,'']]){
   if(item.level==='perception')break;
   const cue=t=>cueFor(kana[id],phonetics[id],t,variant);
   for(const [t] of cue(.5).stops)events.add(cue(t).event);
 }
 $('eventKey').hidden=$('eventKey').previousElementSibling.hidden=$('eventKey').nextElementSibling.hidden=!events.size;
 for(const event of events){
   const [name,mark,desc]=symbols[event],p=document.createElement('p');
   const icon=document.createElement('canvas');
   icon.width=144;icon.height=78;icon.setAttribute('aria-hidden','true');drawSymbol(icon,event);
   p.append(icon,mark+' ＝ '+name+'。'+desc);$('eventKey').append(p);
 }
 $('sources').replaceChildren();
 for(const ref of [...item.refs,'JP']){
   const [text,url]=references[ref],li=document.createElement('li'),a=document.createElement('a');
   a.textContent=text;a.href=url;a.target='_blank';a.rel='noopener noreferrer';
   li.append(a);$('sources').append(li);
 }
}
function choose(lang,entry){
 pause();silence();drag=null;
 profile=lang;item=entry;phase=item.variant==='trill'?.35:.5;elapsed=0;stops=steps(item);
 settings.set(profile.id,item);
 for(const b of $('languages').children)pressed(b,b.dataset.id===lang.id);
 $('targets').replaceChildren();
 for(const row of lang.items){
   const b=option('targets',kana[row.target].label,()=>choose(lang,row));
   if(lang.items.filter(c=>c.target===row.target).length>1){
     const sub=document.createElement('small');sub.textContent='／'+kana[row.other].label;b.append(sub);
   }
   pressed(b,row===item);b.dataset.key=row.key;
 }
 $('stages').replaceChildren();
 for(const [t,label] of stops){
   const b=option('stages',label,()=>seek(t));b.dataset.phase=t;
 }
 labels();setView(item.focus==='lips'?'front':'section');update();
 const hash='#'+profile.id+'/'+item.key;
 if(hash!==location.hash)history.replaceState(null,'',hash);
}
function setView(next){
 view=next;zoom=1;drag=null;
 [yaw,pitch]=view==='front'?[-Math.PI/2,0]:view==='whole'?[-1.08,.18]:[0,0];
 for(const b of document.querySelectorAll('[data-view]'))pressed(b,b.dataset.view===next);
 invalidate();
}
function focus(){
 if(view!=='section')return view==='front'&&['lips','dental'].includes(item.focus)?[-9,0,0,64]:[37,-7,0,130];
 return {tongue:[16,5,0,70],vowel:[23,1,0,99],lips:[-7,0,0,43],dental:[-6,0,0,43]}[item.focus];
}
function point(id,variant){
 if(variant==='labiodental')return [-1.6,1.1,0];
 if(item.focus==='lips'||item.focus==='dental')return [-11,-1,0];
 if(item.focus==='vowel'){
   return {i:[32,15.5,0],e:[32,9,0],o:[45,9,0],u:[45,13,0]}[id];
 }
 if(id==='ra')return [10,11.7,0];
 if(['sh','ch','j'].includes(kana[id].type))return [20,16,0];
 return [11,11.5,0];
}
function draw(canvas,id,variant,quick,w,h,cam){
 const cut=view==='section';
 if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
 const ctx=canvas.getContext('2d');
 let group=anatomy(id,phase,cut,quick,variant);
 if(cut)group=group.filter(m=>['tongue','roof','soft','lip','teeth'].includes(m.part));
 if(view==='front'&&item.focus==='lips')group=group.filter(m=>m.part==='lip');
 const pixels=ctx.createImageData(w,h);
 const ids=raster(group,cam,w,h,pixels.data,quick);
 if(marks&&id==='fu'&&!variant)lipGuide(group,cam,ids,w,h,pixels.data,phase,cut,yaw,pitch);
 ctx.putImageData(pixels,0,0);
 if(!marks||!cut||Math.abs(yaw)>.35||Math.abs(pitch)>.3||Math.abs(phase-.5)>.025&&!(item.variant==='trill'&&[.35,.65].includes(phase)))return;
 const [x,y]=cam.point(...point(id,variant));
 const r=limit(cam.scale*4.5,12,Math.min(w,h)*.115);
 ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);
 ctx.strokeStyle='#08131fe0';ctx.lineWidth=5;ctx.stroke();
 ctx.setLineDash([6,4]);ctx.strokeStyle=canvas===$('left')?'#ffca89':'#76ffed';ctx.lineWidth=2.6;ctx.stroke();
 ctx.setLineDash([]);
}
function showEvent(side,id,variant){
 const holder=$(side+'Event');
 holder.hidden=simple||!marks||item.level==='perception';
 if(holder.hidden)return;
 const state=cueFor(kana[id],phonetics[id],phase,variant);
 if(holder.dataset.event===state.event)return;
 holder.dataset.event=state.event;
 const icon=holder.querySelector('canvas');
 icon.hidden=!symbols[state.event][1];
 if(!icon.hidden)drawSymbol(icon,state.event);
 holder.querySelector('span').textContent=state.name;
}
function paint(){
 showEvent('left',item.other,item.variant);
 showEvent('right',item.target,'');
 dirty=false;
 const boxes=canvases.map(c=>c.getBoundingClientRect());
 const width=Math.min(...boxes.map(b=>b.width)),height=Math.min(...boxes.map(b=>b.height));
 if(!width||!height)return;
 const quick=playing||!!drag;
 const scale=Math.min(quick?1:Math.max(devicePixelRatio,1.3), (quick?520:1330)/width,(quick?460:930)/height);
 const w=Math.round(width*scale),h=Math.round(height*scale);
 const cam=projection(w,h,yaw,pitch,zoom,focus());
 draw(canvases[0],item.other,item.variant,quick,w,h,cam);
 draw(canvases[1],item.target,'',quick,w,h,cam);
}
function invalidate(){if(!dirty){dirty=true;requestAnimationFrame(paint)}}
function update(){
 $('time').value=phase*100;
 for(const b of $('stages').children)pressed(b,Math.abs(phase-Number(b.dataset.phase))<.00001);
 $('time').setAttribute('aria-valuetext',stops.find(s=>Math.abs(s[0]-phase)<.00001)?.[1]||'移行中');
 invalidate();
}
function pause(){
 playing=false;cancelAnimationFrame(frame);pressed($('play'),false);
 $('play').textContent='▶ 再生';invalidate();
}
// Pause on the same articulatory landmarks for both models.
// After a slow frame, display the next landmark instead of skipping a closure.
function timeline(){
 let list=[[0,0]];
 for(const [p] of stops.filter(([v])=>v>0&&v<1)){
   const start=list.at(-1)[0]+2800*(p-list.at(-1)[1]);
   list.push([start,p],[start+(item.variant==='trill'?200:530),p]);
 }
 list.push([list.at(-1)[0]+2800*(1-list.at(-1)[1]),1]);return list;
}
function seek(t){
 pause();silence();phase=t;
 elapsed=t*2800+stops.filter(([p])=>p>0&&p<t).length*(item.variant==='trill'?200:530);
 update();
}
function tick(now){
 if(!playing)return;
 const line=timeline(),duration=line.at(-1)[0];
 const next=line.find(([ms])=>ms>elapsed);
 if(!next){pause();return}
 const advance=Math.max(0,now-previous)*Number($('speed').value);previous=now;
 elapsed=Math.min(next[0],elapsed+advance);
 const [end,b]=next,[start,a]=line[line.indexOf(next)-1];
 const value=a+(b-a)*(elapsed-start)/(end-start);
 if(phase!==value){phase=value;update()}
 if(elapsed>=duration){pause();return}
 frame=requestAnimationFrame(tick);
}
function play(){
 if(playing){pause();return}
 silence();if(phase>=1||elapsed===0)fromStart();
 previous=performance.now();playing=true;pressed($('play'),true);
 $('play').textContent='Ⅱ 停止';frame=requestAnimationFrame(tick);
}
$('time').oninput=e=>seek(Number(e.target.value)/100);
$('play').onclick=play;
$('start').onclick=()=>{fromStart();play()};
$('reset').onclick=()=>setView(view);
$('plus').onclick=()=>{zoom=Math.min(zoom*1.2,2.5);invalidate()};
$('minus').onclick=()=>{zoom=Math.max(zoom/1.2,.6);invalidate()};
$('mark').onclick=()=>{marks=!marks;pressed($('mark'),marks);invalidate()};
$('simple').onclick=()=>{simple=!simple;labels();invalidate()};
$('details').onclick=$('basis').onclick=()=>{pause();silence();$('panel').showModal()};
$('close').onclick=()=>$('panel').close();
for(const b of document.querySelectorAll('[data-view]'))b.onclick=()=>setView(b.dataset.view);
for(const lang of profiles){
 const b=option('languages',lang.label,()=>{
   const same=lang.items.find(x=>x.key===item.key);
   choose(lang,same||settings.get(lang.id)||lang.items[0]);
 });b.dataset.id=lang.id;
}
function turn(dx,dy){
 yaw+=dx;pitch=limit(pitch+dy,-1.2,1.2);invalidate();
}
for(const c of canvases){
 c.onpointerdown=e=>{
   c.setPointerCapture(e.pointerId);drag={id:e.pointerId,x:e.clientX,y:e.clientY};
 };
 c.onpointermove=e=>{
   if(drag?.id!==e.pointerId)return;
   turn((drag.x-e.clientX)*.009,(drag.y-e.clientY)*.009);
   drag.x=e.clientX;drag.y=e.clientY;
 };
 c.onlostpointercapture=()=>{drag=null;invalidate()};
 c.onkeydown=e=>{
   if(e.key===' '){e.preventDefault();play();return}
   const d={ArrowLeft:[-.14,0],ArrowRight:[.14,0],ArrowUp:[0,-.14],ArrowDown:[0,.14]}[e.key];
   if(d){e.preventDefault();turn(...d)}
 };
 new ResizeObserver(invalidate).observe(c);
}
document.addEventListener('visibilitychange',()=>{if(document.hidden){pause();silence()}});
window.addEventListener('pagehide',()=>{pause();silence()});
window.addEventListener('hashchange',()=>choose(...resolve(location.hash)));
choose(...resolve(location.hash));
