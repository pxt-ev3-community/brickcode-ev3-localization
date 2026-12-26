# サウンドマシンを作る

リズムや音楽を演奏したり、ノイズを発するサウンドマシンを製作しましょう！

**Duration:** 45–90 min. · **Level:** Beginner · **Grades:** 6–8 (ages 11–14)

![Maker – Make a Sound Machine Main Image](/static/lessons/maker/make-a-sound-machine/lego-maker-sound-machine-1.jpg)

## Connect（結びつける）

Music is made up of a combination of sounds, notes and rhythm. A rhythm is a regular movement or repeated pattern of movements that can be used in many different ways. In mechanical machines, a rhythm can help keep a machine running smoothly. It can also be used to generate different sounds in music.

![Sound Machine 3 Stock Footage Images](/static/lessons/maker/make-a-sound-machine/three-stock.jpg)

**Look at the photos and think about:**

- What do you see?
- 新しいデザインが役に立つ場面を見つけられますか？
- どんな問題が表現されていますか？
- レゴ ブロックやEV3プログラミングブロック、モーター、センサーをどのように使うことができますか？

### 必要なもの

- [@boardname@ Core Set](https://education.lego.com/en-us/products/legomindstormseducationev3coreset/5003400)

サウンドマシンに使うそのほかの材料：

- チャイムやベル、小さな太鼓などの小さな楽器
- Arts and crafts materials such as:
> * Cardboard
> * Construction paper
> * Pipe cleaners
> * Plastic or paper cups
> * Recycled materials
> * Rubber bands
> * Wire

### 事前知識

このアクティビティではモーターの回転とセンサーの入力を使います。[使用する](/getting-started/use)や[衝突回避支援](/coding/object-detection)アクティビティを先に完了しておくとよいでしょう。または、このアクティビティからはじめ、モーターやセンサー入力のプログラミングに挑戦してみても構いません。 You may want to try the [Use](/getting-started/use) or [Object Detection](/lessons/coding-activities/object-detection) activity before this one. Or, you can start out with this activity and tinker with coding motor and sensor inputs on your own.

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

### リズムメーカー - 回答例

This example program combined with the small model will make a beat and rhythm on any surface when the program is run.

![Sound Machine Tinkering Example](/static/lessons/maker/make-a-sound-machine/lego-maker-sound-machine.jpg)

#### プログラミング

1. `||motors:large motor A||`（L モーターA）ブロックをドラッグして`||loops:forever||`（永久）ループの中にいれます。
2. **(+)**.マークを押します。
3. 回転数を`2`に変更します。
4. `||loops:pause||`（一時停止）ブロックをドラッグしてモーターブロックの下に配置します。
5. 持続時間を`200`ミリ秒に変更します。
6. `||run large motor A||`（L モーターAを起動）ブロックをドラッグして`||loops:forever||`（永久）ループの中にいれます。
7. **(+)**.マークを押します。
8. 出力を`100`に変更します。
9. 回転数を`1`に変更します。

```blocks
forever(function () {
    motors.largeA.run(50, 2, MoveUnit.Rotations)
    pause(200)
    motors.largeA.run(100, 1, MoveUnit.Rotations)
})
```

**Download**（ダウンロード）ボタンをクリックして、指示に従ってプログラムをEV3 ブロックにロードします。 EV3 ブロックの`中央`ボタンを押してプログラムを実行します。 Press the `center` button on the EV3 Brick to run the program.

### カラーセンサーの音 - 回答例

また、センサーを使った機械を作っても構いません。

![Sound Machine Color Sensor](/static/lessons/maker/make-a-sound-machine/lego-maker-sound-machine-color-sensor.jpg)

#### プログラミング

1. `||logic:if else||`（条件以外ならば）ロジックブロックをドラッグして`||loops:forever||`（永久）ループの中に入れます。
2. Add a comparison checking if `||sensors:color sensor 3 color||` equals `blue`.
3. Drag a `||music:play tone||` block inside the `||logic:if||` branch and set the tone to `Middle G` (`392` Hz) for `1` beat.
4. Press **(+)** on `||logic:if else||` to add an `||logic:else if||` branch checking if `||sensors:color sensor 3 color||` equals `red`.
5. Inside it, play `High C` (`523` Hz) for `1/2` beat.
6. Press **(+)** again to add another `||logic:else if||` branch checking if `||sensors:color sensor 3 color||` equals `green`.
7. Inside it, play `High D` (`587` Hz) for `1/2` beat.

```blocks
forever(function () {
    if (sensors.color3.color() == ColorSensorColor.Blue) {
        music.playTone(392, music.beat(BeatFraction.Whole))
    } else if (sensors.color3.color() == ColorSensorColor.Red) {
        music.playTone(523, music.beat(BeatFraction.Half))
    } else if (sensors.color3.color() == ColorSensorColor.Green) {
        music.playTone(587, music.beat(BeatFraction.Half))
    }
})
```

**Download**（ダウンロード）ボタンをクリックして、指示に従ってプログラムをEV3 ブロックにロードします。 EV3 ブロックの`中央`ボタンを押してプログラムを実行します。 Press the `center` button on the EV3 Brick to run the program.

## Source

Adapted from the LEGO® Education MINDSTORMS® EV3 Maker lesson [Make a Sound Machine](https://education.lego.com/en-us/lessons/maker-middleschool/make-a-sound-machine/).
