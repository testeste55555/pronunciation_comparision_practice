import {rowsByGroup,searchIndex} from './lookup.js?v=17';
import {phonetics,places,manners,related} from './phonetics.js?v=14';
import {cueFor,drawCue,drawSymbol,symbols} from './gesture.js?v=16';
import {kana,order,asKatakana} from './kana.js?v=12';
import {anatomy,projection,raster,palette,glb,lipGuide} from './articulation.js?v=12';
import {end,flowEnd,phaseAt,timeAt,nextTime,visibleParts} from './motion.js?v=12';
const $=id=>document.getElementById(id);
const sounds={
 a:["あ","口を大きく開ける","下あごを下げ、舌を低い位置に置きます。",[29,-2,0],[27,0,0,88]],
 i:["い","舌の前の方を高くする","口の開きは小さく、唇は少し横に広がります。",[30,15,0],[29,7,0,75]],
 u:["う","唇を強く突き出さない","口を小さく開け、舌の奥の方を高くします。唇の丸め方には個人差があります。",[44,13,0],[38,7,0,76]],
 e:["え","「い」より口を開ける","舌の前の方を「い」より低くします。",[32,9,0],[29,4,0,78]],
 o:["お","唇を丸める","「う」より口を開け、舌の奥の方を少し下げます。",[50,10,0],[-9,-1,0,58]],
 ta:["た","舌先を当てて離す","上の歯ぐきに舌を当てて息を止め、離して「あ」に移ります。",[10,11.5,0],[12,6,0,52]],
 chi:["ち","舌の前の方を当てて少し離す","上の歯ぐきの少し奥で一度閉じ、細いすきまから息を出して「い」に移ります。",[19,15.8,0],[20,8,0,60]],
 tsu:["つ","上の歯ぐきで閉じて少し離す","この例では「ち」より前で舌を当てます。細いすきまから息を出して「う」に移ります。",[11.5,12,0],[13,6,0,52]],
 hi:["ひ","舌を上あごに近づける","舌先を下げたまま、「し」より奥に細いすきまを作り、息を通す例です。",[32,19,0],[32,9,0,65]],
 ma:["ま","唇を閉じてから開く","唇を閉じ、軟口蓋を下げて鼻に息を通します。唇を開いて「あ」に移ります。鼻の中は省略しています。",[-11,-1,0],[-9,-1,0,58]],
 shi:['し','舌の前の方を上げる','舌の前の方と上あごの間に細い通り道を作ります。舌の中央を息が通るところを見てください。',[20.5,15.6,0],[20,7,0,64]],
 fu:['ふ','上下の唇を近づける','上の歯は下唇につけません。両唇の中央に少しだけすきまを残して、息を通します。',[-11,-1,0],[-9,-1,0,58]],
 ra:['ら','舌先を一度だけ当てる','舌先が上の歯ぐき付近に短く触れ、すぐに離れます。前後の母音や話者によって触れる場所は変わります。',[10.5,11.6,0],[13,5,0,52]]
};
const canvas=$('model'),ctx=canvas.getContext('2d');
let sound='shi';
let view='whole',phase=.5,zoom=1,yaw,pitch,focus,cut=false,group,meshes=[],ids;
let labelTimer;
let enabled=new Set(),pending=0,timer,drag=null,low=false;
let running=false,elapsed=0,previous=null,tickId=0;
const pairs={'ha-hi':['ha','hi'],'hi-fu':['hi','fu'],'fu-ma':['fu','ma'],'u-o':['u','o'],'chi-tsu':['chi','tsu']};

