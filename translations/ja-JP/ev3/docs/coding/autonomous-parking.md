# 自動駐車

運転手による操作なしに安全に自動駐車できる車をデザインします。

![自動駐車の画像](/static/coding/autonomous-parking/auto-parking-connect.jpg)

## Connect（結びつける）

**考えてみましょう：**

- 自動駐車はどのような仕組みですか？
- 自動駐車を安全にするには何が必要でしょうか？
- 自動駐車はどのような動作が必要ですか？

## Construct（組み立てる）

### 組み立て

運転手による操作なしに安全に自動駐車できる@boardname@ビークルをデザインします。まずはこのモデルを組み立てます： Start by constructing this model:

[![EV3- ロボット駆動ベース](/static/coding/autonomous-parking/ev3-robot-driving-base.jpg)](https://le-www-live-s.legocdn.com/sc/media/lessons/mindstorms-ev3/building-instructions/ev3-rem-driving-base-79bebfc16bd491186ea9c9069842155e.pdf)

### ~hint

上の画像をクリックしても説明書が開かない場合は、画像を右クリックして、「保存名」を選択し、PDFをダウンロードしてください。

### ~

### チェックマーク

プログラムに取りかかる前にチェックしましょう：

- モーターからポートBとCの間は正しく配線されていますか？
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
motors.largeBC.tank(50, 50)
pause(500)
```

### ~

### Sample Solution - Three Point Turn

1. インテリジェント ブロックボタンを押すと駆動ベースが右に曲がり、1.5秒後に停止します。
2. 駆動ベースが左に曲がりながら後退し、1秒後に停止します。
3. 駆動ベースが3秒間前進します。

```blocks
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    motors.largeBC.tank(75, 30)
    loops.pause(1500)
    motors.largeBC.tank(-30, -75)
    loops.pause(1000)
    motors.largeBC.tank(50, 50)
    loops.pause(3000)
})
```

### ダウンロードして実行

Download（ダウンロード）ボタンをクリックして、指示に従ってプログラムをEV3 ブロックにロードします。 EV3 ブロックの中央ボタンを押してプログラムを実行します。 Press the center button on the EV3 Brick to run the program.

## Contemplate（よく考える）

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
6. モーターを0.5周分回転させながらまっすぐ前進します。

```blocks
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    motors.largeBC.steer(0, 50, 3, MoveUnit.Rotations)
    pause(1000)
motors.largeBC.steer(-50, -50, 1.5, MoveUnit.Rotations)
    motors.largeBC.steer(50, -50, 1.5, MoveUnit.Rotations)
    motors.largeBC.steer(0, -50, 0.5, MoveUnit.Rotations)
    motors.largeBC.steer(0, 50, 0.5, MoveUnit.Rotations)
})
```

### ダウンロードして実行

Download（ダウンロード）ボタンをクリックして、指示に従ってプログラムをEV3 ブロックにロードします。 EV3 ブロックの中央ボタンを押してプログラムを実行します。 Press the center button on the EV3 Brick to run the program.

### Differentiation

駐車時に適した警告灯をシミュレーションするプログラムを作りましょう。

### ~hint

下のブロックをプログラムに使う方法を考えてください：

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
8. モーターを0.5周分回転させながらまっすぐ前進します。

```blocks
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    motors.largeBC.steer(0, 50, 3, MoveUnit.Rotations)
    pause(1000)
    brick.setStatusLight(StatusLight.OrangeFlash)
    motors.largeBC.steer(-50, -50, 1.5, MoveUnit.Rotations)
    motors.largeBC.steer(50, -50, 1.5, MoveUnit.Rotations)
    motors.largeBC.steer(0, -50, 0.5, MoveUnit.Rotations)
    brick.setStatusLight(StatusLight.Off)
    motors.largeBC.steer(0, 50, 0.5, MoveUnit.Rotations)
})
```

### ダウンロードして実行

Download（ダウンロード）ボタンをクリックして、指示に従ってプログラムをEV3 ブロックにロードします。 EV3 ブロックの中央ボタンを押してプログラムを実行します。 Press the center button on the EV3 Brick to run the program.

### 共有

**考えてみましょう：**

- どこが難しかったですか？
- 何か驚いたことはありましたか？
- どうすればプログラムを改善できますか？
- プログラムをもっと合理化することはできますか？もっと少ないブロックで同じものが作れますか？ Have you used too many blocks?
- もっと効率的にプログラムを作る方法はありませんか？
- 実生活でこのプログラムをどのように使うことができますか？

## Continue（さらに続ける）

- JavaScriptのタブをクリックして、コードに使われている数値を変えてみてください。
- 自分で作った画像やBrick（ブロック）メニューやMusic（音楽）メニューのサウンドを追加してみましょう。
- 最後のプレゼンテーションやロボットの性能を中心にプロジェクトの成果をまとめる動画を制作しましょう。制作したソフトウェアプログラムの重要なポイントを説明します。 Explain some important features of your software program.
- プログラムの画像をつけてコメントを添えてください。
- チーム全員で撮った写真をつけましょう！

Congratulations! おめでとうございます！次は何をデザインしたいですか？
