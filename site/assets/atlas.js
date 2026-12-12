import {anatomy,projection,raster,palette,glb} from './articulation.js';
const $=id=>document.getElementById(id);
const sounds={
 shi:['し','[ɕ]　無声歯茎硬口蓋摩擦音','舌の前の方を上げる','舌の前の方と上あごの間に細い通り道を作ります。舌の中央を息が通るところを見てください。',[20.5,15.6,0],[20,7,0,64]],
 fu:['ふ','[ɸ]　無声両唇摩擦音','上下の唇を近づける','上の歯は下唇につけません。両唇の中央に少しだけすきまを残して、息を通します。',[-11,-1,0],[-9,-1,0,63]],
 ra:['ら','[ɾ]　有声歯茎はじき音の一例','舌先を一度だけ当てる','舌先が上の歯ぐき付近に短く触れ、すぐに離れます。前後の母音や話者によって触れる場所は変わります。',[10.5,11.6,0],[13,5,0,52]]
};
const canvas=$('model'),ctx=canvas.getContext('2d');
let sound=Object.hasOwn(sounds,location.hash.slice(1))?location.hash.slice(1):'shi';
let view='section',phase=.5,zoom=1,yaw,pitch,focus,cut,group,meshes=[],ids;
let enabled=new Set(),pending=0,timer,drag=null,low=false;
const parts=Object.keys(palette);
for(const part of parts){
 const b=document.createElement('button'),dot=document.createElement('i');
 dot.style.backgroundColor='#'+palette[part][1];
 b.dataset.part=part;b.append(dot,palette[part][0]);$('parts').append(b);
 b.onclick=()=>{if(enabled.has(part)){if(enabled.size===1)return;enabled.delete(part)}else enabled.add(part);sync()};
}
function sync(){
 const [kana,ipa,title,desc]=sounds[sound];
 $('ipa').textContent=ipa;$('point').textContent=title;$('desc').textContent=desc;
 $('phase').value=Math.round(phase*100);
 $('corner').textContent='「'+kana+'」  /  '+(phase===.5?'子音':phase===1?'母音':phase===0?'直前':'移行中')+'　·　'+(cut?'正中で切断':'左右を表示');
 $('picked').textContent='';
 for(const [key,value] of Object.entries({sound,step:phase*100,view,part:enabled})){
   document.querySelectorAll('[data-'+key+']').forEach(b=>b.setAttribute('aria-pressed',String(key==='part'?enabled.has(b.dataset.part):b.dataset[key]===String(value))));
 }
 drawSoon();
}
function camera(){
 zoom=1;focus=null;
 [yaw,pitch]=({section:[-.31,.16],whole:[-1.04,.38],top:[-1.57,1.32],close:sound==='fu'?[-Math.PI/2,0]:[0,0]})[view];
 if(view==='close')focus=sounds[sound][5];
 if(view==='top')focus=[33,-8,0,106];
}
function preset(name){
 view=name;camera();cut=view==='section'||(view==='close'&&sound!=='fu');
 enabled=new Set(view==='top'?['tongue']:view==='close'&&sound==='fu'?['lip']:parts);
 rebuild();
}
function rebuild(){group=anatomy(sound,phase,cut);sync()}
function changeSound(key){
 sound=key;phase=.5;history.replaceState(null,'','#'+key);preset(view);
}
function drawSoon(quick=false){
 clearTimeout(timer);low=quick;
 if(quick)timer=setTimeout(()=>drawSoon(),140);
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
   const x=14+i*.5,a=lower(x),b=upper(x);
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
 const ratio=low?Math.min(1,540/box.width):Math.min(2,Math.max(1.3,devicePixelRatio),1600/box.width);
 const w=Math.round(box.width*ratio),h=Math.round(box.height*ratio);
 if(w!==canvas.width||h!==canvas.height){canvas.width=w;canvas.height=h}
 const cam=projection(w,h,yaw,pitch,zoom,focus);
 meshes=group.filter(m=>enabled.has(m.part));
 const frame=ctx.createImageData(w,h);
 ids=raster(meshes,cam,w,h,frame.data,low);
 ctx.putImageData(frame,0,0);
 const guide=phase===.5&&sound==='shi'&&cut&&enabled.has('tongue')&&enabled.has('roof')&&Math.abs(yaw)<.85&&Math.abs(pitch)<.58;
 if(guide)gapGuide(cam);
 const guideText=guide?'水色 ＝ 舌と上あごのすきま':'';
 if($('picked').textContent!==guideText)$('picked').textContent=guideText;
 const key=sound==='fu'?'lip':'tongue';
 if(phase===.5&&enabled.has(key)&&(view==='section'||view==='close')&&Math.abs(yaw)<1.8&&Math.abs(pitch)<.58){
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
 if(drag.moved<5&&ids){
  const b=canvas.getBoundingClientRect(),x=Math.floor((e.clientX-b.left)/b.width*canvas.width),y=Math.floor((e.clientY-b.top)/b.height*canvas.height);
  const m=meshes[ids[y*canvas.width+x]-1];
  $('picked').textContent=m?m.name.replace(/歯 -?1 \/ \d+$/,'の歯').replace(/肉-?1$/,'肉'):'';
 }
 const moved=drag.moved;drag=null;if(moved>=5)drawSoon();
};
canvas.onlostpointercapture=()=>{if(drag){drag=null;drawSoon()}};
canvas.onkeydown=e=>{
 const actions={ArrowUp:()=>rotate(0,.12),ArrowDown:()=>rotate(0,-.12),ArrowLeft:()=>rotate(.12,0),ArrowRight:()=>rotate(-.12,0),'+':()=>scale(1.15),'=':()=>scale(1.15),'-':()=>scale(1/1.15),Home:()=>{camera();drawSoon()}};
 if(Object.hasOwn(actions,e.key)){e.preventDefault();actions[e.key]()}
};
document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>preset(b.dataset.view));
document.querySelectorAll('[data-sound]').forEach(b=>b.onclick=()=>changeSound(b.dataset.sound));
document.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>{phase=Number(b.dataset.step)/100;rebuild()});
$('phase').oninput=e=>{phase=Number(e.target.value)/100;rebuild();drawSoon(true)};
$('reset').onclick=()=>{camera();drawSoon()};
$('plus').onclick=()=>scale(1.2);$('minus').onclick=()=>scale(1/1.2);
$('all').onclick=()=>{enabled=new Set(parts);sync()};
$('save').onclick=()=>{
 const blob=new Blob([glb(group.filter(m=>enabled.has(m.part)))],{type:'model/gltf-binary'});
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='oral-'+sound+'-'+(cut?'section':'whole')+'-'+Math.round(phase*100)+'.glb';
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
};
preset('section');
new ResizeObserver(()=>drawSoon()).observe(canvas);
