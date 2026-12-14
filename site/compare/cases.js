// Every target and its comparison use a shared coordinate system.
// An evidence category is mandatory. No language profile is a diagnosis.
export const references={
 V1:['ホアン・アイン・ティほか｜日本語・ベトナム語の音声特徴の対照研究（研究結果 2）','https://sumitomo.or.jp/pdf/jare/17_jare_seika/jare17-63.pdf'],
 V2:['川﨑・田中・ギエム（2024）｜歯擦音のL2発話の音響的分析','https://www.jcss.gr.jp/meetings/jcss2024/proceedings/pdf/JCSS2024_P-3-35.pdf'],
 V3:['Kirby（2011）｜Vietnamese (Hanoi)・子音表','https://www.phonetik.uni-muenchen.de/~jkirby/docs/kirby2011vietnamese.pdf#page=2'],
 V4:['木村｜VT法による日本語学習者の発音指導・矯正（ツの指導例）','https://takushoku-u.repo.nii.ac.jp/record/358/files/nk0005_02.pdf#page=14'],
 C1:['丸島 歩（2016）｜セブアノ語を母語とする日本語学習者の母音知覚に関する予備的考察','https://www.lingua.tsukuba.ac.jp/ippan/TWPL0/TWPL09_35/2_Marushima2016.pdf'],
 C2:['Bunye & Yap｜Cebuano Grammar Notes・Phonology','https://www.jstor.org/content/oa_book_monograph/j.ctv9hvsjd'],
 C3:['PHOIBLE 2.0｜Cebuano, GM 1692・子音表','https://phoible.org/inventories/view/1692'],
 JP:['日本語の模型・出典と限界','https://github.com/testeste55555/pronunciation_comparision_practice/blob/main/sources/PHONETICS.md']
};
export const levels={
 speech:['発話報告','日本語の発話で報告された聞こえ方。口の中の動きは説明用の推定です。'],
 perception:['聞き取り研究','研究で確認されたのは聞き分けです。口の動きや発音の傾向は未確認です。'],
 example:['観察仮説','本人の発話で同じ特徴が聞こえるときだけ、比較の手がかりにしてください。']
};
const sCase={
 key:'shi',target:'shi',other:'su',variant:'si',level:'example',heard:'スィに近い',focus:'tongue',
 left:'前歯に近い位置で狭める',right:'少し奥で舌の前を上げる',
 cue:'舌の位置を少し奥へ。息が通るすきまを残します。',
 say:'したの まえを あげて、しー。'
};
function front(target,other,name,stop){
 return {key:target,target,other,level:'speech',refs:stop?['V1']:['V1','V2'],heard:name+'に近い',focus:'tongue',
 left:stop?'歯茎で閉じて開く':'歯茎付近で狭める',right:stop?'歯茎の少し奥で閉じて開く':'歯茎の少し奥で狭める',
 cue:stop?'閉じる場所を少し奥へ。開いた直後に細いすきまを作ります。':'舌の前の面を少し高くし、狭める場所を奥へ移します。',
 say:stop?'したを つけて、すこし はなします。':'したの まえを あげて、いきを だします。',
 note:'音読調査と教師への聞き取りで報告された組です。'+(stop?'両側とも、閉鎖を伴う発音例を示します。語中では摩擦だけになる場合もあります。':'「さ・しゃ」の音響研究では、区別に使う手がかりに個人差もありました。')};
}
function tsu(other){
 const front=other==='su';
 return {key:'tsu-'+other,target:'tsu',other,level:'example',refs:['V4'],heard:front?'すに近い':'ちゅに近い',focus:'tongue',
 left:front?'すきまを残したまま':'歯茎の奥で閉じる',right:'歯茎で閉じてから狭める',
 cue:front?'息を一度止めてから、細く出します。':'舌を当てる場所を上の前歯のすぐ後ろへ移します。',
 say:front?'いちど とめて、つ。':'はの うしろで、つ。',
 note:'複数の母語を扱う指導報告の比較例です。ベトナム語話者だけに生じる特徴や頻度を示していません。'};
}
function vowel(target,other,left,right,say){
 return {target,other,key:target,focus:'vowel',level:'perception',refs:['C1'],heard:({e:'え',i:'い',o:'お',u:'う'})[other]+'との対照',left,right,
 cue:'まず聞き分けを確認し、次に本人の発音で同じ違いがあるか確かめます。',say,
 note:'初級後半の3名の語彙テストで、イ段とエ段、ウ段とオ段の間に聞き誤りが見られました。ここでは日本語の母音を両側に置き、違いを観察します。取り違える方向も人により異なります。'};
}
export const profiles=[
 {id:'vi',label:'ベトナム語',region:'母語の参照例はハノイ方言。発話報告の対象は資料ごとに異なります。',items:[
  front('sha','sa','さ',false),
  {...sCase,refs:['V2','V3'],note:'「さ・しゃ」の研究を「し」の比較に応用しています。[si] への置き換えを確認した研究ではありません。'},
  {key:'fu',target:'fu',other:'fu',variant:'labiodental',focus:'dental',level:'example',refs:['V3'],heard:'唇と歯',
   left:'上の前歯と下唇を近づける',right:'上唇と下唇を近づける',cue:'上の歯から下唇を離し、両唇の中央に細いすきまを作ります。',say:'はを つけずに、ふー。',
   note:'ハノイ方言の唇歯摩擦音 [f] を手がかりにした比較です。下唇の移動量は模型用の仮定です。'},
  {key:'ra',target:'ra',other:'za',variant:'za-fricative',level:'example',refs:['V3'],heard:'摩擦が続く',focus:'tongue',
   left:'すきまで摩擦を続ける',right:'舌先が一度だけ触れる',cue:'こすれる音が続くときは、舌先を軽く当て、すぐ離します。',say:'いっかい だけ、ら。',
   note:'ハノイ方言の [z] と比較しています。文字の読みから本人の発音を決めつけず、聞こえ方を先に確認します。'},
  tsu('su'),tsu('chu'),front('sho','so','そ',false),front('ja','za','ざ',true),front('jo','zo','ぞ',true)
 ]},
 {id:'ceb',label:'セブアノ語',region:'地域や併用言語によって発音は変わります。フィリピン全体への一般化はできません。',items:[
  vowel('e','i','舌の前が高い','舌の前が少し低い','「い」から すこし あけて、え。'),
  vowel('i','e','少し大きく開く','舌の前を高くする','くちを すこし よこに、い。'),
  vowel('o','u','開きが小さい','少し開いて唇を丸める','くちを まるく、お。'),
  vowel('u','o','唇を丸める','開きを小さくする','くちを ちいさく、う。'),
  {...sCase,refs:['C2'],note:'セブアノ語の子音目録にある /s/ を比較に利用しました。日本語の「し」の発話を測った結果ではありません。'},
  {key:'fu',target:'fu',other:'pu',level:'example',refs:['C2'],heard:'ぷに近い',focus:'lips',left:'両唇を一度閉じる',right:'両唇にすきまを残す',
   cue:'唇が閉じて息が止まるときは、中央をわずかに開けたままにします。',say:'とじないで、ふー。',note:'両唇破裂音 /p/ を比較に使います。借用語や併用言語により別の発音もあり得ます。'},
  {key:'ra',target:'ra',other:'ra',variant:'trill',level:'example',refs:['C3'],heard:'震えが続く',focus:'tongue',
   left:'舌先が繰り返し触れる',right:'舌先が一度だけ触れる',cue:'「再生」で舌先の動きに注目し、触れる回数を一度にします。',say:'かるく いっかい、ら。',note:'子音目録の [r] を参考に、舌先の振動を3回の接触で模式化しました。接触の回数は測定値ではありません。'}
 ]}
];
export function resolve(hash){
 const [lang,key]=hash.replace(/^#/,'').split('/');
 const profile=profiles.find(p=>p.id===lang)||profiles[0];
 return [profile,profile.items.find(item=>item.key===key)||profile.items[0]];
}
export function steps(item){
 if(item.focus==='vowel')return [[0,'直前'],[.5,'母音'],[1,'戻す']];
 if(item.variant==='trill')return [[.35,'手前'],[.5,'接触'],[.65,'直後'],[1,'母音']];
 const aff=['tsu','ja','jo'].includes(item.target);
 return [[0,'直前'],[.5,aff?'閉鎖':'子音'],...(aff?[[.7,'摩擦']]:[]),[1,'母音']];
}
