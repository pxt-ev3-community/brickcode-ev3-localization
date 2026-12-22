# Troubleshooting

## Download issues

如果您不能将自己的程序下载到 EV3 程序块上，请尝试这些步骤看是否能解决问题。

### Check your **@drivename@** firmware

您的 EV3 程序块需要安装 **1.10E** 或更高版本的固件。

#### ~hint

这里的固件是指 EV3 程序块中运行所有基本操作的软件。您的程序与固件共同工作可以让 EV3 程序块完成您所设定的所有任务。 EV3 程序块搭载有预先安装好的固件，但为了顺利使用 MakeCode，可能需要对其进行更新。 Your programs and the firmware work together to make the EV3 Brick do all things you want it to. Your EV3 Brick comes with firmware pre-installed, but it may need to be updated to work properly with MakeCode.

#### ~

检查您 EV3 程序块的固件版本：

1. 前往 **Settings**（设置）菜单（位于扳手工具图标下方）
2. 选择 **Brick Info**（程序块信息），然后按压回车

![Brick Info menu](/static/setup/brickinfo.jpg)

3. 请检查 **Brick FW**（程序块固件）下方的版本号：

![Brick Firmware version](/static/setup/brickfw.jpg)

如果找不到 **Brick Info**（程序块信息）或者发现其版本低于 **1.10E**，**您需要升级自己的固件**。

### Upgrade your **@drivename@**

If your a firmware version level is less than **1.10E**, you need to install an upgraded version. You can upgrade the firmware with the **EV3 Lab** or **EV3 Programming** software. Also, you can do a manual upgrade by downloading the firmware install file. See the [Firmware Update](https://education.lego.com/en-us/product-resources/mindstorms-ev3/downloads/firmware-update/) support page to learn about the upgrade process.

#### ~ hint

\*\*推荐升级方式：\*\*使用 **[EV3 设备管理器](https://ev3manager.education.lego.com/)** 进行升级

#### ~

## Can I see the **@drivename@** drive on my computer?

当您的 EV3 程序块连接至自己的计算机时，应该可以看到一个名为 **@drivename@** 的 新驱动器。

在 Windows 资源管理器中，它看起来像这样：

![@drivename@ Drive in Windows Explorer](/static/setup/ev3-drive-windows.png)

如果您找不到 **@drivename@** 驱动器，请确保您的程序块已加电，并检查您的 USB 连接是否良好。

### The display on the EV3 Brick is blank

Make sure your EV3 Brick is charged and powered on. 请确保您的 EV3 程序块已充电并加电。如果您的 EV3 程序块没有开启，请找到充电器并插入墙壁电源，然后将其连接至程序块。它打开并启动了吗？ Does it turn on and start up?

### I still can't see my @drivename@ drive

请确保您 USB 电缆的一端牢牢地插在计算机的 USB 端口中，另一端连接至 EV3 程序块。如果您仍旧找不到 **@drivename@** 驱动器，请尝试计算机的不同端口。如果这种方法不起作用，那么您的电缆可能有故障，或者您需要重置 EV3 程序块。 If you still can't see the **@drivename@** drive, try a different port on the computer. If that doesn't work then maybe your cable is faulty or you need to reset the EV3 Brick.

## Why can't I delete my program (\*.uf2) files from the Brick? #deletefiles

There's a bug in the firmware which prevents you from deleting the programs (`*.uf2` files) from your EV3 Brick. There isn't a firmware update to fix this yet.

We have prepared a special program that lets you delete UF2 files from the brick.
Download [these PDF instructions](/file-manager.pdf) and drop the PDF on the brick drive.
This will present you with an menu for deleting files.

This updated version of File Manager (v2.0) can delete both programs and other files (`.rtf`, `.csv`, `.txt`, etc.), and can even delete itself from the brick (required for competitions when all extra programs must be removed).

For other common questions, try the FAQ page https://makecode.mindstorms.com/faq.

## How do I reset my EV3 Brick?

If you think your USB connection is good and you still can't see your **@drivename@** drive, try giving the EV3 Brick a reset. You can follow these steps to reset:

1. 使用一根手指按压**返回**按钮。保持按压状态。 Keep holding it.
2. 使用您另一只手的两根手指按压**左**按钮和**中** 按钮并保持。在您仍旧按压**返回**按钮的同时，保持对后两个按钮的按压状态。 You hold these at the same time while you're still pressing the **Back** button.
3. 现在抬起**返回**按钮上的手指。
4. 当 EV3 程序块上显示 “Starting..” 时，您可以松开**左**按钮和**中**按钮。

You can also watch this [How to Reset](https://www.lego.com/en-us/videos/themes/mindstorms/how-to-reset-the-ev3-p-brick-fbcbdbed398e4e12a7ce30fa662c54be) video.

## LEGO Support

If you've checked everything here and can't get the **@drivename@** drive to show up on your computer, you can't make the EV3 Brick reset, or your program just won't download, then try the [Troubleshooting Walkthrough](https://www.lego.com/en-us/service/help/products/themes-sets/mindstorms/lego-mindstorms-ev3-troubleshooting-walkthrough-408100000009798).

You can also find more help at [LEGO Support](https://www.lego.com/en-us/mindstorms/support).
