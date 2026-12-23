# 自动泊车

设计可自动安全泊车且无需驾驶员的汽车。

**Duration:** 45–90 min. · **Level:** Beginner · **Grades:** 6–8 (ages 11–14)

[![Autonomous parking — click to watch Connect video](/static/lessons/coding-activities/autonomous-parking/auto-parking-connect.jpg)](https://legoeducation.23video.com/v.ihtml/player.html?token=2a6bac3258214b3af3ba77d2c1dfe44b\&source=embed\&photo%5fid=19280101)

## Connect _(5 min.)_

Click the image above (or open the [Connect video](https://legoeducation.23video.com/v.ihtml/player.html?token=2a6bac3258214b3af3ba77d2c1dfe44b&source=embed&photo%5fid=19280101)) to watch the intro video.

**请思考：**

- 无人驾驶汽车的工作原理是什么？
- 怎样才能确保无人驾驶汽车的安全性？
- 无人驾驶汽车需要做出哪类动作？

## Construct _(15–30 min.)_

### 搭建

搭建一辆可以自动安全泊车且无需驾驶员的 @boardname@ 汽车。从构建这个模型开始： Start by constructing this model:

[![EV3 Robot Driving Base](/static/lessons/coding-activities/autonomous-parking/ev3-robot-driving-base.jpg)](https://le-www-live-s.legocdn.com/sc/media/lessons/mindstorms-ev3/building-instructions/ev3-rem-driving-base-79bebfc16bd491186ea9c9069842155e.pdf)

### ~hint

如果点击上方图片打不开说明，请右击该图片并选择 “Save link as…（链接另存为......）”来下载 PDF 文件。

### ~

### 检查

编制程序之前，请检查：

- Are all the wires correctly connected from the motors to ports `B` and `C`?
- 机器人的轮子是否正确安装？
- 机器人的轮子能否自由旋转？

### 编制程序

编制一个程序，使机器人以不同的方式转向三次。

**请思考：**

- 如何使你的机器人以不同的方式转向？
- 机器人如何进行三点调头？

### ~hint

考虑将这个模块应用于你的解决方案：

```block
motors.largeBC.tank(50, 50, 1, MoveUnit.Seconds)
```

### ~

### 解决方案示例——三点调头

1. When the brick button is pressed, turn the driving base right for 1.5 seconds.
2. Turn the driving base left for 1 second.
3. 使驱动模块向前移动 3 秒。

```blocks
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    motors.largeBC.tank(75, 30, 1.5, MoveUnit.Seconds)
    motors.largeBC.tank(-30, -75, 1, MoveUnit.Seconds)
    motors.largeBC.tank(50, 50, 3, MoveUnit.Seconds)
})
```

### 下载并进行测试

Click **Download** and follow the instructions to get your code onto your EV3 Brick. Press the `center` button on the EV3 Brick to run the program.

## Contemplate _(35 min.)_

从下列无人驾驶情境选择一种，并对其进行编程：

- 平行停车
- 斜角停车
- 非字形停车

### ~hint

Document pseudocode for your program before choosing programming blocks.

### ~

### 解决方案示例——平行停车

1. 当控制器按钮被按下时，向前直线行驶 3 圈。
2. 等待 1 秒。
3. 反转电机，同时转动 1.5 圈。
4. 反转电机，同时向另一个方向转动 1.5 圈。
5. 向前直线行驶 0.5 圈。
6. Drive forward in a straight line for 1 rotation.

```blocks
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    motors.largeBC.steer(0, 50, 3, MoveUnit.Rotations)
    pause(1000)
    motors.largeBC.steer(-50, -50, 1.5, MoveUnit.Rotations)
    motors.largeBC.steer(50, -50, 1.5, MoveUnit.Rotations)
    motors.largeBC.steer(0, -50, 0.5, MoveUnit.Rotations)
    motors.largeBC.steer(0, 50, 1, MoveUnit.Rotations)
})
```

### 下载并进行测试

Click **Download** and follow the instructions to get your code onto your EV3 Brick. Press the `center` button on the EV3 Brick to run the program.

### Differentiation

创建一个程序，模拟显示泊车时的警示灯。

### ~hint

Consider using this block in your solution:

```block
brick.setStatusLight(StatusLight.OrangeFlash)
```

### ~

### 解决方案示例——模拟倒档及倒档警示灯

1. 当控制器按钮被按下时，向前直线行驶 3 圈。
2. 等待 1 秒。
3. 将程序块状态灯设为橙色闪烁状态。
4. 反转电机，同时转动 1.5 圈。
5. 反转电机，同时向另一个方向转动 1.5 圈。
6. 向前直线行驶 0.5 圈。
7. 将程序块状态灯关闭。
8. Drive forward in a straight line for 1 rotation.

```blocks
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    motors.largeBC.steer(0, 50, 3, MoveUnit.Rotations)
    pause(1000)
    brick.setStatusLight(StatusLight.OrangeFlash)
    motors.largeBC.steer(-50, -50, 1.5, MoveUnit.Rotations)
    motors.largeBC.steer(50, -50, 1.5, MoveUnit.Rotations)
    motors.largeBC.steer(0, -50, 0.5, MoveUnit.Rotations)
    brick.setStatusLight(StatusLight.Off)
    motors.largeBC.steer(0, 50, 1, MoveUnit.Rotations)
})
```

### 下载并进行测试

Click **Download** and follow the instructions to get your code onto your EV3 Brick. Press the `center` button on the EV3 Brick to run the program.

### 分享

**请思考：**

- 你经历了哪些挑战？
- 有没有什么惊喜？
- 你如何能够改进自己的程序？
- Can your program be more streamlined? Have you used too many blocks?
- 是否存在更有效的程序构建方式？
- 你的程序如何能够应用到现实生活中？

## Continue _(45 min.)_

- Click on the **JavaScript** tab and experiment with changing the values in the code.
- Add a custom image or sounds from the `||brick:Brick||` or `||music:Music||` menus.
- Create a video of your project, especially your final presentation and your robot’s performance. Explain some important features of your software program.
- 包括一张带注释的程序的图像。
- 添加一张团队照片！

## Source

Adapted from the LEGO® Education MINDSTORMS® EV3 lesson [Autonomous Parking](https://education.lego.com/en-us/lessons/mindstorms-ev3/autonomous-parking/).
