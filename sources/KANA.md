# かな全体の模型に追加した根拠

[調音点・調音法の索引と補助図](PHONETICS.md)

2026年12月14日　[既存の34資料](CATALOG.md)・[単語の録音と文字例](WORDS.md)

| 記号 | 参照先・範囲 | 模型への反映と限界 |
|---|---|---|
| A | 文化庁「現代仮名遣い」[第1](https://www.bunka.go.jp/kokugo_nihongo/sisaku/joho/joho/kijun/naikaku/gendaikana/honbun_dai1.html)・[第2](https://www.bunka.go.jp/kokugo_nihongo/sisaku/joho/joho/kijun/naikaku/gendaikana/honbun_dai2.html) | 現代共通語における書き分けと発音を区別。を・ぢ・づを個別に選べるようにした。地域差の評価には使わない |
| B | [日本語の子音の調音位置・調音方法](https://mhlw-grants.niph.go.jp/system/files/download_pdf/2020/202018008A.pdf#page=149)・[東京大学 講義資料](https://www.gavo.t.u-tokyo.ac.jp/~mine/japanese/acoustics/lecture-02.pdf#page=13) | 調音位置と方法の分類。唇、歯茎、硬口蓋、軟口蓋のどこに注目するかを決定。図から寸法は採らない |
| C | [Kochetov (2018), Acoustical Science and Technology 39, 84頁〜](https://doi.org/10.1250/ast.39.84) | 5人の日本語話者のEPG。語頭子音・語末鼻音での接触を調査。同じ調音点の音でも接触範囲に差がある。清濁で同じ形を共有する箇所は表示の簡略化 |
| D | [Nakamura (1999), Two kinds of palatalisation in Japanese](https://www.internationalphoneticassociation.org/icphs-proceedings/ICPhS1999/papers/p14_0057.pdf)・[東京外国語大学 拗音](https://www.coelang.tufs.ac.jp/mt/ja/pmod/practical/01-11-01.php) | /n, s, k/ と /i, j/ に関する接触研究。イ段・拗音での舌前部の挙上や接触の位置を区別。拗音を二拍につなぎ合わせない。他系列への拡張は模式化 |
| E | 東京外国語大学 [撥音・子音前](https://www.coelang.tufs.ac.jp/mt/ja/pmod/practical/02-03-01.php)・[それ以外](https://www.coelang.tufs.ac.jp/mt/ja/pmod/practical/02-04-01.php) | 「てんき」の後続音に備えた鼻音だけを示す。「さんま」や語末の「ん」には適用しない。語末鼻音の研究を「てんき」の採寸には使わない |
| F | 東京外国語大学 [促音](https://www.coelang.tufs.ac.jp/mt/ja/pmod/practical/02-01-01.php)・[長音](https://coelang.tufs.ac.jp/mt/ja/pmod/practical/02-02-01.php) | 「きって」の閉鎖と「ビーだま」の母音維持を別の動きとして実装。スライダーは実発話の時間軸ではない |
| G | [文化庁「外来語の表記」留意事項その2・7](https://www.bunka.go.jp/kokugo_nihongo/sisaku/joho/joho/kijun/naikaku/gairai/honbun05.html) | ヴに対するブ系の例を採用。表記の資料であり [v] の動きの測定根拠ではない |
| H | [国際交流基金バンコク日本文化センター掲載論文・ザ行の語頭と語中](https://ba.jpf.go.jp/wp-content/uploads/2025/08/05CHIBA.pdf#page=4) | ザ行は破擦音の一例。摩擦音として実現する場合もある。ぢ・づの語中例も同一動作とは限らない |

既存の T01〜T06・P01・P05・P07・N07 と併用。録音を除き、追加文献はリンクと独自の要約のみ。個別話者の座標、図表、顔画像、動画、学習者の音声を新たに転載していない。

## 検索用の番号と外来語

- I　国立国語研究所 [rtMRIDB 解説書・付録1](https://rtmridb.ninjal.ac.jp/Introduction-to-the-rtMRIDB_v2-en.pdf#page=27) の MU1〜MU4 に同じ見出しがある場合の検索番号を検品表に付した。SER は収録材料の順番。[照合時の注意](ninjal/README.md) に従い、語中の条件と単独発話を区別する。
- J　文化庁「外来語の表記」の[仮名表](https://www.bunka.go.jp/kokugo_nihongo/sisaku/joho/joho/kijun/naikaku/gairai/honbun01.html)・[第1表の細則](https://www.bunka.go.jp/kokugo_nihongo/sisaku/joho/joho/kijun/naikaku/gairai/honbun04.html)・[第2表の細則](https://www.bunka.go.jp/kokugo_nihongo/sisaku/joho/joho/kijun/naikaku/gairai/honbun05.html)。細則にある組合せを対象とし、単独のヴは「ゔ」に割り当てた。表記の揺れを誤りと扱わない。任意の小書きの組合せや古い仮名は扱わない。
- 外来音は B・D と既存の音形から構成した説明用の仮説。ティ・ディとトゥ・ドゥは破擦を加えずに開く。クァ類は舌の奥で閉じて唇を狭める。ファ類は「ふ」の両唇のすきまを用いる。ヴァ類はバ行に近い例を示す。外国語の原音や一人の話者の測定結果を表さない。特に合拗音、口蓋化、両唇の狭め方は個別に要確認。
