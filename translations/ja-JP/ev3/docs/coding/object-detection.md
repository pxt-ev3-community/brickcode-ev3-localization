# Object Detection

車両と道路上にあるものとの衝突事故を防止する仕組みをデザインします。

![道路に立つ鹿](/static/coding/object-detection/road-deer.jpg)

## Connect（結びつける）

考えてみましょう：

- 車が障害物にぶつかる状況にはどのようなものが考えられますか？
- 障害物と衝突しないようにするにはどのようなことに注意する必要がありますか？
- 人口の多い地域で交通渋滞の原因となるのはどんなことでしょうか？

## Construct（組み立てる）

### 組み立て

車両と道路上にあるものとの衝突事故を防止できる@boardname@ビークルを作ります。まずはこのモデルを組み立てます： Start by constructing this model:

[![EV3 ロボット駆動ベース](/static/coding/object-detection/ev3-robot-driving-base.jpg)](https://le-www-live-s.legocdn.com/sc/media/lessons/mindstorms-ev3/building-instructions/ev3-ultrasonic-sensor-driving-base-61ffdfa461aee2470b8ddbeab16e2070.pdf)

Build an obstacle for your robot to detect. You can build the **cuboid model** out of LEGO bricks or an obstacle of your choice.

[![立方体ブロック](/static/coding/object-detection/ev3-cuboid.jpg)](https://le-www-live-s.legocdn.com/sc/media/lessons/mindstorms-ev3/building-instructions/ev3-cuboid-dc93b2e60bed2981e76b3bac9ea04558.pdf)

### ~hint

上の画像をクリックしても説明書が開かない場合は、画像を右クリックして、「保存名」を選択してPDFをダウンロードしてください。

### ~

### チェックマーク

プログラムに取りかかる前にチェックしましょう：

- モーターからポートBとCの間は正しく配線されていますか？
- 車輪は正しく取りつけられていますか?
- 車輪は自由に回転していますか
- 超音波センサーとポート4の間は配線されていますか？

### プログラム

- 車輪つきロボットが前進（または後退）している際に道にある障害物を検出できるようなプログラムを作りましょう。
- 20 cm 未満の距離に障害物を検出したら、ロボットが停止するようにします。

プログラムに取りかかる前に考えてみましょう：
- どうすればロボットが障害物を検出するようにプログラムできますか？
- どうすればロボットが障害物を検出したときに停止するようにプログラムできますか？
- どのプログラミングブロックを使いますか？

### ~hint

下のブロックをプログラムに使う方法を考えてください：

```block
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {

})
motors.largeBC.steer(0, 50)
pauseUntil(() => true)
let near = sensors.ultrasonic4.distance() < 20
motors.stopAll()
```

### ~

### Sample Solution

1. EV3の`enter`ボタンを押すとプログラムを開始します。
2. モーター`B`と`C`を速度`50`で起動します。
3. 超音波センサーが`20`cm未満の距離に障害物を検出するまで待機します。
4. Stops all motors.

```blocks
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    motors.largeBC.steer(0, 50)
    pauseUntil(() => sensors.ultrasonic4.distance() < 20)
    motors.stopAll()
})
```

### ダウンロードして実行

**Download**（ダウンロード）ボタンをクリックして、指示に従ってプログラムをEV3 ブロックにロードします。 EV3 ブロックの`中央`ボタンを押してプログラムを実行します。 Press the `center` button on the EV3 Brick to run the program.

## Contemplate（よく考える）

道路で車を運転しているとき、運転手は道に障害物を見つけると速度を落として完全に停車します。

EV3駆動ベースが同じ動きをするようにプログラムしましょう。

もし超音波センサーが：

- `10`cm 未満の距離に障害物を検出したら、ロボットを停止させます。
- `10`～`20`cm の距離に障害物を検出したら、ロボットを減速させます。
- Does not detect any object, continue to move at full speed.

### ~hint

下のブロックをプログラムに使う方法を考えてください：

```block
if (true) {
}
```

### ~

### Sample Solution

```blocks
loops.forever(function () {
    motors.largeBC.steer(0, 50)
    if (sensors.ultrasonic4.distance() < 10) {
        motors.stopAll()
    } else if (sensors.ultrasonic4.distance() < 20) {
        motors.largeBC.steer(0, 10)
    }
})
```

### ダウンロードして実行

**Download**（ダウンロード）ボタンをクリックして、指示に従ってプログラムをEV3 ブロックにロードします。 EV3 ブロックの`中央`ボタンを押してプログラムを実行します。 Press the `center` button on the EV3 Brick to run the program.

## Continue（さらに続ける）

- ほかのグループと集まって、作ったロボットをランダムな間隔をあけて一列に並べ、渋滞している車の列を再現します。
- 同時にロボットを起動して、何が起こるかを観察しましょう。
- すべてのロボットが同じ速度で前進し、車間距離を保つようにプログラムを調整してください。
- JavaScriptのタブをクリックして、コードに使われている数値を変えてみてください。
- 自分で作った画像やBrick（ブロック）メニューやMusic（音楽）メニューのサウンドを追加してみましょう。

### 共有

- 「プログラミングにおける効率性」とは何を意味するのか、あなたの考えを発表しましょう。
- Explore the different solutions other programmers came up with.
- 最後のプレゼンテーションやロボットの性能を中心にプロジェクトの成果をまとめる動画を制作しましょう。制作したソフトウェアプログラムの重要なポイントを説明します。 Explain some important features of your software program.
- プログラムの画像をつけてコメントを添えてください。
- チーム全員で撮った写真をつけましょう！

Congratulations! おめでとうございます！次は何をデザインしたいですか？
