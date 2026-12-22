# 制作一个音响设备

制作一个音响设备，可以播放一些节奏、音乐或仅仅是一些喧闹的声音！

![创客——制作一个音响设备主图像](/static/lessons/make-a-sound-machine/lego-maker-sound-machine-1.jpg)

## 联系

Music is made up of a combination of sounds, notes and rhythm. A rhythm is a regular movement or repeated pattern of movements that can be used in many different ways. In mechanical machines, a rhythm can help keep a machine running smoothly. It can also be used to generate different sounds in music.

![音响设备 3 库存资料片图像](/static/lessons/make-a-sound-machine/three-stock.jpg)

观看这些照片并思考：

- 你们看到什么？
- 你们能否发现任何新的设计机会？
- 你们发现了哪些问题？
- 如何使用乐高积木、EV3 可编程程序块、电机和传感器？

### Things You’ll Need

- [@boardname@ 核心套装]](https://education.lego.com/enus/products/legomindstormseducationev3coreset/5003400)

音响设备的附加材料：

- 小型乐器，例如排钟、铃铛和小鼓
- Arts and crafts materials such as:
> * Cardboard
> * Construction paper
> * Pipe cleaners
> * Plastic or paper cups
> * Recycled materials
> * Rubber bands
> * Wire

### 先备知识

This activity uses motor rotations and sensor inputs. You may want to try the [Use](/getting-started/use) or [Object Detection](/coding/object-detection) activity before this one. 这项活动会用到电机旋转圈数和传感器输入。你可能想在这项活动之前尝试[使用](/getting-started/use)或者 [物体探测](/coding/object-detection)活动。或者，你想从这项活动着手，亲自尝试对电机和传感器的输入进行编程。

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

### 头脑风暴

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

### 音律创客——解决方案示例

这段与小模型组合的示例程序会在程序运行时让该模型在任何表面上击打出节拍和韵律。

![音响设备尝试示例](/static/lessons/make-a-sound-machine/lego-maker-sound-machine.jpg)

#### 编程

1. 将一个运行 `||motors:large motor A||` 模块拖进 `||loops:forever||` 循环。
2. 按压 **(+)** 号。
3. 将圈数更改为 `2`。
4. 拖动一个 `||loops:pause||` 模块并将它放在电机模块下方。
5. Change the duration to `200` ms.
6. 将一个 `||run large motor A||` 模块拖进 `||loops:forever||` 循环。
7. 按压 **(+)** 号。
8. 将功率改为 `100`。
9. 将圈数更改为 `1`。

```blocks
forever(function () {
    motors.largeA.run(50, 2, MoveUnit.Rotations)
    pause(200)
    motors.largeA.run(100, 1, MoveUnit.Rotations)
})
```

点击**下载**，并按照说明将程序输入到你的 EV3 程序块中。按压 EV3 程序块上的`中`按钮以运行程序。 Press the `center` button on the EV3 Brick to run the program.

### 颜色传感器演奏音乐——解决方案示例

你还可以改变传感器的应用方式。

![音响设备颜色传感器](/static/lessons/make-a-sound-machine/lego-maker-sound-machine-color-sensor.jpg)

#### 编程

1. 拖动一个 `||logic:if else||` 逻辑模块并把它放进 `||loops:forever||` 循环。
2. 拖动一个 `||sensors:pause color sensor||` 模块并把它放进 `||logic:if true then||` 模块。
3. 将颜色更改为`蓝色`。
4. 拖动一个 `||music:play tone||` 模块并将它放在传感器模块下方。
5. 将音调更改为 `Middle G` (392 Hz)。
6. 拖动一个 `||sensors:pause color sensor||` 模块并把它放进 `||logic:else||` 模块。
7. 将颜色更改为`红色`。
8. 拖动一个 `||music:play tone||` 模块并将它放在新传感器模块下方。
9. 将音调更改为 `High C` (523 Hz)。
10. 按压 **(+)** 号。
11. 拖动一个 `||sensors:pause color sensor||` 模块并把它放进 `||logic:else if||` 模块。
12. 将颜色更改为`绿色`。
13. 拖动一个 `||music:play tone||` 模块并将它放在新传感器模块下方。
14. 将音调更改为 `High D` (587 Hz)。

```blocks
forever(function () {
    if (true) {
        sensors.color3.pauseUntilColorDetected(ColorSensorColor.Blue)
        music.playTone(392, music.beat(BeatFraction.Whole))
    } else if (false) {
        sensors.color3.pauseUntilColorDetected(ColorSensorColor.Red)
        music.playTone(523, music.beat(BeatFraction.Half))
    } else {
        sensors.color3.pauseUntilColorDetected(ColorSensorColor.Green)
        music.playTone(587, music.beat(BeatFraction.Half))
    }
})
```

点击**下载**，并按照说明将程序输入到你的 EV3 程序块中。按压 EV3 程序块上的`中`按钮以运行程序。 Press the `center` button on the EV3 Brick to run the program.
