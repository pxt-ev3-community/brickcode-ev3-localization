# 制作一个通信系统

## 联系

### 设计纲要

对一个机器人系统进行设计、搭建和编程，使其沿路径移动，沿途至少传送两次位置信息。

https://www.youtube.com/watch?v=6piMI1JPDQc

- Robotic systems are built from smaller, related subsystems. Look at the automobile system shown in the video. What subsystems can you see?
- 哪种机器人可以沿路径行进？
- 你想制作哪种系统？

### 头脑风暴

围绕该设计纲要讨论不同的解决方案。

请思考：
- 可以使用何种动力装置来控制机器人的移动？
- 机器人如何感测路径中的位置？
- 机器人如何传送其位置信息？

![EV3 + 乐高积木](/static/lessons/make-it-communicate/ev3-plus-parts.jpg)

## 构建

### 搭建

You can start by tinkering with the LEGO elements in the picture and then build on.

更多搭建创意：

[![EV3 框架](/static/lessons/make-it-communicate/ev3-frames.jpg)](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/ev3%20frames-5054ee378e624fb4cb31158d2fc8e5cf.pdf)

[![轨道](/static/lessons/make-it-communicate/ev3-tracks.jpg)](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/tracks-32d7554813af3f25cf5012d54a4bad2b.pdf)

[![颜色传感器 2](/static/lessons/make-it-communicate/ev3-color-sensor2.jpg)](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/color%20sensor_v2-e7fd54b6fa3cdfe36f414c1d2510f9cb.pdf)

### ~hint

如果点击上方图片打不开说明，请右击该图片并选择 “Save link as…（链接另存为......）”来下载 PDF 文件。

### ~

Build a path for your robot to follow. You can use electrical tape on a floor, or marker on paper. You can use objects as milestones to indicate a path that can be detected by either the Touch Sensor, Color Sensor, or Ultrasonic Sensor.

### 编制程序

编制程序之前，请思考：

- 如何对机器人编程以使其沿路径行走？
- 你如何对机器人编程以使其传送位置信息。
- 你将使用哪些编程模块？

### ~hint

在编程菜单中探索不同的电机和传感器模块。

### ~

### 解决方案示例

[![视频：EV3 轨道漫游器 (Track Rover)](/static/lessons/make-it-communicate/ev3-track-rover.jpg)](https://legoeducation.23video.com/v.ihtml/player.html?token=79c99735f906403a4dd7f2909935983d\&source=embed\&photo%5fid=19857954)

轨道漫游器借助颜色传感器沿路径行进。它通过颜色识别两个位置。 It identifies two locations by color.

轨道漫游器解决方案包含了以下这些搭建创意：

- EV3 框架
- 轨道
- 颜色传感器 2

搭建“轨道”的两个复制版：一个用于右侧，一个镜像用于左侧。

[![搭建轨道漫游器](/static/lessons/make-it-communicate/ev3-track-rover2.jpg)](https://le-www-live-s.legocdn.com/sc/media/lessons/mindstorms-ev3/ev3-dep/building%20instructions/track-rover-bi-6aadb1b053df0c58a0dea108b5ce0eea.pdf)

### ~hint

如果点击上方图片打不开说明，请右击该图片并选择 “Save link as…（链接另存为......）”来下载 PDF 文件。

### ~

### 编程解决方案示例

This program works with the Track Rover. If you create a different robot, adjust the program to fit your solution.

程序总结：

- 如果颜色传感器探测到黑色，电机 B 以功率 -50 运行，同时电机 C 关闭。
- 如果颜色传感器探测到白色，电机 B 关闭，同时电机 C 以功率 -50 运行。
- 如果颜色传感器发现绿色，则所有电机停止并播放 Green 声音。
- 机器人等待 1 秒，然后电机向前移动。
- 如果颜色传感器发现红色，则所有电机停止并播放 Red 声音。
- 机器人等待 1 秒，然后电机向前移动。
- 无限循环。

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

### 下载并进行测试

点击下载，并按照说明将程序输入到你的 EV3 程序块中。按压 EV3 程序块上的中按钮以运行程序。 Press the center button on the EV3 Brick to run the program.

## 思考

### 测试与分析

当你寻找解决方案时：

1. 描述设计最出色的一部分。
2. 描述一处必须进行的设计更改。
3. 下一步要尝试什么？

### 检查与修改

请花点时间反思一下你的机器人解决方案。

请思考：

- 能否让机器人的移动更准确？
- 他人通过哪些方式解决了此问题？

请描述可以改进机器人的两种方式。

## Continue

### 请对你的项目进行个性化处理

- 通过增加/移除乐高组件来改进机器人的移动方式。
- 点击 JavaScript 选项卡，并通过更改程序中的数值进行实验。
- 通过从程序块或音乐菜单增加模块来添加自定义图像或声音。

## 沟通

下面是一些建议：

- 制作项目视频，尤其是最终展示和机器人性能。
- 解释软件程序的一些重要功能。
- 通过在拆解模型时拍摄一系列照片，来为你的模型制作一份搭建指南。
- 包括一张带注释的程序的图像。
- 添加一张团队照片！

Congratulations! 恭喜！下一步将要设计什么？
