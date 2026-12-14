# 日本語の口の動き　139項目の検品記録

2026年12月14日　**教師・音声学担当者の検討用。授業使用は未承認。**

[模型を開く](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#ka)　｜　[前回の13音](ARTICULATION_3D_REVIEW.md)　｜　[品質計画](ARTICULATION_3D_QUALITY_PLAN.md)　｜　[例語と録音の出典](../sources/WORDS.md)

## 先生が最初に試すこと

1. [か・きゃ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#ka-kya)を開き、上部の2つのかなを交互に押す。舌の前の高さを見比べる。模型を動かして見失ったときは「戻す」を押す。
2. [か・こ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#ka-ko)では「母音」を押してから切り替える。子音のときは同じ形。発音の終わりで唇と舌が変わる。
3. 「形だけ」を押して、かな・例語・目印を隠す。「かな表示」で戻す。「×」は比較を終了する。
4. 別の組は「くらべる」→「2つ選ぶ」→1つ目→2つ目。単音に戻ると上部のかなから一覧を開ける。録音を聞くと模型は止まる。例語をもう一度押せば音声を止められる。

| 操作 | 最短の押下数 | 確認したいこと |
|---|---:|---|
| 単音画面で同じ欄の音へ | 2 | かな→目的の音。別の欄なら1回追加 |
| よく使う3組を表示 | 2 | 「くらべる」→ふ・ま／う・お／ち・つ |
| 任意の組 | 4 | 同じ欄の場合。欄の移動とスクロールは別 |
| 拡大・回転を戻す、左右を切り替える、再生を止める | 各1 | いずれもマウスだけで操作できる |

押下数は画面構成から数えた値。初見の先生が迷わないか、どのくらい時間がかかるかは未確認。

## 今回の範囲と根拠

- 3Dの従来13項目を含め、基本46字、濁音・半濁音25字、拗音33組、っ・ー・ゔの3項目、外来語の32組。最初の107項目はかなの表示を切り替えられる。外来音欄はカタカナ固定。小さい「ゃ・ゅ・ょ」等は組み合わせて表示する。歴史的仮名、自由な外来語表記、方言別の異音は範囲外。2Dの母語別比較は別機能。
- 表記から模型を一意に選べるようにした。共通語の「お・を」「じ・ぢ」「ず・づ」は動作を共有。「は」「へ」は語頭の例で、助詞の読みは「わ」「え」で見る。「が」「ざ」「じ」等は発話位置による別の実現がある。
- [追加資料](../sources/KANA.md)と[従来の台帳](../sources/CATALOG.md)から、調音器官、閉鎖・狭め、開放、鼻音のときの軟口蓋、後続母音への移行を決めた。舌の左右の接触は正中断面だけでは分からない。接触資料からすきまの高さを逆算していない。歯列の補填、唇の強調、左右対称化、形の補間は[設計上の仮定](ARTICULATION_3D.md)。
- 立体・断面で139組、計278ファイル。静止形はGitの内容で数えると60種類。例として「か・こ」は同じ閉鎖形を保存し、アプリで後続母音を切り替える。静止GLBに発音の時間情報はない。旧版の26ファイルは[改修前の版](https://github.com/testeste55555/pronunciation_comparision_practice/tree/83e012a595c7eb4a5a99adfe7bbe0a1ccf88a9e4/site/models)から変更なし。
- 録音101件は単語の試聴用。基本側の「にゃ・ひゅ・みゅ・びゅ・ぴゃ・ぴゅ・ゔ」と外来音欄の「フェ」以外の31組は文字例のみ。配布条件と内容を確認できる録音に限り採用する。長さ、声質、アクセント、無声化、語中の子音の実現は未監修。録音と模型は同期しない。

## 同じ方向・倍率で見る

以下は本体の生成・描画関数を用いた静止画。各組内で構図と表示部位を固定し、補助色と目印を消した。左から順に記載。実測映像との重ね合わせではない。

**か／きゃ／が**　奥で閉じる。中央は舌の前方も上げる。声帯を表示しないため、左右の清濁を視覚だけで当てさせない。

![か・きゃ・がの断面](review/kana-back.png)

**な／にゃ／てんきの「ん」**　閉鎖位置が前から奥へ移る。全て軟口蓋を下げる。右端を語末の「ん」に一般化しない。

![な・にゃ・んの断面](review/kana-nasal.png)

**ぱ／ば／ま**　両唇の閉鎖は同じ。「ま」は後方の軟口蓋を下げた。正面だけでは判断できないため、比較中に全体の断面へ移る。

![ぱ・ば・まの断面](review/kana-lip.png)

**ファ／ぱ／ま**　正面は中央のすきまを見る。「ファ」は日本語で両唇を近づける例。歯と唇を使う発音の手本ではない。

![両唇の狭めと閉鎖](review/kana-loan.png)

**ティの閉鎖／ちの閉鎖／ちの摩擦**　「ち」では閉じた直後に狭い通路を残す。ティとちは共通の母音へ移る。

![破裂音と破擦音の比較](review/kana-ti.png)

**きって**　「き」の終わり／「っ」で閉鎖を維持／「て」の母音。途中に「う」を挟まない。「いっしょ」のような摩擦音の前には当てはめない。

![きっての三段階](review/kana-sokuon.png)

**ビーだま**　両唇の閉鎖／「ビ」の母音／「ー」で同じ母音を保つ。動きが止まって見えても母音を伸ばす。

![ビーだまの長音](review/kana-long.png)

## 技術検品

[139項目の初回検査](https://github.com/testeste55555/pronunciation_comparision_practice/actions/runs/49212469841)は18件合格、失敗・スキップ各0。[最新の検査履歴](https://github.com/testeste55555/pronunciation_comparision_practice/actions/workflows/pages.yml)では後続母音を保つ操作と録音台帳の自動照合を追加した。

| 対象 | 検査内容と結果 |
|---|---|
| [形状](../tests/articulation.test.mjs) | 139項目×立体・断面×静止・動作中×5時点と、破擦音21項目の摩擦時を加えた2,864条件。面、法線、辺、GLBの範囲。278ファイルの形状と生成結果が一致 |
| 調音 | 固定した上歯・硬口蓋、歯と舌の頂点、閉鎖と狭め、鼻音時の軟口蓋下降、同音の一致、促音の閉鎖と長音の持続を検査。全組織の衝突や発音の正しさを保証する検査ではない |
| [画面](../tests/atlas-browser.test.mjs) | GitHub ActionsのChrome。起動サイズ1280×720、1024×768、390×844。全139項目を両表示で選択し、例語とURL、観察段階、選択の保持を確認。通常と定番の比較で模型領域が画面高の67%超 |
| 比較 | 9,591組のカメラ設定を5視点×2表示で計算し、左右の向き・倍率・中心・表示部位が一致。全組の実画面を目視したわけではない。ブラウザでは定番3組と任意の組を抽出して操作 |
| 録音 | 101件とも元のGitオブジェクトとバイト数・SHAが一致。Chromeで復号・長さ・信号の有無を確認。聞き取りやすさは未評価 |
| 修正履歴 | 初回の高速連打試験で「りゅ」のURL照合に失敗。検査をChromeの別セッションに分割し、同じ項目を省かずに再試験。極端な高速連打は保証しない。更新はGitHub内のみ。外部スクリプト、マイク利用、学習記録の送信を追加していない |

## 人による確認に渡す項目

監修者には各行ごとに、対象版・形状・動作・声かけ・録音・使用範囲・役割・日付の記録を依頼する。以下は実施手順であり、実測結果は未確認。監修が済んだ項目だけを対象にする。

| 観点 | 試し方 | 記録 |
|---|---|---|
| pre-A1 | まず無言で「ふ・ま」を正面から提示。「形だけ」にし、同じ形を指してもらう | 前列と最後列の人数、補助色の有無で変わった人数 |
| A1 | 「か・きゃ」を同じ向きで再生。教師が一度示し、一拍でまねてもらう | 形の選択と発音の再現を別々に記録 |
| A2 | 「きて・きって」を教師が実演。閉鎖を保つところを見てから、聞き手に順番を知らせず言い分ける | 模倣前後の聞き分け人数。語彙を知っているか事前に確認 |
| PCに不慣れな教師 | 目的の音を探す、2項目を比べる、回転を戻す、録音停止、元の音へ復帰 | 迷った箇所、実押下数、所要時間。投影環境と最後列の見え方 |

5〜10人を想定し、指さしで8割を初回の目安とする。分母と実人数を残し、個人の氏名、顔、録音は集めない。指さしが通っても再現できないときは、実演と声かけを見直す。声帯の動き、気流量、アクセントは形の採点に使わない。

## 139項目の参照表

左端は模型への直通リンク。資料欄は[追加資料の記号](../sources/KANA.md)と[初期資料のID](../sources/CATALOG.md)。MU欄は[国語研の付録1](https://rtmridb.ninjal.ac.jp/Introduction-to-the-rtMRIDB_v2-en.pdf#page=27)で表記の一致を確認した97件の検索用番号（SLIDE・SER）。「—」はMU1〜4で同じ見出しを確認できない項目。「ン」は単独の見出しで「てんき」と発話条件が異なる。番号は動画の閲覧・輪郭の実測・話者間の一致を示さない。

### 基本46字

| 開く | 観察点 | 例語 | 資料 | MU | 静止模型 |
|---|---|---|---|---|---|
| [あ・ア](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#a) | 口を大きく開ける | [あめ](../site/assets/audio/public/a.mp3) | T01 | MU1・1 | [立体](../site/models/a.glb)・[断面](../site/models/a-section.glb) |
| [い・イ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#i) | 舌の前の方を高くする | [いぬ](../site/assets/audio/public/i.mp3) | T01 | MU1・2 | [立体](../site/models/i.glb)・[断面](../site/models/i-section.glb) |
| [う・ウ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#u) | 唇を強く突き出さない | [うみ](../site/assets/audio/public/u.mp3) | T01 | MU1・3 | [立体](../site/models/u.glb)・[断面](../site/models/u-section.glb) |
| [え・エ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#e) | 「い」より口を開ける | [えき](../site/assets/audio/public/e.mp3) | T01 | MU1・4 | [立体](../site/models/e.glb)・[断面](../site/models/e-section.glb) |
| [お・オ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#o) | 唇を丸める | [おと](../site/assets/audio/public/o.mp3) | T01 | MU1・5 | [立体](../site/models/o.glb)・[断面](../site/models/o-section.glb) |
| [か・カ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#ka) | 舌の奥で閉じる → あ | [かさ](../site/assets/audio/public/ka.mp3) | B・C | MU1・10 | [立体](../site/models/ka.glb)・[断面](../site/models/ka-section.glb) |
| [き・キ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#ki) | 舌の奥で閉じる → い | [き](../site/assets/audio/public/ki.mp3) | B・C・D | MU1・11 | [立体](../site/models/ki.glb)・[断面](../site/models/ki-section.glb) |
| [く・ク](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#ku) | 舌の奥で閉じる → う | [くち](../site/assets/audio/public/ku.mp3) | B・C | MU1・12 | [立体](../site/models/ku.glb)・[断面](../site/models/ku-section.glb) |
| [け・ケ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#ke) | 舌の奥で閉じる → え | [け](../site/assets/audio/public/ke.mp3) | B・C | MU1・13 | [立体](../site/models/ke.glb)・[断面](../site/models/ke-section.glb) |
| [こ・コ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#ko) | 舌の奥で閉じる → お | [こえ](../site/assets/audio/public/ko.mp3) | B・C | MU1・14 | [立体](../site/models/ko.glb)・[断面](../site/models/ko-section.glb) |
| [さ・サ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#sa) | 歯ぐきの近くにすきまを作る → あ | [さかな](../site/assets/audio/public/sa.mp3) | B・P01 | MU1・19 | [立体](../site/models/sa.glb)・[断面](../site/models/sa-section.glb) |
| [し・シ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#shi) | 舌の前の方を上げる → い | [した](../site/assets/audio/public/shi.mp3) | T03・P05 | MU1・20 | [立体](../site/models/shi.glb)・[断面](../site/models/shi-section.glb) |
| [す・ス](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#su) | 歯ぐきの近くにすきまを作る → う | [すし](../site/assets/audio/public/su.mp3) | B・P01 | MU1・21 | [立体](../site/models/su.glb)・[断面](../site/models/su-section.glb) |
| [せ・セ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#se) | 歯ぐきの近くにすきまを作る → え | [せかい](../site/assets/audio/public/se.mp3) | B・P01 | MU1・22 | [立体](../site/models/se.glb)・[断面](../site/models/se-section.glb) |
| [そ・ソ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#so) | 歯ぐきの近くにすきまを作る → お | [そら](../site/assets/audio/public/so.mp3) | B・P01 | MU1・23 | [立体](../site/models/so.glb)・[断面](../site/models/so-section.glb) |
| [た・タ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#ta) | 舌先を当てて離す → あ | [たまご](../site/assets/audio/public/ta.mp3) | T05・P01 | MU2・1 | [立体](../site/models/ta.glb)・[断面](../site/models/ta-section.glb) |
| [ち・チ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#chi) | 舌の前の方を当てて少し離す → い | [ちず](../site/assets/audio/public/chi.mp3) | T05・P01 | MU2・2 | [立体](../site/models/chi.glb)・[断面](../site/models/chi-section.glb) |
| [つ・ツ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#tsu) | 上の歯ぐきで閉じて少し離す → う | [つぎ](../site/assets/audio/public/tsu.mp3) | T05・P01 | MU2・3 | [立体](../site/models/tsu.glb)・[断面](../site/models/tsu-section.glb) |
| [て・テ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#te) | 舌を歯ぐきに当てて離す → え | [て](../site/assets/audio/public/te.mp3) | T05・P01 | MU2・4 | [立体](../site/models/te.glb)・[断面](../site/models/te-section.glb) |
| [と・ト](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#to) | 舌を歯ぐきに当てて離す → お | [とけい](../site/assets/audio/public/to.mp3) | T05・P01 | MU2・5 | [立体](../site/models/to.glb)・[断面](../site/models/to-section.glb) |
| [な・ナ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#na) | 舌を歯ぐきに当てる → あ | [なつ](../site/assets/audio/public/na.mp3) | B・C | MU2・10 | [立体](../site/models/na.glb)・[断面](../site/models/na-section.glb) |
| [に・ニ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#ni) | 舌の前の方を広くつける → い | [にく](../site/assets/audio/public/ni.mp3) | B・D | MU2・11 | [立体](../site/models/ni.glb)・[断面](../site/models/ni-section.glb) |
| [ぬ・ヌ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#nu) | 舌を歯ぐきに当てる → う | [ぬの](../site/assets/audio/public/nu.mp3) | B・C | MU2・12 | [立体](../site/models/nu.glb)・[断面](../site/models/nu-section.glb) |
| [ね・ネ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#ne) | 舌を歯ぐきに当てる → え | [ねこ](../site/assets/audio/public/ne.mp3) | B・C | MU2・13 | [立体](../site/models/ne.glb)・[断面](../site/models/ne-section.glb) |
| [の・ノ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#no) | 舌を歯ぐきに当てる → お | [のむ](../site/assets/audio/public/no.mp3) | B・C | MU2・14 | [立体](../site/models/no.glb)・[断面](../site/models/no-section.glb) |
| [は・ハ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#ha) | 母音の口で息を出す → あ | [はな](../site/assets/audio/public/ha.mp3) | T02 | MU2・19 | [立体](../site/models/ha.glb)・[断面](../site/models/ha-section.glb) |
| [ひ・ヒ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#hi) | 舌を上あごに近づける → い | [ひと](../site/assets/audio/public/hi.mp3) | T02・P05 | MU2・20 | [立体](../site/models/hi.glb)・[断面](../site/models/hi-section.glb) |
| [ふ・フ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#fu) | 上下の唇を近づける → う | [ふね](../site/assets/audio/public/fu.mp3) | T02・P10 | MU2・21 | [立体](../site/models/fu.glb)・[断面](../site/models/fu-section.glb) |
| [へ・ヘ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#he) | 母音の口で息を出す → え | [へや](../site/assets/audio/public/he.mp3) | T02 | MU2・22 | [立体](../site/models/he.glb)・[断面](../site/models/he-section.glb) |
| [ほ・ホ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#ho) | 母音の口で息を出す → お | [ほん](../site/assets/audio/public/ho.mp3) | T02 | MU2・23 | [立体](../site/models/ho.glb)・[断面](../site/models/ho-section.glb) |
| [ま・マ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#ma) | 唇を閉じてから開く → あ | [まど](../site/assets/audio/public/ma.mp3) | B・T06 | MU3・19 | [立体](../site/models/ma.glb)・[断面](../site/models/ma-section.glb) |
| [み・ミ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#mi) | 上下の唇を閉じる → い | [みず](../site/assets/audio/public/mi.mp3) | B・T06・D | MU3・20 | [立体](../site/models/mi.glb)・[断面](../site/models/mi-section.glb) |
| [む・ム](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#mu) | 上下の唇を閉じる → う | [むし](../site/assets/audio/public/mu.mp3) | B・T06 | MU3・21 | [立体](../site/models/mu.glb)・[断面](../site/models/mu-section.glb) |
| [め・メ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#me) | 上下の唇を閉じる → え | [め](../site/assets/audio/public/me.mp3) | B・T06 | MU3・22 | [立体](../site/models/me.glb)・[断面](../site/models/me-section.glb) |
| [も・モ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#mo) | 上下の唇を閉じる → お | [もり](../site/assets/audio/public/mo.mp3) | B・T06 | MU3・23 | [立体](../site/models/mo.glb)・[断面](../site/models/mo-section.glb) |
| [や・ヤ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#ya) | 「い」に近い形から動かす → あ | [やま](../site/assets/audio/public/ya.mp3) | B | MU1・6 | [立体](../site/models/ya.glb)・[断面](../site/models/ya-section.glb) |
| [ゆ・ユ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#yu) | 「い」に近い形から動かす → う | [ゆき](../site/assets/audio/public/yu.mp3) | B | MU1・7 | [立体](../site/models/yu.glb)・[断面](../site/models/yu-section.glb) |
| [よ・ヨ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#yo) | 「い」に近い形から動かす → お | [よる](../site/assets/audio/public/yo.mp3) | B | MU1・8 | [立体](../site/models/yo.glb)・[断面](../site/models/yo-section.glb) |
| [ら・ラ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#ra) | 舌先を一度だけ当てる → あ | [さら](../site/assets/audio/public/ra.mp3) | T04・P07 | MU4・1 | [立体](../site/models/ra.glb)・[断面](../site/models/ra-section.glb) |
| [り・リ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#ri) | 舌先を一度だけ当てる → い | [りかい](../site/assets/audio/public/ri.mp3) | T04・P07・D | MU4・2 | [立体](../site/models/ri.glb)・[断面](../site/models/ri-section.glb) |
| [る・ル](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#ru) | 舌先を一度だけ当てる → う | [くるま](../site/assets/audio/public/ru.mp3) | T04・P07 | MU4・3 | [立体](../site/models/ru.glb)・[断面](../site/models/ru-section.glb) |
| [れ・レ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#re) | 舌先を一度だけ当てる → え | [れい](../site/assets/audio/public/re.mp3) | T04・P07 | MU4・4 | [立体](../site/models/re.glb)・[断面](../site/models/re-section.glb) |
| [ろ・ロ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#ro) | 舌先を一度だけ当てる → お | [ろく](../site/assets/audio/public/ro.mp3) | T04・P07 | MU4・5 | [立体](../site/models/ro.glb)・[断面](../site/models/ro-section.glb) |
| [わ・ワ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#wa) | 唇の小さな開きから動かす → あ | [わたし](../site/assets/audio/public/wa.mp3) | B | MU4・10 | [立体](../site/models/wa.glb)・[断面](../site/models/wa-section.glb) |
| [を・ヲ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#wo) | 助詞の「を」 | [きをつけて](../site/assets/audio/public/wo.mp3) | T01・A | — | [立体](../site/models/wo.glb)・[断面](../site/models/wo-section.glb) |
| [ん・ン](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#n) | 「てんき」の「ん」 | [てんき](../site/assets/audio/public/n.mp3) | E | MU4・14 | [立体](../site/models/n.glb)・[断面](../site/models/n-section.glb) |

### 濁音・半濁音25字

| 開く | 観察点 | 例語 | 資料 | MU | 静止模型 |
|---|---|---|---|---|---|
| [が・ガ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#ga) | 舌の奥で閉じ、声を出す → あ | [がっこう](../site/assets/audio/public/ga.mp3) | B・C | — | [立体](../site/models/ga.glb)・[断面](../site/models/ga-section.glb) |
| [ぎ・ギ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#gi) | 舌の奥で閉じ、声を出す → い | [ぎんこう](../site/assets/audio/public/gi.mp3) | B・C・D | — | [立体](../site/models/gi.glb)・[断面](../site/models/gi-section.glb) |
| [ぐ・グ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#gu) | 舌の奥で閉じ、声を出す → う | [ぐあい](../site/assets/audio/public/gu.mp3) | B・C | — | [立体](../site/models/gu.glb)・[断面](../site/models/gu-section.glb) |
| [げ・ゲ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#ge) | 舌の奥で閉じ、声を出す → え | [げんき](../site/assets/audio/public/ge.mp3) | B・C | — | [立体](../site/models/ge.glb)・[断面](../site/models/ge-section.glb) |
| [ご・ゴ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#go) | 舌の奥で閉じ、声を出す → お | [ごはん](../site/assets/audio/public/go.mp3) | B・C | — | [立体](../site/models/go.glb)・[断面](../site/models/go-section.glb) |
| [ざ・ザ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#za) | 一度閉じてから、すきまを作る → あ | [ざっし](../site/assets/audio/public/za.mp3) | B・H | MU3・10 | [立体](../site/models/za.glb)・[断面](../site/models/za-section.glb) |
| [じ・ジ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#ji) | 舌の前の方で閉じ、声を出す → い | [じかん](../site/assets/audio/public/ji.mp3) | B・H | MU3・11 | [立体](../site/models/ji.glb)・[断面](../site/models/ji-section.glb) |
| [ず・ズ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#zu) | 一度閉じてから、すきまを作る → う | [ず](../site/assets/audio/public/zu.mp3) | B・H | MU3・12 | [立体](../site/models/zu.glb)・[断面](../site/models/zu-section.glb) |
| [ぜ・ゼ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#ze) | 一度閉じてから、すきまを作る → え | [ぜんぶ](../site/assets/audio/public/ze.mp3) | B・H | MU3・13 | [立体](../site/models/ze.glb)・[断面](../site/models/ze-section.glb) |
| [ぞ・ゾ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#zo) | 一度閉じてから、すきまを作る → お | [ぞう](../site/assets/audio/public/zo.mp3) | B・H | MU3・14 | [立体](../site/models/zo.glb)・[断面](../site/models/zo-section.glb) |
| [だ・ダ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#da) | 歯ぐきで閉じ、声を出す → あ | [だいがく](../site/assets/audio/public/da.mp3) | B・P01 | — | [立体](../site/models/da.glb)・[断面](../site/models/da-section.glb) |
| [ぢ・ヂ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#di) | 舌の前の方で閉じ、声を出す → い | [はなぢ](../site/assets/audio/public/di.mp3) | B・H・A | — | [立体](../site/models/di.glb)・[断面](../site/models/di-section.glb) |
| [づ・ヅ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#du) | 一度閉じてから、すきまを作る → う | [つづく](../site/assets/audio/public/du.mp3) | B・H・A | — | [立体](../site/models/du.glb)・[断面](../site/models/du-section.glb) |
| [で・デ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#de) | 歯ぐきで閉じ、声を出す → え | [でんわ](../site/assets/audio/public/de.mp3) | B・P01 | — | [立体](../site/models/de.glb)・[断面](../site/models/de-section.glb) |
| [ど・ド](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#do) | 歯ぐきで閉じ、声を出す → お | [どうぐ](../site/assets/audio/public/do.mp3) | B・P01 | — | [立体](../site/models/do.glb)・[断面](../site/models/do-section.glb) |
| [ば・バ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#ba) | 唇を閉じて、声を出す → あ | [ばんごう](../site/assets/audio/public/ba.mp3) | B・C | — | [立体](../site/models/ba.glb)・[断面](../site/models/ba-section.glb) |
| [び・ビ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#bi) | 唇を閉じて、声を出す → い | [びじん](../site/assets/audio/public/bi.mp3) | B・C・D | — | [立体](../site/models/bi.glb)・[断面](../site/models/bi-section.glb) |
| [ぶ・ブ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#bu) | 唇を閉じて、声を出す → う | [ぶた](../site/assets/audio/public/bu.mp3) | B・C | — | [立体](../site/models/bu.glb)・[断面](../site/models/bu-section.glb) |
| [べ・ベ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#be) | 唇を閉じて、声を出す → え | [べんとう](../site/assets/audio/public/be.mp3) | B・C | — | [立体](../site/models/be.glb)・[断面](../site/models/be-section.glb) |
| [ぼ・ボ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#bo) | 唇を閉じて、声を出す → お | [ぼうし](../site/assets/audio/public/bo.mp3) | B・C | — | [立体](../site/models/bo.glb)・[断面](../site/models/bo-section.glb) |
| [ぱ・パ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#pa) | 唇を閉じてから開く → あ | [いっぱい](../site/assets/audio/public/pa.mp3) | B・C | MU3・1 | [立体](../site/models/pa.glb)・[断面](../site/models/pa-section.glb) |
| [ぴ・ピ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#pi) | 唇を閉じてから開く → い | [えんぴつ](../site/assets/audio/public/pi.mp3) | B・C・D | MU3・2 | [立体](../site/models/pi.glb)・[断面](../site/models/pi-section.glb) |
| [ぷ・プ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#pu) | 唇を閉じてから開く → う | [きっぷ](../site/assets/audio/public/pu.mp3) | B・C | MU3・3 | [立体](../site/models/pu.glb)・[断面](../site/models/pu-section.glb) |
| [ぺ・ペ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#pe) | 唇を閉じてから開く → え | [すぺいんご](../site/assets/audio/public/pe.mp3) | B・C | MU3・4 | [立体](../site/models/pe.glb)・[断面](../site/models/pe-section.glb) |
| [ぽ・ポ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#po) | 唇を閉じてから開く → お | [さんぽ](../site/assets/audio/public/po.mp3) | B・C | MU3・5 | [立体](../site/models/po.glb)・[断面](../site/models/po-section.glb) |

### 拗音33組

| 開く | 観察点 | 例語 | 資料 | MU | 静止模型 |
|---|---|---|---|---|---|
| [きゃ・キャ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#kya) | 舌の奥で閉じる → あ | [おきゃくさん](../site/assets/audio/public/kya.mp3) | B・C・D | MU1・15 | [立体](../site/models/kya.glb)・[断面](../site/models/kya-section.glb) |
| [きゅ・キュ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#kyu) | 舌の奥で閉じる → う | [きゅう](../site/assets/audio/public/kyu.mp3) | B・C・D | MU1・16 | [立体](../site/models/kyu.glb)・[断面](../site/models/kyu-section.glb) |
| [きょ・キョ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#kyo) | 舌の奥で閉じる → お | [きょう](../site/assets/audio/public/kyo.mp3) | B・C・D | MU1・17 | [立体](../site/models/kyo.glb)・[断面](../site/models/kyo-section.glb) |
| [しゃ・シャ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#sha) | 舌の前の方を上げる → あ | [しゃしん](../site/assets/audio/public/sha.mp3) | T03・P05・D | MU1・24 | [立体](../site/models/sha.glb)・[断面](../site/models/sha-section.glb) |
| [しゅ・シュ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#shu) | 舌の前の方を上げる → う | [しゅみ](../site/assets/audio/public/shu.mp3) | T03・P05・D | MU1・25 | [立体](../site/models/shu.glb)・[断面](../site/models/shu-section.glb) |
| [しょ・ショ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#sho) | 舌の前の方を上げる → お | [しょうゆ](../site/assets/audio/public/sho.mp3) | T03・P05・D | MU1・26 | [立体](../site/models/sho.glb)・[断面](../site/models/sho-section.glb) |
| [ちゃ・チャ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#cha) | 舌の前の方で閉じて少し離す → あ | [おちゃ](../site/assets/audio/public/cha.mp3) | T05・P01・D | MU2・6 | [立体](../site/models/cha.glb)・[断面](../site/models/cha-section.glb) |
| [ちゅ・チュ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#chu) | 舌の前の方で閉じて少し離す → う | [ちゅうい](../site/assets/audio/public/chu.mp3) | T05・P01・D | MU2・7 | [立体](../site/models/chu.glb)・[断面](../site/models/chu-section.glb) |
| [ちょ・チョ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#cho) | 舌の前の方で閉じて少し離す → お | [ちょうど](../site/assets/audio/public/cho.mp3) | T05・P01・D | MU2・8 | [立体](../site/models/cho.glb)・[断面](../site/models/cho-section.glb) |
| [にゃ・ニャ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#nya) | 舌の前の方を広くつける → あ | こんにゃく（文字） | B・D | MU2・15 | [立体](../site/models/nya.glb)・[断面](../site/models/nya-section.glb) |
| [にゅ・ニュ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#nyu) | 舌の前の方を広くつける → う | [にゅうがく](../site/assets/audio/public/nyu.mp3) | B・D | MU2・16 | [立体](../site/models/nyu.glb)・[断面](../site/models/nyu-section.glb) |
| [にょ・ニョ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#nyo) | 舌の前の方を広くつける → お | [にょう](../site/assets/audio/public/nyo.mp3) | B・D | MU2・17 | [立体](../site/models/nyo.glb)・[断面](../site/models/nyo-section.glb) |
| [ひゃ・ヒャ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#hya) | 舌を硬口蓋に近づける → あ | [ひゃく](../site/assets/audio/public/hya.mp3) | T02・P05・D | MU2・24 | [立体](../site/models/hya.glb)・[断面](../site/models/hya-section.glb) |
| [ひゅ・ヒュ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#hyu) | 舌を硬口蓋に近づける → う | ひゅう（文字） | T02・P05・D | MU2・25 | [立体](../site/models/hyu.glb)・[断面](../site/models/hyu-section.glb) |
| [ひょ・ヒョ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#hyo) | 舌を硬口蓋に近づける → お | [ひょう](../site/assets/audio/public/hyo.mp3) | T02・P05・D | MU2・26 | [立体](../site/models/hyo.glb)・[断面](../site/models/hyo-section.glb) |
| [みゃ・ミャ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#mya) | 上下の唇を閉じる → あ | [みゃくはく](../site/assets/audio/public/mya.mp3) | B・T06・D | MU3・24 | [立体](../site/models/mya.glb)・[断面](../site/models/mya-section.glb) |
| [みゅ・ミュ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#myu) | 上下の唇を閉じる → う | みゅーじっく（文字） | B・T06・D | MU3・25 | [立体](../site/models/myu.glb)・[断面](../site/models/myu-section.glb) |
| [みょ・ミョ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#myo) | 上下の唇を閉じる → お | [みょうじ](../site/assets/audio/public/myo.mp3) | B・T06・D | MU3・26 | [立体](../site/models/myo.glb)・[断面](../site/models/myo-section.glb) |
| [りゃ・リャ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#rya) | 舌先を一度だけ当てる → あ | [りゃくず](../site/assets/audio/public/rya.mp3) | T04・P07・D | MU4・6 | [立体](../site/models/rya.glb)・[断面](../site/models/rya-section.glb) |
| [りゅ・リュ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#ryu) | 舌先を一度だけ当てる → う | [りゅう](../site/assets/audio/public/ryu.mp3) | T04・P07・D | MU4・7 | [立体](../site/models/ryu.glb)・[断面](../site/models/ryu-section.glb) |
| [りょ・リョ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#ryo) | 舌先を一度だけ当てる → お | [りょうり](../site/assets/audio/public/ryo.mp3) | T04・P07・D | MU4・8 | [立体](../site/models/ryo.glb)・[断面](../site/models/ryo-section.glb) |
| [ぎゃ・ギャ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#gya) | 舌の奥で閉じ、声を出す → あ | [ぎゃく](../site/assets/audio/public/gya.mp3) | B・C・D | — | [立体](../site/models/gya.glb)・[断面](../site/models/gya-section.glb) |
| [ぎゅ・ギュ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#gyu) | 舌の奥で閉じ、声を出す → う | [ぎゅうにゅう](../site/assets/audio/public/gyu.mp3) | B・C・D | — | [立体](../site/models/gyu.glb)・[断面](../site/models/gyu-section.glb) |
| [ぎょ・ギョ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#gyo) | 舌の奥で閉じ、声を出す → お | [ぎょせん](../site/assets/audio/public/gyo.mp3) | B・C・D | — | [立体](../site/models/gyo.glb)・[断面](../site/models/gyo-section.glb) |
| [じゃ・ジャ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#ja) | 舌の前の方で閉じ、声を出す → あ | [じゃがいも](../site/assets/audio/public/ja.mp3) | B・H・D | MU3・15 | [立体](../site/models/ja.glb)・[断面](../site/models/ja-section.glb) |
| [じゅ・ジュ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#ju) | 舌の前の方で閉じ、声を出す → う | [じゅう](../site/assets/audio/public/ju.mp3) | B・H・D | MU3・16 | [立体](../site/models/ju.glb)・[断面](../site/models/ju-section.glb) |
| [じょ・ジョ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#jo) | 舌の前の方で閉じ、声を出す → お | [じょせい](../site/assets/audio/public/jo.mp3) | B・H・D | MU3・17 | [立体](../site/models/jo.glb)・[断面](../site/models/jo-section.glb) |
| [びゃ・ビャ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#bya) | 唇を閉じて、声を出す → あ | [さんびゃく](../site/assets/audio/public/bya.mp3) | B・C・D | — | [立体](../site/models/bya.glb)・[断面](../site/models/bya-section.glb) |
| [びゅ・ビュ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#byu) | 唇を閉じて、声を出す → う | いんたびゅー（文字） | B・C・D | — | [立体](../site/models/byu.glb)・[断面](../site/models/byu-section.glb) |
| [びょ・ビョ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#byo) | 唇を閉じて、声を出す → お | [びょういん](../site/assets/audio/public/byo.mp3) | B・C・D | — | [立体](../site/models/byo.glb)・[断面](../site/models/byo-section.glb) |
| [ぴゃ・ピャ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#pya) | 唇を閉じてから開く → あ | ろっぴゃく（文字） | B・C・D | MU3・6 | [立体](../site/models/pya.glb)・[断面](../site/models/pya-section.glb) |
| [ぴゅ・ピュ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#pyu) | 唇を閉じてから開く → う | こんぴゅーたー（文字） | B・C・D | MU3・7 | [立体](../site/models/pyu.glb)・[断面](../site/models/pyu-section.glb) |
| [ぴょ・ピョ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#pyo) | 唇を閉じてから開く → お | [はっぴょう](../site/assets/audio/public/pyo.mp3) | B・C・D | MU3・8 | [立体](../site/models/pyo.glb)・[断面](../site/models/pyo-section.glb) |

### 促音・長音・ゔ

| 開く | 観察点 | 例語 | 資料 | MU | 静止模型 |
|---|---|---|---|---|---|
| [っ・ッ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#q) | 「きって」の「っ」 | [きって](../site/assets/audio/public/q.mp3) | F | — | [立体](../site/models/q.glb)・[断面](../site/models/q-section.glb) |
| [ー](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#long) | 「ビーだま」の「ー」 | [びーだま](../site/assets/audio/public/long.mp3) | F | — | [立体](../site/models/long.glb)・[断面](../site/models/long-section.glb) |
| [ゔ・ヴ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#vu) | 外来語の「ヴ」 | でじゃゔ（文字） | G | — | [立体](../site/models/vu.glb)・[断面](../site/models/vu-section.glb) |

### 外来語の32組

| 開く | 観察点 | 例語 | 資料 | MU | 静止模型 |
|---|---|---|---|---|---|
| [シェ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#she) | 舌の前の方を上げる → え | シェフ（文字） | T03・P05・J | MU1・27 | [立体](../site/models/she.glb)・[断面](../site/models/she-section.glb) |
| [ジェ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#je) | 舌の前の方で閉じ、声を出す → え | ジェル（文字） | B・H・J | MU3・18 | [立体](../site/models/je.glb)・[断面](../site/models/je-section.glb) |
| [チェ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#che) | 舌の前の方で閉じて少し離す → え | チェック（文字） | T05・P01・J | MU2・9 | [立体](../site/models/che.glb)・[断面](../site/models/che-section.glb) |
| [ツァ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#tsa) | 歯ぐき付近で閉じ、少し離す → あ | モーツァルト（文字） | T05・P01・J | — | [立体](../site/models/tsa.glb)・[断面](../site/models/tsa-section.glb) |
| [ツェ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#tse) | 歯ぐき付近で閉じ、少し離す → え | フィレンツェ（文字） | T05・P01・J | — | [立体](../site/models/tse.glb)・[断面](../site/models/tse-section.glb) |
| [ツォ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#tso) | 歯ぐき付近で閉じ、少し離す → お | カンツォーネ（文字） | T05・P01・J | — | [立体](../site/models/tso.glb)・[断面](../site/models/tso-section.glb) |
| [ティ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#ti) | 舌を歯ぐきに当てて離す → い | ティッシュ（文字） | T05・P01・J | MU4・20 | [立体](../site/models/ti.glb)・[断面](../site/models/ti-section.glb) |
| [ディ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#dhi) | 歯ぐきで閉じ、声を出す → い | ディスク（文字） | B・P01・J | MU4・23 | [立体](../site/models/dhi.glb)・[断面](../site/models/dhi-section.glb) |
| [ファ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#fa) | 唇の中央にすきまを残す → あ | ファイル（文字） | T02・P10・J | MU4・15 | [立体](../site/models/fa.glb)・[断面](../site/models/fa-section.glb) |
| [フィ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#fi) | 唇の中央にすきまを残す → い | フィルター（文字） | T02・P10・J | MU4・16 | [立体](../site/models/fi.glb)・[断面](../site/models/fi-section.glb) |
| [フェ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#fe) | 唇の中央にすきまを残す → え | [エッフェルトウ](../site/assets/audio/public/fe.mp3) | T02・P10・J | MU4・17 | [立体](../site/models/fe.glb)・[断面](../site/models/fe-section.glb) |
| [フォ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#fo) | 唇の中央にすきまを残す → お | フォークリフト（文字） | T02・P10・J | MU4・18 | [立体](../site/models/fo.glb)・[断面](../site/models/fo-section.glb) |
| [デュ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#dyu) | 歯ぐきで閉じ、声を出す → う | デュエット（文字） | B・P01・D・J | — | [立体](../site/models/dyu.glb)・[断面](../site/models/dyu-section.glb) |
| [イェ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#ye) | 「い」に近い形から動かす → え | イェール（文字） | B・J | MU1・9 | [立体](../site/models/ye.glb)・[断面](../site/models/ye-section.glb) |
| [ウィ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#wi) | 唇の小さな開きから動かす → い | ウィンドウ（文字） | B・J | MU4・11 | [立体](../site/models/wi.glb)・[断面](../site/models/wi-section.glb) |
| [ウェ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#we) | 唇の小さな開きから動かす → え | ウェブ（文字） | B・J | MU4・12 | [立体](../site/models/we.glb)・[断面](../site/models/we-section.glb) |
| [ウォ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#who) | 唇の小さな開きから動かす → お | ウォーター（文字） | B・J | MU4・13 | [立体](../site/models/who.glb)・[断面](../site/models/who-section.glb) |
| [クァ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#kwa) | 舌の奥をつけ、唇も狭める → あ | クァルテット（文字） | B・J | — | [立体](../site/models/kwa.glb)・[断面](../site/models/kwa-section.glb) |
| [クィ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#kwi) | 舌の奥をつけ、唇も狭める → い | クィンテット（文字） | B・J | — | [立体](../site/models/kwi.glb)・[断面](../site/models/kwi-section.glb) |
| [クェ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#kwe) | 舌の奥をつけ、唇も狭める → え | クェスチョン（文字） | B・J | — | [立体](../site/models/kwe.glb)・[断面](../site/models/kwe-section.glb) |
| [クォ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#kwo) | 舌の奥をつけ、唇も狭める → お | クォーツ（文字） | B・J | — | [立体](../site/models/kwo.glb)・[断面](../site/models/kwo-section.glb) |
| [グァ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#gwa) | 舌の奥をつけ、唇を狭めて声を出す → あ | グァム（文字） | B・J | — | [立体](../site/models/gwa.glb)・[断面](../site/models/gwa-section.glb) |
| [ツィ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#tsi) | 歯ぐき付近で閉じ、少し離す → い | ティツィアーノ（文字） | T05・P01・J | — | [立体](../site/models/tsi.glb)・[断面](../site/models/tsi-section.glb) |
| [トゥ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#tu) | 舌を歯ぐきに当てて離す → う | トゥールーズ（文字） | T05・P01・J | MU4・21 | [立体](../site/models/tu.glb)・[断面](../site/models/tu-section.glb) |
| [ドゥ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#dhu) | 歯ぐきで閉じ、声を出す → う | ヒンドゥー（文字） | B・P01・J | MU4・24 | [立体](../site/models/dhu.glb)・[断面](../site/models/dhu-section.glb) |
| [ヴァ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#va) | 唇を閉じて、声を出す（バ行の例） → あ | ヴァイオリン（文字） | B・C・J | — | [立体](../site/models/va.glb)・[断面](../site/models/va-section.glb) |
| [ヴィ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#vi) | 唇を閉じて、声を出す（バ行の例） → い | ヴィーナス（文字） | B・C・D・J | — | [立体](../site/models/vi.glb)・[断面](../site/models/vi-section.glb) |
| [ヴェ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#ve) | 唇を閉じて、声を出す（バ行の例） → え | ヴェール（文字） | B・C・J | — | [立体](../site/models/ve.glb)・[断面](../site/models/ve-section.glb) |
| [ヴォ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#vo) | 唇を閉じて、声を出す（バ行の例） → お | ヴォーカル（文字） | B・C・J | — | [立体](../site/models/vo.glb)・[断面](../site/models/vo-section.glb) |
| [テュ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#tyu) | 舌を歯ぐきに当てて離す → う | テューバ（文字） | T05・P01・D・J | — | [立体](../site/models/tyu.glb)・[断面](../site/models/tyu-section.glb) |
| [フュ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#fyu) | 唇の中央にすきまを残す → う | フュージョン（文字） | T02・P10・D・J | — | [立体](../site/models/fyu.glb)・[断面](../site/models/fyu-section.glb) |
| [ヴュ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#vyu) | 唇を閉じて、声を出す（バ行の例） → う | インタヴュー（文字） | B・C・D・J | — | [立体](../site/models/vyu.glb)・[断面](../site/models/vyu-section.glb) |