const cues={
 a:'くちを おおきく あけます。',i:'くちを すこし よこに ひきます。',u:'くちを ちいさく あけます。',e:'「い」より くちを あけます。',o:'くちを まるく します。',
 ta:'したを つけて、すぐ はなします。',chi:'したの まえの ほうを つけて、すこし はなします。',tsu:'うえの はの うしろに したを つけて、はなします。',
 hi:'したの まんなかを あげます。',ma:'くちを とじて、ひらきます。',shi:'したの まえを あげて、いきを だします。',fu:'くちを とじないで、いきを だします。',ra:'したの さきを かるく いっかい つけます。'
};
// Teacher notes describe the illustrated example, not every realisation.
const gestures={
 kw:['舌の奥をつけ、唇も狭める','舌の奥の閉鎖と唇の丸めを重ねる例です。','したの おくを つけて、くちを まるく します。'],
 gw:['舌の奥をつけ、唇を狭めて声を出す','声帯は表示していません。クァと舌の形を共有します。','くちを まるくして、こえを だします。'],
 ts:['歯ぐき付近で閉じ、少し離す','舌の前で閉鎖し、細いすきまから息を通す例です。','したを つけて、すこし はなします。'],
 f:['唇の中央にすきまを残す','「ふ」と同様に両唇を近づける例です。上の歯を下唇に当てる発音は示しません。','くちを とじないで、いきを だします。'],
 k:['舌の奥で閉じる','舌の後ろを上あごの奥につけて離します。','したの おくを つけて、はなします。'],
 g:['舌の奥で閉じ、声を出す','カ行と近い位置で閉じる有声の例です。語中では鼻音などもあります。','したの おくを つけて、こえを だします。'],
 s:['歯ぐきの近くにすきまを作る','舌と上の歯ぐきの間を狭めます。中央を閉じきらず息を通します。','はの うしろから いきを だします。'],
 sh:['舌の前の方を上げる','上あごと舌の間の細いすきまに息を通します。','したの まえを あげます。'],
 z:['一度閉じてから、すきまを作る','語頭で閉鎖を伴う例です。語中などで閉鎖のない [z] もあります。','したを つけて、すこし はなします。'],
 j:['舌の前の方で閉じ、声を出す','閉鎖を伴う例です。語中などで摩擦音 [ʑ] になることがあります。','したの まえを つけて、すこし はなします。'],
 t:['舌を歯ぐきに当てて離す','上の前歯のすぐ後ろを一度閉じて離します。','したを つけて、すぐ はなします。'],
 d:['歯ぐきで閉じ、声を出す','舌で上の歯ぐき付近を閉じて離します。声帯は表示していません。','したを つけて、こえを だします。'],
 ch:['舌の前の方で閉じて少し離す','閉鎖と直後の狭めを一続きで示します。','したの まえを つけて、すこし はなします。'],
 n:['舌を歯ぐきに当てる','口の前を舌で閉じ、軟口蓋を下げて鼻へ息を通します。','したを つけて、はなに いきを とおします。'],
 ny:['舌の前の方を広くつける','口蓋化した鼻音の一例です。軟口蓋を下げ、舌を上あごにつけます。','したの まえを ひろく つけます。'],
 h:['母音の口で息を出す','声門で作る音です。声門は模型の外にあるため、後ろの母音の口形を見せます。','くちを あけて、いきを だします。'],
 hy:['舌を硬口蓋に近づける','舌の前寄りを上げ、細いすきまに息を通す例です。「し」との違いには個人差があります。','したを あげて、いきを だします。'],
 m:['上下の唇を閉じる','唇を閉じたまま軟口蓋を下げ、鼻に息を通します。','くちを とじて、はなに いきを とおします。'],
 b:['唇を閉じて、声を出す','両唇で一度閉じて開きます。パ行との違いを唇だけで判定できません。','くちを とじて、こえを だします。'],
 p:['唇を閉じてから開く','両唇を閉じ、開放します。息の強さは示していません。','くちを とじて、ぱっと あけます。'],
 y:['「い」に近い形から動かす','舌の前の方を硬口蓋に近づけ、切れ目なく母音へ移ります。','「い」の くちから すぐ うごかします。'],
 r:['舌先を一度だけ当てる','上の歯ぐき付近に軽く触れて離す例です。触れる位置には幅があります。','したの さきを かるく いっかい つけます。'],
 w:['唇の小さな開きから動かす','舌の奥を上げ、唇を軽く狭めてから開く例です。','ちいさい くちから あけます。'],
 V:['助詞の「を」','共通語では「お」と同じ口の形です。「わ」のような動きは加えません。','「お」と おなじです。'],
 N:['「てんき」の「ん」','次の「き」に備えて舌の奥で閉じ、鼻へ息を通す例です。「ん」の位置は次の音で変わります。','したの おくを つけて、はなに いきを とおします。'],
 Q:['「きって」の「っ」','「て」に向けた閉鎖を保ちます。「つ」と読んだり、途中に母音を入れたりしません。摩擦音の前は動きが変わります。','ひとつ まって、「て」。'],
 L:['「ビーだま」の「ー」','「ビ」の母音をもう一拍保ちます。伸ばす音により口形は変わります。','くちを かえずに、のばします。'],
 B:['外来語の「ヴ」','「ブ」に近く発音する一例です。唇と上の歯で作る [v] はこの図の対象外です。','「ぶ」に ちかい おとです。']
};
const basics={a:'あ',i:'い',u:'う',e:'え',o:'お'};
const lipView=[-9,-1,0,58];
const positions={
 kw:[52,18.7,0],gw:[52,18.7,0],k:[52,18.7,0],g:[52,18.7,0],N:[53,18,0],ny:[25,18,0],y:[32,18,0],
 sh:[20,16,0],hy:[32,19,0],ch:[19,16,0],j:[19,16,0],s:[11,11,0],z:[11,12,0],
 h:null,V:null,L:null
};
for(const id of order){
 if(sounds[id])continue;
 const {label,type,v,pal,lips,back,group}=kana[id];
 const [title,description,cue]=gestures[type];
 const marker=Object.hasOwn(positions,type)?positions[type]:[10,11.5,0];
 const camera=back?[48,9,0,72]:lips?lipView:type==='h'||type==='L'?[34,4,0,92]:[marker[0]+6,6,0,68];
 const special=['N','Q','V','L','B'].includes(type);
 const transition=special?'':(pal?' 舌の前も上げます。':'')+' 「'+basics[v]+'」へ移ります。';
 const note=group===4?(label.startsWith('ゔ')?' バ行に近い例を示します。':' 小さいかなまで一拍の例です。'):group===2?' 小さいかなまで一拍です。':id==='di'||id==='du'?' 共通語では「'+(id==='di'?'じ':'ず')+'」と同じ音です。':'';
 sounds[id]=[label,title,description+transition+note,marker,camera];
 cues[id]=cue+(group===2?' ひとつの リズムで。':'');
}

