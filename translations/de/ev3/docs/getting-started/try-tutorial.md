# Der erste Versuch

## Anleitung @unplugged

Hier erhältst du eine kurze Einführung in das Programmieren mit EV3.

![Display des EV3 Steins mit Noten](/static/getting-started/01_EyesOn_Intro.png)

Wir freuen uns darauf, dir bei den ersten Schritten mit @boardname@ zu helfen. In diesem Projekt erfährst du, wie du eine Verbindung mit einem EV3 Stein herstellst, dein erstes Programm erstellst und einen großen Motor, einen Berührungssensor und einen Farbsensor steuerst. Diese Schritte können bis zu 45 Minuten in Anspruch nehmen.

## Schalte deinen EV3-Stein ein @unplugged

Schalte deinen EV3 Stein ein, indem du auf die Mittlere Taste drückst.

![Hand, die mit einem Finger auf die Taste drückt](/static/getting-started/02_PowerOn.png)

## Verbinde deinen EV3-Stein mit deinem Gerät @unplugged

Verbinde den EV3 Stein über das USB-Kabel mit deinem Gerät.

![Computer und EV3 Stein mit Kabel verbunden](/static/getting-started/03_insert-usb-02.png)

## Knopfdruck verarbeiten @fullscreen

Ziehe den Block `||brick:wenn Taste||` aus dem Abschnitt „Knöpfe“ im Steinmenü `||brick:Stein||` in die Programmierfläche.

```blocks
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
})
```

## Stimmung ändern @fullscreen

Wähle dann im Abschnitt „Display“ den Block `||brick:zeige Stimmung||` aus und ziehe ihn in den Block `||brick:wenn Taste||`. Stelle die Stimmung auf `neutral`.

```blocks
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    brick.showMood(moods.neutral)
})
```

## Simulieren @fullscreen

**Probiere deinen Code im EV-Stein Simulator!**

Drücke die Mittlere Taste auf dem EV3 Stein, um das Programm auszuführen. Es sollte die Stimmung anzeigen, die du auf dem Bildschirm ausgewählt hast. Zögere nicht, den Simulator zu verwenden, um deinen Code während dieses Tutorials auszuprobieren!

![EV3-Stein Simulator](/static/getting-started/simulate.png)

## Töne abspielen @fullscreen

Wähle den Musikblock `||music:spiele Soundeffect||` aus und platziere ihn unter dem Block `||brick:zeige Stimmung||`. Wähle im Block unter „Communication“ den Soundeffekt „`Hello`“.

```blocks
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    brick.showMood(moods.neutral)
    music.playSoundEffect(sounds.communicationHello)
})
```

## Auf deinen Baustein herunterladen @unplugged

**Herunterladen:** Klicke auf „**Download**“ und befolge die Anweisungen, um deinen Code auf den EV3 Stein herunterzuladen. Drücke die Mittlere Taste auf dem EV3 Stein, um das Programm auszuführen.

### Hat es funktioniert?

Überprüfe, ob durch das Programm, das du gerade erstellt hast, Augen auf dem Stein-Display angezeigt werden. Außerdem sollte der EV3 Stein den Soundeffekt „Hello!“ abspielen.

![EV3 Stein-Display zeigt Augen an](/static/getting-started/05_EyesOn.png)

**Gut gemacht!**

## Run it Again

![EV3 Brick with Try in BrkProg_Save Folder in File Manager](/static/getting-started/try-in-file-manager.png)

Use the Brick Buttons and navigate to the File Manager tab. Open the **BrkProg_SAVE** folder, select **Try** and click the center button to run it again.

## Connect a Large Motor @unplugged

Jetzt erfährst du, wie du den großen Motor steuern kannst.

![Großer Motor wird an Anschluss D des EV3 Steins angeschlossen](/static/getting-started/06_PlugInLargeMotor.png)

Schließe einen großen Motor mit einem der Anschlusskabel an den **Anschluss D** am EV3 Stein an.

## Run a motor @fullscreen

Platziere den Motorblock `||motors:run large A motor||` im Block `||brick:on button||`.

```blocks
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    motors.largeA.run(50)
})
```

## Tune your motor @fullscreen

Stelle anstatt `large motor A` jetzt `large motor D` ein. Click on the **(+)** sign and change to `1` rotation.

