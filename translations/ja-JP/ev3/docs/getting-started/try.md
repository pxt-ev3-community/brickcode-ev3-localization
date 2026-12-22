# やってみよう

EV3を使ったプログラミングに親しみましょう。

![EV3 ブロックのディスプレイと音符のマーク](/static/getting-started/01_EyesOn_Intro.png)

We are excited to help you get started with @boardname@. In this project we will guide you through connecting your EV3 Brick, creating your first program, controlling a Large Motor, a Touch Sensor and a Color Sensor. These steps can take up to 45 minutes.

## EV3 ブロックの電源を入れる

中央ボタンを押して、EV3ブロックに電源を入れます。

![電源ボタンを押す手](/static/getting-started/02_PowerOn.png)

## EV3 ブロックをデバイスに接続する

USBケーブルを使用して、EV3ブロックをお使いの機器に接続します。

![ケーブルで接続されたパソコンとEV3 ブロック](/static/getting-started/03_insert-usb-02.png)

## 最初のプログラムの作成と実行

**プログラム：** 下のプログラムを構成します。

```blocks
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    brick.showMood(moods.neutral)
    music.playSoundEffect(sounds.communicationHello)
})
```

- `||brick:Brick||`（ブロック）ツールボックスの引き出しにあるButtons（ボタン）セクションから`||brick:on button||`（オンボタン）ブロックをドラッグして取り出します。
- Brick Screen（ブロック画面）メニューの`||brick:show mood||`（ムードを表示）ブロックを`||brick:on button||`（オンボタン）ブロックの中にドラッグします。
- Change mood to `neutral`.

```block
brick.showMood(moods.neutral)
```

- Music（音楽）メニューの`||music:play sound effect||`（サウンド効果を再生）ブロックを`||brick:show mood||`（ムードを表示）ブロックの下にドラッグします。
- サウンド効果を`communication hello`（コミュニケーションこんにちは）に変更します。

```block
music.playSoundEffect(sounds.communicationHello)
```

**ダウンロード：** **Download**（ダウンロード）ボタンをクリックして、指示に従ってプログラムをEV3 ブロックにロードします。 EV3 ブロックの中央ボタンを押してプログラムを実行します。 Press the center button on the EV3 Brick to run the program.

## うまくいきましたか？

![ディスプレイに目を表示したEV3 ブロック](/static/getting-started/05_EyesOn.png)

今作成したプログラムで、インテリジェント ブロックの画面表示の上に目が表示されること、EV3ブロックが、サウンドと「Hello!」を再生したことを確認してください。

**よくできました！**

## Run it Again

![EV3 Brick with Try in BrkProg_Save Folder in File Manager](/static/getting-started/try-in-file-manager.png)

Use the Brick Buttons and navigate to the File Manager tab.  Open the **BrkProg_SAVE** folder, select **Try** and click the center button to run it again.

## Connect a Large Motor

Now you will learn to control the Large Motor.

![EV3 ブロックとLモーターをポートDに接続している手](/static/getting-started/06_PlugInLargeMotor.png)

コネクターケーブルを使用して、EV3ブロックの**ポートD**にLモーターを接続します。

## Create and Run This Program

**プログラム：** 下のプログラムを構成します。

```blocks
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    motors.largeD.run(50, 1, MoveUnit.Rotations)
})
```

- 新規のプログラムを作成します。
- `||motors:run large A motor||`（LモーターAを起動）ブロックを`||brick:on button||`（オンボタン）ブロックの中にドラッグします。
- `large motor A`（LモーターA）を`large motor D`（LモーターD）に変更します。
- \*\*(+)\*\*マークをクリックしてください。
- 回転速度を`1`にします。

**ダウンロード：** **Download**（ダウンロード）ボタンをクリックして、指示に従ってプログラムをEV3 ブロックにロードします。 EV3 ブロックの中央ボタンを押してプログラムを実行します。 Press the center button on the EV3 Brick to run the program.

