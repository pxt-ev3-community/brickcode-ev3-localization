# やってみよう

## はじめに @unplugged

EV3を使ったプログラミングに親しみましょう。

![EV3 ブロックのディスプレイと音符のマーク](/static/getting-started/01_EyesOn_Intro.png)

We are excited to help you get started with @boardname@. In this project we will guide you through connecting your EV3 Brick, creating your first program, controlling a Large Motor, a Touch Sensor and a Color Sensor. These steps can take up to 45 minutes.

## Turn on your EV3 Brick @unplugged

中央ボタンを押して、EV3ブロックに電源を入れます。

![電源ボタンを押す手](/static/getting-started/02_PowerOn.png)

## Connect Your EV3 Brick to Your Device @unplugged

USBケーブルを使用して、EV3ブロックをお使いの機器に接続します。

![ケーブルで接続されたパソコンとEV3 ブロック](/static/getting-started/03_insert-usb-02.png)

## Handle a button press @fullscreen

`||brick:Brick||`（ブロック）ツールボックスの引き出しにあるButtons（ボタン）セクションから`||brick:on button||`（オンボタン）ブロックをドラッグして取り出します。

```blocks
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
})
```

## Change of mood @fullscreen

Brick Screen（ブロック画面）メニューの`||brick:show mood||`（ムードを表示）ブロックを`||brick:on button||`（オンボタン）ブロックの中にドラッグします。モードを`neutral`（ニュートラル）に変更します。
Change mood to `neutral`.

```blocks
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    brick.showMood(moods.neutral)
})
```

## Simulate @fullscreen

**Try out your code in the simulator!**

Click the center button on the EV3 Brick in the web page. It should display the mood you selected on the screen. Don't hesitate to use the simulator to try out your code during this tutorial!

![EV3 Brick simulator](/static/getting-started/simulate.png)

## Play some tunes @fullscreen

Music（音楽）メニューの`||music:play sound effect||`（サウンド効果を再生）ブロックを`||brick:show mood||`（ムードを表示）ブロックの下にドラッグします。サウンド効果を`communication hello`（コミュニケーションこんにちは）に変更します。
Change sound effect to `communication hello`.

```blocks
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    brick.showMood(moods.neutral)
    music.playSoundEffect(sounds.communicationHello)
})
```

## Download to your brick @unplugged

**ダウンロード：** **Download**（ダウンロード）ボタンをクリックして、指示に従ってプログラムをEV3 ブロックにロードします。 EV3 ブロックの中央ボタンを押してプログラムを実行します。 Press the center button on the EV3 Brick to run the program.

### うまくいきましたか？

今作成したプログラムで、インテリジェント ブロックの画面表示の上に目が表示されること、EV3ブロックが、サウンドと「Hello!」を再生したことを確認してください。

![ディスプレイに目を表示したEV3 ブロック](/static/getting-started/05_EyesOn.png)

**よくできました！**

## Run it Again

![EV3 Brick with Try in BrkProg_Save Folder in File Manager](/static/getting-started/try-in-file-manager.png)

Use the Brick Buttons and navigate to the File Manager tab.  Open the **BrkProg_SAVE** folder, select **Try** and click the center button to run it again.

## Connect a Large Motor @unplugged

Now you will learn to control the Large Motor.

![EV3 ブロックとLモーターをポートDに接続している手](/static/getting-started/06_PlugInLargeMotor.png)

コネクターケーブルを使用して、EV3ブロックの**ポートD**にLモーターを接続します。

## Run a motor @fullscreen

`||motors:run large A motor||`（LモーターAを起動）ブロックを`||brick:on button||`（オンボタン）ブロックの中にドラッグします。

```blocks
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    motors.largeA.run(50)
})
```

## Tune your motor @fullscreen

Change `large motor A` to `large motor D`.
`large motor A`（LモーターA）を`large motor D`（LモーターD）に変更します。 Click on the **(+)** sign and change to `1` rotation.

```blocks
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    motors.largeD.run(50, 1, MoveUnit.Rotations)
})
```

## Download @unplugged

