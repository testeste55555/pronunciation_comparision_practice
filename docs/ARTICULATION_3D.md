# 日本語の調音モデル（教師による検討用）

[トップページ](https://testeste55555.github.io/pronunciation_comparision_practice/)から3D模型が直接開きます。[索引・調音法ごとの模式図と参照資料](../sources/PHONETICS.md)を確認できます。

[3Dモデルを開く](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#a)と、上部のかなから基本46字、濁音・半濁音25字、拗音33組、「っ・ー・ゔ」と外来音32組の計139項目を選べます。左右の矢印で前後の音に移れます。初期表示は「切断なし」です。模型の横の「断面」で手前半分を除きます。音や視点を変えても選択は保たれます。

[全139項目の検品・GLB 278点](KANA_REVIEW.md) ｜ [新規の参照資料と限界](../sources/KANA.md)

「くらべる」→「2つ選ぶ」で任意の2項目を指定できます。子音と母音がある項目同士なら、子音の形と後続母音の形を選べます。拗音は小さいかなまでをひとまとまりで扱います。外来音欄はカタカナで表示します。

「くらべる」から、ふ・ま／う・お／ち・つを選択できます。比較中は向きと拡大率を共有します。「形だけ」で文字のヒントと目印を隠し、「かな表示」で戻します。「ち・つ」では閉鎖と摩擦を直接選べます。[改修前後と13音の検品記録](ARTICULATION_3D_REVIEW.md)を参照してください。

下のメニューで視点を選びます。「正面」は唇と歯列、「舌と下の歯」は上の歯を隠した状態で舌先と下の歯列、「舌を上から」は舌だけを表示します。「調音部を拡大」は「ふ・ま・お」などで唇、ほかの音では舌と口蓋を表示します。「断面」では奥側の歯や唇も見えます。黄色の円は舌の観察位置、「し・ひ」の断面の水色は舌と上あごのすきまです。

「ふ」では中央が閉じて見えないよう、模型の子音時の開き幅を1.45から2.9モデル単位へ広げました。これは見やすさのための強調で実測値ではありません。全体・正面・拡大では画面上で上下の唇に挟まれた範囲、正中断面では切断面の唇の輪郭に挟まれた範囲に水色の目印を表示します。隙間が見えない角度では目印を消します。気流や流量を示す色ではありません。GLBには修正した形状を収録し、目印は含めません。

初期表示は観察する形です。「再生」で母音は直前の形から目標の形を経て元に戻り、子音を含む音は直前から子音、母音へ移ります。「ち・つ」などの破擦音は閉鎖のあとに摩擦の段階も設けました。「解説・設定」から各段階に直接移動できます。1倍の再生は約3.45秒で、途中の形を観察するため一時停止します。実際の発音時間は表していません。「続けて見る」は途中の観察停止を省いた約2.8秒の動きです。録音ボタンでは模型を止め、[単語例](../sources/WORDS.md)を元の速度で聞けます。「ん・っ・ー」は例語の一部を示し、各々の途中の動きが異なります。

- 「一時停止」「再開」「最初から」「くり返し」と速度選択（0.5倍・1倍・1.5倍）を使えます。図にフォーカスがあるときはスペースキーでも再生と停止ができます。
- 視点の変更中も再生は続きます。通常表示では音を変えると停止して新しい音の観察位置を表示します。スライダーで位置を決めた場合はそこから再開できます。
- GLB保存はその時点の静止形状です。再生機能はブラウザ用です。

### 初期13音の抜粋

| 音 | 切断なし | 断面 | 観察箇所 |
|---|---|---|---|
| あ | [a.glb](../site/models/a.glb) | [a-section.glb](../site/models/a-section.glb) | 口を大きく開ける |
| い | [i.glb](../site/models/i.glb) | [i-section.glb](../site/models/i-section.glb) | 舌の前の方を高くする |
| う | [u.glb](../site/models/u.glb) | [u-section.glb](../site/models/u-section.glb) | 唇を前に突き出さない |
| え | [e.glb](../site/models/e.glb) | [e-section.glb](../site/models/e-section.glb) | 「い」より口を開ける |
| お | [o.glb](../site/models/o.glb) | [o-section.glb](../site/models/o-section.glb) | 唇を丸める |
| た | [ta.glb](../site/models/ta.glb) | [ta-section.glb](../site/models/ta-section.glb) | 舌先を当てて離す |
| ち | [chi.glb](../site/models/chi.glb) | [chi-section.glb](../site/models/chi-section.glb) | 舌の前の方を当てて少し離す |
| つ | [tsu.glb](../site/models/tsu.glb) | [tsu-section.glb](../site/models/tsu-section.glb) | 上の歯ぐきで閉じて少し離す |
| ひ | [hi.glb](../site/models/hi.glb) | [hi-section.glb](../site/models/hi-section.glb) | 舌を上あごに近づける |
| ま | [ma.glb](../site/models/ma.glb) | [ma-section.glb](../site/models/ma-section.glb) | 唇を閉じてから開く |
| し | [shi.glb](../site/models/shi.glb) | [shi-section.glb](../site/models/shi-section.glb) | 舌前部と口蓋の狭め、舌中央と側縁の高低差 |
| ふ | [fu.glb](../site/models/fu.glb) | [fu-section.glb](../site/models/fu-section.glb) | 唇の中央に残るすきま |
| ら | [ra.glb](../site/models/ra.glb) | [ra-section.glb](../site/models/ra-section.glb) | 舌先の短い接触と開放の一例 |

## 資料と適用した範囲

1. [Maekawa (2023), Articulatory characteristics of the Japanese /r/: A real-time MRI study, Fig. 3 B–C](https://www.internationalphoneticassociation.org/icphs-proceedings/ICPhS2023/full_papers/443.pdf#page=3)。舌の先端部が上がり、接触部の後ろに空間がある形を参考にしました。接触位置や舌の形は一定ではありません。[国立国語研究所の動画解説](https://kotoba.ninjal.ac.jp/qa/yokuaru/qa-246/)も参照できます。
2. [Lim et al. (2019), 3D dynamic MRI of the vocal tract during natural speech, Figs. 2, 4](https://usc-mrel.github.io/Journal/2019/Lim_2019_MRM_p1511.pdf#page=8)。正中矢状断、水平断、前額断の組み合わせから、舌の幅・厚さ・側縁・中央の溝を別々に変える構造を採用しました。英語の発話例で、日本語の座標値には使っていません。
3. [Yoshinaga, Maekawa & Iida (2021), Aeroacoustic differences between the Japanese fricatives [ɕ] and [ç]](https://doi.org/10.1121/10.0003936)。日本語の摩擦音の区別と狭めの考え方に用いました。計測された流量や音圧は再現していません。
4. [東京外国語大学 言語モジュール「ふ」](https://www.coelang.tufs.ac.jp/mt/ja/pmod/practical/03-06-01.php)。両唇で狭めを作る説明を反映しました。「ふ」の唇の立体形状と開き幅は模式的です。
5. [東京外国語大学「母音」](https://www.coelang.tufs.ac.jp/mt/ja/pmod/practical/01-07-01.php)。口の開き、舌の位置、「う」の唇の形を参考にしました。
6. [国立特別支援教育総合研究所「タ行音とは」](https://forum.nise.go.jp/kotoba/htdocs/index.php?page_id=49)。「た」の閉鎖と「ち・つ」の閉鎖から摩擦への移行を区別しました。
7. [日本大百科全書「音声学」](https://kotobank.jp/word/%E9%9F%B3%E5%A3%B0%E5%AD%A6-41921)。「ま」の両唇の閉鎖と軟口蓋の下降を表現しました。鼻腔は省略しています。

論文の図版や被験者のMRIデータは転載・同梱していません。左右対称の独自形状で、組織ごとの重なりを許した教育用模型です。歯列は片側7歯の単純化です。鼻腔・喉頭・頬や顎骨全体は対象外です。舌と歯は一部の時点で頂点の侵入を検査します。全組織間の衝突判定、体積保存、気流解析は行いません。初期・終端の形や中間補間は計測に基づく時間変化ではありません。音声学的監修前につき授業・診断・医療・音響シミュレーションには使えません。

## 実装と再現

- `site/assets/articulation.js` は曲面、描画、GLB出力を含む独立したESモジュールです。依存ライブラリ・外部配信スクリプト・ネットワークへのデータ送信はありません。
- 部位別の閉じたメッシュを作り、正中切断部は別の面で閉じます。GLBはY軸上向き、右手系で、1モデル単位を便宜的に0.001 mに変換しています。実寸を保証しません。
- `node --test tests/articulation.test.mjs` でメッシュ、法線、辺、ファイル構造、保存モデルの再現性を検査します。GLBは画面に選択した状態を静止形状として保存します。スライダーやハイライトはファイルに含みません。
