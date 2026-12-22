# 实现无轮移动

## 联系

### 设计纲要

设计和搭建一个机器人，并对它进行编程，以实现无轮移动。

![让它动起来旗帜](/static/lessons/make-it-move/make-it-move-without-wheels.png)

你的机器人需要：

- 行进至少为 30 厘米
- 至少使用一个电机
- 移动时不使用轮子

### 头脑风暴

In nature, creatures use many methods to get around. None of them, however, use wheels to move. Can we copy the method of animal locomotion with our robot? 在大自然中，动物会使用各式各样的方式四处行走。然而，没有一种动物是使用轮子的。我们能将动物的运动方式应用到机器人身上吗？借助电机和腿，制作一个不使用任何轮子来移动的机器人。

## 构建

### 搭建

Think about a creature’s movement for inspiration. Will you make the robot walk, crawl, hop, or wiggle?  Your mechanism can be attached or unattached to the EV3 Brick. You can start by tinkering with the LEGO elements in the picture above and then build on.

### Building Hint

如果想获得一些搭建帮助，可以参照这些说明。

[![蹒跚学步的机器人](/static/lessons/make-it-move/toddle-bot.jpg)](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/toddle%20bot-3dcad146d7f5deac4753f93e9dcc0739.pdf)

点击[这里](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/toddle%20bot-3dcad146d7f5deac4753f93e9dcc0739.pdf)

### ~hint

如果点击上方图片或链接打不开说明，请右击该链接并选择 “Save link as…（链接另存为......）”来下载 PDF 文件。

### ~

### 编制程序

编制程序之前，请思考：

- 如何对机器人编程以使其移动？
- 如何对机器人编程以使其停止？
- 如何对机器人编程以使其显示移动的距离？

你将使用哪些编程模块：

- 打开和关闭一个或多个电机？
- 显示移动的距离？

### 程序示例

机器人使用单电机进行无轮移动的程序示例：

- 机器人使用`大型电机 D`移动，电机转速为 `-100`
- 机器人移动 `30000` 毫秒（30 秒）
- 机器人停止移动
- 机器人显示文本 `“30cm”`

```blocks
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    motors.largeD.run(-100)
    loops.pause(30000)
    motors.stopAll()
    brick.showString("30cm", 1)
})
```

### 下载并进行测试

点击**下载**，并按照说明将程序输入到你的 EV3 程序块中。按压 EV3 程序块上的中按钮以运行程序。 Press the center button on the EV3 Brick to run the program.

## 思考

### 测试与分析

请思考：

- 机器人是否使用轮子之外的方式进行移动？跟踪机器人各部分（从电机轴到驱动机构）的运动，其中驱动机构可以驱动机器人向前、向后或向侧面移动。轮子可用来保持机器人稳定，但不能用于驱动。 Trace the movement from the motor axle to the mechanism(s) that drives the robot forward, backward or sideways. Wheels can be used to stabilize the robot but not to drive it.
- 机器人显示移动的距离了吗？距离是否准确？你如何知道的？ Is it accurate? How do you know?
- 你设计中最出色的一部分是？
- 你需要做出的一项更改是？
- 下一步要尝试什么？

## Continue

### 请对你的项目进行个性化处理

- Add/remove LEGO elements to improve the way your robot moves. Will your robot walk, wiggle, hop, or slither? Will it move slower, faster or farther?
- 点击 JavaScript 选项卡，并通过更改程序中的数值进行实验。
- 通过从程序块或音乐菜单增加模块来添加自定义图像或声音。
- 你的机器人像一个动物吗？将工艺美术材料添加到你的项目中。 Add arts and crafts materials to your project.

## 沟通

- 制作项目视频，尤其是最终展示和机器人性能。
- 解释软件程序的一些重要功能。
- 通过在拆解模型时拍摄一系列照片，来为你的模型制作一份搭建指南。
- 包括一张带注释的程序的图像。
- 添加一张团队照片！

Congratulations! 恭喜！下一步将要设计什么？
