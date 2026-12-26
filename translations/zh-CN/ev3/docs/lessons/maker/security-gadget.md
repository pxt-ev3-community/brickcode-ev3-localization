# 制作一件防护装置

发明一件防护装置，其可通过警告的方式保护你的物品！

**Duration:** 45–90 min. · **Level:** Advanced · **Grades:** 6–8 (ages 11–14)

![Maker – Make a Security Gadget Main Image](/static/lessons/maker/make-a-security-gadget/lego-maker-security-detect.jpg)

## 联系

Over time, people have come up with many different ways to help protect their personal belongings from theft. These inventions include simple alarm systems and even traps!

![Make a Security Gadget 3 Stock Footage Images](/static/lessons/maker/make-a-security-gadget/three-stock.jpg)

**Look at the photos and think about:**

- 你们看到什么？
- 你们能否发现任何新的设计机会？
- 你们发现了哪些问题？
- 如何使用乐高积木、EV3 可编程程序块、电机和传感器？

### Things You’ll Need

- [@boardname@ Core Set](https://education.lego.com/en-us/products/legomindstormseducationev3coreset/5003400)

安全装置的附加材料：

- 绳子
- Arts and crafts materials such as:
> * Cardboard
> * Construction paper
> * Pipe cleaners
> * Plastic or paper cups
> * Recycled materials
> * Rubber bands
> * Wire

### 先备知识

This activity uses sensor inputs. You may want to try the [Use](/getting-started/use) or [Object Detection](/lessons/coding-activities/object-detection) activity before this one. Or, you can start out with this activity and tinker with coding sensor inputs on your own.

## 思考

按照本节课&#x7A0B;_&#x521B;客设计流&#x7A0B;_&#x7684;步骤：

- 确定问题
- 头脑风暴
- 确定设计标准
- Go Make
- 回顾并修改方案
- 沟通解决方案

### 确定问题

1. 你想到了什么问题？
2. 选出一个问题，并向合作伙伴解释。

### Brainstorm

既然你已经确定了问题，那请开始构思解决方案吧。

### ~hint

Some things to do while brainstorming:

- 可使用乐高套装中的积木帮助你进行头脑风暴或者在纸上绘制出你的想法。
- The goal of brainstorming is to explore as many solutions as possible. You can use the tinkering examples in the Sample Solutions section below as inspiration for getting started.
- Share your ideas and get some feedback. It may lead to more ideas!

### ~

### 确定设计标准

- You should have generated a number of ideas. Now select the best one to make.
- 写出设计必须满足的两到三项具体设计标准。

### Go Make

可以开始制作了！

- 使用 @boardname@ 核心套装中的组件和附加材料实现你所选定的解决方案。
- 随时对设计进行测试和分析，并记录所做的任何改进。

### 回顾并修改方案

- 你是否成功解决了自己确定的问题？
- 回顾自己的设计标准。你的解决方案效果如何？ How well does your solution work?
- 你如何改进自己的设计？

### 沟通解决方案

既然你已经完成了，可以：

- 对你的模型进行速写，或者为它拍照片或视频。
- 把三个最重要的部分标记出来，并解释它们如何工作。
- 与他人分享你的工作。

## Continue

### 手机防护装置——解决方案示例

如果有人拿起它，这段与小模型组合的示例程序会发出警报。当物体被拿离触动传感器时，该程序会激活警报。 The program activates an alarm when an object is lifted from the Touch Sensor.

![Security Gadget Tinkering Example #1 – Phone Stand](/static/lessons/maker/make-a-security-gadget/lego-maker-security-gadget.jpg)

#### 编程

1. 拖动一个 `||sensors:pause until touch||` 模块并把它放进 `||loops:forever||` 循环。
2. Change the event to `released` so the alarm triggers when the object is lifted off Touch Sensor `1`.
3. 拖动一个 `||music:play sound effect||` 模块并将它放在 `||sensors:pause until||` 模块下方。
4. 将音效更改为 `mechanical horn1`。

```blocks
forever(function () {
    sensors.touch1.pauseUntil(ButtonEvent.Released)
    music.playSoundEffect(sounds.mechanicalHorn1)
})
```

点击**下载**，并按照说明将程序输入到你的 EV3 程序块中。按压 EV3 程序块上的`中`按钮以运行程序。 Press the `center` button on the EV3 Brick to run the program.

### 物体探测——解决方案示例

如果有人（或物体）经过它的路径，这段与小模型组合的示例程序会发出警报。当物体移动至超声波传感器前方时，该程序激活警报。 The program activates an alarm when an object moves in front of the Ultrasonic Sensor.

![Security Gadget Tinkering Example #2 – Mouse detector](/static/lessons/maker/make-a-security-gadget/lego-maker-security-detect.jpg)

#### 编程

1. 拖动一个 `||sensors:pause until ultrasonic||` 模块并把它放进 `||loops:forever||` 循环。
2. 拖动一个 `||music:play sound effect||` 模块并将它放在 `||sensors:pause until||` 模块下方。
3. 将音效更改为 `mechanical horn1`。

```blocks
forever(function () {
    sensors.ultrasonic4.pauseUntil(UltrasonicSensorEvent.ObjectDetected)
    music.playSoundEffect(sounds.mechanicalHorn1)
})
```

点击**下载**，并按照说明将程序输入到你的 EV3 程序块中。按压 EV3 程序块上的`中`按钮以运行程序。 Press the `center` button on the EV3 Brick to run the program.

## Source

Adapted from the LEGO® Education MINDSTORMS® EV3 Maker lesson [Make a Security Gadget](https://education.lego.com/en-us/lessons/maker-middleschool/make-a-security-gadget/).
