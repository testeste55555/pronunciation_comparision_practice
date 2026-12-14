// Schematic cues. These marks encode events, not measured pressure or airflow.
const clamp=n=>Math.max(0,Math.min(1,n));
export const symbols={
 friction:['摩擦','波線','狭いすきまを息が通り、こすれる音が続きます。'],
 seal:['閉鎖','太い線','口の中で息の通り道を閉じます。'],
 burst:['開放','放射線','閉じていたところを一気に開きます。'],
 nose:['鼻へ抜ける息','曲がる矢印','口の通り道を閉じ、鼻に息を通します。'],
 tap:['一度の接触','ひし形','舌先を一度だけ軽く当て、すぐに離します。'],
 smooth:['接近','なだらかな矢印','近づけても閉じず、強い摩擦を作らずに母音へ移ります。'],
 trill:['反復接触','ひし形の列','舌先が何度か触れる例です。'],
 air:['息の向き','矢印','水色の矢印は、息が進む向きを示します。'],
 before:['準備','','次の音に向けて動きます。'],
 transition:['移行','','次の形へ移ります。'],
 vowel:['母音','','母音の形です。']
};
export function cueFor(k,p,t,variant=''){
 const h=k.type==='h',lip=k.type==='f',palate=k.type==='hy',q=k.type==='Q';
 const manner=variant==='trill'?'ふるえ音':variant?'摩擦音':p.manner;
 const mode=h?'glottis':lip?'lips':manner;
 const site=h?'声門（上から）':lip?'両唇のすきま':palate?'舌と硬口蓋':k.type==='N'?'てんきの「ん」':p.place;
 const held=q?clamp(Math.min(t/.3,(1-t)/.28)):k.type==='N'?clamp(Math.min(t/.5,(1-t)/.25)):1-Math.abs(t*2-1);
 const contact=clamp((held-.2)/.8);
 const release=q?.72:.5;
 const jet=clamp(1-Math.abs(t-release-.13)/.13);
 let gap=15*(1-contact),stream=0,burst=0;
 let event=t<.5?'before':t>=.97&&!['N','V','L'].includes(k.type)?'vowel':'transition';
 let stops=[[.5,'子音']];
 if(manner==='摩擦音'){
   gap+=4*contact;stream=contact;stops=[[.5,'摩擦']];
   if(contact>=.55)event='friction';
 }else if(manner==='破擦音'){
   stops=[[.5,'閉鎖'],[.7,'摩擦']];
   if(t>=.48&&t<=.5){gap=0;event='seal'}
   if(t>.5){
     gap=t<.7?(t-.5)*20:4+(t-.7)*11/.3;
     stream=clamp(Math.min((t-.5)/.15,(1-t)/.3));
     if(t>=.56&&t<=.81)event='friction';
   }
 }else if(manner==='破裂音'){
   stops=[[.5,'閉鎖'],[q?.85:.63,'開放']];
   if(t>release){burst=jet;if(burst>.15)event='burst'}
   else if(t>=(q?.3:.48)){gap=0;event='seal'}
 }else if(manner==='鼻音'){
   stops=[[.5,'鼻音']];stream=contact;
   if(contact>.86){event='nose';gap=0}
 }else if(manner==='はじき音'||variant==='trill'){
   stops=[[.5,'接触']];
   const delta=variant==='trill'?Math.min(...[.35,.5,.65].map(v=>Math.abs(t-v))):Math.abs(t-.5);
   gap=15*clamp(delta*6);
   if(delta<.023){event=variant==='trill'?'trill':'tap';gap=0}
 }else if(manner==='接近音'){
   stops=[[.5,'接近']];gap+=9*contact;stream=contact;
   if(contact>.48)event='smooth';
 }
 const [name,mark]=symbols[event];
 const label=event==='nose'?'曲がる矢印＝鼻へ':mark?mark+'＝'+name:event==='before'?'音の準備':event==='vowel'?'母音の形':'移行中';
 return {mode,site,label,event,name,stops,gap,stream,burst,contact};
}

