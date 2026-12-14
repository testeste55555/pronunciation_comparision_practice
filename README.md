# 発音比較・口腔図アプリ

技能実習生・育成就労生等への日本語発音指導を想定した、教師提示中心の静的Webアプリです。

> **現在はUI・構造確認用仮モデルです。音声学的監修前のため授業には使用できません。**

## 3Dモデル（監修前）

「くらべる」で同じ向き・倍率のまま切り替えられます。「形だけ」でかなと目印を隠し、「かな表示」で戻します。

[ふ・ま](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#fu-ma) ／ [う・お](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#u-o) ／ [ち・つ](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#chi-tsu) ／ [13音の検品記録・改修前後の画像](docs/ARTICULATION_3D_REVIEW.md)

[3Dモデルを開く](https://testeste55555.github.io/pronunciation_comparision_practice/atlas.html#a)と、上部のかなを押して「あ・い・う・え・お」「た・ち・つ・ひ・ま」「し・ふ・ら」の13音を選べます。左右の矢印で前後の音に移れます。初期表示は「切断なし」です。模型の横の「断面」で手前半分を除きます。音や視点を変えても選択は保たれます。「再生」で口の動きを確認できます。右上の「解説・設定」で動きの段階、表示部位、静止模型のGLB保存を選べます。

[参照資料・原図・13音の検索表](sources/README.md) ・ [参照画像・設計・26種類のGLB](docs/ARTICULATION_3D.md) ・ [作業方針](AGENTS.md)

## 公開URL

`https://testeste55555.github.io/pronunciation_comparision_practice/`

## 現在の試作範囲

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

## 使い方

1. 教師用画面を開きます。
2. 「学習者画面を開く」を押します。
3. 学習者画面をプロジェクターまたは外部ディスプレイへ移動します。
4. 教師画面で比較候補、対象音、提示内容、倍率を選択します。
5. 緊急時は「即時に無地」を使用します。

## ローカル起動

```bash
bash ./scripts/fetch_reference_assets.sh
cd site
python -m http.server 8000
```

## テスト

```bash
node --test tests/model.test.mjs
```

GitHub Pagesのワークフローでも、JavaScript構文確認、モデル検証、基準資料のハッシュ照合を実行します。

## 音声について

3D画面には[単語の録音例13語](sources/VOICE.md)を収録。模型はスロー再生、音声は静止画で原速試聴です。全件、教材としての適否は未監修です。

教師画面で「し」「ふ」「ら」を選び、発音解説と照合しながら候補録音を個別に試聴できます。録音はブラウザーのメモリー内で扱い、更新時に解除します。承認済みの模範音声は未収録です。ブラウザTTSも正確な発音モデルとして採用していません。

権利・話者同意・公開範囲を確認した音声だけを`site/assets/audio/public/`へ配置します。

## `.gitignore`の設計

公開リポジトリを前提に、`.env`、認証情報、学習者録音、個人情報、未許諾音声、private／staging／raw領域、生成物、ログ、バックアップ等をGit管理対象外としています。Actionsでは`site/`を公開します。ブランチからの公開ではトップの`index.html`から`site/`へ移動します。

## データの扱い

母語別モデルは個人診断ではなく、教師が比較候補として選ぶ仮説です。地域差・個人差を前提とします。

- [`docs/DATA_STATUS.md`](docs/DATA_STATUS.md)
- [`docs/THIRD_PARTY_ASSETS.md`](docs/THIRD_PARTY_ASSETS.md)

構造試作版：v0.2.0
