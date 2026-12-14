# 日本語発音の比較図鑑

[比較図鑑を開く](https://testeste55555.github.io/pronunciation_comparision_practice/compare/) ｜ [根拠と限界](../sources/COMPARISON.md)

教師志望者向けの[日本語の調音図鑑](https://testeste55555.github.io/pronunciation_comparision_practice/)とは別の入口で使う。どちらも音声学の専門家による監修前の試作。個人の診断・評価や授業での使用は未承認。

## 見方

1. 本人の発話を聞き、対象の日本語音を選ぶ。左は観察の候補、右は共通語の一例。聞こえ方が合わなければ母語名だけで候補を選ばない。
2. 「根拠・使い方」で発話報告、聞き取り研究、観察仮説のどれかを確認する。例えば「しゃ」が「さ」に近く聞こえたら、断面で舌の前の面と上あごの間を見る。
3. 「再生」で左右を同時に動かす。段階のボタンで停止して比べる。「目印」の点線は見てほしい場所の概略。ドラッグまたは模型にフォーカスして方向キーで回転し、「戻す」で視点を戻す。
4. 「やさしい日本語」で説明を短くする。録音は日本語の単語例で、模型の時間とは同期しない。母音では左右それぞれの日本語の語例を聞ける。本人の音声を取得・送信する機能はない。

## 比較ごとのリンク

| 母語 | 目標 | 比較候補 | 根拠 | 資料 |
| --- | --- | --- | --- | --- |
| ベトナム語 | [しゃ](https://testeste55555.github.io/pronunciation_comparision_practice/compare/#vi/sha) | さに近い | 発話報告 | V1・V2 |
| ベトナム語 | [し](https://testeste55555.github.io/pronunciation_comparision_practice/compare/#vi/shi) | スィに近い | 観察仮説 | V2・V3 |
| ベトナム語 | [ふ](https://testeste55555.github.io/pronunciation_comparision_practice/compare/#vi/fu) | 唇と歯 | 観察仮説 | V3 |
| ベトナム語 | [ら](https://testeste55555.github.io/pronunciation_comparision_practice/compare/#vi/ra) | 摩擦が続く | 観察仮説 | V3 |
| ベトナム語 | [つ](https://testeste55555.github.io/pronunciation_comparision_practice/compare/#vi/tsu-su) | すに近い | 観察仮説 | V4 |
| ベトナム語 | [つ](https://testeste55555.github.io/pronunciation_comparision_practice/compare/#vi/tsu-chu) | ちゅに近い | 観察仮説 | V4 |
| ベトナム語 | [しょ](https://testeste55555.github.io/pronunciation_comparision_practice/compare/#vi/sho) | そに近い | 発話報告 | V1・V2 |
| ベトナム語 | [じゃ](https://testeste55555.github.io/pronunciation_comparision_practice/compare/#vi/ja) | ざに近い | 発話報告 | V1 |
| ベトナム語 | [じょ](https://testeste55555.github.io/pronunciation_comparision_practice/compare/#vi/jo) | ぞに近い | 発話報告 | V1 |
| セブアノ語 | [え](https://testeste55555.github.io/pronunciation_comparision_practice/compare/#ceb/e) | いとの対照 | 聞き取り研究 | C1 |
| セブアノ語 | [い](https://testeste55555.github.io/pronunciation_comparision_practice/compare/#ceb/i) | えとの対照 | 聞き取り研究 | C1 |
| セブアノ語 | [お](https://testeste55555.github.io/pronunciation_comparision_practice/compare/#ceb/o) | うとの対照 | 聞き取り研究 | C1 |
| セブアノ語 | [う](https://testeste55555.github.io/pronunciation_comparision_practice/compare/#ceb/u) | おとの対照 | 聞き取り研究 | C1 |
| セブアノ語 | [し](https://testeste55555.github.io/pronunciation_comparision_practice/compare/#ceb/shi) | スィに近い | 観察仮説 | C2 |
| セブアノ語 | [ふ](https://testeste55555.github.io/pronunciation_comparision_practice/compare/#ceb/fu) | ぷに近い | 観察仮説 | C2 |
| セブアノ語 | [ら](https://testeste55555.github.io/pronunciation_comparision_practice/compare/#ceb/ra) | 震えが続く | 観察仮説 | C3 |

## 拡張と検査

- GitHub上の `site/compare/cases.js` の references に資料を、profiles に言語ID・表示名・対象地域と項目を追加する。各項目のキーは言語内で一意にし、目標音・比較音・根拠区分・参照先・短い説明・限界を登録する。未知のリンクは先頭の登録例へ戻る。
- 既存のかなで表せないときは `site/assets/articulation.js` に比較専用の変形を追加し、`viewer.js` で音声記号と観察点を指定する。日本語の基準形を変更しない。新しい母音の組では比較側の録音も確認する。
- `tests/comparison.test.mjs` はリンク、出典、録音、模型の有限値と固定部、左右の違いを検査する。GitHub Actions上のChromeでPC・投影・スマホ相当の3幅について全例を開き、表示、操作、根拠表示を検査する。専門家の判断と学習者による再現性の検証は別に行う。
