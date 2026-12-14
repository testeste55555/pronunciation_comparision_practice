# 出典台帳

[資料案内](README.md) · [機械可読版](catalog.json) · [図版とライセンス](figures/README.md) · [13音対応表](ninjal/README.md)

確認日 2026-12-14。1件は1著作・1データベース・1図版集のいずれか。論文とその抄録は同じIDにまとめた。既存の参照元は[3D設計](../docs/ARTICULATION_3D.md)、[品質計画](../docs/ARTICULATION_3D_QUALITY_PLAN.md)、[音声の状態](../docs/DATA_STATUS.md)、[外部素材](../docs/THIRD_PARTY_ASSETS.md)と照合した。

「外部参照」には書誌・該当箇所・モデルに使える範囲を収録。論文PDF、音声、話者映像そのものは含まない。各リンクは利用者が開くときのみ参照される。

## 図版

### G01

**Anatomy and Physiology 2e**　OpenStax / Rice University　｜　追加

[出典](https://github.com/openstax/osbooks-anatomy-physiology/tree/b0058a743bdd2cc08196abaaa7d5469970c0d80c) · [関連資料](https://openstax.org/details/books/anatomy-and-physiology-2e)　The Skull／Organs and Structures of the Respiratory System／The Mouth, Pharynx, and Esophagus

上顎と前歯、口蓋の基準、歯列の奥行き。口腔全体の模式図に発話時の座標を当てはめない。

- 図版・原ライセンス　固定版 CC BY 4.0

### G02

**Phonetics teaching assets**　drammock（University of Washington 在籍時に作成）　｜　既存＋追加

[出典](https://github.com/drammock/phonetics-teaching-assets/tree/4d02e4aadcef2f8f6b92d2e55b43e8d61e8ce39e)　midsaggital_articulations 内の consonants と vowels

中立位・母音・子音の描き分け。既存の neutral と i を含む。f は唇歯音で、ふの見本にはしない。

- 図版・原ライセンス　CC0 1.0

## 国際音声記号

### I01

**The IPA Chart — International Phonetic Alphabet in IPA Kiel**　International Phonetic Association（国際音声学会）　｜　追加

[出典](https://www.internationalphoneticassociation.org/node/1061) · [関連資料](https://www.internationalphoneticassociation.org/IPAcharts/common_files/pdfs/pdfs_IPA_charts_E/IPA_Kiel.pdf)　肺気流子音表の両唇列と唇歯列、Other Symbols、母音図

記号と分類の確認。チャートの記号配置を舌の実測位置に変換しない。

- 外部参照　Kiel 版の公式表示は CC BY-SA 4.0。公式PDFへリンク

### I02

**Handbook of the IPA — Japanese (Revision)**　International Phonetic Association　｜　追加

[出典](https://www.internationalphoneticassociation.org/sites/default/files/handbookfiles/Japanese-Revision.pdf)　日本語章 pp.117–119 への補遺。子音表、Conventions

音韻の表記と実際の音声記号を区別する。IPAチャートのライセンスを補遺には転用しない。

- 外部参照　原本の再配布許諾を確認していないため、書誌と参照メモのみ

## 国語研

### N01

**リアルタイムMRI調音運動データベース rtMRIDB v2.1**　国立国語研究所・前川喜久雄　｜　追加

[出典](https://rtmridb.ninjal.ac.jp/)　MU（単独モーラ）。検索条件は本フォルダの13音対応表を参照

ち・つの舌と口蓋、ふ・まの上下唇を同一話者、同じ発話条件で探す。正中面のため口角幅は計測できない。

- 外部参照　ウェブ版 CC BY-NC-SA。仕様を確認。個別動画の再配布なし

### N02

**Introduction to the Real-time Articulatory Movement Database — Version 2**　前川喜久雄・国立国語研究所（2024）　｜　追加

[出典](https://rtmridb.ninjal.ac.jp/Introduction-to-the-rtMRIDB_v2-en.pdf)　MU、図3、7章の検索、8章の利用条件、付録1の SLIDE／SER／JTEXT／TEXT／PHONEME

歯列補填の有無を区別し、検索用の記号に変換。図3は /t/ の事例。ちの接触フレームではない。

- 外部参照　原本の再配布許諾を確認していないため、書誌と参照メモのみ

### N03

**Introduction to rtMRIDB Speech Organ Contour Data (Ver. 0.9)**　前川喜久雄・竹本浩典　｜　追加

[出典](https://rtmridb.ninjal.ac.jp/rtMRIDB_cont_v0.9-en.pdf)　§§1, 3, 5–8、表3、図1–2

舌・唇・口蓋の輪郭、点列の方向、動画とフレームの照合。自動抽出後の処理を含み、全動画に対応するわけではない。

- 外部参照　輪郭データ CC BY-NC-SA。仕様書へリンク。座標ファイルは未収録

### N04

**X線映画「日本語の発音」**　国立国語研究所 話しことば研究室　｜　追加

[出典](https://mmsrv.ninjal.ac.jp/x-sen/)　第1部 Film A（1965年）・Film B（1967年）、第3部・第4部

歯列が写る側方投影と舌の動きを照合する。AとBは同じ発声者の別時期の撮影。2話者の標本として数えない。

- 外部参照　映画 CC BY-NC-SA 4.0。公開元にリンク

### N05

**日本語の母音，子音，音節 ─ 調音運動の実験音声学的研究（研究報告100）**　国立国語研究所（1990）　｜　追加

[出典](https://doi.org/10.15084/00001212) · [関連資料](https://irdb.nii.ac.jp/01129/0001535283)　第1章の発話材料と装置、第2章の分析。X線映画の解説書

語と単独音の条件、調音の観察方法を確認する。書誌・機関抄録・映画案内を確認。全図の照合は未実施。

- 外部参照　原本の再配布許諾を確認していないため、書誌と参照メモのみ

### N06

**X線映画資料による母音の発音の研究 ─ フォネーム研究序説（研究報告60）**　国立国語研究所（1978）　｜　追加

[出典](https://doi.org/10.15084/00001211) · [関連資料](https://mmsrv.ninjal.ac.jp/x-sen/)　N04 の解説・報告書欄

母音の比較に用いる関連報告。公開元の書誌リンクを確認。子音の根拠にはしない。

- 外部参照　原本の再配布許諾を確認していないため、書誌と参照メモのみ

### N07

**子供がラ行とダ行を区別できないのはなぜですか**　前川喜久雄・国立国語研究所 ことば研究館　｜　既存

[出典](https://kotoba.ninjal.ac.jp/qa/yokuaru/qa-246/)　ビデオ1と2、母音の影響

らの接触位置と時間を考える。異なる母音環境の動画を単一の正解位置に集約しない。

- 外部参照　原本の再配布許諾を確認していないため、書誌と参照メモのみ

### N08

**リアルタイムMRI調音運動データベース 第1版**　国立情報学研究所 音声資源コンソーシアム／国立国語研究所　｜　追加

[出典](https://research.nii.ac.jp/src/rtMRIDB.html) · [関連資料](https://doi.org/10.32130/src.rtMRIDB)　コーパスの内容、配布媒体、利用範囲

申請型の第1版とウェブ版 v2.1 の区別。第1版のフレーム番号を v2.1 の輪郭と混用しない。

- 外部参照　申請制・研究目的限定。案内のみ

## 研究

### P01

**成人の日本語話者における歯茎音・後部歯茎音の舌と口蓋の典型的接触パターン**　藤原百合・山本一郎（2020）　｜　追加

[出典](https://doi.org/10.5112/jjlp.61.31) · [関連資料](https://www.jstage.jst.go.jp/article/jjlp/61/1/61_31/_pdf)　音声言語医学 61(1), 31–40。図1、2、4–7、Speech material

日本語話者15人。ち・つの最大接触と開放の左右の接触を比較できる。子音の前に「あ」があるので、単独発話と区別する。

- 外部参照　原本の再配布許諾を確認していないため、書誌と参照メモのみ

### P02

**人類学的にみた日本人の歯列弓と口蓋の形態学的研究**　柴垣博一・若月英三（2000）　｜　追加

[出典](https://doi.org/10.11516/dentalmedres1981.20.449) · [関連資料](https://www.jstage.jst.go.jp/article/dentalmedres1981/20/4/20_449/_article/-char/ja/)　20(4), 449–465。研究方法と抄録

上顎石膏模型の三次元計測。歯列弓の幅・長さと前額面／矢状面での口蓋の深さを分ける。集団平均を個人の値にしない。

- 外部参照　原本の再配布許諾を確認していないため、書誌と参照メモのみ

### P03

**正中矢状面におけるrtMRI動画への歯列補填（講演2-8-11）**　常盤翔也ほか（2023年春）　｜　追加

[出典](https://takemoto-lab.com/home/wp-content/uploads/2023/03/tokiwa2023%E6%98%A5.pdf)　日本音響学会 2-8-11。歯列抽出フレームと重畳の方法

歯列が明瞭な同一話者の別フレームを使い、上顎と下顎の扱いを分ける。

- 外部参照　原本の再配布許諾を確認していないため、書誌と参照メモのみ

### P04

**多話者におけるリアルタイムMRI動画への歯列補填の精度分析**　常盤翔也・竹本浩典・前川喜久雄（2023年秋）　｜　追加

[出典](https://takemoto-lab.com/home/wp-content/uploads/2023/11/tokiwa2023%E7%A7%8B.pdf)　日本音響学会 3-10-4。§2の10話者と精度評価

補填位置の誤差を点検する。補填された前歯と舌の近接だけで接触を断定しない。

- 外部参照　原本の再配布許諾を確認していないため、書誌と参照メモのみ

### P05

**Aeroacoustic differences between the Japanese fricatives [ɕ] and [ç]**　Yoshinaga, Maekawa & Iida（2021）　｜　既存

[出典](https://doi.org/10.1121/10.0003936) · [関連資料](https://pubmed.ncbi.nlm.nih.gov/33940863/)　JASA 149(4)。PubMed 抄録、rtMRI と簡略模型の比較

し・ひで正中面が類似する例がある。狭めの幅と流量も検討対象。ちの摩擦段階への利用は間接的。

- 外部参照　原本の再配布許諾を確認していないため、書誌と参照メモのみ

### P06

**3D dynamic MRI of the vocal tract during natural speech**　Lim ほか（2019）　｜　既存

[出典](https://doi.org/10.1002/mrm.27570) · [関連資料](https://usc-mrel.github.io/Journal/2019/Lim_2019_MRM_p1511.pdf#page=8)　図2、4。英語の動的MRIと複数断面

舌の横幅・溝と正中面を同時に読む方法。日本語話者の実測値には使わない。

- 外部参照　原本の再配布許諾を確認していないため、書誌と参照メモのみ

### P07

**Articulatory characteristics of the Japanese /r/ — A real-time MRI study**　前川喜久雄（2023）　｜　既存

[出典](https://www.internationalphoneticassociation.org/icphs-proceedings/ICPhS2023/full_papers/443.pdf#page=3)　ICPhS 2023。図3 B–C

らの舌先の接触と後方の空間。現行の位置は複数ある実現例の一つ。

- 外部参照　原本の再配布許諾を確認していないため、書誌と参照メモのみ

### P08

**調音動態から見た「剰余」の声 ─ 日本語の慣用句「口をとがらせる」「口をゆがめる」とその周辺**　朱春躍・定延利之（2016）　｜　追加

[出典](https://www.jstage.jst.go.jp/article/onseikenkyu/20/2/20_91/_pdf#page=3)　音声研究 20(2), 91–101。図1 側面、図2 正面、図3 MRI、図4 計測法

通常発話の母音と表情を伴う条件を区別。唇の横幅、縦の開き、突出の測り方に使う。ふの子音値は示さない。

- 外部参照　原本の再配布許諾を確認していないため、書誌と参照メモのみ

### P09

**Lip and Jaw Movements during Speech Measured by High Speed Video System**　金修澤（1988）　｜　追加

[出典](https://www.jstage.jst.go.jp/article/jjps1957/32/2/32_2_486/_pdf#page=1)　日本補綴歯科学会雑誌 32, 486–498。図1、計測法

口唇と下顎の運動を音声と照合する方法。/s/・/m/ を含む資料。ふの直接の映像ではない。

- 外部参照　原本の再配布許諾を確認していないため、書誌と参照メモのみ

### P10

**中国語話者による日本語子音[ɸ]の発音実態 ─ 北京語話者を中心に**　張林　｜　追加

[出典](https://teapot.lib.ocha.ac.jp/record/7829/files/61_272-275.pdf)　冒頭の子音の分類と学習者の置換例

ふと唇歯摩擦音の混同を検討する。特定母語の傾向を他の学習者に当てはめない。

- 外部参照　原本の再配布許諾を確認していないため、書誌と参照メモのみ

### P11

**Native French speakers’ perception of the Japanese /h/ — Ha piece hof cake?**　Kamiyama & Nakamura-Delloye（2015）　｜　追加

[出典](https://www.internationalphoneticassociation.org/icphs-proceedings/ICPhS2015/Papers/ICPHS0871.pdf)　ICPhS 2015。§2 Background

後続母音に応じたハ行子音の区別。知覚実験を口唇の寸法の根拠には使わない。

- 外部参照　原本の再配布許諾を確認していないため、書誌と参照メモのみ

## 映像・計測

### V01

**Seeing Speech — IPA Charts**　Lawson ほか・University of Glasgow　｜　追加

[出典](https://www.seeingspeech.ac.uk/ipa-charts/?chart=1) · [関連資料](https://www.seeingspeech.ac.uk/)　Consonants → Fricative、MRI、Ultrasound 等。映像の種類ごとに収録条件を確認

両唇と唇歯の違いを調音映像で照合する候補。日本語「ふ」の同期二方向動画ではない。

- 外部参照　サイト表記 CC BY-NC-ND 4.0。切出し・転載なし

### V02

**マルチモーダル音声認識評価環境 CENSREC-1-AV**　国立情報学研究所 音声資源コンソーシアム　｜　追加

[出典](https://research.nii.ac.jp/src/CENSREC-1-AV.html)　口唇付近のカラー・近赤外線連続画像と音声、配布条件

口元の切り出し、時系列の照合用。発話は連続数字。孤立したふの形を求める対象から除外。

- 外部参照　研究・開発目的、申請制。案内のみ

### V03

**CAVIARES — Corpus including Audio-Visual, Instructed, Affective Recordings of Empathetic Speech**　Chen ほか（2025）　｜　追加

[出典](https://y-saito.sakura.ne.jp/sython/Corpus/CAVIARES/index.html)　配布案内、音声と顔特徴点の同期

口角の追跡方法を検討する候補。演技を伴う1話者の顔特徴量であり、正面と側面の原映像とは分ける。

- 外部参照　NII IDR に申請。配布元の指定文献と条件を確認して利用

### V04

**Ultrasound speech recording**　SpeechSTAR　｜　追加

[出典](https://www.seeingspeech.ac.uk/speechstar/ultrasound-speech-recording/)　Recording UTI and lips。正面と側面にカメラを取り付ける位置の説明

正面の開口と側面の突出を同時に記録する方法。日本語のふの実測資料ではない。

- 外部参照　CC BY-NC-ND 4.0 と追加の利用注意を参照。映像の複製、機械学習、変換は行わない。

## 既存教材

### T01

**日本語 発音モジュール「母音」**　東京外国語大学　｜　既存

[出典](https://www.coelang.tufs.ac.jp/mt/ja/pmod/practical/01-07-01.php)　実践編 1.7.1

あ・い・う・え・お。口の開き、舌の高さ、うの丸め。

- 外部参照　原本の再配布許諾を確認していないため、書誌と参照メモのみ

### T02

**日本語 発音モジュール「単音「ハ行音子音 は、ひ、ふ」」**　東京外国語大学　｜　既存

[出典](https://www.coelang.tufs.ac.jp/mt/ja/pmod/practical/03-06-01.php)　実践編 3.6.1

ふは両唇、ひは舌と口蓋に注目。唇歯音との区別を確認する。

- 外部参照　原本の再配布許諾を確認していないため、書誌と参照メモのみ

### T03

**日本語 発音モジュール「単音「し」」**　東京外国語大学　｜　既存

[出典](https://www.coelang.tufs.ac.jp/mt/ja/pmod/practical/03-04-01.php)　実践編 3.4.1

しとひ、しとす。舌と上あごの狭めを説明する際の参考。

- 外部参照　原本の再配布許諾を確認していないため、書誌と参照メモのみ

### T04

**日本語 発音モジュール「ラ行音」**　東京外国語大学　｜　既存

[出典](https://www.coelang.tufs.ac.jp/mt/ja/pmod/practical/01-02-01.php)　実践編 1.2.1

らの短い接触を説明する際の参考。

- 外部参照　原本の再配布許諾を確認していないため、書誌と参照メモのみ

### T05

**ネットで学ぶ発音教室「タ行音とは」**　国立特別支援教育総合研究所のサイト　｜　既存

[出典](https://forum.nise.go.jp/kotoba/htdocs/index.php?page_id=49)　タ行の破裂と破擦の区別

既存参照。今回は検索索引で内容を照合。本文の直接取得ができず、接触位置は P01 を優先する。

- 外部参照　原本の再配布許諾を確認していないため、書誌と参照メモのみ

### T06

**音声学**　コトバンク　｜　既存

[出典](https://kotobank.jp/word/%E9%9F%B3%E5%A3%B0%E5%AD%A6-41921)　鼻音の項（図4参照）、両唇鼻音

まの両唇閉鎖と軟口蓋の下降。鼻腔の幾何や動きの大きさの根拠にはしない。

- 外部参照　原本の再配布許諾を確認していないため、書誌と参照メモのみ

### T07

**まるごと＋ 入門 A1 ひらがな**　国際交流基金　｜　既存

[出典](https://a1.marugotoweb.jp/ja/hiragana.php)　かな・発音の確認

仮名と音の対応を確認する。口腔の形状資料、転載可能な模範音声とは区別する。

- 外部参照　原本の再配布許諾を確認していないため、書誌と参照メモのみ
