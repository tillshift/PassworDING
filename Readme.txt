PassworDING

■ 概要
PassworDINGは、ゲーム用のパスワードを作って、スコアと5段階の
リアクションを楽しむブラウザーゲームです。
実際のアカウントに使っているパスワードは入力せず、
このゲームのために考えた文字列でお試しください。

■ 遊び方
1. ZIPを展開し、index.htmlをブラウザーで開きます。
2. ゲーム用パスワードを入力し、「測定する」を押します。
3. 数値スコアと5段階の判定を確認します。
   測定結果をSNSで共有したり、投稿文をコピーしたりできます。

HTML・CSS・JavaScriptで構成した静的ページです。
配布ファイルを展開すれば、ビルドや追加パッケージの導入は不要です。
端末の共有メニューやクリップボードの利用可否はブラウザーに依存します。

■ 数値スコアと5段階の判定
数値スコアは文字列の構成に応じたゲーム用の得点です。
画面で「安全強度スコア」と表示される数値がこれに当たります。

入力の文字数を L、異なる文字の数を U、使用した文字種の数を T として、
基礎点 R = 5U + 2(L - U) + 15(T - 1) を求めます。
PassworDINGでは元の100点上限を外し、10^(R/10) を表示用の得点にします。

5段階の判定は、同梱の zxcvbn による推測されにくさの目安です。
よくある単語や連番などがあると、数値スコアが高くても判定が
低くなることがあります。数値スコアを推測回数や解読時間に
読み替えることはできません。5段階の判定も安全性の保証ではありません。

入力が100 UTF-16コード単位を超える場合は、数値スコアのみを表示します。

■ 入力データと共有
入力した文字列はブラウザー内で処理し、本アプリは外部へ送信せず、
永続保存もしません。
X・Threads・Blueskyの投稿画面を開く操作や、端末での共有操作では、
アプリ名・スコア・判定・ハッシュタグを含む投稿文を渡します。
入力した文字列は投稿文に含まれません。投稿は各サービスの画面で行います。

■ 参考文献
スコアの基礎点は、以下の研究で用いられた加点方式を参考にしています。
同研究は、方式の参照元として K. Mohamed の password-meter-tutorial
（2014年）を挙げています。

Steven M. Furnell, Faisal Alotaibi, and Rawan Esmael (2019).
Aligning Security Practice with Policy: Guiding and Nudging towards Better Behavior.
Hawaii International Conference on System Sciences (HICSS).
https://pure.plymouth.ac.uk/ws/portalfiles/portal/57949006/Paper%202452%20-%20Final.pdf

Daniel Lowe Wheeler (2016).
zxcvbn: Low-Budget Password Strength Estimation.
25th USENIX Security Symposium.
https://www.usenix.org/conference/usenixsecurity16/technical-sessions/presentation/wheeler

■ 同梱ライブラリ
zxcvbn 4.4.2（MIT License）
Copyright (c) 2012-2016 Dan Wheeler and Dropbox, Inc.
https://github.com/dropbox/zxcvbn

同梱ファイルは vendor/zxcvbn.js、ライセンス全文は
vendor/zxcvbn-LICENSE.txt を参照してください。
