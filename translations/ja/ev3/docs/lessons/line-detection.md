# Line Detection

## 目的

運転手の居眠りによる事故の防止に貢献し安全性を向上させる仕組みをデザインします。

![Car driving on highway](/static/lessons/line-detection/car-driving.jpg)

## 接続

Make sure that you can answer the following questions:

- Can autonomous cars react to different traffic light signals?
- 運転中に運転手が眠ってしまった場合はどうなりますか？
- どうすれば運転手が眠ってしまったことを検出できますか？

Think about what you have learned, then document it. Describe the problem in your own words. Creatively record your ideas and findings.

## Construct（組み立てる）

Start by constructing this model. Read the building instructions [here](https://le-www-live-s.legocdn.com/sc/media/lessons/mindstorms-ev3/building-instructions/ev3-rem-color-sensor-down-driving-base-d30ed30610c3d6647d56e17bc64cf6e2.pdf) first.

### ~hint

上の画像をクリックしても説明書が開かない場合は、画像を右クリックして、「保存名」を選択し、PDFをダウンロードしてください。

### ~

![Color sensor on the driving base](/static/lessons/line-detection/color-sensor-driving.jpg)

## プログラム

Autonomous cars need to recognize and respond to traffic lights automatically.
自動運転車は信号を認識し、その色に応じて異なる反応をする機能が必要です。 First, create a program that will make your robot stop at red lights.
Make sure your robot is only responding to the color red.
ロボットが赤以外の色に反応しないようにしてください。ここまで成功したら、今度は信号が赤から緑に変わるとロボットがまた前進するようプログラムします

There are two coding tasks for this lesson:

1. 赤い信号でロボットを停止させるプログラムを作りましょう。
2. Create a program that drives the robot forward until the Color Sensor sees red. The robot then stops.

## Coding task 1 - Stop at red lights

**Goal:** Create a program that will make your robot stop at red lights.

### ステップ 1

Create a program that drives the robot forward until the Color Sensor sees red. The robot then stops.

Place a `||motors:steer large B+C||` block from `||motors:Motors||` under `||loops:on start||`. Change the speed to 20%.

```blocks
motors.largeBC.steer(0, 20)
```

### ステップ 2

Place a `||loops:while||` loop block under `||motors:steer large B+C||`.

```blocks
motors.largeBC.steer(0, 20)
while (true) {
}
```

### ステップ 3

Place a `||sensors:pause until color detected||` from `||sensors:Sensors||` inside the `||loops:while||` loop block. Change the color to red.

```blocks
motors.largeBC.steer(0, 20)
while (true) {
    sensors.color3.pauseUntilColorDetected(ColorSensorColor.Red)
}
```

### ステップ 4

Place a `||motors:stop all motors||` block under the `||sensors:pause until color detected||` block.

Study the program...what do you think the program will do?

**Hint:** The motors will run until the Color Sensor senses the color red, then all motors will stop. The motors will run until the sensor reading in the while block is true.

```blocks
motors.largeBC.steer(0, 20)
while (true) {
    sensors.color3.pauseUntilColorDetected(ColorSensorColor.Red)
    motors.stopAll()
}
```

### ステップ 5

Click `|Download|` and follow the instructions to get your code onto your EV3 Brick. Press the **center** button on the EV3 Brick to run the program.

## Coding task 2 - Detect light changes

**Goal:** Program your robot to drive forward again when the light changes from red to green.

### ステップ 1

Place a `||loops:while||` loop block under `||loops:on start||`.

```blocks
while (true) {

}
```

### ステップ 2

Place a `||motors:steer large B+C||` block from `||motors:Motors||` inside the `||loops:while||` loop block. Change the speed to 20%.

```blocks
while (true) {
    motors.largeBC.steer(0, 20)
}
```

### ステップ 4

Place a `||loops:while||` loop block under the `||motors:steer large B+C||` block.

```blocks
while (true) {
    motors.largeBC.steer(0, 20)
    while (true) {

    }
}
```

### ステップ 5

Place a `||sensors:pause until color detected||` block from `||sensors:Sensors||` inside the `||loops:while||` loop block. Change the color to red.

```blocks
while (true) {
    motors.largeBC.steer(0, 20)
    while (true) {
        sensors.color3.pauseUntilColorDetected(ColorSensorColor.Red)
    }
}
```

### ステップ 6

Place a `||motors:stop all motors||` block under the `||sensors:pause until color detected||` block.

```blocks
while (true) {
    motors.largeBC.steer(0, 20)
    while (true) {
        sensors.color3.pauseUntilColorDetected(ColorSensorColor.Red)
        motors.stopAll()
    }
}
```

### ステップ 7

Place a `||loops:while||` loop block under the second `||loops:while||` loop block.

```blocks
while (true) {
    motors.largeBC.steer(0, 20)
    while (true) {
        sensors.color3.pauseUntilColorDetected(ColorSensorColor.Red)
        motors.stopAll()
    }
    while (true) {

    }
}
```

### ステップ 8

Place a `||sensors:pause unril color detected||` block inside the new `||loops:while||` loop block. Change the color to red.

What do you think the program will do?

**Hint:** The motors will run until the Color Sensor detects the color red, then it will stop all motors. The motors will also run and not stop when the color sensor detects the color green.

```blocks
while (true) {
    motors.largeBC.steer(0, 20)
    while (true) {
        sensors.color3.pauseUntilColorDetected(ColorSensorColor.Red)
        motors.stopAll()
    }
    while (true) {
        sensors.color3.pauseUntilColorDetected(ColorSensorColor.Red)
    }
}
```

### ステップ 9

Click `|Download|` and follow the instructions to get your code onto your EV3 Brick. Press the **center** button on the EV3 Brick to run the program.
## Contemplate（よく考える）

運転中に運転手が眠ってしまった場合に起こることを再現するために、ロボットが線を超えるとアラームが鳴る機能を作ってみましょう。この機能は、多くの最新車に搭載されています。 This feature is often available in new cars.

ロボットがこの機能を実行できるようプログラムしてください。

Think about what you have learned, then document it. Describe your pseudocode for this task. Creatively record your ideas, and findings.

### Programming hint

```blocks
motors.largeBC.steer(0, 20)
while (true) {
sensors.color3.pauseUntilColorDetected(ColorSensorColor.Yellow)
music.playSoundEffect(sounds.systemGeneralAlert)
}
while (true) {
    while (true) {
        sensors.color3.pauseUntilLightDetected(LightIntensityMode.Reflected, Light.Bright)
        motors.largeB.run(10)
        motors.largeC.run(-10)
    }
    while (true) {
        sensors.color3.pauseUntilLightDetected(LightIntensityMode.Reflected, Light.Bright)
        motors.largeA.run(-10)
        motors.largeA.run(10)
    }
}
```

## Continue（さらに続ける）

ロボットが特定のルートを「自動操縦」で走行するようにプログラムしましょう。暗い線（または白い線）を認識してそれに反応するプログラムが必要です。ロボットが線から離れることなく線に沿って移動するプログラムを作成してください。 You will need to create a program that recognizes and responds to a dark line (or white line). You will create a line-following program and your robot will need to travel along the line without losing contact with it.

ロボットが線に沿ってできる限りスムーズに走行するよう、継続的にデバッグをしてください。

### Programming hint

```blocks
while (true) {
    while (true) {
        sensors.color3.pauseUntilLightDetected(LightIntensityMode.Reflected, Light.Bright)
        motors.largeB.run(10)
        motors.largeC.run(-10)
    }
    while (true) {
        sensors.color3.pauseUntilLightDetected(LightIntensityMode.Reflected, Light.Bright)
        motors.largeB.run(-10)
        motors.largeC.run(10)
    }
}
```

## 共有

Consider the following questions:

1. どこが難しかったですか？
2. Where there any surprises?
3. How could you improve your program?
4. Could your program have been more streamlined?
5. もっと少ないブロックで同じものが作れますか？
6. Is there a more efficient way of building your program?
7. How could your program be used in real-world scenarios?

Think about what you have learned, then document it. Creatively record and present your ideas, creations, and findings.





