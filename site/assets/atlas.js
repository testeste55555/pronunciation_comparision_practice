import {anatomy,projection,raster,palette,glb,lipGuide} from './articulation.js?v=10';
import {end,flowEnd,phaseAt,timeAt,nextTime,visibleParts} from './motion.js?v=10';
const $=id=>document.getElementById(id);
const sounds={
 a:["あ","[a]　母音","口を大きく開ける","下あごを下げ、舌を低い位置に置きます。",[29,-2,0],[27,0,0,88]],
 i:["い","[i]　母音","舌の前の方を高くする","口の開きは小さく、唇は少し横に広がります。",[30,15,0],[29,7,0,75]],
 u:["う","[ɯ]　母音の一例","唇を強く突き出さない","口を小さく開け、舌の奥の方を高くします。唇の丸め方には個人差があります。",[44,13,0],[38,7,0,76]],
 e:["え","[e]　母音","「い」より口を開ける","舌の前の方を「い」より低くします。",[32,9,0],[29,4,0,78]],
 o:["お","[o]　母音","唇を丸める","「う」より口を開け、舌の奥の方を少し下げます。",[50,10,0],[-9,-1,0,58]],
 ta:["た","[t]　無声歯茎破裂音","舌先を当てて離す","上の歯ぐきに舌を当てて息を止め、離して「あ」に移ります。",[10,11.5,0],[12,6,0,52]],
 chi:["ち","[tɕ]　無声歯茎硬口蓋破擦音","舌の前の方を当てて少し離す","上の歯ぐきの少し奥で一度閉じ、細いすきまから息を出して「い」に移ります。",[19,15.8,0],[20,8,0,60]],
 tsu:["つ","[ts]　無声歯茎破擦音","上の歯ぐきで閉じて少し離す","この例では「ち」より前で舌を当てます。細いすきまから息を出して「う」に移ります。",[11.5,12,0],[13,6,0,52]],
 hi:["ひ","[ç]　無声硬口蓋摩擦音","舌を上あごに近づける","舌先を下げたまま、「し」より奥に細いすきまを作り、息を通す例です。",[32,19,0],[32,9,0,65]],
 ma:["ま","[m]　有声両唇鼻音","唇を閉じてから開く","唇を閉じ、軟口蓋を下げて鼻に息を通します。唇を開いて「あ」に移ります。鼻の中は省略しています。",[-11,-1,0],[-9,-1,0,58]],
 shi:['し','[ɕ]　無声歯茎硬口蓋摩擦音','舌の前の方を上げる','舌の前の方と上あごの間に細い通り道を作ります。舌の中央を息が通るところを見てください。',[20.5,15.6,0],[20,7,0,64]],
 fu:['ふ','[ɸ]　無声両唇摩擦音','上下の唇を近づける','上の歯は下唇につけません。両唇の中央に少しだけすきまを残して、息を通します。',[-11,-1,0],[-9,-1,0,58]],
 ra:['ら','[ɾ]　有声歯茎はじき音の一例','舌先を一度だけ当てる','舌先が上の歯ぐき付近に短く触れ、すぐに離れます。前後の母音や話者によって触れる場所は変わります。',[10.5,11.6,0],[13,5,0,52]]
};
const canvas=$('model'),ctx=canvas.getContext('2d');
let sound=Object.hasOwn(sounds,location.hash.slice(1))?location.hash.slice(1):'shi';
let view='whole',phase=.5,zoom=1,yaw,pitch,focus,cut=false,group,meshes=[],ids;
let labelTimer;
let enabled=new Set(),pending=0,timer,drag=null,low=false;
let running=false,elapsed=0,previous=null,tickId=0;
const pairs={'fu-ma':['fu','ma'],'u-o':['u','o'],'chi-tsu':['chi','tsu']};
const words={a:'あめ',i:'いぬ',u:'うみ',e:'えき',o:'おと',ta:'たまご',chi:'ちず',tsu:'つぎ',hi:'ひと',ma:'まど',shi:'した',fu:'ふね',ra:'さら'};
const cues={
 a:'くちを おおきく あけます。',i:'くちを すこし よこに ひきます。',u:'くちを ちいさく あけます。',e:'「い」より くちを あけます。',o:'くちを まるく します。',
 ta:'したを つけて、すぐ はなします。',chi:'したの まえの ほうを つけて、すこし はなします。',tsu:'うえの はの うしろに したを つけて、はなします。',
 hi:'したの まんなかを あげます。',ma:'くちを とじて、ひらきます。',shi:'したの まえを あげて、いきを だします。',fu:'くちを とじないで、いきを だします。',ra:'したの さきを かるく いっかい つけます。'
};
let pair=null,backup=null,blind=false,guides=true,flow=false;
const duration=()=>flow?flowEnd:end;
const marks=()=>guides&&!blind;
const entry=location.hash.slice(1);
const voice=new Audio();
let voiceTimer,session=0;
function silence(){
 session++;clearTimeout(voiceTimer);voice.pause();voice.onended=voice.onerror=null;
 $('hear').setAttribute('aria-pressed','false');$('audioError').textContent='';
}
$('hear').onclick=()=>{
 const wasPlaying=$('hear').getAttribute('aria-pressed')==='true';
 silence();if(wasPlaying||blind)return;
 pause();phase=.5;elapsed=0;setPlayLabel();rebuild();
 const ticket=session;
 let remaining=Number($('times').value);
 const fail=()=>{if(session===ticket){silence();$('audioError').textContent='再生できません'}};
 voice.src='assets/audio/public/'+sound+'.mp3';
 voice.onerror=fail;
 const play=()=>{if(ticket===session)voice.play().catch(fail)};
 voice.onended=()=>{
   if(ticket!==session)return;
   if(--remaining)voiceTimer=setTimeout(play,5000);
   else silence();
 };
 $('hear').setAttribute('aria-pressed','true');play();
};
function pairHome(){
 cut=pair==='chi-tsu';preset('close');
}
function enterPair(key){
 pause();silence();
 backup={sound,view,phase,zoom,yaw,pitch,focus,cut,enabled:new Set(enabled),elapsed,flow,guides};
 pair=key;sound=pairs[key][0];phase=.5;elapsed=0;
 history.replaceState(null,'','#'+key);setPlayLabel();pairHome();
}
function switchSide(n){
 silence();pause();
 sound=pairs[pair][n];
 // Compare homologous consonants, never a following vowel with a closure.
 phase=pair==='chi-tsu'&&phase>=.6?.7:.5;
 elapsed=0;setPlayLabel();rebuild();
}
$('first').onclick=()=>switchSide(0);
$('second').onclick=()=>switchSide(1);
$('leave').onclick=()=>{
 silence();pause();
 ({sound,view,phase,zoom,yaw,pitch,focus,cut,enabled,elapsed,flow,guides}=backup);
 pair=backup=null;blind=false;
 $('motion').value=flow?'flow':'observe';
 history.replaceState(null,'','#'+sound);setPlayLabel();rebuild();$('currentSound').focus();
};
$('blind').onclick=()=>{silence();blind=!blind;sync()};
$('guides').onclick=()=>{guides=!guides;sync()};
$('seal').onclick=()=>seek(.5);
$('narrow').onclick=()=>seek(.7);
$('motion').onchange=()=>{
 silence();pause();flow=$('motion').value==='flow';
 elapsed=0;setPlayLabel();
};
function syncPair(){
 $('duo').hidden=$('blind').hidden=!pair;
 $('solo').hidden=$('compare').hidden=!!pair;
 $('stops').hidden=pair!=='chi-tsu';
 $('blind').setAttribute('aria-pressed',String(blind));
 $('blind').textContent=blind?'かな表示':'形だけ';
 $('settings').hidden=blind;
 $('stops').setAttribute('aria-label',blind?'動きの段階':'ち・つの形');
 $('blind').title=blind?'かなと音声を戻す':'かな・目印・音声を隠す';
 $('listen').hidden=blind;
 $('guides').disabled=blind;
 $('guides').textContent=marks()?'目印あり':'目印なし';
 $('guides').setAttribute('aria-pressed',String(marks()));
 if(pair)pairs[pair].forEach((id,n)=>{
   const b=$(n?'second':'first');
   b.textContent=blind?String(n+1):sounds[id][0];
   b.setAttribute('aria-pressed',String(id===sound));
 });
 const label=$('hear').querySelector('span'),kana=sounds[sound][0];
 const strong=document.createElement('b');strong.textContent=kana;
 const [before,after]=words[sound].split(kana);
 label.replaceChildren(before,strong,after);
 $('hear').setAttribute('aria-label',words[sound]+' の録音を聞く・停止');
 $('cue').textContent='声かけ　'+cues[sound];
}
const order=Object.keys(sounds);
const isVowel=()=>sound.length===1;
const affricate=()=>sound==='chi'||sound==='tsu';
const lips=()=>pair?pair!=='chi-tsu':['fu','ma','o'].includes(sound);
const picker=$('soundPicker');
for(const id of order){
 const b=document.createElement('button');
 b.dataset.sound=id;b.textContent=sounds[id][0];
 b.onclick=()=>{picker.close();if(id!==sound)changeSound(id)};
 $('soundGrid').append(b);
}
function moveSound(step){
 changeSound(order[(order.indexOf(sound)+step+order.length)%order.length]);
}
$('prevSound').onclick=()=>moveSound(-1);
$('nextSound').onclick=()=>moveSound(1);
$('currentSound').onclick=()=>{
 pause();silence();picker.showModal();
 picker.querySelector('[aria-pressed="true"]').focus();
};
$('compare').onclick=()=>{pause();silence();picker.showModal();$('pairs').firstElementChild.focus()};
for(const b of document.querySelectorAll('[data-pair]'))b.onclick=()=>{
 picker.close();enterPair(b.dataset.pair);$('first').focus();
};
$('closePicker').onclick=()=>picker.close();
const parts=Object.keys(palette);
for(const part of parts){
 const b=document.createElement('button'),dot=document.createElement('i');
 dot.style.backgroundColor='#'+palette[part][1];
 b.dataset.part=part;b.append(dot,palette[part][0]);$('parts').append(b);
 b.onclick=()=>{if(enabled.has(part)){if(enabled.size===1)return;enabled.delete(part)}else enabled.add(part);sync()};
}
function sync(){
 syncPair();
 const [kana,ipa,title,desc]=sounds[sound];
 $('kana').textContent=kana;
 $('currentSound').setAttribute('aria-label',kana+'、音を選ぶ');
 $('phase').setAttribute('aria-label',(blind?'':kana)+' の口の動き');
 for(const b of document.querySelectorAll('[data-step]')){
   const step=Number(b.dataset.step);
   b.hidden=step===70&&!affricate();
   if(step===50)b.textContent=isVowel()?'母音':affricate()||sound==='ta'||sound==='ma'?'閉鎖':'子音';
   if(step===100)b.textContent=isVowel()?'戻す':'母音';
 }
 $('ipa').textContent=kana+'　'+ipa;$('point').textContent=title;$('desc').textContent=desc+(sound==='fu'?' 水色は観察用に少し広げた唇のすきまです。':['shi','hi'].includes(sound)?' 断面の水色は舌と上あごのすきまです。':'');
 syncPhase();
 $('picked').textContent='';
 $('view').value=view;
 $('intact').setAttribute('aria-pressed',String(!cut));
 $('section').setAttribute('aria-pressed',String(cut));
 for(const [key,value] of Object.entries({sound,part:enabled})){
   document.querySelectorAll('[data-'+key+']').forEach(b=>b.setAttribute('aria-pressed',String(key==='part'?enabled.has(b.dataset.part):b.dataset[key]===String(value))));
 }
 drawSoon(running);
}
function syncPhase(){
 const kana=blind?'':sounds[sound][0];
 $('seal').setAttribute('aria-pressed',String(phase===.5));
 $('narrow').setAttribute('aria-pressed',String(phase===.7));
 $('phase').value=Math.round(phase*100);
 let label='移行中';
 for(const b of document.querySelectorAll('[data-step]')){
   const active=!b.hidden&&Number(b.dataset.step)===phase*100;
   b.setAttribute('aria-pressed',String(active));
   if(active)label=b.textContent;
 }
 $('phase').setAttribute('aria-valuetext',kana+' '+label);
}
function camera(){
 zoom=1;focus=null;
 [yaw,pitch]=({section:lips()?[-.17,.025]:[-.31,.16],whole:lips()?[-1.29,.04]:[-1.12,.3],front:[-Math.PI/2,0],lower:[-1.05,.75],top:[-1.57,1.32],close:lips()?[-Math.PI/2,0]:[0,0]})[cut&&view==='whole'?'section':view];
 if(view==='close'){
   focus=pair?(lips()?[-9,-1,0,58]:[19,5,0,58]):sounds[sound][5];
   if(cut&&lips()){yaw=0;focus=[-10,-1,0,45]}
   if(!cut&&!lips()){yaw=-.68;pitch=.15;focus=[22,3,0,80]}
 }
 if(view==='lower')focus=[30,-13,0,104];
 if(view==='front')focus=[36,-8,0,116];
 if(view==='whole')focus=lips()?[38,-8,0,118]:[38,0,0,132];
 if(cut&&view==='whole')focus=lips()?[39,-8,0,125]:[40,-8,0,122];
 if(view==='top')focus=[38,-8,0,89];
}
function preset(name){
 view=name;camera();
 enabled=new Set(view==='lower'?['tongue','gum','teeth','floor']:view==='top'?['tongue']:view==='close'?(lips()?['lip']:pair?['tongue','roof','teeth']:['tongue','roof']):parts);
 rebuild();
}
function rebuild(){group=anatomy(sound,phase,cut,running);sync()}
function changeSound(key){
 silence();
 pause();elapsed=0;setPlayLabel();
 sound=key;phase=.5;history.replaceState(null,'','#'+key);preset(view);
}
function setPlayLabel(){
 $('play').querySelector('span').textContent=running?'一時停止':elapsed>=duration()?'もう一度':elapsed>0?'再開':'再生';
 $('play').dataset.running=String(running);
}
function pause(){
 if(!running)return;
 running=false;
 cancelAnimationFrame(tickId);previous=null;
 group=anatomy(sound,phase,cut);
 setPlayLabel();drawSoon();
}
function showTime(){
 const value=phaseAt(elapsed,affricate(),flow);
 if(phase===value)return;
 phase=value;group=anatomy(sound,phase,cut,running);syncPhase();
 drawSoon(running);
}
function tick(now){
 if(!running)return;
 // Do not skip the consonant on a slow display or after a suspended tab.
 if(previous!==null&&now-previous<32){tickId=requestAnimationFrame(tick);return}
 const dt=previous===null?0:Math.max(0,now-previous);
 previous=now;
 const repeat=$('repeat').getAttribute('aria-pressed')==='true';
 elapsed=nextTime(elapsed,dt,Number($('speed').value),repeat,affricate(),flow);
 showTime();
 if(!repeat&&elapsed>=duration()){pause();return}
 tickId=requestAnimationFrame(tick);
}
function start(fromBeginning=false){
 silence();
 if(fromBeginning||elapsed>=duration())elapsed=0;
 cancelAnimationFrame(tickId);
 previous=performance.now();running=true;
 setPlayLabel();showTime();
 tickId=requestAnimationFrame(tick);
}
function seek(value){
 silence();pause();phase=value;elapsed=timeAt(value,affricate(),flow);
 setPlayLabel();rebuild();
}
$('play').onclick=()=>running?pause():start();
$('restart').onclick=()=>start(true);
$('repeat').onclick=()=>{const b=$('repeat');b.setAttribute('aria-pressed',String(b.getAttribute('aria-pressed')!=='true'))};
document.addEventListener('visibilitychange',()=>{if(document.hidden){silence();pause()}});
window.addEventListener('pagehide',()=>{silence();pause()});
document.addEventListener('keydown',e=>{
 if(e.code!=='Space'||e.repeat||e.altKey||e.ctrlKey||e.metaKey||!['BODY','CANVAS'].includes(e.target.tagName))return;
 e.preventDefault();$('play').click();
});
function drawSoon(quick=false){
 clearTimeout(timer);low=quick||running;
 if(quick&&!running)timer=setTimeout(()=>drawSoon(),140);
 if(!pending)pending=requestAnimationFrame(paint);
}
// Section edges belong to the actual cut surfaces. Use the tongue's upper
// edge and palate's lower edge, never the silhouette of the far side.
function gapGuide(cam){
 const boundary=(part,select)=>{
   const {p,cap}=group.find(m=>m.part===part),line=[];
   for(let k=0;k<cap.length;k+=6){
     const j=3*cap[k],other=3*cap[k+1];
     line.push([p[j],select(p[j+1],p[other+1])]);
   }
   return x=>{
     const i=line.findIndex(v=>v[0]>=x);
     if(i<1)return NaN;
     const [x0,y0]=line[i-1],[x1,y1]=line[i];
     return y0+(y1-y0)*(x-x0)/(x1-x0);
   };
 };
 const lower=boundary('tongue',Math.max),upper=boundary('roof',Math.min);
 const path=[];
 for(let i=0;i<=40;i++){
   const x=(sound==='hi'?23:14)+i*.5,a=lower(x),b=upper(x);
   if(b>a)path.push([x,(a+b)/2,(b-a)*.48*Math.sin(i*Math.PI/40)]);
 }
 if(!path.length)return;
 ctx.beginPath();
 for(const side of [1,-1]){
   for(const [x,y,r] of path){
     const [u,v]=cam.point(x,y+r*side,0);
     ctx.lineTo(u,v);
   }
   path.reverse();
 }
 ctx.closePath();ctx.fillStyle='rgba(116,230,255,.94)';ctx.fill();
}
function paint(){
 pending=0;
 const box=canvas.getBoundingClientRect();
 if(!box.width||!box.height)return;
 const ratio=low?Math.min(1.4,820/box.width,640/box.height):Math.min(2,Math.max(1.3,devicePixelRatio),1920/box.width,1600/box.height);
 const w=Math.round(box.width*ratio),h=Math.round(box.height*ratio);
 if(w!==canvas.width||h!==canvas.height){canvas.width=w;canvas.height=h}
 // Use the available width in portrait while keeping space for the zoom controls.
 const portraitScale=cut&&view==='whole'?1:({whole:1.31,front:1.32,lower:1.16,top:1.48})[view]||1;
 const fit=Math.max(1,Math.min(portraitScale,h/(.81*w)));
 const cam=projection(w,h,yaw,pitch,zoom*fit,focus);
 meshes=visibleParts(group,enabled,view);
 const frame=ctx.createImageData(w,h);
 ids=raster(meshes,cam,w,h,frame.data,low);
 if(marks()&&sound==='fu')lipGuide(meshes,cam,ids,w,h,frame.data,phase,cut,yaw,pitch);
 ctx.putImageData(frame,0,0);
 const guide=phase===.5&&['shi','hi'].includes(sound)&&cut&&enabled.has('tongue')&&enabled.has('roof')&&Math.abs(yaw)<.85&&Math.abs(pitch)<.58;
 if(!marks())return;
 if(guide)gapGuide(cam);
 const key='tongue';
 if(!isVowel()&&!lips()&&phase===.5&&enabled.has(key)&&cut&&(view==='whole'||view==='close')&&Math.abs(yaw)<1.8&&Math.abs(pitch)<.58){
   const [x,y]=cam.point(...sounds[sound][4]);
   const r=ratio*(view==='close'?26:15);
   ctx.beginPath();ctx.arc(x,y,r,0,2*Math.PI);
   ctx.strokeStyle='#132537a8';ctx.lineWidth=ratio*4;ctx.stroke();
   ctx.setLineDash([5*ratio,3*ratio]);ctx.lineWidth=ratio*2;ctx.strokeStyle='#ffec92';ctx.stroke();ctx.setLineDash([]);
 }
}
function scale(f){zoom=Math.min(3.4,Math.max(.57,zoom*f));drawSoon(true)}
function rotate(x,y){yaw+=x;pitch=Math.min(1.56,Math.max(-1.56,pitch+y));drawSoon(true)}
canvas.onpointerdown=e=>{
 canvas.setPointerCapture(e.pointerId);
 drag={x:e.clientX,y:e.clientY,id:e.pointerId,moved:0};
};
canvas.onpointermove=e=>{
 if(!drag||drag.id!==e.pointerId)return;
 const dx=drag.x-e.clientX,dy=drag.y-e.clientY;
 drag.moved+=Math.abs(dx)+Math.abs(dy);
 if(!dx&&!dy)return;
 drag.x=e.clientX;drag.y=e.clientY;rotate(dx*.009,dy*.009);
};
canvas.onpointerup=e=>{
 if(drag?.id!==e.pointerId)return;
 if(!blind&&drag.moved<5&&ids){
  const b=canvas.getBoundingClientRect(),x=Math.floor((e.clientX-b.left)/b.width*canvas.width),y=Math.floor((e.clientY-b.top)/b.height*canvas.height);
  const m=meshes[ids[y*canvas.width+x]-1];
  clearTimeout(labelTimer);
  $('picked').textContent=m?m.name.replace(/歯 -?1 \/ \d+$/,'の歯').replace(/肉-?1$/,'肉'):'';
 }
 labelTimer=setTimeout(()=>{$('picked').textContent=''},2200);
 const moved=drag.moved;drag=null;if(moved>=5)drawSoon();
};
canvas.onlostpointercapture=()=>{if(drag){drag=null;drawSoon()}};
canvas.onkeydown=e=>{
 const actions={ArrowUp:()=>rotate(0,.12),ArrowDown:()=>rotate(0,-.12),ArrowLeft:()=>rotate(.12,0),ArrowRight:()=>rotate(-.12,0),'+':()=>scale(1.15),'=':()=>scale(1.15),'-':()=>scale(1/1.15),Home:()=>{camera();drawSoon()}};
 if(Object.hasOwn(actions,e.key)){e.preventDefault();actions[e.key]()}
};
function setSection(value){
 if(cut===value)return;
 cut=value;camera();rebuild();
}
$('intact').onclick=()=>setSection(false);
$('section').onclick=()=>setSection(true);
$('view').onchange=e=>preset(e.target.value);
const panel=$('panel');
$('settings').onclick=()=>{pause();silence();panel.showModal()};
$('dismiss').onclick=()=>panel.close();
for(const dialog of [panel,picker])dialog.addEventListener('click',event=>{
 if(event.target!==dialog)return;
 const b=dialog.getBoundingClientRect();
 if(event.clientX<b.left||event.clientX>b.right||event.clientY<b.top||event.clientY>b.bottom)dialog.close();
});
const fs=$('fullscreen');
fs.hidden=!document.fullscreenEnabled;
fs.onclick=async()=>{
 try{
   if(document.fullscreenElement)await document.exitFullscreen();
   else await document.documentElement.requestFullscreen();
 }catch{fs.hidden=true}
};
document.addEventListener('fullscreenchange',()=>{
 fs.title=document.fullscreenElement?'全画面を終了':'全画面';
 fs.setAttribute('aria-label',fs.title);
});
document.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>{seek(Number(b.dataset.step)/100);panel.close()});
$('phase').oninput=e=>{seek(Number(e.target.value)/100);drawSoon(true)};
$('reset').onclick=()=>{if(pair)return pairHome();camera();drawSoon()};
$('plus').onclick=()=>scale(1.2);$('minus').onclick=()=>scale(1/1.2);
$('all').onclick=()=>{if(view==='lower')return preset('whole');enabled=new Set(parts);sync()};
$('save').onclick=()=>{
 pause();
 const blob=new Blob([glb(visibleParts(group,enabled,view))],{type:'model/gltf-binary'});
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='oral-'+sound+'-'+(cut?'section':'whole')+'-'+Math.round(phase*100)+'.glb';
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
};
preset('whole');
if(Object.hasOwn(pairs,entry))enterPair(entry);
new ResizeObserver(()=>drawSoon()).observe(canvas);