**ダウンロード：** **Download**（ダウンロード）ボタンをクリックして、指示に従ってプログラムをEV3 ブロックにロードします。 EV3 ブロックの中央ボタンを押してプログラムを実行します。 Press the center button on the EV3 Brick to run the program.

### 回転しましたか？

停止する前に、パワーレベル50でモーターが1回転したことを確認します。

プログラムをダウンロードして、確認できるまで何度も実行してください。また、異なるパワーレベルや回転を試してみましょう。

![回転を示す「WHRRR」のついたLモーターD、手、EV3 ブロック](/static/getting-started/08_WorkingLargeMotor.png)

## Connect a Touch Sensor @unplugged

We will now control the Large Motor using a Touch Sensor.

Lモーターを**ポートD**に接続したまま、タッチセンサーをEV3ブロックの**ポート1**に接続します。

![タッチセンサーをEV3 ブロックのポート 1に接続している手](/static/getting-started/09_Connect_Touch.png)

## Modify Your Program @fullscreen

- センサーブロック`||sensors:pause until touch 1 pressed||`（タッチ1を押すまで一時停止）を`||motors:run large motor D||`（L モーターDを起動）ブロックの上に追加します。

```blocks
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    sensors.touch1.pauseUntil(ButtonEvent.Pressed)
    motors.largeD.run(50, 1, MoveUnit.Rotations)
})
```

## Download @unplugged

**ダウンロード：** **Download**（ダウンロード）ボタンをクリックして、指示に従ってプログラムをEV3 ブロックにロードします。 EV3 ブロックの中央ボタンを押してプログラムを実行します。 Press the center button on the EV3 Brick to run the program.

### タッチセンサーを押す

タッチセンサーを押した後、Lモーターが1回転したことを確認します。

プログラムをダウンロードして、確認できるまで何度も実行してください。また、タッチセンサーやL モーターの数値をいろいろ変えて試してみましょう。

![タッチセンサーを押す手& EV3 & ブロック＆L モーター](/static/getting-started/11_TouchMotorWorking.png)

## Connect a Color Sensor @unplugged

今度は別のセンサーを使用して、L モーターを制御してみましょう。

![カラーセンサーをポート4に接続している手、LモーターD、EV3 ブロック](/static/getting-started/12_ConnectColor.png)

Lモーターを**ポートD**に接続したまま、カラーセンサーを**ポート4**に接続します。

## Update your code @fullscreen

Using the same program, replace the `||sensors:pause until touch 1||` block with a `||sensors:pause color sensor 3||` for color block.

```blocks
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    sensors.color3.pauseUntilColorDetected(ColorSensorColor.Green)
    motors.largeD.run(50, 1, MoveUnit.Rotations)
})
```

Don't forget to select the color you want to detect (e.g., green)!

## Download @unplugged

**ダウンロード：** **Download**（ダウンロード）ボタンをクリックして、指示に従ってプログラムをEV3 ブロックにロードします。 EV3 ブロックの中央ボタンを押してプログラムを実行します。 Press the center button on the EV3 Brick to run the program.

### カラーブロックをカラーセンサーの前に置きます

カラーセンサーがカラーブロックを検出した後、Lモーターが1回転したことを確認します。

プログラムをダウンロードして、確認できるまで何度も実行してください。また、カラーセンサーやL モーターの数値をいろいろ変えて試してみましょう。

![画像：カラーセンサーの前にカラーブロックをかざしている手、EV3 ブロック](/static/getting-started/14_ColorSensorWorking.png)

## JavaScript @fullscreen

**JavaScript**タブをクリックして、カラーセンサーが検出する色をBlack（黒）、Blue（青）、Green（緑）、Yellow（黄色）、Red（赤）、White（白）、Brown（茶色）に変えてみましょう。色の名前は先頭の文字を大文字にします。 Use Title Case for the color names.

```typescript
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    sensors.color3.pauseUntilColorDetected(ColorSensorColor.Blue)
    motors.largeD.run(50, 1, MoveUnit.Rotations)
})
```

## Well Done! @unplugged

これで、EV3の入力と出力の制御方法を学びました。
