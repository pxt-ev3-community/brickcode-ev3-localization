# 制作一件防护装置

发明一件防护装置，其可通过警告的方式保护你的物品！

![创客——制作一件防护装置主图像](/static/lessons/make-a-security-gadget/lego-maker-security-detect.jpg)

## 联系

长期以来，人们想出了各式各样的方法来防止私人物品被盗。这些发明包括简单的警报系统，甚至陷阱！

![制作一件防护装置 3 库存资料片图像](/static/lessons/make-a-security-gadget/three-stock.jpg)

观看这些照片并思考：

* 你们看到什么？
* 你们能否发现任何新的设计机会？
* 你们发现了哪些问题？
* 如何使用乐高积木、EV3 可编程程序块、电机和传感器？

### 学习必备

* [@boardname@ 核心套装]](https://education.lego.com/enus/products/legomindstormseducationev3coreset/5003400)

安全装置的附加材料：

* 绳子
* 工艺美术材料，例如： >* 硬纸板 >* 美术纸 >* 洗管器 >* 塑料杯或纸杯 >* 可回收材料 >* 橡皮筋 >* 金属丝

### 先备知识

这项活动需要使用传感器的输入。你可能想在这项活动之前尝试[使用](/getting-started/use)或者 [物体探测](/coding/object-detection)活动。或者，你想从这项活动着手，亲自尝试对传感器输入进行编程。

## 思考

按照本节课程*创客设计流程*的步骤：

* 确定问题
* 头脑风暴
* 确定设计标准
* 开始创造
* 回顾并修改方案
* 沟通解决方案

### 确定问题

1. 你想到了什么问题？ 
2. 选出一个问题，并向合作伙伴解释。

### 头脑风暴

既然你已经确定了问题，那请开始构思解决方案吧。

### ~hint

开展头脑风暴时需要注意的一些事项：

* 可使用乐高套装中的积木帮助你进行头脑风暴或者在纸上绘制出你的想法。
* 头脑风暴的目的是尽可能多地找出解决方案。可采用下文解决方案示例部分的尝试示例作为入门启发。
* 分享你的想法并获得一些反馈。可能有抛砖引玉的效果！

### ~

### 确定设计标准

1. 你们应该已经想出很多办法了。现在请选出最佳方案，开始制作吧。 
2. 写出设计必须满足的两到三项具体设计标准。

### 开始创造

可以开始制作了！

* 使用 @boardname@ 核心套装中的组件和附加材料实现你所选定的解决方案。 
* 随时对设计进行测试和分析，并记录所做的任何改进。 

### 回顾并修改方案

* 你是否成功解决了自己确定的问题？ 
* 回顾自己的设计标准。你的解决方案效果如何？ 
* 你如何改进自己的设计？

### 沟通解决方案

既然你已经完成了，可以：

* 对你的模型进行速写，或者为它拍照片或视频。
* 把三个最重要的部分标记出来，并解释它们如何工作。
* 与他人分享你的工作。

## 拓展

### 手机防护装置——解决方案示例

如果有人拿起它，这段与小模型组合的示例程序会发出警报。当物体被拿离触动传感器时，该程序会激活警报。

![安全装置尝试示例 #1——手机支架](/static/lessons/make-a-security-gadget/lego-maker-security-gadget.jpg)

#### 编程

1. 拖动一个 `||sensors:pause until touch||` 模块并把它放进 `||loops:forever||` 循环。
2. 拖动一个 `||music:play sound effect||` 模块并将它放在 `||sensors:pause until||` 模块下方。
3. 将音效更改为 `mechanical horn1`。

```blocks
forever(function () {
    sensors.touch1.pauseUntil(ButtonEvent.Pressed)
    music.playSoundEffect(sounds.mechanicalHorn1)
})
```

点击**下载**，并按照说明将程序输入到你的 EV3 程序块中。按压 EV3 程序块上的`中`按钮以运行程序。

### 物体探测——解决方案示例

如果有人（或物体）经过它的路径，这段与小模型组合的示例程序会发出警报。当物体移动至超声波传感器前方时，该程序激活警报。

![安全装置尝试示例 #1——老鼠探测器](/static/lessons/make-a-security-gadget/lego-maker-security-detect.jpg)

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

点击**下载**，并按照说明将程序输入到你的 EV3 程序块中。按压 EV3 程序块上的`中`按钮以运行程序。