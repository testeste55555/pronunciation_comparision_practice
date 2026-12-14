# 日本語の調音図鑑と日本語発音の比較図鑑

3D口腔模型を共有する独立した2つのWebアプリです。日本語教師をめざす方は[調音図鑑](https://testeste55555.github.io/pronunciation_comparision_practice/)から、学習者の発話との違いを検討する方は[比較図鑑](https://testeste55555.github.io/pronunciation_comparision_practice/compare/)から開けます。

> **音声学的監修前のため、授業での使用は未承認です。**

## 日本語発音の比較図鑑

[ベトナム語・9例](https://testeste55555.github.io/pronunciation_comparision_practice/compare/#vi/sha) ｜ [セブアノ語・7例](https://testeste55555.github.io/pronunciation_comparision_practice/compare/#ceb/e) ｜ [操作と各例のリンク](docs/COMPARISON.md) ｜ [根拠資料](sources/COMPARISON.md)

共通語の例と比較候補を同じ向き・同じ段階で並べます。発話報告、聞き取り研究、観察仮説を区別しています。口の形は説明用の推定です。

## 日本語の調音図鑑（監修前）

[3Dモデルを開く](https://testeste55555.github.io/pronunciation_comparision_practice/)　｜　[用語を隠して開く](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html?mode=simple)　｜　[従来の2D比較](https://testeste55555.github.io/pronunciation_comparision_practice/teacher.html)

トップページから直接3D模型を開けます。「索引」でかな、調音点、調音法、IPAを入力して検索できます。「硬口蓋 摩擦音」で、ひ・ひゃ・ひゅ・ひょに絞れます。五十音は1行ずつ、検索結果は6件ずつ表示します。調音点と調音法は組み合わせて絞り込めます。「用語」で分類の表示、小図で調音法の効果を切り替えます。小図の「見方」で記号の意味を確認し、「閉鎖」「摩擦」「開放」などのボタンで動きを止めて比較できます。[使い方・分類と例外](sources/PHONETICS.md)

[全139項目の検品・音ごとの資料と模型](docs/KANA_REVIEW.md) ／ [単語録音101件と文字例38件](sources/WORDS.md)

「くらべる」→「2つ選ぶ」で任意の組を作り、同じ向き・倍率のまま切り替えられます。「形だけ」でかなと目印を隠し、「かな表示」で戻します。

[ふ・ま](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#fu-ma) ／ [う・お](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#u-o) ／ [ち・つ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#chi-tsu) ／ [13音の検品記録・改修前後の画像](docs/ARTICULATION_3D_REVIEW.md)

[3Dモデルを開く](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#a)と、上部のかなから基本46字、濁音・半濁音25字、拗音33組、「っ・ー・ゔ」と外来音32組の計139項目を選べます。左右の矢印で前後の音に移れます。初期表示は「切断なし」です。模型の横の「断面」で手前半分を除きます。音や視点を変えても選択は保たれます。「再生」で口の動きを確認できます。右上の「解説・設定」で動きの段階、表示部位、静止模型のGLB保存を選べます。

[参照資料と原図](sources/README.md) ・ [3Dの使い方と設計](docs/ARTICULATION_3D.md) ・ [作業方針](AGENTS.md)

## 公開URL

`https://testeste55555.github.io/pronunciation_comparision_practice/`

## 従来の2D版の試作範囲

- 日本語：東京方言を基礎とする共通語モデル
- 比較候補：北部ベトナム語・ハノイ系
- 比較候補：セブアノ語（Bisaya／Binisaya・Cebu City系）
- 2Dの比較対象音：「し」「ふ」「ら」
- 教師用画面と学習者用画面を分離
- 学習者画面は文字・IPA・専門用語・言語名・操作部品を非表示
- `BroadcastChannel`と`localStorage`による同一ブラウザ内同期

## v0.2の構造改修

- 舌を単純な一図形から、舌根・舌後部・中央部・前部・舌端・舌先の6制御点へ変更
- 母語候補から日本語への移行を、図形の消去・差し替えではなく連続補間へ変更
- 再生倍率を、舌・唇・息・声帯・舌先運動・模倣待機へ共通適用
- 舌先のはじき／震えを、舌全体の移動ではなく舌先・舌端の局所変形へ変更
- 教師画面に「授業使用不可」を明示
- CC0の音声学教育用矢状断図を、固定コミット・ハッシュ照合で教師用基準資料として取得

これは真正性の完成ではなく、**真正な資料と監修値へ差し替えられる構造への移行**です。

## 従来の2D比較の使い方

1. [2D教師画面](https://testeste55555.github.io/pronunciation_comparision_practice/teacher.html)を開きます。
2. 「学習者画面を開く」を押します。
3. 学習者画面をプロジェクターまたは外部ディスプレイへ移動します。
4. 教師画面で比較候補、対象音、提示内容、倍率を選択します。
5. 緊急時は「即時に無地」を使用します。

## 開発とテスト

[作業方針](AGENTS.md)に従ってGitHub上で開発します。GitHub Pagesのワークフローで、JavaScript構文確認、モデル検証、基準資料のハッシュ照合を実行します。

## 音声について

3D画面には[単語の録音例101語](sources/WORDS.md)を収録。模型はスロー再生、音声は静止画で原速試聴です。全件、教材としての適否は未監修です。

教師画面で「し」「ふ」「ら」を選び、発音解説と照合しながら候補録音を個別に試聴できます。録音はブラウザーのメモリー内で扱い、更新時に解除します。承認済みの模範音声は未収録です。ブラウザTTSも正確な発音モデルとして採用していません。

権利・話者同意・公開範囲を確認した音声だけを`site/assets/audio/public/`へ配置します。

## `.gitignore`の設計

公開リポジトリを前提に、`.env`、認証情報、学習者録音、個人情報、未許諾音声、private／staging／raw領域、生成物、ログ、バックアップ等をGit管理対象外としています。Actionsでは`site/`を公開します。ブランチからの公開ではトップの`index.html`から`site/`へ移動します。

## データの扱い

母語別モデルは個人診断ではなく、教師が比較候補として選ぶ仮説です。地域差・個人差を前提とします。

- [`docs/DATA_STATUS.md`](docs/DATA_STATUS.md)
- [`docs/THIRD_PARTY_ASSETS.md`](docs/THIRD_PARTY_ASSETS.md)

構造試作版：v0.2.0
