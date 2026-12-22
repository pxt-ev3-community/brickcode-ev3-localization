# サウンドマシンを作る

リズムや音楽を演奏したり、ノイズを発するサウンドマシンを製作しましょう！

![Maker – サウンドマシンを作るメイン画像](/static/lessons/make-a-sound-machine/lego-maker-sound-machine-1.jpg)

## Connect（結びつける）

Music is made up of a combination of sounds, notes and rhythm. A rhythm is a regular movement or repeated pattern of movements that can be used in many different ways. In mechanical machines, a rhythm can help keep a machine running smoothly. It can also be used to generate different sounds in music.

![サウンドマシンのストックフッテージ画像3つ](/static/lessons/make-a-sound-machine/three-stock.jpg)

写真を見て以下について考えてみましょう：

- What do you see?
- 新しいデザインが役に立つ場面を見つけられますか？
- どんな問題が表現されていますか？
- レゴ ブロックやEV3プログラミングブロック、モーター、センサーをどのように使うことができますか？

### 必要なもの

- [@boardname@ 基本セット](https://education.lego.com/enus/products/legomindstormseducationev3coreset/5003400)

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

このアクティビティではモーターの回転とセンサーの入力を使います。[使用する](/getting-started/use)や[衝突回避支援](/coding/object-detection)アクティビティを先に完了しておくとよいでしょう。または、このアクティビティからはじめ、モーターやセンサー入力のプログラミングに挑戦してみても構いません。 You may want to try the [Use](/getting-started/use) or [Object Detection](/coding/object-detection) activity before this one. Or, you can start out with this activity and tinker with coding motor and sensor inputs on your own.

## Contemplate（よく考える）

このレッスンで&#x306F;_&#x4D;aker デザインプロセ&#x30B9;_&#x306E;ステップに従って作業します：

- 問題を明確にする
- ブレインストーミング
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

![サウンドマシン機械いじりの例](/static/lessons/make-a-sound-machine/lego-maker-sound-machine.jpg)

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

![サウンドマシン カラーセンサー](/static/lessons/make-a-sound-machine/lego-maker-sound-machine-color-sensor.jpg)

#### プログラミング

1. `||logic:if else||`（条件以外ならば）ロジックブロックをドラッグして`||loops:forever||`（永久）ループの中に入れます。
2. `||sensors:pause color sensor||`（カラーセンサーを一時停止）ブロックをドラッグして`||logic:if true then||`（真ならば）ブロックの中に入れます。
3. 色を`blue`（青）に変更します。
4. `||music:play tone||`（トーン周波数の再生）ブロックをドラッグしてセンサーブロックの下に配置します。
5. トーン周波数を`Middle G`（392 Hz）に変更します。
6. `||sensors:pause color sensor||`（カラーセンサーを一時停止）ブロックをドラッグして`||logic:else||`（上の条件以外ならば）ブロックの中に入れます。
7. 色を`red`（赤）に変更します。
8. `||music:play tone||`（トーン周波数の再生）ブロックをドラッグして新しいセンサーブロックの下に配置します。
9. トーン周波数を`High C`（523 Hz）に変更します。
10. **(+)**.マークを押します。
11. `||sensors:pause color sensor||`（カラーセンサーを一時停止）ブロックをドラッグして`||logic:else if||`（上の条件以外ならばこの条件）ブロックの中に入れます。
12. 色を`green`（緑）に変更します。
13. `||music:play tone||`（トーン周波数の再生）ブロックをドラッグして新しいセンサーブロックの下に配置します。
14. トーン周波数を`High D`（587 Hz）に変更します。

```blocks
forever(function () {
    if (true) {
        sensors.color3.pauseUntilColorDetected(ColorSensorColor.Blue)
        music.playTone(392, music.beat(BeatFraction.Whole))
    } else if (false) {
        sensors.color3.pauseUntilColorDetected(ColorSensorColor.Red)
        music.playTone(523, music.beat(BeatFraction.Half))
    } else {
        sensors.color3.pauseUntilColorDetected(ColorSensorColor.Green)
        music.playTone(587, music.beat(BeatFraction.Half))
    }
})
```

**Download**（ダウンロード）ボタンをクリックして、指示に従ってプログラムをEV3 ブロックにロードします。 EV3 ブロックの`中央`ボタンを押してプログラムを実行します。 Press the `center` button on the EV3 Brick to run the program.
