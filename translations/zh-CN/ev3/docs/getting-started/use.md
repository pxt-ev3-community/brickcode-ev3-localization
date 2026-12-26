# 使用

搭建一个机器人并把它驶进机器人的世界！

![EV3 驱动模块整体 w/长方体](/static/getting-started/EV3_GettingStarted_13.jpg)

In this project we will guide you through building a Driving Base Robot and programming it to move straight and turn. You will also build and Object Detector Module, and program it to detect an object. It’s a good idea to have done the [Try](/getting-started/try) sequence first.

## 联系

如果你的学校配备了一个多功能机器人？你会怎么办？你会怎样使用它？ How would you use it?

![苹果采摘机器人](/static/getting-started/02_ApplePickerRobot.jpg)

你会用它来清扫学校或种树吗？

## 搭建你的驱动模块机器人

Build the robot driving base:

[![EV3 驱动模块](/static/lessons/common/ev3-driving-base.jpg)](https://le-www-live-s.legocdn.com/sc/media/lessons/mindstorms-ev3/building-instructions/ev3-rem-driving-base-79bebfc16bd491186ea9c9069842155e.pdf)

### ~hint

如果点击上方图片打不开说明，请右击该图片并选择 “Save link as…（链接另存为......）”来下载 PDF 文件。

### ~

## 让它动起来

**进行编程：** 编制一段程序，可使驱动模块向前移动，并在 `1` 米外的终点线处停止。

从编制这段程序开始：

```blocks
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    motors.largeBC.steer(0, 50, 1, MoveUnit.Rotations)
})
```

- 将一个 `||motors:steer large motors B+C||` 模块拖进 `||brick:on button||` 模块。
- 点击 **(+)** 号。
- 更改到 `1` 圈。

### ~hint

**提示：** 你必须持续修改转动的圈数，直到找到一个适当的圈数，可使机器人前进 1 米并停下。

### ~

**下载：** 点击**下载**，并按照说明将程序输入到你的 EV3 程序块中。按压 EV3 程序块上的中按钮以运行程序。 Press the center button on the EV3 Brick to run the program.

## 让它转起来

**进行编程：** 编制一段新程序，使驱动模块旋转 180 度。

```blocks
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    motors.largeBC.steer(-50, 50, 1, MoveUnit.Rotations)
})
```

### ~hint

**提示：** 你必须持续修改圈数比及圈数，直到机器人达到 180 度。

### ~

**下载：** 点击**下载**，并按照说明将程序输入到你的 EV3 程序块中。按压 EV3 程序块上的中按钮以运行程序。 Press the center button on the EV3 Brick to run the program.

## 为你的驱动模块添加一个超声波传感器

为你的驱动模块搭建并拼接一个超声波传感器：

[![EV3 超声波传感器 驱动模块 构建指令 主图像](/static/lessons/common/ev3-ultrasonic-sensor-driving-base.jpg)](https://le-www-live-s.legocdn.com/sc/media/lessons/mindstorms-ev3/building-instructions/ev3-ultrasonic-sensor-driving-base-61ffdfa461aee2470b8ddbeab16e2070.pdf)

### ~hint

如果点击上方图片打不开说明，请右击该图片并选择 “Save link as…（链接另存为......）”来下载 PDF 文件。

### ~

## 探测物体

**进行编程：** 编制一段程序，使驱动模块移动，并在距离长方体 `6` 厘米处停止。

创建一段新程序：

```blocks
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    motors.largeBC.tank(50, 50)
    sensors.ultrasonic4.setThreshold(UltrasonicSensorEvent.ObjectDetected, 6)
    sensors.ultrasonic4.pauseUntil(UltrasonicSensorEvent.ObjectDetected);
    motors.stopAll()
})
```

- 将一个 `||motors:tank large motors B+C||` 电机模块拖进 `||brick:on button||` 模块。
- 拖动超声波传感器阈值 `||sensors:set ultrasonic 4||` 模块并将它放在电机模块下方。
- Drag a `||sensors:pause until ultrasonic 4||` block and place it under the threshold block.
- 拖动一个 `||motors:stop all motors||` 模块并将它放在传感器模块下方。

### ~hint

**提示：** 你必须修改超声波传感器的数值，直到机器人到达预想的位置。

### ~

**下载：** 点击**下载**，并按照说明将程序输入到你的 EV3 程序块中。按压 EV3 程序块上的中按钮以运行程序。 Press the center button on the EV3 Brick to run the program.

Click on the **JavaScript** tab. Change and test the number value of the Ultrasonic
Sensor.

```typescript
sensors.ultrasonic4.setThreshold(UltrasonicSensorEvent.ObjectDetected, 10)
```

**恭喜！**

You are ready to move on to the next steps.
Try a [Design Engineering](/lessons/design-engineering), [Coding Activities](/lessons/coding-activities), or [Maker](/lessons/maker) activity.
