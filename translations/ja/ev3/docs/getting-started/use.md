# 使用する

ロボットを組み立ててロボティクスの世界を進みましょう！

![フル装備のEV3駆動ベースと立方体ブロック](/static/getting-started/EV3_GettingStarted_13.jpg)

このプロジェクトでは、駆動ベースロボットの組み立て方法と、ロボットに直線運動と曲線運動を実行させるプログラミング方法をご紹介します。また、物体検出モジュールを組み立てて、物体を検出するようにプログラミングします。[やってみよう](/getting-started/try)を先に完了しておくとよいでしょう。 You will also build and Object Detector Module, and program it to detect an object. It’s a good idea to have done the [Try](/getting-started/try) sequence first.

## Connect（結びつける）

学校に多目的ロボットがあったら、どうしますか？どのように使いますか？ How would you use it?

![リンゴ狩りロボット](/static/getting-started/02_ApplePickerRobot.jpg)

学校を掃除させたり、それとも木を植えるのに使いますか？

## 駆動ベースロボットの組み立て

EV3 ロボット駆動ベースを組み立てる：

[![EV3 駆動ベース](/static/lessons/common/ev3-driving-base.jpg)](https://le-www-live-s.legocdn.com/sc/media/lessons/mindstorms-ev3/building-instructions/ev3-rem-driving-base-79bebfc16bd491186ea9c9069842155e.pdf)

### ~hint

上の画像をクリックしても説明書が開かない場合は、画像を右クリックして、「保存名」を選択し、PDFをダウンロードしてください。

### ~

## 動かす

**プログラム：** 駆動ベースを前進させ、`1`メートル離れたところにあるゴールで停止するプログラムを作成します。

まずこのプログラムを作ります：

```blocks
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    motors.largeBC.steer(0, 50, 1, MoveUnit.Rotations)
})
```

- `||motors:steer large motors B+C||`（L モーターB+Cを操作）ブロックを`||brick:on button||`（オンボタン）ブロックの中にドラッグします。
- \*\*(+)\*\*マークをクリックしてください。
- 回転速度を`1`にします。

### ~hint

**ヒント：** ロボットが1m進んで停止する回転数を見つけるまで数値を変更してください。

### ~

**ダウンロード：** **Download**（ダウンロード）ボタンをクリックして、指示に従ってプログラムをEV3 ブロックにロードします。 EV3 ブロックの中央ボタンを押してプログラムを実行します。 Press the center button on the EV3 Brick to run the program.

## 回転させる

**プログラム：** 駆動ベースを180度回転させる新しいプログラムを作成します。

```blocks
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    motors.largeBC.steer(-50, 50, 1, MoveUnit.Rotations)
})
```

### ~hint

**ヒント：** ロボットの回転角度が180度に達する回転比と回転数を見つけるまで変更してください。

### ~

**ダウンロード：** **Download**（ダウンロード）ボタンをクリックして、指示に従ってプログラムをEV3 ブロックにロードします。 EV3 ブロックの中央ボタンを押してプログラムを実行します。 Press the center button on the EV3 Brick to run the program.

## 超音波センサーを駆動ベースに追加する

超音波センサーを組み立てて駆動ベースに取り付けます：

[![EV3超音波センサーつき駆動ベース組み立て説明書のメイン画像](/static/lessons/common/ev3-ultrasonic-sensor-driving-base.jpg)](https://le-www-live-s.legocdn.com/sc/media/lessons/mindstorms-ev3/building-instructions/ev3-ultrasonic-sensor-driving-base-61ffdfa461aee2470b8ddbeab16e2070.pdf)

### ~hint

上の画像をクリックしても説明書が開かない場合は、画像を右クリックして、「保存名」を選択し、PDFをダウンロードしてください。

### ~

## 物体を検出する

**プログラム：** 駆動ベースを動かし、立方体ブロックから`6`㎝のところで停止させるプログラムを作成します。

新規プログラムを作成します：

```blocks
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    motors.largeBC.tank(50, 50)
    sensors.ultrasonic4.setThreshold(UltrasonicSensorEvent.ObjectDetected, 6)
    sensors.ultrasonic4.pauseUntil(UltrasonicSensorEvent.ObjectDetected);
    motors.stopAll()
})
```

- `||motors:tank large motors B+C||`（タンクL モーターB+C）モーターブロックを`||brick:on button||`（オンボタン）ブロックの中にドラッグします。
- 超音波センサーのしきい値`||sensors:set ultrasonic 4||`（超音波4設定）ブロックをドラッグしてモーターブロックの下に配置します。
- Drag a `||sensors:pause until ultrasonic 4||` block and place it under the threshold block.
- `||motors:stop all motors||`（すべてのモーターを停止）ブロックをドラッグしてセンサーブロックの下に配置します。

### ~hint

**ヒント：** ロボットが希望の位置に達するまで、超音波センサーブロックの数値を変更してください。

### ~

**ダウンロード：** **Download**（ダウンロード）ボタンをクリックして、指示に従ってプログラムをEV3 ブロックにロードします。 EV3 ブロックの中央ボタンを押してプログラムを実行します。 Press the center button on the EV3 Brick to run the program.

Click on the **JavaScript** tab. Change and test the number value of the Ultrasonic
Sensor.

```typescript
sensors.ultrasonic4.setThreshold(UltrasonicSensorEvent.ObjectDetected, 10)
```

**おめでとうございます！**

You are ready to move on to the next steps.
Try a [Design Engineering](/lessons/design-engineering), [Coding Activities](/lessons/coding-activities), or [Maker](/lessons/maker) activity.
