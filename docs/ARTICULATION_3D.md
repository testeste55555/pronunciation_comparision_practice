# 日本語の調音モデル（教師による検討用）

[教師画面](https://testeste55555.github.io/pronunciation_comparision_practice/)から「3Dで見る」を選択してください。

最初は「全体（切断なし）」で開きます。「正面」は左右の唇と歯列、「舌と下の歯」は上の歯を隠した状態で舌先と下の歯列を観察できます。どちらも正中で切りません。「正中断面」では手前半分を除きます。奥側の歯や唇も見えるため、厳密な一枚のスライス画像とは異なります。「調音部を拡大」は「ふ」で唇だけを正面から、「し・ら」で舌と口蓋の位置関係を横から表示します。黄色の円は子音の観察箇所です。「舌を上から」は舌を単独で表示します。

「再生」で直前から子音、母音へ移ります。初期画面は子音の形を示し、初回の再生は直前から始まります。1倍では約3.45秒で、子音の形を見せるため途中で約0.65秒止めます。実際の発音速度や接触の長さを表すものではありません。音声はありません。

- 「一時停止」「再開」「最初から」「くり返し」と速度選択（0.5倍・1倍・1.5倍）を使えます。図にフォーカスがあるときはスペースキーでも再生と停止ができます。
- 視点の変更中も再生は続きます。音を変えると停止して新しい音の子音を表示します。スライダーで位置を決めた場合はそこから再開できます。
- GLB保存はその時点の静止形状です。再生機能はブラウザ用です。

| 音 | 全体 | 断面 | 観察箇所 |
|---|---|---|---|
| し | [shi.glb](../site/models/shi.glb) | [shi-section.glb](../site/models/shi-section.glb) | 舌前部と口蓋の狭め、舌中央と側縁の高低差 |
| ふ | [fu.glb](../site/models/fu.glb) | [fu-section.glb](../site/models/fu-section.glb) | 唇の中央に残るすきま |
| ら | [ra.glb](../site/models/ra.glb) | [ra-section.glb](../site/models/ra-section.glb) | 舌先の短い接触と開放の一例 |

## 資料と適用した範囲

1. [Maekawa (2023), Articulatory characteristics of the Japanese /r/: A real-time MRI study, Fig. 3 B–C](https://www.internationalphoneticassociation.org/icphs-proceedings/ICPhS2023/full_papers/443.pdf#page=3)。舌の先端部が上がり、接触部の後ろに空間がある形を参考にしました。接触位置や舌の形は一定ではありません。[国立国語研究所の動画解説](https://kotoba.ninjal.ac.jp/qa/yokuaru/qa-246/)も参照できます。
2. [Lim et al. (2019), 3D dynamic MRI of the vocal tract during natural speech, Figs. 2, 4](https://usc-mrel.github.io/Journal/2019/Lim_2019_MRM_p1511.pdf#page=8)。正中矢状断、水平断、前額断の組み合わせから、舌の幅・厚さ・側縁・中央の溝を別々に変える構造を採用しました。英語の発話例で、日本語の座標値には使っていません。
3. [Yoshinaga, Maekawa & Iida (2021), Aeroacoustic differences between the Japanese fricatives [ɕ] and [ç]](https://doi.org/10.1121/10.0003936)。日本語の摩擦音の区別と狭めの考え方に用いました。計測された流量や音圧は再現していません。
4. [東京外国語大学 言語モジュール「ふ」](https://www.coelang.tufs.ac.jp/mt/ja/pmod/practical/03-06-01.php)。両唇で狭めを作る説明を反映しました。「ふ」の唇の立体形状と開き幅は模式的です。

論文の図版や被験者のMRIデータは転載・同梱していません。左右対称の独自形状で、組織ごとの重なりを許した教育用模型です。歯列は片側7歯の単純化です。鼻腔・喉頭・頬や顎骨全体は対象外です。舌と口蓋以外の組織間の接触判定、体積保存、気流解析は行いません。初期・終端の形や中間補間は計測に基づく時間変化ではありません。音声学的監修前につき授業・診断・医療・音響シミュレーションには使えません。

## 実装と再現

- `site/assets/articulation.js` は曲面、描画、GLB出力を含む独立したESモジュールです。依存ライブラリ・外部配信スクリプト・ネットワークへのデータ送信はありません。
- 部位別の閉じたメッシュを作り、正中切断部は別の面で閉じます。GLBはY軸上向き、右手系で、1モデル単位を便宜的に0.001 mに変換しています。実寸を保証しません。
- `node --test tests/articulation.test.mjs` でメッシュ、法線、辺、ファイル構造、保存モデルの再現性を検査します。GLBは画面に選択した状態を静止形状として保存します。スライダーやハイライトはファイルに含みません。
