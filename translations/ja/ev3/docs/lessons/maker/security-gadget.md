# セキュリティツールを作る

警告を発して、あなたの持ち物を守ってくれるセキュリティツールを発明しましょう！

**Duration:** 45–90 min. · **Level:** Advanced · **Grades:** 6–8 (ages 11–14)

![Maker – Make a Security Gadget Main Image](/static/lessons/maker/make-a-security-gadget/lego-maker-security-detect.jpg)

## Connect（結びつける）

Over time, people have come up with many different ways to help protect their personal belongings from theft. These inventions include simple alarm systems and even traps!

![Make a Security Gadget 3 Stock Footage Images](/static/lessons/maker/make-a-security-gadget/three-stock.jpg)

**Look at the photos and think about:**

- What do you see?
- 新しいデザインが役に立つ場面を見つけられますか？
- どんな問題が表現されていますか？
- レゴ ブロックやEV3プログラミングブロック、モーター、センサーをどのように使うことができますか？

### 必要なもの

- [@boardname@ Core Set](https://education.lego.com/en-us/products/legomindstormseducationev3coreset/5003400)

セキュリティーツールに使うそのほかの材料：

- String
- Arts and crafts materials such as:
> * Cardboard
> * Construction paper
> * Pipe cleaners
> * Plastic or paper cups
> * Recycled materials
> * Rubber bands
> * 糸

### 事前知識

このアクティビティではセンサーの入力を使います。[使用する](/getting-started/use)や[衝突回避支援](/coding/object-detection)アクティビティを先に完了しておくとよいでしょう。または、このアクティビティからはじめ、センサー入力のプログラミングに挑戦してみても構いません。 You may want to try the [Use](/getting-started/use) or [Object Detection](/lessons/coding-activities/object-detection) activity before this one. Or, you can start out with this activity and tinker with coding sensor inputs on your own.

## Contemplate（よく考える）

このレッスンで&#x306F;_&#x4D;aker デザインプロセ&#x30B9;_&#x306E;ステップに従って作業します：

- 問題を明確にする
- Brainstorm
- デザインの条件を明確にする
- Go Make
- Review and Revise Your Solution
- Communicate Your Solution

### 問題を明確にする

1. どんな問題を想像しましたか？
2. 問題を1つ選んで、パートナーに詳しく説明してください。

### Brainstorm

その問題を解決するためのアイデアをできるだけ多く考えてみましょう。

### ~hint

Some things to do while brainstorming:

- Use the bricks from the LEGO set to help you brainstorm or sketch your ideas on paper.
- The goal of brainstorming is to explore as many solutions as possible. You can use the tinkering examples in the Sample Solutions section below as inspiration for getting started.
- Share your ideas and get some feedback. It may lead to more ideas!

### ~

### デザインの条件を明確にする

- You should have generated a number of ideas. Now select the best one to make.
- 制作するデザインの具体的な条件を2つまたは3つ書きだしましょう。

### Go Make

It is time to start making!

- Use the components from the @boardname@ Core Set and additional materials to make your chosen solution.
- Test and analyze your design as you go and record any improvements that you make.

### Review and Revise Your Solution

- 問題を解決することができましたか？
- デザイン条件を振り返ってみましょう。あなたのデザインは上手く機能しますか？ How well does your solution work?
- どうすればデザインを改善できますか？

### Communicate Your Solution

Now that you have finished you can:

- モデルの写真や動画を撮ったり、スケッチを描いたりする。
- 最も重要な部分3つにラベルをつけて、その仕組みを説明する。
- Share your work with others.

## Continue（さらに続ける）

### Phone Protector - Sample Solution

This example program combined with the small model will sound an alarm if someone picks it up. The program activates an alarm when an object is lifted from the Touch Sensor.

![Security Gadget Tinkering Example #1 – Phone Stand](/static/lessons/maker/make-a-security-gadget/lego-maker-security-gadget.jpg)

#### プログラミング

1. `||sensors:pause until touch||`（タッチまで一時停止）ブロックをドラッグして`||loops:forever||`（永久）ループの中に入れます。
2. Change the event to `released` so the alarm triggers when the object is lifted off Touch Sensor `1`.
3. `||music:play sound effect||`（サウンド効果を再生）ブロックをドラッグして`||sensors:pause until||`（～まで一時停止）ブロックの中に入れます。
4. サウンド効果を`mechanical horn1`に変更します。

```blocks
forever(function () {
    sensors.touch1.pauseUntil(ButtonEvent.Released)
    music.playSoundEffect(sounds.mechanicalHorn1)
})
```

**Download**（ダウンロード）ボタンをクリックして、指示に従ってプログラムをEV3 ブロックにロードします。 EV3 ブロックの`中央`ボタンを押してプログラムを実行します。 Press the `center` button on the EV3 Brick to run the program.

### 物体の検出 - 回答例

このプログラムは小さなモデルを動かし、誰か（または何か）が通ると警報を鳴らします！このプログラムは、超音波センサーの前で何かが動くとアラームを有効にします。 The program activates an alarm when an object moves in front of the Ultrasonic Sensor.

![Security Gadget Tinkering Example #2 – Mouse detector](/static/lessons/maker/make-a-security-gadget/lego-maker-security-detect.jpg)

#### プログラミング

1. `||sensors:pause until ultrasonic||`（超音波まで一時停止）ブロックをドラッグして`||loops:forever||`（永久）ループの中に入れます。
2. `||music:play sound effect||`（サウンド効果を再生）ブロックをドラッグして`||sensors:pause until||`（～まで一時停止）ブロックの中に入れます。
3. サウンド効果を`mechanical horn1`に変更します。

```blocks
forever(function () {
    sensors.ultrasonic4.pauseUntil(UltrasonicSensorEvent.ObjectDetected)
    music.playSoundEffect(sounds.mechanicalHorn1)
})
```

**Download**（ダウンロード）ボタンをクリックして、指示に従ってプログラムをEV3 ブロックにロードします。 EV3 ブロックの`中央`ボタンを押してプログラムを実行します。 Press the `center` button on the EV3 Brick to run the program.

## Source

Adapted from the LEGO® Education MINDSTORMS® EV3 Maker lesson [Make a Security Gadget](https://education.lego.com/en-us/lessons/maker-middleschool/make-a-security-gadget/).
