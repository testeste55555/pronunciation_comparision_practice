# 原図と配布条件

[資料案内](../README.md) · [原ファイル名・コミット・バイト数・Git blob SHA](manifest.json)

各ファイルは固定した配布元とバイト単位で同一。ファイル名のうち ç と ʃ は、それぞれ c-cedilla と esh に置換した。図面内の表記・形状は変更していない。図の利用時に帰属表示とライセンスを引き継ぐこと。

## G01　解剖図6点

Copyright Rice University, OpenStax. [Anatomy and Physiology 2e](https://openstax.org/details/books/anatomy-and-physiology-2e). [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Unmodified illustrations from the [pinned edition](https://github.com/openstax/osbooks-anatomy-physiology/tree/b0058a743bdd2cc08196abaaa7d5469970c0d80c). [License](openstax/LICENSE) · [版の書誌と許諾](https://github.com/openstax/osbooks-anatomy-physiology/blob/b0058a743bdd2cc08196abaaa7d5469970c0d80c/collections/anatomy-and-physiology-2e.collection.xml)

配布元の現行版では利用条件が変わっている。このフォルダは上記の **CC BY 4.0 が明記された過去版** を固定。新しい版から追加する場合は、[現行の出版社案内](https://help.openstax.org/s/article/Licensing-information-of-OpenStax-textbooks)と対象の図注をその都度確認する。図のファイル名にある数字は本文の図番号として引用しない。

| 上顎骨 | 口腔の構造 | 永久歯と乳歯 |
|---|---|---|
| ![上顎骨](openstax/711_Maxilla.jpg) | ![口腔の構造](openstax/2406_Structures_of_the_Mouth.jpg) | ![歯列](openstax/2410_Permanent_and_Deciduous_TeethN.jpg) |

| 原図 | 使い方 |
|---|---|
| [上気道](openstax/2303_Anatomy_of_Nose-Pharynx-Mouth-Larynx.jpg) | 鼻腔・口腔・咽頭の相対位置。まの鼻への通路を検討する際に使う。 |
| [口腔の構造](openstax/2406_Structures_of_the_Mouth.jpg) | 唇・歯・歯肉・口蓋・舌の位置を照合する。ふの開口幅は読まない。 |
| [永久歯と乳歯](openstax/2410_Permanent_and_Deciduous_TeethN.jpg) | 成人模型では永久歯側を参照し、上顎中切歯と歯列弓を対応させる。 |
| [頭蓋の矢状断](openstax/706_Sagittal_Section_of_Skull-01.jpg) | 硬口蓋、鼻腔底、上顎の前後方向。舌の形は別資料を使う。 |
| [頭蓋底の方向](openstax/707_Superior-Inferior_View_of_Skull_Base-01.jpg) | 上下方向と前後の位置合わせの補足。歯列の基準には上顎骨図を使う。 |
| [上顎骨](openstax/711_Maxilla.jpg) | 上の前歯が並ぶ歯槽部と硬口蓋の基準。 |

## G02　音声学教材の矢状断図10点

drammock, [Phonetics teaching assets](https://github.com/drammock/phonetics-teaching-assets/tree/4d02e4aadcef2f8f6b92d2e55b43e8d61e8ce39e). University of Washington, Linguistics Department 在籍時に作成された教材。[CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) · [原文](uw/LICENSE)

| 中立位 | [m] 両唇を閉じる | [f] 唇歯音（「ふ」と異なる） |
|---|---|---|
| ![中立位](uw/neutral.svg) | ![両唇鼻音](uw/m.svg) | ![唇歯摩擦音](uw/f.svg) |

| 原図 | 使い方 |
|---|---|
| [\[f\] 唇歯摩擦音](uw/f.svg) | 上歯と下唇を使う対照例。日本語の「ふ」[ɸ] と取り違えない。 |
| [\[m\] 両唇鼻音](uw/m.svg) | まの閉鎖時の対照。 |
| [中立位](uw/neutral.svg) | 現行の教師画面にもある基準図。 |
| [\[s\] 舌端による摩擦](uw/s_laminal.svg) | つの開放を検討する補助図。破擦音全体の形ではない。 |
| [\[t\] 閉鎖](uw/t.svg) | たと破擦音の初期閉鎖を比べる補助図。 |
| [\[ç\] 硬口蓋摩擦音](uw/c-cedilla.svg) | ひの狭めの位置を考える。 |
| [\[ʃ\] 舌端による後部歯茎摩擦音](uw/esh_laminal.svg) | し [ɕ]・ち [tɕ] との分類上の対照。代用しない。 |
| [\[a\] 開母音](uw/a.svg) | あの低い舌位の参考。 |
| [\[i\] 前舌狭母音](uw/i.svg) | い、およびち・し・ひの後続母音への移行。 |
| [\[u\] 円唇後舌狭母音](uw/u.svg) | 日本語のうの丸めを強調しすぎないための対照。 |

中立位と [i] は[既存の取得処理](../../scripts/fetch_reference_assets.sh)と同一の上流版。ここに収めた資料はレビュー用で、アプリが読み込むファイルとは別に保持する。
