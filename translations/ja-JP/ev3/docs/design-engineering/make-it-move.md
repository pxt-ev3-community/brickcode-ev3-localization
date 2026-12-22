# 車輪なしで動かす

## Connect（結びつける）

### Design Brief

車輪を使わずに自分で動けるロボットのデザイン、組み立て、プログラミングに挑戦します。

![動かすのバナー](/static/lessons/make-it-move/make-it-move-without-wheels.png)

ロボットの条件：

- 30cm以上の距離を進む
- モーターを1つ以上使う
- 車輪を使わずに動く

### Brainstorm

In nature, creatures use many methods to get around. None of them, however, use wheels to move. Can we copy the method of animal locomotion with our robot? 生き物が動く仕組みについて考えてデザインのヒントにしましょう。ですが車輪を使って移動する生き物は1つもありません。ロボットで生き物たちの動作を再現することはできるでしょうか？モーターと脚パーツを使って、車輪を使わずに動くロボットを作ってみましょう。

## Construct（組み立てる）

### 組み立て

Think about a creature’s movement for inspiration. Will you make the robot walk, crawl, hop, or wiggle?  Your mechanism can be attached or unattached to the EV3 Brick. You can start by tinkering with the LEGO elements in the picture above and then build on.

### Building Hint

If you want some building help you can follow these instructions.

[![よちよちロボット](/static/lessons/make-it-move/toddle-bot.jpg)](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/toddle%20bot-3dcad146d7f5deac4753f93e9dcc0739.pdf)

[ここ](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/toddle%20bot-3dcad146d7f5deac4753f93e9dcc0739.pdf)をクリック

### ~hint

上の画像かリンクをクリックしても説明書が開かない場合は、リンクを右クリックして、「保存名」を選択し、PDFをダウンロードしてください。

### ~

### プログラム

プログラムに取りかかる前に考えてみましょう：

- どうすればロボットが動くようにプログラムできますか？
- どうすればロボットが止まるようにプログラムできますか？
- どうすればロボットが移動した距離を表示するようにプログラムできますか？

どのプログラミングブロックを使いますか？

- 1つまたは複数のモーターを起動し、停止させるには？
- 移動した距離を表示させるには？

### Sample Code

1つのモーターで車輪を使わずに移動するロボットのプログラム例です：

- ロボットが`large motor D`（Ｌ モーター D）を速度`-100`で回転させて前進します
- ロボットが`30000`ミリ秒（30秒）移動します
- ロボットが停止します
- ロボットが`「30cm」`というメッセージを表示します

```blocks
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    motors.largeD.run(-100)
    loops.pause(30000)
    motors.stopAll()
    brick.showString("30cm", 1)
})
```

### ダウンロードして実行

**Download**（ダウンロード）ボタンをクリックして、指示に従ってプログラムをEV3 ブロックにロードします。 EV3 ブロックの中央ボタンを押してプログラムを実行します。 Press the center button on the EV3 Brick to run the program.

## Contemplate（よく考える）

### テストと分析

考えてみましょう：

- ロボットは車輪でないメカニズムを使って動いていますか？モーターの軸から、ロボットを前、後ろ、または横に移動させるメカニズムまで動きがどのように伝わっているかたどってみましょう。駆動メカニズムでなければ、ロボットを安定させるために車輪を使っても構いません。 Trace the movement from the motor axle to the mechanism(s) that drives the robot forward, backward or sideways. Wheels can be used to stabilize the robot but not to drive it.
- ロボットは移動した距離を表示しますか？表示は正確ですか？なぜそうだとわかりますか？ Is it accurate? How do you know?
- デザインの中で、上手く機能した部分はどこですか？
- 変更しなければならないところはどこですか？
- 次に何を試したいですか？

## Continue（さらに続ける）

### プロジェクトをカスタマイズする

- ロボットの動きを改善するためにレゴパーツを追加したり減らしたりしてみましょう。歩く、クネクネする、ジャンプする、這う、のどの動きをさせたいですか？もっと遠くへ行けるようにしたいですか？ Will your robot walk, wiggle, hop, or slither? Will it move slower, faster or farther?
- JavaScriptのタブをクリックして、コードに使われている数値を変えてみてください。
- Brick（ブロック）メニューやMusic（音楽）メニューからブロックを追加して自分で作った画像やサウンドを追加してみましょう。
- Does your robot resemble a creature? Add arts and crafts materials to your project.

## Communicate

- 最後のプレゼンテーションやロボットの性能を中心にプロジェクトの成果をまとめる動画を制作しましょう。
- 制作したソフトウェアプログラムの重要なポイントを説明します。
- モデルを解体しながら各ステージで写真を撮って、組み立て説明書を作りましょう。
- プログラムの画像をつけてコメントを添えてください。
- チーム全員で撮った写真をつけましょう！

Congratulations! おめでとうございます！次は何をデザインしたいですか？
