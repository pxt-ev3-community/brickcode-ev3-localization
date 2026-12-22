# 让它更快、更聪明

## 联系

### 设计纲要

对一个机器人生物进行设计、搭建和编程，使其可以通过移动来感测周围环境并进行响应：

https://www.youtube.com/watch?v=y9-A_C_08KY

* 视频中的机器人需要什么才能进行感测、规划和行动？
* 人类拥有哪些感官以及为何这些感官对我们十分重要？
* 你看到机器人演示了多少种与人类似的感官？

### 头脑风暴

围绕该设计纲要讨论不同的解决方案。

请思考：

* 它可能是哪种生物？
* 它如何移动？
* 它需要注意什么以保持自身的安全、良好饮食及温暖（或凉爽）？
* 它正在寻找食物、躲藏的安全位置或是吸收阳光的温暖位置？
* 该生物需要快速移动还是缓慢移动？
* 它是否需要转向？
* 它是否需要后退？

![EV3 和积木](/static/lessons/make-it-smarter/bricks.png)

## 构建

### 搭建

请考虑一种动物的运动，将其作为启发。你的装置可以拼接在 EV3 程序块上，也可以不拼接。你可以先熟悉一下图画中的乐高组件，然后进行拼搭。

更多搭建创意：

* [EV3 框架](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/ev3%20frames-5054ee378e624fb4cb31158d2fc8e5cf.pdf)
* [颜色传感器 1](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/color%20sensor_v1-16a7231bdc187cd88a8da120c68f58d5.pdf)
* [陀螺仪传感器](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/gyro%20sensor-6f0fdbd82ae45fe0effa0ebf3f460f3d.pdf)
* [超声波传感器](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/ultrasonic%20sensor-a56156c72e8946ed4c58c5e69f3520d3.pdf)
* [触动传感器](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/touch%20sensor-868fda1b9d6070a0a034fb22456a7fc9.pdf)
* [天颚座](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/jaw-ee93e8f3243e4d30cd34b0c337c33653.pdf)
* [腿 1](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/leg%201-c14624046ea3a95148820ed404f5ac65.pdf) 
* [腿 2](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/leg%202-8855c35b990205f6b9d7130687a3d4db.pdf)
* [腿 3](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/leg%203-575d52ef15fb79f1e4d3350d36607160.pdf)

### ~hint

如果点击上方链接打不开说明，请右击图片并选择 “Save link as…（链接另存为......）”来下载 PDF 文件。

### ~

### 编制程序

编制程序之前，请思考：

* 如何对机器人编程以使其感测？
* 如何对机器人编程以使其回应？
* 你将使用哪些编程模块？

### ~hint

**提示:** 在传感器菜单中探索不同的传感器模块

### ~

### 解决方案示例

昆虫使用它的超声波传感器感测危险并远离威胁。

https://www.youtube.com/watch?v=PoeYoiXHHE4   
The Insect solution combines these building ideas:

* [EV3 框架](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/ev3%20frames-5054ee378e624fb4cb31158d2fc8e5cf.pdf)
* [腿 2](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/leg%202-8855c35b990205f6b9d7130687a3d4db.pdf)
* [腿 3](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/leg%203-575d52ef15fb79f1e4d3350d36607160.pdf)
* [超声波传感器](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/ultrasonic%20sensor-a56156c72e8946ed4c58c5e69f3520d3.pdf)

搭建了腿 3 的四个复制版：一个是前部左腿，一个是后部右腿，以及它们的镜像：前部右腿和后部左腿。

构建指令:

[![昆虫机器人](/static/lessons/make-it-smarter/insect-bot.jpg)](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/insect-94b8a46f0dc5082c9d78ddb734626dc9.pdf)

### ~hint

如果点击上方图片打不开说明，请右击该图片并选择 “Save link as…（链接另存为......）”来下载 PDF 文件。

### ~

### 解决方案示例

这个程序用来检查超声波传感器能否感测到附近的物体。

`| |loops:forever| |` 循环中的模块包括这些动作：

1. 打开`绿色` EV3 程序块状态灯。
2. 等待超声波传感器探测到物体。
3. 以相反方向启动电机`A`和`D` 。
4. Wait for one and a half seconds (`1500` milli seconds).
5. 反向旋转电机 `A`和`D`。
6. Wait for one and a half seconds.
7. 停止所有电机。
8. 发出昆虫鸣叫声。
9. 持续循环，这样超声波传感器在探测物体时昆虫可以四处走动。

```blocks
forever(function () {
    brick.setStatusLight(StatusLight.Green)
    sensors.ultrasonic4.pauseUntil(UltrasonicSensorEvent.ObjectDetected)
    motors.largeAD.tank(50, -50)
    pause(1500)
    motors.largeAD.tank(-50, 50)
    pause(1500)
    motors.stopAll()
    music.playSoundEffectUntilDone(sounds.animalsInsectChirp)
})
```

### 下载并进行测试

点击**下载**，并按照说明将程序输入到你的 EV3 程序块中。按压 EV3 程序块上的中按钮以运行程序。

## 思考

### 测试与分析

当你寻找解决方案时：

1. 描述设计最出色的一部分。
2. 描述一处必须进行的设计更改。
3. 下一步要尝试什么？

### 检查与修改

请花点时间反思一下你的机器人解决方案。

请思考：

* 当传感器被触发时机器人移动了吗？
* 如果没有移动，你会更改什么来显著提升机器人的感测和反应能力？
* 还可以向机器人增添其它哪些行为使它更真实？

请描述可以改进机器人的两种方式。

## 拓展

对你的项目进行个性化处理：

* 通过增加/移除乐高组件来改进机器人的移动方式。
* 点击 JavaScript 选项卡，并通过更改程序中的数值进行实验。
* 通过从程序块或音乐菜单增加模块来添加自定义图像或声音。
* 你的机器人像一个动物吗？可能需要向你的项目添加更多工艺材料。

## 沟通

下面是一些建议：

* 制作项目视频，尤其是最终展示和机器人性能。解释软件程序的一些重要功能。
* 通过在拆解模型时拍摄一系列照片，来为你的模型制作一份搭建指南。
* 包括一张带注释的程序的图像。
* 添加一张团队照片！

恭喜！下一步将要设计什么？