// The same strokes appear in the diagram, the key and the comparison badges.
const blue='#69ecff',amber='#ffcf63',pink='#f48e94',roof='#ffe0bb';
function line(ctx,path,color,w=3){
 ctx.strokeStyle=color;ctx.lineCap='round';ctx.lineJoin='round';ctx.lineWidth=w;ctx.stroke(new Path2D(path));
}
function fill(ctx,path,color){ctx.fillStyle=color;ctx.fill(new Path2D(path))}
function symbol(ctx,event,x,y,s=1,elapsed=0){
 ctx.save();ctx.translate(x,y);ctx.scale(s,s);
 const path=(d,c=amber,w=3)=>line(ctx,d,c,w);
 const arrow=(a,b)=>path('M'+(a+7)+' '+(b-5)+'l-7 5 7 5',blue);
 if(event==='friction'){
   // Preserve the two wavy strokes even with no motion or low frame rates.
   for(const row of [-4,4]){
     ctx.beginPath();
     for(let i=-21;i<=21;i++){
       ctx.lineTo(i,row+2.5*Math.sin(i*.46+elapsed/73));
     }
     ctx.strokeStyle=amber;ctx.lineWidth=2.8;ctx.lineCap='round';ctx.stroke();
   }
 }else if(event==='seal')path('M-15 0H15',amber,7);
 else if(event==='burst'){
   const d=4*Math.sin(elapsed/90);
   path('M13 -3L'+(-14-d)+' -10 M10 0H'+(-21-d)+' M13 3L'+(-14-d)+' 10',amber,3.6);
 }else if(event==='tap'||event==='trill'){
   for(const a of event==='tap'?[0]:[-14,0,14]){
     const r=event==='tap'?9:5;
     fill(ctx,'M'+a+' '+(-r)+'l'+r+' '+r+' -'+r+' '+r+' -'+r+' -'+r+'Z',amber);
   }
 }else if(event==='nose'){
   path('M16 10Q16 -7 2 -7H-17',blue,3.6);arrow(-17,-7);
 }else if(event==='air'||event==='smooth'){
   path(event==='air'?'M18 0H-18':'M18 -4 Q0 6 -18 -4',blue,3.6);
   arrow(-18,event==='air'?0:-4);
 }
 ctx.restore();
}
export function drawSymbol(canvas,event){
 const ctx=canvas.getContext('2d');
 ctx.setTransform(canvas.width/48,0,0,canvas.height/26,0,0);
 ctx.clearRect(0,0,48,26);symbol(ctx,event,24,13);
}
export function drawCue(ctx,state,elapsed){
 const {mode,gap,event}=state;
 const wave=event==='friction';
 ctx.setTransform(2,0,0,2,0,0);ctx.clearRect(0,0,168,68);
 const lineTo=(path,c,w)=>line(ctx,path,c,w);
 function wind(path,tipX,tipY){
   lineTo(path,'#247b90',4);
   ctx.save();ctx.setLineDash([11,7]);ctx.lineDashOffset=-elapsed/29;
   lineTo(path,blue,3.2);ctx.restore();
   lineTo('M'+(tipX+8)+' '+(tipY-6)+'l-8 6 8 6',blue,3.5);
 }
 if(mode==='glottis'){
   // The opening is viewed from above. No sideways airflow arrow here.
   const w=17+gap*.61;
   fill(ctx,'M84 2Q33 8 42 52Q46 66 84 66Q122 66 126 52Q135 8 84 2','#944957');
   const triangle='M'+(84-w)+' 55L84 8L'+(84+w)+' 55';
   fill(ctx,triangle+'Q84 64 '+(84-w)+' 55Z','#081826');
   lineTo(triangle,roof,4.5);
   if(wave)symbol(ctx,event,84,41,.64,elapsed);
   return;
 }
 if(mode==='lips'){
   const h=wave?11:gap+6;
   fill(ctx,'M11 34 Q42 1 70 6 Q84 12 98 6 Q126 1 157 34 Q84 '+(34-2*h)+' 11 34',pink);
   fill(ctx,'M11 34 Q84 '+(34+2*h)+' 157 34 Q84 93 11 34','#dd737e');
   if(wave)symbol(ctx,event,84,34,1.05,elapsed);
   return;
 }
 const nasal=mode==='鼻音';
 const y=nasal?41:31;
 const lower=y+(wave?11:event==='burst'?13:gap*1.38);
 // The horizontal passage represents a local constriction, mouth to the left.
 fill(ctx,'M47 '+(y-18)+' Q80 '+(y-22)+' 132 '+(y-18)+' L132 '+(y-12)+' C106 '+(y-12)+' 104 '+y+' 83 '+y+' S59 '+(y-12)+' 47 '+(y-12)+'Z',roof);
 fill(ctx,'M43 65 C49 61 57 '+lower+' 83 '+lower+' S124 60 134 65Z',pink);
 if(wave){
   wind('M151 36H59',59,36);symbol(ctx,event,27,36,1.03,elapsed);
 }else if(event==='nose'){
   symbol(ctx,'seal',83,y);wind('M147 52C163 7 133 8 110 8H20',20,8);
 }else if(event==='seal'){
   symbol(ctx,event,83,y);
   wind('M155 37H113',113,37);
 }else if(event==='burst'){
   wind('M150 37H66',66,37);symbol(ctx,event,35,37,1.25,elapsed);
 }else if(event==='tap'){
   symbol(ctx,event,83,y);
   lineTo('M64 39l-7 6 M102 39l7 6 M83 47v9',amber,3.3);
 }else if(event==='smooth'){
   wind('M150 35 Q92 49 22 35',22,35);
 }
}
