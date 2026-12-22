# Make A System That Communicates

## Connect（結びつける）

### Design Brief

特定のルートに沿って進み、途中で自分の位置を2回以上通信するロボットシステムをデザインし、組み立て、プログラミングしましょう。

https://www.youtube.com/watch?v=6piMI1JPDQc

- Robotic systems are built from smaller, related subsystems. Look at the automobile system shown in the video. What subsystems can you see?
- 特定のルートに沿って進むロボットにはどのようなものがありますか？
- どのようなシステムを作りたいですか？

### Brainstorm

Discuss different solutions to the design brief.

考えてみましょう：
- ロボットの動作をコントロールするにはどのような駆動メカニズムを使えばよいでしょう？
- どうすればロボットが自分の位置を検出できるでしょうか？
- どうすればロボットが自分の位置を通信できるでしょうか？

![EV3 + レゴブロック](/static/lessons/make-it-communicate/ev3-plus-parts.jpg)

## Construct（組み立てる）

### 組み立て

写真のレゴパーツで遊んでから組み立てに進んでも構いません。

そのほかの組み立てのアイデア：

[![EV3 フレーム]](/static/lessons/make-it-communicate/ev3-frames.jpg)](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/ev3%20frames-5054ee378e624fb4cb31158d2fc8e5cf.pdf)

[![無限軌道](/static/lessons/make-it-communicate/ev3-tracks.jpg)](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/tracks-32d7554813af3f25cf5012d54a4bad2b.pdf)

[![カラー センサー2](/static/lessons/make-it-communicate/ev3-color-sensor2.jpg)](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/color%20sensor_v2-e7fd54b6fa3cdfe36f414c1d2510f9cb.pdf)

### ~hint

上の画像をクリックしても説明書が開かない場合は、画像を右クリックして、「保存名」を選択してPDFをダウンロードしてください。

### ~

Build a path for your robot to follow. You can use electrical tape on a floor, or marker on paper. You can use objects as milestones to indicate a path that can be detected by either the Touch Sensor, Color Sensor, or Ultrasonic Sensor.

### プログラム

プログラムに取りかかる前に考えてみましょう：

- どうすればロボットが特定のルートに沿って動くようにプログラムできますか？
- どうすればロボットが自分の位置を通信できるようにプログラムできますか？
- どのプログラミングブロックを使いますか？

### ~hint

プログラミングメニューで様々なモーターやセンサーを試してみましょう。

### ~

### Sample Solution

[![動画：EV3 無限軌道ローバー](/static/lessons/make-it-communicate/ev3-track-rover.jpg)](https://legoeducation.23video.com/v.ihtml/player.html?token=79c99735f906403a4dd7f2909935983d\&source=embed\&photo%5fid=19857954)

無限軌道ローバーはカラーセンサーを使って特定のルートを進みます。 2つの目印を色で検出します。 It identifies two locations by color.

無限軌道ローバーは以下の組み立てアイデアを組み合わせて作られています：

- EV3 フレーム
- Tracks
- カラー センサー2

Two copies of the tracks are built: one for the right side and a mirror image for the left side.

[![完成した無限軌道](/static/lessons/make-it-communicate/ev3-track-rover2.jpg)](https://le-www-live-s.legocdn.com/sc/media/lessons/mindstorms-ev3/ev3-dep/building%20instructions/track-rover-bi-6aadb1b053df0c58a0dea108b5ce0eea.pdf)

### ~hint

上の画像をクリックしても説明書が開かない場合は、画像を右クリックして、「保存名」を選択し、PDFをダウンロードしてください。

### ~

### プログラムの回答例

This program works with the Track Rover. If you create a different robot, adjust the program to fit your solution.

プログラム サマリー：

- カラーセンサーが黒を検出するとモーターBが速度-50で起動し、モーターCはオフになります。
- カラーセンサーが白を検出するとモーターBはオフになりモーターCが速度-50で起動します。
- カラーセンサーが緑を検出すると両方のモーターが停止し、緑用のサウンドが再生されます。
- ロボットは1秒間待機し、再び前進します。
- カラーセンサーが赤を検出すると両方のモーターが停止し、赤用のサウンドが再生されます。
- ロボットは1秒間待機し、再び前進します。
- 無限にループします。

```blocks
forever(function () {
    if (sensors.color3.color() == ColorSensorColor.Black) {
        motors.largeB.run(-50)
        motors.largeC.run(0)
    } else if (sensors.color3.color() == ColorSensorColor.White) {
        motors.largeC.run(-50)
        motors.largeB.run(0)
    } else if (sensors.color3.color() == ColorSensorColor.Green) {
        motors.stopAll()
        music.playSoundEffectUntilDone(sounds.colorsGreen)
        motors.largeBC.run(-50)
    } else if (sensors.color3.color() == ColorSensorColor.Red) {
        motors.stopAll()
        music.playSoundEffectUntilDone(sounds.colorsRed)
        motors.largeBC.run(-50)
    }
})
```

### ダウンロードして実行

Download（ダウンロード）ボタンをクリックして、指示に従ってプログラムをEV3 ブロックにロードします。 EV3 ブロックの中央ボタンを押してプログラムを実行します。 Press the center button on the EV3 Brick to run the program.

## Contemplate（よく考える）

### テストと分析

As you work on your solution:

1. Describe one part of your design that worked especially well.
2. Describe one design change that you had to make.
3. 次に何を試したいですか？

### 見直しと修正

ロボット作品を見直す時間を取りましょう。

考えてみましょう：

- ロボットの動きをもっと正確にすることはできますか？
- What are some ways that others have solved the problem?

ロボットを改善する方法を2つ考えてください。

## Continue（さらに続ける）

### プロジェクトをカスタマイズする

- ロボットの動きを改善するためにレゴパーツを追加したり減らしたりしてみましょう。
- JavaScriptのタブをクリックして、コードに使われている数値を変えてみてください。
- Brick（ブロック）メニューやMusic（音楽）メニューからブロックを追加して自分で作った画像やサウンドを追加してみましょう。

## Communicate

下のアイデアを参考にしてください：

- 最後のプレゼンテーションやロボットの性能を中心にプロジェクトの成果をまとめる動画を制作しましょう。
- 制作したソフトウェアプログラムの重要なポイントを説明します。
- モデルを解体しながら各ステージで写真を撮って、組み立て説明書を作りましょう。
- プログラムの画像をつけてコメントを添えてください。
- チーム全員で撮った写真をつけましょう！

Congratulations! おめでとうございます！次は何をデザインしたいですか？
