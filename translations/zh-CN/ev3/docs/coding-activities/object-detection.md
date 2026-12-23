# 物体探测

设计一些方法，以避免车辆与路上物体相撞的事故。

**Duration:** 45–90 min. · **Level:** Intermediate · **Grades:** 6–8 (ages 11–14)

![Deer in the road](/static/lessons/coding-activities/object-detection/road-deer.jpg)

## Connect _(5 min.)_

**Think about:**

- 在哪种驾驶情况下，汽车会撞上障碍物？
- 为了避免撞到障碍物，你需要注意些什么？
- 是什么导致了高密度区域的塞车？

## Construct _(15–30 min.)_

### 搭建

搭建一辆 @boardname@ 汽车，使其可以避免车辆与路上物体相撞的事故。从构建这个模型开始： Start by constructing this model:

[![EV3 Ultrasonic Sensor Driving Base](/static/lessons/common/ev3-ultrasonic-sensor-driving-base.jpg)](https://le-www-live-s.legocdn.com/sc/media/lessons/mindstorms-ev3/building-instructions/ev3-ultrasonic-sensor-driving-base-61ffdfa461aee2470b8ddbeab16e2070.pdf)

Build an obstacle for your robot to detect. You can build the **cuboid model** out of LEGO bricks or an obstacle of your choice.

[![Cuboid block](/static/lessons/coding-activities/object-detection/ev3-cuboid.jpg)](https://le-www-live-s.legocdn.com/sc/media/lessons/mindstorms-ev3/building-instructions/ev3-cuboid-dc93b2e60bed2981e76b3bac9ea04558.pdf)

### ~hint

如果点击上方图片打不开说明，请右击该图片并选择 “Save link as…（链接另存为......）”来下载 PDF 文件。

### ~

### 检查

编制程序之前，请检查：

- Are all the wires correctly connected from the motors to ports `B` and `C`?
- 机器人的轮子是否正确安装？
- 机器人的轮子能否自由旋转？
- Are the wires connected from the Ultrasonic Sensor to port `4`?

### 编制程序

- 对机器人进行编程，使其在向前（或向后）移动的过程中能够探测到任何可能出现的障碍物。
- 当探测到自己距离障碍物小于 20 厘米时，让机器人停止前进。

**Before you program, think about:**

- 如何对机器人编程以使其探测障碍物？
- 如何对机器人编程以使其在障碍物前停止？
- 你将使用哪些编程模块？

### ~hint

考虑将这些模块应用于你的解决方案：

```block
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {

})
motors.largeBC.steer(0, 50)
pauseUntil(() => true)
let near = sensors.ultrasonic4.distance() < 20
motors.stopAll()
```

### ~

### 解决方案示例

1. 按压 EV3 `回车`按钮，启动程序。
2. 以速度 `50` 旋转电机 `B` 和 `C`。
3. 持续等待，直到超声波传感器探测到自己距离障碍物不足 `20` 厘米。
4. Stop all motors.

```blocks
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    motors.largeBC.steer(0, 50)
    pauseUntil(() => sensors.ultrasonic4.distance() < 20)
    motors.stopAll()
})
```

### 下载并进行测试

点击**下载**，并按照说明将程序输入到你的 EV3 程序块中。按压 EV3 程序块上的`中`按钮以运行程序。 Press the `center` button on the EV3 Brick to run the program.

## Contemplate _(35 min.)_

On the road, when a driver sees an object, they slow their car down before coming to a full stop.

对 EV3 驱动模块编程，使其实现同样过程。

如果超声波传感器：

- 探测到机器人距离物体不足 `10`厘米，让它停止前进。
- 探测到机器人距离物体 `10`-`20` 厘米，让它减速。
- 未探测到任何物体，继续以全速前进。

### ~hint

考虑将这个模块应用于你的解决方案：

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

### 下载并进行测试

点击**下载**，并按照说明将程序输入到你的 EV3 程序块中。按压 EV3 程序块上的`中`按钮以运行程序。 Press the `center` button on the EV3 Brick to run the program.

### Differentiation

- 让所有搭建队伍聚集在一起，并通过将所有机器人以不同间距排成一条线，制造一次交通堵塞。
- 让所有人同时启动他们的机器人，然后观察会发生什么。
- 改进程序，使所有机器人持续以相同的速度前进，并在机器人之间留有相同的间距。

### 分享

**Think about:**

- 分享你对“编程效率”的理解。
- Explore the different solutions other programmers came up with.

## Continue _(45 min.)_

- Click on the **JavaScript** tab and experiment with changing the values in the code.
- Add a custom image or sounds from the `||brick:Brick||` or `||music:Music||` menus.
- Create a video of your project, especially your final presentation and your robot’s performance. Explain some important features of your software program.
- 包括一张带注释的程序的图像。
- 添加一张团队照片！

## Source

Adapted from the LEGO® Education MINDSTORMS® EV3 lesson [Object Detection](https://education.lego.com/en-us/lessons/mindstorms-ev3/object-detection/).
