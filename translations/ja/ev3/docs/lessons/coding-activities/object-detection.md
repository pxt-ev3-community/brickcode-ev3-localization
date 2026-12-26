# Object Detection

車両と道路上にあるものとの衝突事故を防止する仕組みをデザインします。

**Duration:** 45–90 min. · **Level:** Intermediate · **Grades:** 6–8 (ages 11–14)

![Deer in the road](/static/lessons/coding-activities/object-detection/road-deer.jpg)

## Connect _(5 min.)_

**Think about:**

- 車が障害物にぶつかる状況にはどのようなものが考えられますか？
- 障害物と衝突しないようにするにはどのようなことに注意する必要がありますか？
- 人口の多い地域で交通渋滞の原因となるのはどんなことでしょうか？

## Construct _(15–30 min.)_

### 組み立て

車両と道路上にあるものとの衝突事故を防止できる@boardname@ビークルを作ります。まずはこのモデルを組み立てます： Start by constructing this model:

[![EV3 Ultrasonic Sensor Driving Base](/static/lessons/common/ev3-ultrasonic-sensor-driving-base.jpg)](https://le-www-live-s.legocdn.com/sc/media/lessons/mindstorms-ev3/building-instructions/ev3-ultrasonic-sensor-driving-base-61ffdfa461aee2470b8ddbeab16e2070.pdf)

Build an obstacle for your robot to detect. You can build the **cuboid model** out of LEGO bricks or an obstacle of your choice.

[![Cuboid block](/static/lessons/coding-activities/object-detection/ev3-cuboid.jpg)](https://le-www-live-s.legocdn.com/sc/media/lessons/mindstorms-ev3/building-instructions/ev3-cuboid-dc93b2e60bed2981e76b3bac9ea04558.pdf)

### ~hint

上の画像をクリックしても説明書が開かない場合は、画像を右クリックして、「保存名」を選択してPDFをダウンロードしてください。

### ~

### チェックマーク

プログラムに取りかかる前にチェックしましょう：

- Are all the wires correctly connected from the motors to ports `B` and `C`?
- 車輪は正しく取りつけられていますか?
- 車輪は自由に回転していますか
- Are the wires connected from the Ultrasonic Sensor to port `4`?

### プログラム

- 車輪つきロボットが前進（または後退）している際に道にある障害物を検出できるようなプログラムを作りましょう。
- 20 cm 未満の距離に障害物を検出したら、ロボットが停止するようにします。

**Before you program, think about:**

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
4. Stop all motors.

```blocks
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    motors.largeBC.steer(0, 50)
    pauseUntil(() => sensors.ultrasonic4.distance() < 20)
    motors.stopAll()
})
```

### ダウンロードして実行

**Download**（ダウンロード）ボタンをクリックして、指示に従ってプログラムをEV3 ブロックにロードします。 EV3 ブロックの`中央`ボタンを押してプログラムを実行します。 Press the `center` button on the EV3 Brick to run the program.

## Contemplate _(35 min.)_

On the road, when a driver sees an object, they slow their car down before coming to a full stop.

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

### Sample Solution - Detect Objects and React

1. Loop forever.
2. If the Ultrasonic Sensor detects an object less than `10` cm away, stop all motors.
3. Otherwise, if it detects an object less than `20` cm away, slow down to speed `10`.
4. Otherwise, turn motors `B` and `C` on at speed `50`.

```blocks
loops.forever(function () {
    if (sensors.ultrasonic4.distance() < 10) {
        motors.stopAll()
    } else if (sensors.ultrasonic4.distance() < 20) {
        motors.largeBC.steer(0, 10)
    } else {
        motors.largeBC.steer(0, 50)
    }
})
```

### ダウンロードして実行

**Download**（ダウンロード）ボタンをクリックして、指示に従ってプログラムをEV3 ブロックにロードします。 EV3 ブロックの`中央`ボタンを押してプログラムを実行します。 Press the `center` button on the EV3 Brick to run the program.

### Differentiation

- ほかのグループと集まって、作ったロボットをランダムな間隔をあけて一列に並べ、渋滞している車の列を再現します。
- 同時にロボットを起動して、何が起こるかを観察しましょう。
- すべてのロボットが同じ速度で前進し、車間距離を保つようにプログラムを調整してください。

### 共有

**Think about:**

- 「プログラミングにおける効率性」とは何を意味するのか、あなたの考えを発表しましょう。
- Explore the different solutions other programmers came up with.

## Continue _(45 min.)_

- Click on the **JavaScript** tab and experiment with changing the values in the code.
- Add a custom image or sounds from the `||brick:Brick||` or `||music:Music||` menus.
- 最後のプレゼンテーションやロボットの性能を中心にプロジェクトの成果をまとめる動画を制作しましょう。制作したソフトウェアプログラムの重要なポイントを説明します。 Explain some important features of your software program.
- プログラムの画像をつけてコメントを添えてください。
- チーム全員で撮った写真をつけましょう！

## Source

Adapted from the LEGO® Education MINDSTORMS® EV3 lesson [Object Detection](https://education.lego.com/en-us/lessons/mindstorms-ev3/object-detection/).
