# 尝试

快速对 EV3 机器人编程进行一次介绍。

![将乐符展示在 EV3 程序块上](/static/getting-started/01_EyesOn_Intro.png)

We are excited to help you get started with @boardname@. 很高兴可以帮助你开始体验 @boardname@。在本项目中，我们将指导你连接自己的 EV3 程序块，编制首段程序，并控制大型电机、触动传感器和颜色传感器。完成这些步骤需要 45 分钟。 These steps can take up to 45 minutes.

## 开启 EV3 程序块

按压中按钮，打开 EV3 程序块的电源。

![用手按压电源按钮](/static/getting-started/02_PowerOn.png)

## 将 EV3 程序块连接到设备上

使用 USB 线缆将 EV3 程序块与设备连接起来。

![将计算机和线缆连接至 EV3 程序](/static/getting-started/03_insert-usb-02.png)

## 编制并运行你的首段程序

\*\*进行编程：\*\*编制图中所示的程序。

```blocks
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    brick.showMood(moods.neutral)
    music.playSoundEffect(sounds.communicationHello)
})
```

- 从`||brick:Brick||`工具箱主选单的按钮部分拖出一个 `||brick:on button||` 模块。
- 将程序块屏幕 `||brick:show mood||` 模块拖进 `||brick:on button||` 模块。
- 将情绪更改为`中性`。

```block
brick.showMood(moods.neutral)
```

- 将音乐 `||music:play sound effect||` 模块拖放在 `||brick:show mood||` 模块下方。
- 将音效更改为 `communication hello`。

```block
music.playSoundEffect(sounds.communicationHello)
```

**下载：** 点击**下载**，并按照说明将程序输入到你的 EV3 程序块中。按压 EV3 程序块上的中按钮以运行程序。 Press the center button on the EV3 Brick to run the program.

## 可以运行吗？

![EV3 程序块显示器上显示出眼睛](/static/getting-started/05_EyesOn.png)

验证你刚才编制的程序能否在程序块显示器上显示出眼睛，以及 EV3 程序块能否播放声音 “Hello!”

**好样的!**

## Run it Again

![EV3 Brick with Try in BrkProg_Save Folder in File Manager](/static/getting-started/try-in-file-manager.png)

Use the Brick Buttons and navigate to the File Manager tab.  Open the **BrkProg_SAVE** folder, select **Try** and click the center button to run it again.

## Connect a Large Motor

现在你将要学习控制大型电机。

![手动将大型电机连接至 EV3 程序块的端口 D](/static/getting-started/06_PlugInLargeMotor.png)

使用连接器线缆将大型电机连接至 EV3 程序块的**端口 D**。

## Create and Run This Program

\*\*进行编程：\*\*编制图中所示的程序。

```blocks
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    motors.largeD.run(50, 1, MoveUnit.Rotations)
})
```

- 创建一段新程序。
- 将一个 `||motors:run large A motor||` 模块拖进 `||brick:on button||` 模块。
- 将`大型电机 A` 更改为 `大型电机 D`。
- 点击 **(+)** 号。
- 更改到 `1` 圈。

**下载：** 点击**下载**，并按照说明将程序输入到你的 EV3 程序块中。按压 EV3 程序块上的中按钮以运行程序。 Press the center button on the EV3 Brick to run the program.

## 电机旋转了吗？

请确认电机在停止前以功率级别 50 转动了一圈。

![大型电机 D w/正在旋转 “WHRRR,” 手，EV3 程序块](为了验证这一点，可根据需要多次下载并运行该程序，或者尝试不同的功率级别和圈数。)

为了验证这一点，可根据需要多次下载并运行该程序，或者尝试不同的功率级别和圈数。

## Connect a Touch Sensor

我们将使用一个触动传感器来控制大型电机。

![手动将触动传感器连接至 EV3 程序块的端口 1](/static/getting-started/09_Connect_Touch.png)

继续将大型电机连接至**端口 D**，同时将一个触动传感器连接至 EV3 程序块的**端口 1**。

## Modify Your Program

**Code it:** Add code to the program for the Touch Sensor.

```blocks
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    sensors.touch1.pauseUntil(ButtonEvent.Pressed)
    motors.largeD.run(50, 1, MoveUnit.Rotations)
})
```

- 将一个 `||sensors:pause until touch 1 pressed||` 传感器模块添加在 `||motors:run large motor D||` 模块上方。

```block
sensors.touch1.pauseUntil(ButtonEvent.Pressed)
```

**下载：** 点击**下载**，并按照说明将程序输入到你的 EV3 程序块中。按压 EV3 程序块上的中按钮以运行程序。 Press the center button on the EV3 Brick to run the program.

## 按压触动传感器

按压触动传感器之后，确认大型电机已旋转一圈。

![[用手按压触动传感器 & EV3 程序块 & 大型电机](/static/getting-started/11_TouchMotorWorking.png)

为了验证这一点，可根据需要，多次下载并运行该程序，或者尝试不同的触动传感器和大型电机数值。

## Connect a Color Sensor

现在我们将尝试使用另一种传感器来控制大型电机。

![手动将颜色传感器连接至端口 4，大型电机 D，EV3 程序块](连接一个颜色传感器)

继续将大型电机连接至**端口 D**，同时将一个颜色传感器连接至**端口 4**。

**Code it:** Modify Your Program to use the Color Sensor.

```blocks
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    sensors.color4.pauseUntilColorDetected(ColorSensorColor.Green)
    motors.largeD.run(50, 1, MoveUnit.Rotations)
})
```

- 使用同一段程序，将 `||sensors:pause until touch 1||` 模块替换为一个颜色模块的 `||sensors:pause color sensor 3||` 。

```block
sensors.color4.pauseUntilColorDetected(ColorSensorColor.Green)
```

- 选择想要探测的颜色（如绿色）。

**下载：** 点击**下载**，并按照说明将程序输入到你的 EV3 程序块中。按压 EV3 程序块上的中按钮以运行程序。 Press the center button on the EV3 Brick to run the program.

## 将一块彩色积木放置在颜色传感器前方

![图片：将一块彩色积木放置在颜色传感器前方，双手，EV3 程序块](/static/getting-started/14_ColorSensorWorking.png)

在颜色传感器探测到彩色积木之后，确认大型电机已旋转一圈。

为了验证这一点，可根据需要多次下载并运行该程序，或者尝试不同的颜色传感器和大型电机数值。

点击 **JavaScript** 选项卡，并将颜色传感器的探测颜色更改为黑色、蓝色、绿色、黄色、红色、白色或者棕色。将颜色名称的首字母大写。 Use Title Case for the color names.

## 好样的！

你现在已经学习了如何控制 EV3 程序块的一些输入和输出。
