# もっとスマートに、もっと速く

## Connect（結びつける）

### 課題設定

周囲の環境を感知し、それに合わせて移動するロボットアニマルのデザイン、組み立て、プログラミングに挑戦します。

https://www.youtube.com/watch?v=y9-A_C_08KY

* 動画のロボットは何を検知し、計画し、実行しなければならないでしょうか？
* 人間にはどのような感覚がありますか？それらはなぜ重要なのでしょうか？
* ロボットが実行することができる人間に近い感知機能にはどのようなものがありますか？

### ブレインストーミング

課題に対する色々な解決方法について話し合ってください。

考えてみましょう：

* どんな動物にしますか？
* どのような動きにしますか？
* 危険を避け、十分な食べ物を確保し、体を暖かく（または涼しく）保つにはどのようなことを感知する能力が必要でしょうか？
* 食べ物や安全な隠れ場所、日光浴ができる暖かい場所を探す動作のうちどれを再現しますか？
* 素早い動きとゆっくりした動きのどちらが適していますか？
* 回転機能は必要ですか？
* 後退機能は必要ですか？

![EV3とブロック](/static/lessons/make-it-smarter/bricks.png)

## Construct（組み立てる）

### 組み立て

生き物が動く仕組みについて考えてデザインのヒントにしましょう。ロボットを動かすメカニズムはEV3 ブロックに取り付けても取り付けなくてもよいこととします。写真のレゴパーツで遊んでから組み立てに進んでも構いません。

そのほかの組み立てのアイデア：

* [EV3 フレーム]](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/ev3%20frames-5054ee378e624fb4cb31158d2fc8e5cf.pdf)
* [カラー センサー1](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/color%20sensor_v1-16a7231bdc187cd88a8da120c68f58d5.pdf)
* [ジャイロセンサー](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/gyro%20sensor-6f0fdbd82ae45fe0effa0ebf3f460f3d.pdf)
* [超音波センサー](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/ultrasonic%20sensor-a56156c72e8946ed4c58c5e69f3520d3.pdf)
* [タッチセンサー](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/touch%20sensor-868fda1b9d6070a0a034fb22456a7fc9.pdf)
* [顎](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/jaw-ee93e8f3243e4d30cd34b0c337c33653.pdf)
* [脚1](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/leg%201-c14624046ea3a95148820ed404f5ac65.pdf) 
* [脚2](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/leg%202-8855c35b990205f6b9d7130687a3d4db.pdf)
* [脚3](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/leg%203-575d52ef15fb79f1e4d3350d36607160.pdf)

### ~hint

上の画像かリンクをクリックしても説明書が開かない場合は、リンクを右クリックして、「保存名」を選択し、PDFをダウンロードしてください。

### ~

### プログラム

プログラムに取りかかる前に考えてみましょう：

* どうすればロボットが周囲の環境を感知するようにプログラムできますか？
* どうすればロボットが周囲の環境に反応するようにプログラムできますか？
* どのプログラミングブロックを使いますか？

### ~hint

**ヒント：** Sensors（センサー）メニューで色々なセンサーを試してみましょう

### ~

### 回答例

この昆虫ロボットは超音波センサーを使って危険を察知し、危険から離れます。

https://www.youtube.com/watch?v=PoeYoiXHHE4   
昆虫ロボットは以下の組み立てアイデアを組み合わせて作られています：

* [EV3 フレーム]](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/ev3%20frames-5054ee378e624fb4cb31158d2fc8e5cf.pdf)
* [脚2](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/leg%202-8855c35b990205f6b9d7130687a3d4db.pdf)
* [脚3](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/leg%203-575d52ef15fb79f1e4d3350d36607160.pdf)
* [超音波センサー](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/ultrasonic%20sensor-a56156c72e8946ed4c58c5e69f3520d3.pdf)

脚3は、左前脚、右後ろ脚、そしてこの2本と線対称の右前脚と左後ろ足の合計4本を作ります。

組み立て方：

[![昆虫ロボット](/static/lessons/make-it-smarter/insect-bot.jpg)](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/insect-94b8a46f0dc5082c9d78ddb734626dc9.pdf)

### ~hint

上の画像かリンクをクリックしても説明書が開かない場合は、リンクを右クリックして、「保存名」を選択し、PDFをダウンロードしてください。

### ~

### 回答例

超音波センサーで近くにあるものを検出するプログラムです。

`||loops:forever||`（永久ループ）の中にあるブロックは以下の動作を実行します：

1. `green`（緑）のEV3インテリジェント ブロック ステータス ライトを点灯します。
2. 超音波センサーが物体を検出するまで待機します。
3. モーター`A`と`D`を逆方向に回転させます。
4. Wait for one and a half seconds (`1500` milli seconds).
5. 5. モーター`A`と`D`の回転する方向を反転させます。
6. Wait for one and a half seconds.
7. 両方のモーターを停止します。
8. 昆虫ロボットの鳴き声を再生します。
9. 超音波センサーが何かを検出する度に昆虫ロボットが動き回るよう永久ループにします。

```blocks
forever(function () {
    brick.setStatusLight(StatusLight.Green)
    sensors.ultrasonic4.pauseUntil(UltrasonicSensorEvent.ObjectDetected)
    motors.largeAD.tank(50, -50)
    pause(1500)
    motors.largeAD.tank(-50, 50)
    pause(1500)
    motors.stopAll()
    music.playSoundEffectUntilDone(sounds.animalsInsectChirp)
})
```

### ダウンロードして実行

**Download**（ダウンロード）ボタンをクリックして、指示に従ってプログラムをEV3 ブロックにロードします。 EV3 ブロックの中央ボタンを押してプログラムを実行します。

## Contemplate（よく考える）

### テストと分析

制作中に記録しましょう：

1. デザインの中で、特に上手く機能した部分。
2. デザインの中で、変更しなければならなかった部分。
3. 次に何を試したいですか？

### 見直しと修正

ロボット作品を見直す時間を取りましょう。

考えてみましょう：

* センサーが有効になるとロボットが動きますか？
* * そうでない場合は、ロボットが物体の存在を検出し、反応しやすくするために何を変えればよいでしょう？
* ロボットをより動物に近づけるにはこのほかにどのような動作を追加すればよいでしょう？

ロボットを改善する方法を2つ考えてください。

## Continue（さらに続ける）

プロジェクトをカスタマイズする：

* ロボットの動きを改善するためにレゴパーツを追加したり減らしたりしてみましょう。
* JavaScriptのタブをクリックして、コードに使われている数値を変えてみてください。
* Brick（ブロック）メニューやMusic（音楽）メニューからブロックを追加して自分で作った画像やサウンドを追加してみましょう。
* 動きが似ている動物はありますか？工作の材料を使ってロボットをデコレーションしましょう。

## 伝える

下のアイデアを参考にしてください：

* 最後のプレゼンテーションやロボットの性能を中心にプロジェクトの成果をまとめる動画を制作しましょう。制作したソフトウェアプログラムの重要なポイントを説明します。
* モデルを解体しながら各ステージで写真を撮って、組み立て説明書を作りましょう。
* プログラムの画像をつけてコメントを添えてください。
* チーム全員で撮った写真をつけましょう！

おめでとうございます！次は何をデザインしたいですか？