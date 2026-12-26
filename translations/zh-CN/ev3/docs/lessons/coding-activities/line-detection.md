# 线探测

设计一些防止驾驶员入睡的方法，以提高驾驶安全性，避免事故。

**Duration:** 45–90 min. · **Level:** Intermediate · **Grades:** 6–8 (ages 11–14)

[![Car following the line on the road — click to watch Connect video](/static/lessons/coding-activities/line-detection/car-road-line.jpg)](https://legoeducation.23video.com/v.ihtml/player.html?token=ee87465314f1ca7eb6a90c973c074756\&source=embed\&photo%5fid=19837734)

## Connect _(5 min.)_

Click the image above (or open the [Connect video](https://legoeducation.23video.com/v.ihtml/player.html?token=ee87465314f1ca7eb6a90c973c074756&source=embed&photo%5fid=19837734)) to watch the intro video.

**Think about:**

- 无人驾驶汽车如何对不同的交通灯信号做出反应？
- 如果驾驶员在开车时睡着了会发生什么？
- 我们如何能够探测到驾驶员正在打瞌睡？

## Construct _(15–30 min.)_

### 搭建

设计一辆可以防止驾驶员入睡和避免事故的 @boardname@ 汽车。从构建这个模型开始： Start by constructing this model:

[![EV3 robot with color sensor](/static/lessons/coding-activities/line-detection/ev3-robot-color-sensor-down.jpg)](https://le-www-live-s.legocdn.com/sc/media/lessons/mindstorms-ev3/building-instructions/ev3-rem-color-sensor-down-driving-base-d30ed30610c3d6647d56e17bc64cf6e2.pdf)

搭建一些红色和绿色的“灯”，可让你的机器人去探测。可以使用乐高积木、彩色胶带或白纸上的标记。构建指令： You can use LEGO bricks, colored tape, or marker on white paper. Building instructions:

[![Color Squares](/static/lessons/coding-activities/line-detection/ev3-color-squares.jpg)](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/color%20squares-0a88dfd98bb2e64b5b8151fc422bae36.pdf)

### ~hint

如果点击上方图片打不开说明，请右击该图片并选择 “Save link as…（链接另存为......）”来下载 PDF 文件。

### ~

### 检查

编制程序之前，请检查：

- Are all the wires correctly connected from the motors to ports `B` and `C`?
- 机器人的轮子是否正确安装？
- 机器人的轮子能否自由旋转？
- Are the wires connected from the Color Sensor to port `3`?

![EV3 Driving Base](/static/lessons/coding-activities/line-detection/ev3-robot-driving-base.jpg)

### 编制程序

Autonomous cars need to recognize and respond to traffic lights automatically. 无人驾驶汽车需要自动对交通灯进行识别并做出反应。创建一个程序，使机器人在红灯时停止。确保机器人仅对红色做出响应。成功后，对机器人进行编程，使其在交通灯由红转绿时继续前进。 Make sure your robot is only responding to the color red. Once you have succeeded, program your robot to drive forward again when the light changes from red to green.

**Before you program, think about:**

- 如何对机器人编程以使其探测颜色？
- 如何对机器人编程以使其在一种颜色前停止？
- 你将使用哪些编程模块？

### ~hint

考虑将这些模块应用于你的解决方案：

```block
loops.forever(function () {

})
motors.largeBC.steer(0, 50)
sensors.color3.pauseUntilColorDetected(ColorSensorColor.Red)
motors.stopAll()
```

### ~

### 解决方案示例——红灯探测

1. 一直执行循环。
2. 启动电机 `B` 和 `C` (向前移动）。
3. 等待颜色传感器探测到红色。
4. 停止所有电机。

```blocks
loops.forever(function () {
    motors.largeBC.steer(0, 50)
    sensors.color3.pauseUntilColorDetected(ColorSensorColor.Red)
    motors.stopAll()
})
```

### 下载并进行测试

点击**下载**，并按照说明将程序输入到你的 EV3 程序块中。

Congratulations! 恭喜！机器人可以在红灯处停止了！

Now add to your program and have your robot drive forward again when the light changes from red to green.

### 解决方案示例——在循环中实现红绿灯探测

1. 启动电机 `B` 和 `C` (向前移动）。
2. 等待颜色传感器探测到红色。
3. 停止所有电机。
4. 等待颜色传感器探测到绿色。
5. 一直执行循环。

```blocks
loops.forever(function () {
    motors.largeBC.steer(0, 50)
    sensors.color3.pauseUntilColorDetected(ColorSensorColor.Red)
    motors.stopAll()
    sensors.color3.pauseUntilColorDetected(ColorSensorColor.Green)
})
```

### 下载并进行测试

点击**下载**，并按照说明将程序输入到你的 EV3 程序块中。

## Contemplate _(35 min.)_

为了模拟驾驶员在开车时睡着了会发生什么，你的机器人在越线时应当发出警报声音。新式汽车一般都具备这项功能。 This feature is often available in new cars.

对机器人进行编程，使其实现这项功能。

使用胶带或马克笔为你的机器人制作一条黑线。

### ~hint

考虑将这些模块应用于你的解决方案：

```block
motors.largeBC.steer(0, 50)
music.playSoundEffect(sounds.systemGeneralAlert)
```
### ~

### 解决方案示例——在循环中实现线探测

1. 启动电机 `B` 和 `C`（以一定弧度靠近该线）。
2. 等待颜色传感器探测到黑色。
3. 播放音效`系统一般警报 (system general alert)`。
4. 启动电机 `B` 和 `C`（以一定弧度离开该线）。
5. 等待颜色传感器探测到白色。
6. 一直执行循环。

```blocks
loops.forever(function () {
    motors.largeBC.steer(-30, 20)
    sensors.color3.pauseUntilColorDetected(ColorSensorColor.Black)
    music.playSoundEffect(sounds.systemGeneralAlert)
    motors.largeBC.steer(30, 20)
    sensors.color3.pauseUntilColorDetected(ColorSensorColor.White)
})
```

### 下载并进行测试

点击**下载**，并按照说明将程序输入到你的 EV3 程序块中。

### Differentiation

对机器人进行编程，使其沿着给定路线“自动驾驶”。你需要创建一个程序，使机器人可以识别深色线（或白线）并做出反应。你将会创建一个巡线程序，使机器人沿线行进而不偏离。 You will need to create a program that recognizes and responds to a dark line (or white line). You will create a line-following program and your robot will need to travel along the line without losing contact with it.

你需要不断调试程序，以使机器人尽可能流畅地沿线行进。

### ~hint

考虑将这些模块应用于你的解决方案：

```block
while (true) {

}
motors.largeBC.steer(0, 50)
```

> **- OR -**

```block
if (true) {

} else {

}
```

### ~

### 解决方案示例——在循环中实现巡线功能

#### 方法 1

1. 当颜色传感器探测到黑色时，启动电机 `B` 和 `C`（以一定弧度靠近该线）。
2. 当颜色传感器探测到白色时，启动电机 `B` 和 `C`（以一定弧度离开该线）。
3. 一直执行循环。

```blocks
forever(function () {
    while (sensors.color3.color() == ColorSensorColor.Black) {
        motors.largeBC.steer(-30, 50)
    }
    while (sensors.color3.color() == ColorSensorColor.White) {
        motors.largeBC.steer(30, 50)
    }
})
```

#### 方法 2

1. 如果颜色传感器探测到黑色，启动电机 `B` 和 `C`（以一定弧度靠近该线）。否则颜色传感器探测到白色，启动电机 `B` 和 `C`（以一定弧度离开该线）。
Else the Color Sensor detects the color white, start motors `B` and `C` (drive forward with a curve away from the line).
2. 一直执行循环。

```blocks
forever(function () {
    if (sensors.color3.color() == ColorSensorColor.Black) {
        motors.largeBC.steer(-30, 50)
    } else {
        motors.largeBC.steer(30, 50)
    }
})
```

### 下载并进行测试

点击**下载**，并按照说明将程序输入到你的 EV3 程序块中。

### 分享

**Think about:**

- 你经历了哪些挑战？
- 有没有什么惊喜？
- 你如何能够改进自己的程序？
- Can your program be more streamlined? Have you used too many blocks?
- 是否存在更有效的程序构建方式？
- 你的程序如何能够应用到现实生活中？

## Continue _(45 min.)_

- 点击 **JavaScript** 选项卡，并通过更改程序中的数值进行实验。
- 从 `||brick:Brick||` 或 `||music:Music||` 菜单添加自定义图像或声音。
- Create a video of your project, especially your final presentation and your robot’s performance. Explain some important features of your software program.
- 包括一张带注释的程序的图像。
- 添加一张团队照片！

## Source

Adapted from the LEGO® Education MINDSTORMS® EV3 lesson [Line Detection](https://education.lego.com/en-us/lessons/mindstorms-ev3/line-detection/).