```blocks
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    motors.largeD.run(50, 1, MoveUnit.Rotations)
})
```

## Download @unplugged

**Herunterladen:** Klicke auf „**Download**“ und befolge die Anweisungen, um deinen Code auf den EV3 Stein herunterzuladen. Drücke die Mittlere Taste auf dem EV3 Stein, um das Programm auszuführen.

### Dreht er sich?

Überprüfe, ob sich dein Motor einmal vollständig mit der Leistungsstufe 50 dreht und dann anhält.

Lade das Programm herunter und führe es so oft aus, wie du möchtest, um zu überprüfen, ob es funktioniert. Du kannst dabei auch mit verschiedenen Leistungsstufen und Umdrehungen experimentieren.

![Großer Motor D mit Pfeil, Text „WHRRR“, Hand, EV3 Stein](/static/getting-started/08_WorkingLargeMotor.png)

## Connect a Touch Sensor @unplugged

Jetzt werden wir den großen Motor mit einem Berührungssensor steuern.

Der große Motor bleibt an **Anschluss D** angeschlossen. Schließe zudem den Berührungssensor über den **Anschluss 1** am EV3 Stein an.

![Berührungssensor wird an Anschluss 1 des EV3 Steins angeschlossen](/static/getting-started/09_Connect_Touch.png)

## Modify Your Program @fullscreen

* Platziere den Sensorblock `||sensors:pause until touch 1 pressed||` über dem Block `||motors:run large motor D||`.

```blocks
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    sensors.touch1.pauseUntil(ButtonEvent.Pressed)
    motors.largeD.run(50, 1, MoveUnit.Rotations)
})
```

## Download @unplugged

**Herunterladen:** Klicke auf „**Download**“ und befolge die Anweisungen, um deinen Code auf den EV3 Stein herunterzuladen. Drücke die Mittlere Taste auf dem EV3 Stein, um das Programm auszuführen.

### Berührungssensor berühren

Überprüfe, ob sich der große Motor einmal dreht, NACHDEM du den Berührungssensor berührt hast.

Lade das Programm herunter und führe es so oft aus, wie du möchtest, um zu überprüfen, ob es funktioniert. Du kannst dabei auch mit verschiedenen Werten für den Berührungssensor und großen Motor experimentieren.

![Hand drückt Berührungssensor, EV3 Stein, großer Motor](/static/getting-started/11_TouchMotorWorking.png)

## Connect a Color Sensor @unplugged

Jetzt werden wir versuchen, den großen Motor mit einem anderen Sensor zu steuern.

![Farbsensor wird an Anschluss 4 angeschlossen, großer Motor D, EV3 Stein](/static/getting-started/12_ConnectColor.png)

Der große Motor bleibt an **Anschluss D** angeschlossen. Schließe zudem den Farbsensor über den **Anschluss 4** am EV3 Stein an.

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

**Herunterladen:** Klicke auf „**Download**“ und befolge die Anweisungen, um deinen Code auf den EV3 Stein herunterzuladen. Drücke die Mittlere Taste auf dem EV3 Stein, um das Programm auszuführen.

### Farbigen Stein vor den Farbsensor legen

Überprüfe, ob sich der große Motor einmal dreht, NACHDEM der Farbsensor den farbigen Stein erkannt hat.

Lade das Programm herunter und führe es so oft aus, wie du möchtest, um zu überprüfen, ob es funktioniert. Du kannst dabei auch mit verschiedenen Werten für den Farbsensor und großen Motor experimentieren.

![Abbildung: Farbige Steine vor dem Farbsensor, Hände, EV3 Stein](/static/getting-started/14_ColorSensorWorking.png)

## JavaScript @fullscreen

Klicke auf die Schaltfläche **JavaScript** und verändere die Farbe, die der Farbsensor erkennen soll, zu Schwarz, Blau, Grün, Gelb, Rot, Weiß oder Braun. Verwende „Title Case“ für die Farbbezeichnungen.

```typescript
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    sensors.color3.pauseUntilColorDetected(ColorSensorColor.Blue)
    motors.largeD.run(50, 1, MoveUnit.Rotations)
})
```

## Sehr gut! @unplugged

Jetzt weißt du, wie du einige der Eingänge und Ausgänge deines EV3 Steins verwendest.