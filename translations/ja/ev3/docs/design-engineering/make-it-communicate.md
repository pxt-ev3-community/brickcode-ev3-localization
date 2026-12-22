# 通信ができるロボットを作る

## Connect（結びつける）

### 課題設定

特定のルートに沿って進み、途中で自分の位置を2回以上通信するロボットシステムをデザインし、組み立て、プログラミングしましょう。

https://www.youtube.com/watch?v=6piMI1JPDQc

* ロボットシステムは、お互いに作用しあう小さなサブシステムが集まって構成されています。動画に出てくる自動車の仕組みを見てください。どのようなサブシステムがありますか？
* 特定のルートに沿って進むロボットにはどのようなものがありますか？
* どのようなシステムを作りたいですか？

### ブレインストーミング

課題に対する色々な解決方法について話し合ってください。

考えてみましょう：

* ロボットの動作をコントロールするにはどのような駆動メカニズムを使えばよいでしょう？
* どうすればロボットが自分の位置を検出できるでしょうか？
* どうすればロボットが自分の位置を通信できるでしょうか？

![EV3 + レゴブロック](/static/lessons/make-it-communicate/ev3-plus-parts.jpg)

## Construct（組み立てる）

### 組み立て

写真のレゴパーツで遊んでから組み立てに進んでも構いません。

そのほかの組み立てのアイデア：

[![EV3 フレーム]](/static/lessons/make-it-communicate/ev3-frames.jpg)](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/ev3%20frames-5054ee378e624fb4cb31158d2fc8e5cf.pdf)

[![無限軌道](/static/lessons/make-it-communicate/ev3-tracks.jpg)](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/tracks-32d7554813af3f25cf5012d54a4bad2b.pdf)

[![カラー センサー2](/static/lessons/make-it-communicate/ev3-color-sensor2.jpg)](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/color%20sensor_v2-e7fd54b6fa3cdfe36f414c1d2510f9cb.pdf)

### ~hint

上の画像をクリックしても説明書が開かない場合は、画像を右クリックして、「保存名」を選択してPDFをダウンロードしてください。

### ~

ロボットが通るルートを作ります。床にカラーテープを貼るか紙にマーカーで線を引きましょう。タッチセンサーやカラーセンサー、超音波センサーのいずれかで検出することができるものを使ってルートの目印にします。

### プログラム

プログラムに取りかかる前に考えてみましょう：

* どうすればロボットが特定のルートに沿って動くようにプログラムできますか？
* どうすればロボットが自分の位置を通信できるようにプログラムできますか？
* どのプログラミングブロックを使いますか？

### ~hint

プログラミングメニューで様々なモーターやセンサーを試してみましょう。

### ~

### 回答例

[![動画：EV3 無限軌道ローバー](/static/lessons/make-it-communicate/ev3-track-rover.jpg)](https://legoeducation.23video.com/v.ihtml/player.html?token=79c99735f906403a4dd7f2909935983d&source=embed&photo%5fid=19857954)

無限軌道ローバーはカラーセンサーを使って特定のルートを進みます。 2つの目印を色で検出します。

無限軌道ローバーは以下の組み立てアイデアを組み合わせて作られています：

* EV3 フレーム
* 無限軌道
* カラー センサー2

左右が線対称になるように同一の無限軌道を2つ作ります。

[![完成した無限軌道](/static/lessons/make-it-communicate/ev3-track-rover2.jpg)](https://le-www-live-s.legocdn.com/sc/media/lessons/mindstorms-ev3/ev3-dep/building%20instructions/track-rover-bi-6aadb1b053df0c58a0dea108b5ce0eea.pdf)

### ~hint

上の画像をクリックしても説明書が開かない場合は、画像を右クリックして、「保存名」を選択し、PDFをダウンロードしてください。

### ~

### プログラムの回答例

このプログラムは無限軌道ローバー向けです。別のロボットを作った場合はそれに合わせてプログラムを調整してください。

プログラム サマリー：

* カラーセンサーが黒を検出するとモーターBが速度-50で起動し、モーターCはオフになります。
* カラーセンサーが白を検出するとモーターBはオフになりモーターCが速度-50で起動します。
* カラーセンサーが緑を検出すると両方のモーターが停止し、緑用のサウンドが再生されます。
* ロボットは1秒間待機し、再び前進します。
* カラーセンサーが赤を検出すると両方のモーターが停止し、赤用のサウンドが再生されます。
* ロボットは1秒間待機し、再び前進します。
* 無限にループします。

```blocks
forever(function () {
    if (sensors.color3.color() == ColorSensorColor.Black) {
        motors.largeB.run(-50)
        motors.largeC.run(0)
    } else if (sensors.color3.color() == ColorSensorColor.White) {
        motors.largeC.run(-50)
        motors.largeB.run(0)
    } else if (sensors.color3.color() == ColorSensorColor.Green) {
        motors.stopAll()
        music.playSoundEffectUntilDone(sounds.colorsGreen)
        motors.largeBC.run(-50)
    } else if (sensors.color3.color() == ColorSensorColor.Red) {
        motors.stopAll()
        music.playSoundEffectUntilDone(sounds.colorsRed)
        motors.largeBC.run(-50)
    }
})
```

### ダウンロードして実行

Download（ダウンロード）ボタンをクリックして、指示に従ってプログラムをEV3 ブロックにロードします。 EV3 ブロックの中央ボタンを押してプログラムを実行します。

## Contemplate（よく考える）

### テストと分析

制作中に記録しましょう：

1. デザインの中で、特に上手く機能した部分。
2. デザインの中で、変更しなければならなかった部分。
3. 次に何を試したいですか？

### 見直しと修正

ロボット作品を見直す時間を取りましょう。

考えてみましょう：

* ロボットの動きをもっと正確にすることはできますか？
* クラスメートはどのような方法で問題を解決しましたか？

ロボットを改善する方法を2つ考えてください。

## Continue（さらに続ける）

### プロジェクトをカスタマイズする

* ロボットの動きを改善するためにレゴパーツを追加したり減らしたりしてみましょう。
* JavaScriptのタブをクリックして、コードに使われている数値を変えてみてください。
* Brick（ブロック）メニューやMusic（音楽）メニューからブロックを追加して自分で作った画像やサウンドを追加してみましょう。

## 伝える

下のアイデアを参考にしてください：

* 最後のプレゼンテーションやロボットの性能を中心にプロジェクトの成果をまとめる動画を制作しましょう。
* 制作したソフトウェアプログラムの重要なポイントを説明します。
* モデルを解体しながら各ステージで写真を撮って、組み立て説明書を作りましょう。
* プログラムの画像をつけてコメントを添えてください。
* チーム全員で撮った写真をつけましょう！

おめでとうございます！次は何をデザインしたいですか？