let katakana=false;
const script=text=>katakana?asKatakana(text):text;
const writing=id=>kana[id].group===4?asKatakana:script;
const labelOf=id=>writing(id)(kana[id].label);
let pair=null,backup=null,blind=false,guides=true,flow=false;
const duration=()=>flow?flowEnd:end;
const marks=()=>guides&&!blind;
const entry=location.hash.slice(1),requested=entry.split('-');
if(Object.hasOwn(kana,entry))sound=entry;
if(requested.length===2&&requested[0]!==requested[1]&&requested.every(id=>Object.hasOwn(kana,id))){
 pairs[entry]=requested;sound=requested[0];
}
const voice=new Audio();
let voiceTimer,session=0;
function silence(){
 session++;clearTimeout(voiceTimer);voice.pause();voice.onended=voice.onerror=null;
 $('hear').setAttribute('aria-pressed','false');$('audioError').textContent='';
}
$('hear').onclick=()=>{
 const wasPlaying=$('hear').getAttribute('aria-pressed')==='true';
 silence();if(wasPlaying||blind||!kana[sound].recorded)return;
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
 cut=!lips();preset('close');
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
 phase=twoVowelEnds()&&phase===1?1:twoReleases()&&phase>=.6?.7:.5;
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
$('tail').onclick=()=>seek(1);
$('motion').onchange=()=>{
 silence();pause();flow=$('motion').value==='flow';
 elapsed=0;setPlayLabel();
};
function syncPair(){
 $('duo').hidden=$('blind').hidden=!pair;
 $('solo').hidden=$('compare').hidden=!!pair;
 $('stops').hidden=!twoReleases()&&!twoVowelEnds();
 $('seal').textContent=twoReleases()?'閉鎖':'子音';
 $('narrow').hidden=!twoReleases();
 $('tail').hidden=!twoVowelEnds();
 $('blind').setAttribute('aria-pressed',String(blind));
 $('blind').textContent=blind?'かな表示':'形だけ';
 $('settings').hidden=blind;
 $('stops').setAttribute('aria-label','動きの段階');
 $('blind').title=blind?'かなと音声を戻す':'かな・目印・音声を隠す';
 $('listen').hidden=blind;
 $('guides').disabled=blind;
 $('guides').textContent=marks()?'目印あり':'目印なし';
 $('guides').setAttribute('aria-pressed',String(marks()));
 if(pair)pairs[pair].forEach((id,n)=>{
   const b=$(n?'second':'first');
   b.textContent=blind?String(n+1):labelOf(id);b.dataset.wide=String(b.textContent.length>1);
   b.setAttribute('aria-pressed',String(id===sound));
 });
 const {label,word,recorded}=kana[sound];
 $('hear').hidden=!recorded;$('example').hidden=recorded;
 const host=recorded?$('hear').querySelector('span'):$('example');
 const strong=document.createElement('b'),offset=word.indexOf(label);
 strong.textContent=labelOf(sound);
 host.replaceChildren(writing(sound)(word.slice(0,offset)),strong,writing(sound)(word.slice(offset+label.length)));
 if(!recorded){
   const note=document.createElement('small');note.textContent='文字例・録音なし';host.append(note);
 }
 $('hear').setAttribute('aria-label',writing(sound)(word)+' の録音を聞く・停止');
 $('currentSound').dataset.wide=String(label.length>1);
 $('cue').textContent='声かけ　'+cues[sound];
}
const isVowel=()=>kana[sound].type==='V';
const affricate=()=>kana[sound].affricate;
const twoVowelEnds=()=>pair&&pairs[pair].every(id=>!['V','N','L','Q'].includes(kana[id].type));
const twoReleases=()=>pair&&pairs[pair].every(id=>kana[id].affricate);
const lips=()=>pair?pairs[pair].every(id=>kana[id].lips||id==='u'):kana[sound].lips;
const widePair=()=>pair&&pairs[pair].some(id=>kana[id].back||kana[id].lips||['V','h','L'].includes(kana[id].type));
let terms=new URLSearchParams(location.search).get('mode')!=='simple',effects=true;
function descriptionOf(id){
 const p=phonetics[id];
 return [labelOf(id),p.scope,p.ipa,...(p.place?[p.voice,p.place,p.manner,p.modifier]:[p.position,p.height,p.lips])].filter(Boolean).join('　');
}
function syncTerms(){
 const p=phonetics[sound],vowel=!p.place;
 $('summary').hidden=blind||!terms;
 $('terms').hidden=$('openIndex').hidden=blind;
 $('terms').setAttribute('aria-pressed',String(terms));
 $('scope').textContent=p.scope;
 $('symbol').textContent=p.ipa;
 for(const [id,name,text] of [
    ['byPlace',vowel?'舌の位置':'調音点',p.place||p.position],
    ['byManner',vowel?'舌の高さ':'調音法',p.manner||p.height],
    ['voicing',vowel?'唇の形':'声帯振動',p.voice||p.lips]]){
   const node=$(id);
   node.querySelector('small').textContent=name;
   node.querySelector('strong').textContent=text;
   if(id!=='voicing'){
     node.disabled=vowel;
     node.title=vowel?'':text+'の音を探す';
   }
 }
 $('ipa').textContent=descriptionOf(sound);
 $('classNote').textContent=vowel?'母音は舌と唇の形で見比べます。':
   places[p.place]+' '+manners[p.manner]+(p.modifier?' '+p.modifier+'を伴う例です。':'');
 $('subset').textContent=active&&!pair?(active.ids.indexOf(sound)+1)+'/'+active.ids.length:'';
 $('openIndex').title=active&&!pair?[active.primary,active.other].filter(Boolean).join('・')+'で絞り込み中。五十音索引を開く':'五十音・調音点・調音法から探す';
 for(const [id,direction] of [['prevSound','前'],['nextSound','次']]){
   $(id).disabled=!!active&&active.ids.length<2;
   $(id).setAttribute('aria-label',(active?'絞り込み内の':'')+direction+'の音');
 }
}

const picker=$('soundPicker');
const axes={place:places,manner:manners};
const names={place:'調音点',manner:'調音法'};
let axis='kana',primary='',other='',page=0,choosing=false,firstPick=null;
let active=null;
const buttons=new Map();
const search=$('findSound');
let slice=0,results=[],visibleIds=[];
const perPage=6;
const query=()=>search.value.trim();
const filterIds=()=>axis==='place'?related(primary,other):related(other,primary);
const currentIndex=()=>active?active.ids:order;

function setAxis(next,preferred='',secondary='',focusId=''){
 search.value='';axis=next;
 primary=axis==='kana'?'':preferred||phonetics[sound][axis]||Object.keys(axes[axis])[0];
 other=secondary;
 for(const b of document.querySelectorAll('[data-axis]')){
   b.setAttribute('aria-pressed',String(b.dataset.axis===axis));
 }
 $('groups').hidden=axis!=='kana';
 $('reverse').hidden=axis==='kana';
 $('facets').replaceChildren();
 if(axis!=='kana'){
   $('facets').setAttribute('aria-label',names[axis]);
   for(const name of Object.keys(axes[axis])){
     const b=document.createElement('button');
     b.textContent=name;b.dataset.value=name;
     b.onclick=()=>{primary=name;other='';choosePage(page)};
     $('facets').append(b);
   }
 }
 choosePage(page,0,focusId);
}
function updateFilters(){
 const second=axis==='place'?'manner':'place';
 for(const b of $('facets').children)b.setAttribute('aria-pressed',String(b.dataset.value===primary));
 $('meaning').textContent=axes[axis][primary];
 $('otherName').textContent=names[second];
 const choices=$('otherFacet');
 const initial=axis==='place'?related(primary):related('',primary);
 const valid=Object.keys(axes[second]).filter(name=>initial.some(id=>phonetics[id][second]===name));
 choices.replaceChildren(new Option('すべて',''),...valid.map(name=>new Option(name,name)));
 choices.value=other;
 const results=filterIds();
 return results;
}
let compareList=false;
function choosePage(n,offset=0,focusId=''){
 page=n;
 const term=query(),reverse=axis!=='kana',filtered=!!term||reverse;
 const browsingPairs=compareList&&!choosing&&!term;
 $('axes').hidden=!!term||browsingPairs;
 $('groups').hidden=filtered||browsingPairs;
 $('reverse').hidden=!!term||!reverse||browsingPairs;
 $('queryTip').hidden=!!term||browsingPairs;
 $('clearQuery').hidden=!search.value;
 $('custom').hidden=!compareList;
 $('unfilter').hidden=compareList||!active;
 $('pageTools').hidden=$('soundGrid').hidden=browsingPairs;
 $('scriptMode').hidden=browsingPairs;
 $('matches').hidden=true;
 results=term?searchIndex(term):reverse?updateFilters():order.filter(id=>kana[id].group===n);
 const lists=filtered?Array.from({length:Math.ceil(results.length/perPage)},(_,i)=>results.slice(i*perPage,(i+1)*perPage)):rowsByGroup[n];
 if(focusId)offset=lists.findIndex(ids=>ids.includes(focusId));
 slice=Math.max(0,Math.min(lists.length-1,offset));
 visibleIds=lists[slice]||[];
 const row=$('kanaRow');
 row.hidden=filtered||lists.length<=1;
 if(!row.hidden){
   row.replaceChildren(...lists.map((ids,i)=>{
     const a=labelOf(ids[0]),b=labelOf(ids.at(-1));
     const title=n<2?a+'行　'+a+'〜'+b:a+'〜'+b;
     return new Option(title,String(i));
   }));
   row.value=String(slice);
 }
 $('prevPage').hidden=$('nextPage').hidden=lists.length<=1;
 $('prevPage').disabled=!slice;$('nextPage').disabled=slice===lists.length-1;
 $('countFound').hidden=!filtered&&lists.length>1;
 $('countFound').textContent=!results.length?'該当なし。別の語で検索してください':lists.length>1?(slice*perPage+1)+'〜'+(slice*perPage+visibleIds.length)+' / '+results.length+' 件':results.length+' 件';
 $('soundGrid').dataset.group=filtered?'results':'row';
 $('soundGrid').style.setProperty('--columns',String(Math.max(1,visibleIds.length)));
 for(const b of document.querySelectorAll('button[data-group]')){
   b.setAttribute('aria-pressed',String(+b.dataset.group===page));
 }
 for(const [id,b] of buttons){
   b.hidden=!visibleIds.includes(id);
   b.textContent=labelOf(id);
   if(filtered&&!b.hidden){
     const p=phonetics[id];
     b.dataset.ipa=p.ipa+' '+(p.place?p.place+'・'+p.manner:p.position+'・'+p.height);
     b.title=descriptionOf(id);b.setAttribute('aria-label',b.title);
   }else{
     delete b.dataset.ipa;b.removeAttribute('title');b.removeAttribute('aria-label');
   }
   b.dataset.first=String(firstPick===id);
   b.setAttribute('aria-pressed',String(id===(choosing?firstPick:sound)));
 }
 $('scriptMode').disabled=!filtered&&page===4;
 $('scriptMode').textContent=$('scriptMode').disabled?'カタカナ':katakana?'ひらがな':'カタカナ';
 $('scriptMode').setAttribute('aria-pressed',String(katakana));
 $('custom').textContent=choosing?(firstPick?'選び直す':'組み合わせに戻る'):'自分で2つ選ぶ';
 $('custom').setAttribute('aria-pressed',String(choosing));
 $('pairs').hidden=!browsingPairs;
 for(const b of document.querySelectorAll('[data-hrow]'))b.hidden=!compareList;
 $('chooseHint').hidden=!choosing;
 $('chooseHint').textContent=firstPick?labelOf(firstPick)+' と　どれを くらべますか？':'1つ目を 選んでください';
 $('picker-title').textContent=compareList?'2つの音をくらべる':'音の索引';
 for(const b of document.querySelectorAll('[data-pair]'))b.textContent=pairs[b.dataset.pair].map(labelOf).join('・');
 for(const b of document.querySelectorAll('button[data-group]'))b.textContent=script(['あ〜ん','が〜ぽ','きゃ〜','っ・ー・ゔ','外来音'][+b.dataset.group]);
 picker.scrollTop=0;
}
for(const id of order){
 const b=document.createElement('button');
 b.dataset.sound=id;buttons.set(id,b);
 b.onclick=()=>{
   if(choosing){
     if(!firstPick||firstPick===id){firstPick=firstPick?null:id;
       const typed=!!query();search.value='';choosePage(page,slice);
       if(typed)search.focus();return}
     const key=firstPick+'-'+id;
     pairs[key]=[firstPick,id];picker.close();
     if(pair)$('leave').click();
     enterPair(key);$('first').focus();return;
   }
   picker.close();
   if(pair)$('leave').click();
   active=query()&&results.length>1?{axis:'kana',primary:query(),other:'',query:query(),ids:results}:
     query()||axis==='kana'?null:{axis,primary,other,ids:results};
   if(id!==sound)changeSound(id);else sync();
   $('currentSound').focus();
 };
 $('soundGrid').append(b);
}
for(const b of document.querySelectorAll('button[data-axis]'))b.onclick=()=>setAxis(b.dataset.axis);
$('otherFacet').onchange=e=>{other=e.target.value;choosePage(page)};
for(const b of document.querySelectorAll('button[data-group]'))b.onclick=()=>choosePage(+b.dataset.group);
$('scriptMode').onclick=()=>{katakana=!katakana;sync();choosePage(page,slice)};
$('kanaRow').onchange=e=>choosePage(page,+e.target.value);
$('prevPage').onclick=()=>choosePage(page,slice-1);
$('nextPage').onclick=()=>choosePage(page,slice+1);
$('unfilter').onclick=()=>{active=null;syncTerms();setAxis('kana','','',sound);search.focus()};
function runQuery(){
 if(compareList&&query())choosing=true;
 choosePage(page);
}
search.addEventListener('input',runQuery);
search.addEventListener('keydown',e=>{
 if(e.isComposing||e.keyCode===229)return;
 if(e.key==='Escape'&&search.value){e.preventDefault();$('clearQuery').click();return}
 if(!visibleIds.length||$('soundGrid').hidden)return;
 if(e.key==='ArrowDown'||(e.key==='Enter'&&query())){
   e.preventDefault();
   if(e.key==='Enter'&&results.length===1)buttons.get(visibleIds[0]).click();
   else buttons.get(visibleIds[0]).focus();
 }
});
$('clearQuery').onclick=()=>{search.value='';runQuery();search.focus()};
$('custom').onclick=()=>{choosing=!choosing||!!firstPick;firstPick=null;search.value='';choosePage(page)};
function moveSound(step){
 const ids=currentIndex();
 changeSound(ids[(ids.indexOf(sound)+step+ids.length)%ids.length]);
}
$('prevSound').onclick=()=>moveSound(-1);
$('nextSound').onclick=()=>moveSound(1);
function openPicker(compare,mode='kana',preferred='',secondary='',text=''){
 pause();silence();choosing=false;firstPick=null;compareList=compare;page=kana[sound].group;
 setAxis(mode,preferred,secondary,sound);
 if(text){search.value=text;choosePage(page,0,sound)}
 picker.showModal();
 const focusSearch=!compare&&mode==='kana'&&matchMedia('(pointer:fine)').matches;
 const target=focusSearch?search:compare?$('pairs').firstElementChild:mode==='kana'?$('closePicker'):$('facets').querySelector('[aria-pressed=true]');
 target.focus({preventScroll:true});if(focusSearch)search.select();
}
$('currentSound').onclick=()=>active?openPicker(false,active.axis,active.primary,active.other,active.query):openPicker(false);
$('openIndex').onclick=()=>openPicker(false);
$('compare').onclick=()=>openPicker(true);
$('byPlace').onclick=()=>openPicker(false,'place');
$('byManner').onclick=()=>openPicker(false,'manner');
$('terms').onclick=()=>{terms=!terms;syncTerms()};
$('effect').onclick=()=>{effects=!effects;refreshEffect();drawSoon()};
for(const b of document.querySelectorAll('[data-pair]'))b.onclick=()=>{
 picker.close();if(pair)$('leave').click();enterPair(b.dataset.pair);$('first').focus();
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
 syncTerms();
 const [,title,desc]=sounds[sound],k=labelOf(sound);
 $('kana').textContent=k;
 $('currentSound').setAttribute('aria-label',k+'、音を選ぶ');
 $('phase').setAttribute('aria-label',(blind?'':k)+' の口の動き');
 for(const b of document.querySelectorAll('[data-step]')){
   const step=Number(b.dataset.step);
   b.hidden=step===70&&!affricate();
   if(step===50)b.textContent=isVowel()?'母音':sound==='long'?'のばす':sound==='n'?'ん':affricate()||['k','g','kw','gw','m','b','p','n','ny','t','d','B','Q'].includes(kana[sound].type)?'閉鎖':'子音';
   if(step===100)b.textContent=isVowel()?'戻す':sound==='long'?'終わり':'母音';
 }
 $('point').textContent=title;$('desc').textContent=desc+(kana[sound].type==='f'?' 水色は観察用に少し広げた唇のすきまです。':['sh','hy'].includes(kana[sound].type)?' 断面の水色は舌と上あごのすきまです。':'');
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
const cueCanvas=$('effectCanvas').getContext('2d');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
function currentCue(){return cueFor(kana[sound],phonetics[sound],phase)}
for(const [i,id] of ['cueFirst','cueNext'].entries()){
 $(id).onclick=()=>seek(currentCue().stops[i][0]);
}
$('cueHelp').onclick=()=>{
 pause();silence();
 const state=currentCue(),p=phonetics[sound];
 $('keySound').textContent=labelOf(sound)+'　'+p.manner+'　'+manners[p.manner];
 $('keyList').replaceChildren();
 const events=state.stops.map(([t])=>cueFor(kana[sound],p,t).event);
 for(const event of new Set([...events,'air','friction','seal','burst','nose','tap','smooth'])){
   const [name,mark,desc]=symbols[event];
   const row=document.createElement('div'),icon=document.createElement('canvas');
   icon.width=144;icon.height=78;icon.setAttribute('aria-hidden','true');
   const title=document.createElement('strong'),note=document.createElement('p');
   title.textContent=mark+' ＝ '+name;note.textContent=desc;
   row.classList.toggle('relevant',events.includes(event));
   row.append(icon,title,note);$('keyList').append(row);
   drawSymbol(icon,event);
 }
 $('cueKey').showModal();
};
$('keyClose').onclick=()=>$('cueKey').close();
function refreshEffect(){
 const p=phonetics[sound],button=$('effect');
 $('cueBox').hidden=button.hidden=blind||!p.manner;
 if(button.hidden)return;
 button.setAttribute('aria-pressed',String(effects));
 $('cueTools').hidden=$('effectCanvas').hidden=$('effectSite').hidden=!effects;
 if(!effects){$('effectLabel').textContent='効果を表示';return}
 const state=currentCue();
 button.dataset.mode=state.mode;button.dataset.event=state.event;
 if($('effectSite').textContent!==state.site)$('effectSite').textContent=state.site;
 if($('effectLabel').textContent!==state.label)$('effectLabel').textContent=state.label;
 for(const [i,id] of ['cueFirst','cueNext'].entries()){
   const b=$(id),step=state.stops[i];
   b.hidden=!step;
   if(!step)continue;
   const [at,name]=step;
   const text=state.stops.length===1?name+'を見る':name;
   if(b.textContent!==text)b.textContent=text;
   b.title=name+'の位置で止める';
   b.setAttribute('aria-pressed',String(Math.abs(phase-at)<.00001));
 }
 drawCue(cueCanvas,state,reduced.matches?0:elapsed);
}
function syncPhase(){
 refreshEffect();
 const kana=blind?'':labelOf(sound);
 $('seal').setAttribute('aria-pressed',String(phase===.5));
 $('tail').setAttribute('aria-pressed',String(phase===1));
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
   focus=pair?(lips()?lipView:widePair()?[31,3,0,105]:[19,5,0,58]):sounds[sound][4];
   if(cut&&lips()){yaw=0;focus=[-10,-1,0,45]}
   if(!cut&&!lips()){yaw=-.68;pitch=.15;focus=widePair()||(!pair&&kana[sound].back)?[34,2,0,109]:[22,3,0,80]}
 }
 if(view==='lower')focus=[30,-13,0,104];
 if(view==='front')focus=[36,-8,0,116];
 if(view==='whole')focus=lips()?[38,-8,0,118]:[38,0,0,132];
 if(cut&&view==='whole')focus=lips()?[39,-8,0,125]:[40,-8,0,122];
 if(view==='top')focus=[38,-8,0,89];
}
function preset(name){
 view=name;camera();
 enabled=new Set(view==='lower'?['tongue','gum','teeth','floor']:view==='top'?['tongue']:view==='close'?(lips()?['lip']:widePair()||(!pair&&kana[sound].back)?['tongue','roof','soft','teeth','lip']:pair||kana[sound].nasal?['tongue','roof','soft','teeth']:['tongue','roof']):parts);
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
 if(phase===value){
   if(!reduced.matches&&effects&&!blind){
     refreshEffect();
     if(cut&&marks()&&['sh','hy'].includes(kana[sound].type))drawSoon(true);
   }
   return;
 }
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
   const x=(kana[sound].type==='hy'?23:14)+i*.5,a=lower(x),b=upper(x);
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
 if(effects){
   ctx.save();ctx.clip();
   ctx.beginPath();
   for(const [x,y] of path){
     const [u,v]=cam.point(x,y,0);
     ctx.lineTo(u,v);
   }
   ctx.strokeStyle='#075069';ctx.lineWidth=Math.max(1.5,cam.scale*.33);
   ctx.setLineDash([cam.scale*1.6,cam.scale*2.3]);
   ctx.lineDashOffset=reduced.matches?0:(elapsed%440)/440*cam.scale*3.9;
   ctx.stroke();ctx.restore();
 }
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
 if(marks()&&kana[sound].type==='f')lipGuide(meshes,cam,ids,w,h,frame.data,phase,cut,yaw,pitch);
 ctx.putImageData(frame,0,0);
 const guide=(phase===.5||effects&&phase>.45&&phase<.55)&&['sh','hy'].includes(kana[sound].type)&&cut&&enabled.has('tongue')&&enabled.has('roof')&&Math.abs(yaw)<.85&&Math.abs(pitch)<.58;
 if(!marks())return;
 if(guide)gapGuide(cam);
 const key='tongue';
 if(sounds[sound][3]&&!isVowel()&&!kana[sound].lips&&!lips()&&phase===.5&&enabled.has(key)&&cut&&(view==='whole'||view==='close')&&Math.abs(yaw)<1.8&&Math.abs(pitch)<.58){
   const [x,y]=cam.point(...sounds[sound][3]);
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
for(const dialog of [panel,picker,$('cueKey')])dialog.addEventListener('click',event=>{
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
page=kana[sound].group;setAxis('kana');preset('whole');
if(Object.hasOwn(pairs,entry))enterPair(entry);
new ResizeObserver(()=>drawSoon()).observe(canvas);
