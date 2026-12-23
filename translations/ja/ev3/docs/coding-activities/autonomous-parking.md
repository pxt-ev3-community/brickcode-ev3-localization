# 自動駐車

運転手による操作なしに安全に自動駐車できる車をデザインします。

**Duration:** 45–90 min. · **Level:** Beginner · **Grades:** 6–8 (ages 11–14)

[![Autonomous parking — click to watch Connect video](/static/lessons/coding-activities/autonomous-parking/auto-parking-connect.jpg)](https://legoeducation.23video.com/v.ihtml/player.html?token=2a6bac3258214b3af3ba77d2c1dfe44b\&source=embed\&photo%5fid=19280101)

## Connect _(5 min.)_

Click the image above (or open the [Connect video](https://legoeducation.23video.com/v.ihtml/player.html?token=2a6bac3258214b3af3ba77d2c1dfe44b&source=embed&photo%5fid=19280101)) to watch the intro video.

**考えてみましょう：**

- 自動駐車はどのような仕組みですか？
- 自動駐車を安全にするには何が必要でしょうか？
- 自動駐車はどのような動作が必要ですか？

## Construct _(15–30 min.)_

### 組み立て

運転手による操作なしに安全に自動駐車できる@boardname@ビークルをデザインします。まずはこのモデルを組み立てます： Start by constructing this model:

[![EV3 Robot Driving Base](/static/lessons/coding-activities/autonomous-parking/ev3-robot-driving-base.jpg)](https://le-www-live-s.legocdn.com/sc/media/lessons/mindstorms-ev3/building-instructions/ev3-rem-driving-base-79bebfc16bd491186ea9c9069842155e.pdf)

### ~hint

上の画像をクリックしても説明書が開かない場合は、画像を右クリックして、「保存名」を選択し、PDFをダウンロードしてください。

### ~

### チェックマーク

プログラムに取りかかる前にチェックしましょう：

- Are all the wires correctly connected from the motors to ports `B` and `C`?
- 車輪は正しく取りつけられていますか?
- 車輪は自由に回転していますか

### プログラム

ロボットに色々な方法で方向転換させるプログラムを作成してください。

**考えてみましょう：**

- ロボットを様々な方向に曲がらせるにはどうずればよいでしょう？
- ロボットに方向転換をさせるにはどうすればよいでしょう？

### ~hint

下のブロックをプログラムに使う方法を考えてください：

```block
motors.largeBC.tank(50, 50, 1, MoveUnit.Seconds)
```

### ~

### Sample Solution - Three Point Turn

1. When the brick button is pressed, turn the driving base right for 1.5 seconds.
2. Turn the driving base left for 1 second.
3. 駆動ベースが3秒間前進します。

```blocks
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    motors.largeBC.tank(75, 30, 1.5, MoveUnit.Seconds)
    motors.largeBC.tank(-30, -75, 1, MoveUnit.Seconds)
    motors.largeBC.tank(50, 50, 3, MoveUnit.Seconds)
})
```

### ダウンロードして実行

Click **Download** and follow the instructions to get your code onto your EV3 Brick. Press the `center` button on the EV3 Brick to run the program.

## Contemplate _(35 min.)_

以下の自動駐車シナリオから好きなものを1つ選んでプログラムを作成しましょう：

- 縦列駐車
- 斜め駐車
- 並列駐車

### ~hint

プログラミングブロックを選ぶ前にプログラムに使う疑似コードを記録しておきます。

### ~

### 回答例 - 縦列駐車

1. When the brick button is pressed, drive forward in a straight line for 3 rotations.
2. 1秒間待機します。
3. モーターの回転方向を変えた状態で、右に切りながら1.5周分後退します。
4. モーターの回転方向を変えた状態で、左に切りながら1.5周分前進します。
5. モーターを0.5周分回転させながらまっすぐ後退します。
6. Drive forward in a straight line for 1 rotation.

```blocks
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    motors.largeBC.steer(0, 50, 3, MoveUnit.Rotations)
    pause(1000)
    motors.largeBC.steer(-50, -50, 1.5, MoveUnit.Rotations)
    motors.largeBC.steer(50, -50, 1.5, MoveUnit.Rotations)
    motors.largeBC.steer(0, -50, 0.5, MoveUnit.Rotations)
    motors.largeBC.steer(0, 50, 1, MoveUnit.Rotations)
})
```

### ダウンロードして実行

Click **Download** and follow the instructions to get your code onto your EV3 Brick. Press the `center` button on the EV3 Brick to run the program.

### Differentiation

駐車時に適した警告灯をシミュレーションするプログラムを作りましょう。

### ~hint

Consider using this block in your solution:

```block
brick.setStatusLight(StatusLight.OrangeFlash)
```

### ~

### 回答例 - リバースギアとバックライトをシミュレーションする

1. When the brick button is pressed, drive forward in a straight line for 3 rotations.
2. 1秒間待機します。
3. インテリジェント ブロック ステータス ライトをオレンジ色に点滅させます。
4. モーターの回転方向を変えた状態で、右に切りながら1.5周分後退します。
5. モーターの回転方向を変えた状態で、左に切りながら1.5周分前進します。
6. モーターを0.5周分回転させながらまっすぐ後退します。
7. インテリジェント ブロック ステータス ライトをオフにします。
8. Drive forward in a straight line for 1 rotation.

```blocks
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    motors.largeBC.steer(0, 50, 3, MoveUnit.Rotations)
    pause(1000)
    brick.setStatusLight(StatusLight.OrangeFlash)
    motors.largeBC.steer(-50, -50, 1.5, MoveUnit.Rotations)
    motors.largeBC.steer(50, -50, 1.5, MoveUnit.Rotations)
    motors.largeBC.steer(0, -50, 0.5, MoveUnit.Rotations)
    brick.setStatusLight(StatusLight.Off)
    motors.largeBC.steer(0, 50, 1, MoveUnit.Rotations)
})
```

### ダウンロードして実行

Click **Download** and follow the instructions to get your code onto your EV3 Brick. Press the `center` button on the EV3 Brick to run the program.

### 共有

**考えてみましょう：**

- どこが難しかったですか？
- 何か驚いたことはありましたか？
- どうすればプログラムを改善できますか？
- プログラムをもっと合理化することはできますか？もっと少ないブロックで同じものが作れますか？ Have you used too many blocks?
- もっと効率的にプログラムを作る方法はありませんか？
- 実生活でこのプログラムをどのように使うことができますか？

## Continue _(45 min.)_

- Click on the **JavaScript** tab and experiment with changing the values in the code.
- Add a custom image or sounds from the `||brick:Brick||` or `||music:Music||` menus.
- 最後のプレゼンテーションやロボットの性能を中心にプロジェクトの成果をまとめる動画を制作しましょう。制作したソフトウェアプログラムの重要なポイントを説明します。 Explain some important features of your software program.
- プログラムの画像をつけてコメントを添えてください。
- チーム全員で撮った写真をつけましょう！

## Source

Adapted from the LEGO® Education MINDSTORMS® EV3 lesson [Autonomous Parking](https://education.lego.com/en-us/lessons/mindstorms-ev3/autonomous-parking/).
