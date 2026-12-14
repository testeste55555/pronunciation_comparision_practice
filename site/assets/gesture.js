// Explanatory diagrams, not airflow measurements. Movement follows the model's clock.
const captions={
 '破裂音':'閉じて → 放す','摩擦音':'すきまに 息','破擦音':'閉じて → 摩擦',
 '鼻音':'鼻へ 息を通す','はじき音':'一度 ふれる','接近音':'なめらかに 移る'
};
const clamp=n=>Math.max(0,Math.min(1,n));
export function cueFor(k,p,t){
 const h=k.type==='h',lip=k.type==='f',palate=k.type==='hy';
 let label=captions[p.manner],site=p.place;
 if(h){site='声門（模型の外）';label='のどから 息'}
 if(lip){site='両唇の中央';label='唇の間に 息'}
 if(palate){site='舌と硬口蓋';label='舌の上に 息'}
 if(k.type==='Q')label='閉じたまま 待つ';
 if(k.type==='N')site='てんきの「ん」';
 const mode=h?'glottis':lip?'lips':p.manner;
 const held=k.type==='Q'?clamp(Math.min(t/.3,(1-t)/.28)):1-Math.abs(t*2-1);
 const contact=clamp((held-.2)/.8);
 const release=k.type==='Q'?.72:.5;
 const jet=clamp(1-Math.abs(t-release-.13)/.13);
 let gap=15*(1-contact),stream=0,burst=0;
 if(p.manner==='摩擦音'){gap+=4*contact;stream=contact}
 if(p.manner==='破擦音'&&t>.5){
   gap=t<.7?(t-.5)*20:4+(t-.7)*11/.3;
   stream=clamp(Math.min((t-.5)/.15,(1-t)/.3));
 }
 if(p.manner==='破裂音'&&t>release)burst=jet;
 if(p.manner==='鼻音')stream=contact;
 if(p.manner==='はじき音')gap=15*clamp(Math.abs(t-.5)*6);
 if(p.manner==='接近音'){gap+=9*contact;stream=contact}
 return {mode,site,label,gap,stream,burst,contact};
}
export function drawCue(ctx,state,elapsed){
 const {mode,gap,stream,burst,contact}=state;
 const blue='#77e5ff',warm='#ffd28b',pink='#f28b8a',roof='#f8d5aa';
 ctx.setTransform(2,0,0,2,0,0);ctx.clearRect(0,0,168,68);
 const stroke=(d,color,w=2,dash=false)=>{
   ctx.save();ctx.strokeStyle=color;ctx.lineWidth=w;ctx.lineCap='round';ctx.lineJoin='round';
   if(dash){ctx.setLineDash([7,6]);ctx.lineDashOffset=-elapsed/32}
   ctx.stroke(new Path2D(d));ctx.restore();
 };
 const fill=(d,color)=>{ctx.fillStyle=color;ctx.fill(new Path2D(d))};
 const dot=(x,y,r,color)=>{ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=color;ctx.fill()};
 const mist=(x,y,s)=>{
   ctx.save();ctx.globalAlpha=stream;
   for(let j=0;j<12;j++){
     const u=(j/12+elapsed/720)%1;
     dot(x+s*u,y+Math.sin(j*11+u*9)*(2+u*7),1.7-u*.7,blue);
   }
   ctx.restore();
 };
 if(mode==='glottis'){
   // Superior view of the space between vocal folds. Dots do not imply
   // that the exhalation travels horizontally across the larynx.
   const w=7+gap*.65;
   fill('M84 3Q39 14 51 55Q55 64 84 64Q113 64 117 55Q129 14 84 3', '#783f57');
   fill('M84 9L'+(84-w)+' 54Q84 60 '+(84+w)+' 54Z','#0c2133');
   stroke('M'+(84-w)+' 54L84 9L'+(84+w)+' 54','#ffddb8',4);
   for(let i=0;i<6;i++){
     const n=(elapsed/760+i/6)%1;
     dot(84+Math.sin(i*9)*3,27+i*4,1.2+n*1.7,'rgba(119,229,255,'+stream*(1-n)+')');
   }
   return;
 }
 if(mode==='lips'){
   const y=34-gap;
   fill('M15 34 Q48 4 73 11 Q84 16 95 11 Q120 4 153 34 Q84 '+(2*y-34)+' 15 34',pink);
   fill('M15 34 Q84 '+(34+2*gap)+' 153 34 Q84 84 15 34','#dc737b');
   for(let i=0;i<3;i++){
     const f=(i/3+elapsed/1050)%1;
     ctx.save();ctx.globalAlpha=(1-f)*stream;
     ctx.beginPath();ctx.ellipse(84,34,7+20*f,1.5+10*f,0,0,2*Math.PI);
     ctx.strokeStyle=blue;ctx.lineWidth=1.7;ctx.stroke();ctx.restore();
   }
   return;
 }
 const nasal=mode==='鼻音',mid=nasal?43:34;
 const x=mode==='はじき音'?67:82;
 const upper=mid-3,lower=upper+gap*1.65;
 const shape='M29 '+(upper-15)+' Q'+x+' '+(upper+15)+' 139 '+(upper-15);
 stroke(shape,roof,5);
 // The front of the mouth is on the left, as on the sectioned model.
 stroke('M143 61 Q125 '+lower+' '+x+' '+(lower+4)+' Q47 '+(lower+4)+' 33 60',pink,8);
 if(gap<.6)stroke('M'+(x-8)+' '+(upper+1)+'h16',warm,3);
 if(nasal){
   ctx.save();ctx.globalAlpha=stream;
   stroke('M153 51 Q164 11 126 11 H22',blue,3,true);
   stroke('M30 5 L21 11 L30 17',blue);ctx.restore();
 }else if(mode==='接近音'){
   stroke('M143 32 Q85 48 23 32',blue,2.5,true);
   stroke('M32 28 L22 32 L30 39',blue);
 }else if(mode==='はじき音'){
   if(contact>.65)stroke('M43 36l-8 3 M50 43l-4 7 M92 38l6 5',warm,2.5);
 }else if(mode==='破裂音'){
   if(gap<.6)stroke('M143 31H111 M143 40H118',blue,2);
   if(burst>0){
     ctx.save();ctx.globalAlpha=burst;
     stroke('M75 35L17 21 M70 38H9 M75 41L17 54',blue,3);ctx.restore();
   }
 }else if(stream>0){
   ctx.save();ctx.globalAlpha=stream;stroke('M145 34H67',blue,2,true);ctx.restore();
   mist(65,34,-53);
 }
}
