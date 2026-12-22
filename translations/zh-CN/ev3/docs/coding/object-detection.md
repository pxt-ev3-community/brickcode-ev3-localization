# 物体探测

设计一些方法，以避免车辆与路上物体相撞的事故。

![公路上的鹿](/static/coding/object-detection/road-deer.jpg)

## 联系

请思考：

- 在哪种驾驶情况下，汽车会撞上障碍物？
- 为了避免撞到障碍物，你需要注意些什么？
- 是什么导致了高密度区域的塞车？

## 构建

### 搭建

搭建一辆 @boardname@ 汽车，使其可以避免车辆与路上物体相撞的事故。从构建这个模型开始： Start by constructing this model:

[![EV3 机器人驱动模块](/static/coding/object-detection/ev3-robot-driving-base.jpg)](https://le-www-live-s.legocdn.com/sc/media/lessons/mindstorms-ev3/building-instructions/ev3-ultrasonic-sensor-driving-base-61ffdfa461aee2470b8ddbeab16e2070.pdf)

Build an obstacle for your robot to detect. You can build the **cuboid model** out of LEGO bricks or an obstacle of your choice.

[![长方体块](/static/coding/object-detection/ev3-cuboid.jpg)](https://le-www-live-s.legocdn.com/sc/media/lessons/mindstorms-ev3/building-instructions/ev3-cuboid-dc93b2e60bed2981e76b3bac9ea04558.pdf)

### ~hint

如果点击上方图片打不开说明，请右击该图片并选择 “Save link as…（链接另存为......）”来下载 PDF 文件。

### ~

### 检查

编制程序之前，请检查：

- 所有连接线是否从电机正确连接至端口 B 和 C？
- 机器人的轮子是否正确安装？
- 机器人的轮子能否自由旋转？
- 连接线是否从超声波传感器连接至端口 4？

### 编制程序

- 对机器人进行编程，使其在向前（或向后）移动的过程中能够探测到任何可能出现的障碍物。
- 当探测到自己距离障碍物小于 20 厘米时，让机器人停止前进。

编制程序之前，请思考：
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
4. 停止所有电机。

```blocks
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    motors.largeBC.steer(0, 50)
    pauseUntil(() => sensors.ultrasonic4.distance() < 20)
    motors.stopAll()
})
```

### 下载并进行测试

点击**下载**，并按照说明将程序输入到你的 EV3 程序块中。按压 EV3 程序块上的`中`按钮以运行程序。 Press the `center` button on the EV3 Brick to run the program.

## 思考

在驾车期间，当驾驶员看到一个物体时，他们会先减缓车速，然后停车。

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

### 解决方案示例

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

### 下载并进行测试

点击**下载**，并按照说明将程序输入到你的 EV3 程序块中。按压 EV3 程序块上的`中`按钮以运行程序。 Press the `center` button on the EV3 Brick to run the program.

## Continue

- 让所有搭建队伍聚集在一起，并通过将所有机器人以不同间距排成一条线，制造一次交通堵塞。
- 让所有人同时启动他们的机器人，然后观察会发生什么。
- 改进程序，使所有机器人持续以相同的速度前进，并在机器人之间留有相同的间距。
- 点击 JavaScript 选项卡，并通过更改程序中的数值进行实验。
- 从程序块或音乐菜单添加自定义图像或声音。

### 分享

- 分享你对“编程效率”的理解。
- Explore the different solutions other programmers came up with.
- Create a video of your project, especially your final presentation and your robot’s performance. Explain some important features of your software program.
- 包括一张带注释的程序的图像。
- 添加一张团队照片！

Congratulations! 恭喜！下一步将要设计什么？