## 回転しましたか？

停止する前に、パワーレベル50でモーターが1回転したことを確認します。

![回転を示す「WHRRR」のついたLモーターD、手、EV3 ブロック](/static/getting-started/08_WorkingLargeMotor.png)

プログラムをダウンロードして、確認できるまで何度も実行してください。また、異なるパワーレベルや回転を試してみましょう。

## Connect a Touch Sensor

We will now control the Large Motor using a Touch Sensor.

![タッチセンサーをEV3 ブロックのポート 1に接続している手](/static/getting-started/09_Connect_Touch.png)

Lモーターを**ポートD**に接続したまま、タッチセンサーをEV3ブロックの**ポート1**に接続します。

## Modify Your Program

**Code it:** Add code to the program for the Touch Sensor.

```blocks
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    sensors.touch1.pauseUntil(ButtonEvent.Pressed)
    motors.largeD.run(50, 1, MoveUnit.Rotations)
})
```

- センサーブロック`||sensors:pause until touch 1 pressed||`（タッチ1を押すまで一時停止）を`||motors:run large motor D||`（L モーターDを起動）ブロックの上に追加します。

```block
sensors.touch1.pauseUntil(ButtonEvent.Pressed)
```

**ダウンロード：** **Download**（ダウンロード）ボタンをクリックして、指示に従ってプログラムをEV3 ブロックにロードします。 EV3 ブロックの中央ボタンを押してプログラムを実行します。 Press the center button on the EV3 Brick to run the program.

## タッチセンサーを押す

タッチセンサーを押した後、Lモーターが1回転したことを確認します。

![タッチセンサーを押す手& EV3 & ブロック＆L モーター](/static/getting-started/11_TouchMotorWorking.png)

プログラムをダウンロードして、確認できるまで何度も実行してください。また、タッチセンサーやL モーターの数値をいろいろ変えて試してみましょう。

## Connect a Color Sensor

今度は別のセンサーを使用して、L モーターを制御してみましょう。

![カラーセンサーをポート4に接続している手、LモーターD、EV3 ブロック](/static/getting-started/12_ConnectColor.png)

Lモーターを**ポートD**に接続したまま、カラーセンサーを**ポート4**に接続します。

**Code it:** Modify Your Program to use the Color Sensor.

```blocks
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    sensors.color4.pauseUntilColorDetected(ColorSensorColor.Green)
    motors.largeD.run(50, 1, MoveUnit.Rotations)
})
```

- 同じプログラムを使って、`||sensors:pause until touch 1||`（タッチ1を押すまで一時停止）ブロックを `||sensors:pause until color sensor 3||`（カラーセンサー3を押すまで一時停止）ブロックに入れ替えます。

```block
sensors.color4.pauseUntilColorDetected(ColorSensorColor.Green)
```

- 検出したい色を選択してください。（例 緑色）

**ダウンロード：** **Download**（ダウンロード）ボタンをクリックして、指示に従ってプログラムをEV3 ブロックにロードします。 EV3 ブロックの中央ボタンを押してプログラムを実行します。 Press the center button on the EV3 Brick to run the program.

## カラーブロックをカラーセンサーの前に置きます

![画像：カラーセンサーの前にカラーブロックをかざしている手、EV3 ブロック](/static/getting-started/14_ColorSensorWorking.png)

カラーセンサーがカラーブロックを検出した後、Lモーターが1回転したことを確認します。

プログラムをダウンロードして、確認できるまで何度も実行してください。また、カラーセンサーやL モーターの数値をいろいろ変えて試してみましょう。

**JavaScript**タブをクリックして、カラーセンサーが検出する色をBlack（黒）、Blue（青）、Green（緑）、Yellow（黄色）、Red（赤）、White（白）、Brown（茶色）に変えてみましょう。色の名前は先頭の文字を大文字にします。 Use Title Case for the color names.

## よくできました！

これで、EV3の入力と出力の制御方法を学びました。
