# Troubleshooting

## Download issues

EV3 ブロックでコードが得られない場合は、この手順を試して問題を修正してください。

### Check your **@drivename@** firmware

MakeCodeには、**1.10E** 以上のファームウェアのバージョンがブロックにインストールされていることが必要です。

#### ~hint

ファームウェアは、EV3ブロックですべての基本的操作を実行するソフトウェアです。あなたの プログラムとファームウェアは連携して、EV3 Brickでしたいことをすべて行うことができます。あなたの EV3 Brick にはファームウェアがプリインストールされていますが MakeCodeで正しく動作するためにアップデートが必要な場合もあります。

#### ~

EV3 Brickでファームウェアのバージョンを確認する方法

1. **設定**メニューに進みます( レンチツールの記号の下にあります。)
2. **ブロック情報**を選択して 入力を押します。

![Brick Info menu](/static/setup/brickinfo.jpg)

3. **Brick FW**の下に記載されたバージョン番号を確認する

![Brick Firmware version](/static/setup/brickfw.jpg)

**ブロック情報** が見つからない場合、バージョンは**1.10E** 以前のものになりますので、**ファームウェアのアップグレードが必要です**。

### Upgrade your **@drivename@**

ファームウェアのバージョンが**1.10E**以前の場合は、アップグレードバージョンのインストールが必要です。あなたは **EV3 Lab** または **EV3 プログラミング**ソフトウェアでファームウェアをアップグレードできます。また、ファームウェアのインストールファイルをダウンロードして、手動でアップグレードすることもできます。[ファームウェアのアップグレード](https://education.lego.com/en-us/support/mindstorms-ev3/firmware-update) のサポートページで、アップグレードの手順をご覧ください。

#### ~ hint

**推奨：****[EV3デバイスマネージャー](https://ev3manager.education.lego.com/)**でアップグレードする

#### ~

## Can I see the **@drivename@** drive on my computer?

EV3ブロックがお持ちのコンピューターと接続されている場合、 **@drivename@**という新しいドライブが付属しているのがわかります。

Windowsでは、Explorerでこのように見えます:

![@drivename@ Drive in Windows Explorer](/static/setup/ev3-drive-windows.png)

**@drivename@**ドライブが見えない場合は、ブロックの電源が入っていることを確認し、 USB接続が良好であることを確認してください。

### The display on the EV3 Brick is blank

EV3 ブロックが充電され、電源が入っていることを確認します。オンにならない場合は、充電器を探し、壁のコンセント に差し込んで、EV3ブロックに接続してください。オンになって始動していますか？

### I still can't see my @drivename@ drive

USBケーブルの一方の端がコンピューターのUSBポートにしっかりと挿入され、もう一方の端がEV3ブロックに接続されていることを確かめてください。それでもまだ**@drivename@**ドライブが見えない場合は、コンピューターの別のポートで行ってみてください。うまくいかない場合は、おそらくケーブルに損傷があるか、またはEV3ブロックのリセットが必要であるかのどちらかです。

## Why can't I delete my program (*.uf2) files from the Brick? #deletefiles

There's a bug in the firmware which prevents you from deleting the programs (`*.uf2` files) from your EV3 Brick. There isn't a firmware update to fix this yet.

We have prepared a special program that lets you delete UF2 files from the brick. Download [these PDF instructions](/file-manager.pdf) and drop the PDF on the brick drive. This will present you with an menu for deleting files.

For other common questions, try the FAQ page https://makecode.mindstorms.com/faq.

## How do I reset my EV3 Brick?

If you think your USB connection is good and you still can't see your **@drivename@** drive, try giving the EV3 Brick a reset. You can follow these steps to reset:

1. 一方の手の指を使って、**戻る**のボタンを押します。押さえたままにします。
2. 片方の手の2本の指を使って**左**ボタンと**中央**のボタンの両方を押えたままにします。**戻る**のボタンを押しながら、同時にこれらのボタンを押えます。
3. 今度は**戻る**のボタンから指を離します。
4. EV3ブロックが「開始」と言ったら、**左**と**入力**のボタンを離すことができます。

You can also watch this [How to Reset](https://www.lego.com/en-us/videos/themes/mindstorms/how-to-reset-the-ev3-p-brick-fbcbdbed398e4e12a7ce30fa662c54be) video.

## レゴ®サポート

If you've checked everything here and can't get the **@drivename@** drive to show up on your computer, you can't make the EV3 Brick reset, or your program just won't download, then try the [Troubleshooting Walkthrough](https://www.lego.com/en-us/service/help/products/themes-sets/mindstorms/lego-mindstorms-ev3-troubleshooting-walkthrough-408100000009798).

You can also find more help at [LEGO Support](https://www.lego.com/en-us/mindstorms/support).