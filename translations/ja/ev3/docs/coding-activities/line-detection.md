# Line Detection

運転手の居眠りによる事故の防止に貢献し安全性を向上させる仕組みをデザインします。

**Duration:** 45–90 min. · **Level:** Intermediate · **Grades:** 6–8 (ages 11–14)

[![Car following the line on the road — click to watch Connect video](/static/lessons/coding-activities/line-detection/car-road-line.jpg)](https://legoeducation.23video.com/v.ihtml/player.html?token=ee87465314f1ca7eb6a90c973c074756\&source=embed\&photo%5fid=19837734)

## Connect _(5 min.)_

Click the image above (or open the [Connect video](https://legoeducation.23video.com/v.ihtml/player.html?token=ee87465314f1ca7eb6a90c973c074756&source=embed&photo%5fid=19837734)) to watch the intro video.

**Think about:**

- 自動運転車はどうやって信号の色に反応しているのでしょう？
- 運転中に運転手が眠ってしまった場合はどうなりますか？
- どうすれば運転手が眠ってしまったことを検出できますか？

## Construct _(15–30 min.)_

### 組み立て

運転手の居眠りによる事故を防止できる@boardname@ビークルをデザインします。まずはこのモデルを組み立てます： Start by constructing this model:

[![EV3 robot with color sensor](/static/lessons/coding-activities/line-detection/ev3-robot-color-sensor-down.jpg)](https://le-www-live-s.legocdn.com/sc/media/lessons/mindstorms-ev3/building-instructions/ev3-rem-color-sensor-down-driving-base-d30ed30610c3d6647d56e17bc64cf6e2.pdf)

ロボットが検出できる赤と緑の「信号」を組み立てます。レゴブロックやカラーテープ、白い紙をマーカーで塗ったものでも構いません。組み立て方： You can use LEGO bricks, colored tape, or marker on white paper. Building instructions:

[![Color Squares](/static/lessons/coding-activities/line-detection/ev3-color-squares.jpg)](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/color%20squares-0a88dfd98bb2e64b5b8151fc422bae36.pdf)

### ~hint

上の画像をクリックしても説明書が開かない場合は、画像を右クリックして、「保存名」を選択してPDFをダウンロードしてください。

### ~

### チェックマーク

プログラムに取りかかる前にチェックしましょう：

- Are all the wires correctly connected from the motors to ports `B` and `C`?
- 車輪は正しく取りつけられていますか?
- 車輪は自由に回転していますか
- Are the wires connected from the Color Sensor to port `3`?

![EV3 Driving Base](/static/lessons/coding-activities/line-detection/ev3-robot-driving-base.jpg)

### プログラム

Autonomous cars need to recognize and respond to traffic lights automatically. Create a program that will make your robot stop at red lights. Make sure your robot is only responding to the color red. 自動運転車は信号を認識し、その色に応じて異なる反応をする機能が必要です。赤い信号でロボットを停止させるプログラムを作りましょう。ロボットが赤以外の色に反応しないようにしてください。ここまで成功したら、今度は信号が赤から緑に変わるとロボットがまた前進するようプログラムします

**Before you program, think about:**

- どうすればロボットが特定の色を検出するようにプログラムできますか？
- どうすればロボットが特定の色を検出したら停止するようにプログラムできますか？
- どのプログラミングブロックを使いますか？

### ~hint

下のブロックをプログラムに使う方法を考えてください：

```block
loops.forever(function () {

})
motors.largeBC.steer(0, 50)
sensors.color3.pauseUntilColorDetected(ColorSensorColor.Red)
motors.stopAll()
```

### ~

### 回答例 - 赤信号の検出

1. 永久にループにします。
2. モーター`B`と`C`を起動します（前進）。
3. カラーセンサーが赤色を検出するまで待機します。
4. 両方のモーターを停止します。

```blocks
loops.forever(function () {
    motors.largeBC.steer(0, 50)
    sensors.color3.pauseUntilColorDetected(ColorSensorColor.Red)
    motors.stopAll()
})
```

### ダウンロードして実行

**Download**（ダウンロード）ボタンをクリックして、指示に従ってプログラムをEV3 ブロックにロードします。

Congratulations! おめでとうございます！これでロボットが赤信号で停止できるようになりました。

Now add to your program and have your robot drive forward again when the light changes from red to green.

### 回答例 - 赤色と緑色の検出ループ

1. モーター`B`と`C`を起動します（前進）。
2. カラーセンサーが赤色を検出するまで待機します。
3. 両方のモーターを停止します。
4. カラーセンサーが緑を検出するまで待機します。
5. 永久にループにします。

```blocks
loops.forever(function () {
    motors.largeBC.steer(0, 50)
    sensors.color3.pauseUntilColorDetected(ColorSensorColor.Red)
    motors.stopAll()
    sensors.color3.pauseUntilColorDetected(ColorSensorColor.Green)
})
```

### ダウンロードして実行

**Download**（ダウンロード）ボタンをクリックして、指示に従ってプログラムをEV3 ブロックにロードします。

## Contemplate _(35 min.)_

運転中に運転手が眠ってしまった場合に起こることを再現するために、ロボットが線を超えるとアラームが鳴る機能を作ってみましょう。この機能は、多くの最新車に搭載されています。 This feature is often available in new cars.

ロボットがこの機能を実行できるようプログラムしてください。

テープやマーカーを使ってロボットのために暗い色の線を描きましょう。

### ~hint

下のブロックをプログラムに使う方法を考えてください：

```block
motors.largeBC.steer(0, 50)
music.playSoundEffect(sounds.systemGeneralAlert)
```
### ~

### 回答例 - 線の検出のループ

1. モーター`B`とC`C`を起動します（線に向かって曲線で前進）。
2. カラーセンサーが黒を検出するまで待機します。
3. サウンド`system general alert`を再生します。
4. モーター`B`と`C`を起動します（線とは逆の方向に曲線で前進）。
5. カラーセンサーが白を検出するまで待機します。
6. 永久にループにします。

```blocks
loops.forever(function () {
    motors.largeBC.steer(-30, 20)
    sensors.color3.pauseUntilColorDetected(ColorSensorColor.Black)
    music.playSoundEffect(sounds.systemGeneralAlert)
    motors.largeBC.steer(30, 20)
    sensors.color3.pauseUntilColorDetected(ColorSensorColor.White)
})
```

### ダウンロードして実行

**Download**（ダウンロード）ボタンをクリックして、指示に従ってプログラムをEV3 ブロックにロードします。

### Differentiation

ロボットが特定のルートを「自動操縦」で走行するようにプログラムしましょう。暗い線（または白い線）を認識してそれに反応するプログラムが必要です。ロボットが線から離れることなく線に沿って移動するプログラムを作成してください。 You will need to create a program that recognizes and responds to a dark line (or white line). You will create a line-following program and your robot will need to travel along the line without losing contact with it.

ロボットが線に沿ってできる限りスムーズに走行するよう、継続的にデバッグをしてください。

### ~hint

下のブロックをプログラムに使う方法を考えてください：

```block
while (true) {

}
motors.largeBC.steer(0, 50)
```

> **- または -**

```block
if (true) {

} else {

}
```

### ~

### Sample Solutions - Line Following in Loop

#### 方法 1

1. カラーセンサーが黒を検出したらモーター`B`と`C`を起動します（線に向かって曲線で前進）。
2. カラーセンサーが白を検出したらモーター`B`と`C`を起動します（線とは逆の方向に曲線で前進）。
3. 永久にループにします。

```blocks
forever(function () {
    while (sensors.color3.color() == ColorSensorColor.Black) {
        motors.largeBC.steer(-30, 50)
    }
    while (sensors.color3.color() == ColorSensorColor.White) {
        motors.largeBC.steer(30, 50)
    }
})
```

#### 方法 2

1. カラーセンサーが黒を検出したらモーター`B`と`C`を起動します（線に向かって曲線で前進）。またはカラーセンサーが白を検出したらモーター`B`と`C`を起動します（線とは逆の方向に曲線で前進）。
Else the Color Sensor detects the color white, start motors `B` and `C` (drive forward with a curve away from the line).
2. 永久にループにします。

```blocks
forever(function () {
    if (sensors.color3.color() == ColorSensorColor.Black) {
        motors.largeBC.steer(-30, 50)
    } else {
        motors.largeBC.steer(30, 50)
    }
})
```

### ダウンロードして実行

**Download**（ダウンロード）ボタンをクリックして、指示に従ってプログラムをEV3 ブロックにロードします。

### 共有

**Think about:**

- どこが難しかったですか？
- 何か驚いたことはありましたか？
- どうすればプログラムを改善できますか？
- プログラムをもっと合理化することはできますか？もっと少ないブロックで同じものが作れますか？ Have you used too many blocks?
- もっと効率的にプログラムを作る方法はありませんか？
- 実生活でこのプログラムをどのように使うことができますか？

## Continue _(45 min.)_

- **JavaScript**のタブをクリックして、コードに使われている数値を変えてみてください。
- 自分で作った画像や`||brick:Brick||`（ブロック）や`||music:Music||`（音楽）メニューからサウンドを追加してみましょう。
- 最後のプレゼンテーションやロボットの性能を中心にプロジェクトの成果をまとめる動画を制作しましょう。制作したソフトウェアプログラムの重要なポイントを説明します。 Explain some important features of your software program.
- プログラムの画像をつけてコメントを添えてください。
- チーム全員で撮った写真をつけましょう！

## Source

Adapted from the LEGO® Education MINDSTORMS® EV3 lesson [Line Detection](https://education.lego.com/en-us/lessons/mindstorms-ev3/line-detection/).
