# Der erste Versuch

Hier erhältst du eine kurze Einführung in das Programmieren mit EV3.

![Display des EV3 Steins mit Noten](/static/getting-started/01_EyesOn_Intro.png)

Wir freuen uns darauf, dir bei den ersten Schritten mit @boardname@ zu helfen. In diesem Projekt erfährst du, wie du eine Verbindung mit einem EV3 Stein herstellst, dein erstes Programm erstellst und einen großen Motor, einen Berührungssensor und einen Farbsensor steuerst. Diese Schritte können bis zu 45 Minuten in Anspruch nehmen.

## EV3 Stein einschalten

Schalte deinen EV3 Stein ein, indem du auf die Mittlere Taste drückst.

![Hand, die mit einem Finger auf die Taste drückt](/static/getting-started/02_PowerOn.png)

## EV3 Stein mit deinem Gerät verbinden

Verbinde den EV3 Stein über das USB-Kabel mit deinem Gerät.

![Computer und EV3 Stein mit Kabel verbunden](/static/getting-started/03_insert-usb-02.png)

## Dein erstes Programm erstellen und ausführen

**Programmieren:** Kopiere das hier abgebildete Programm.

```blocks
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    brick.showMood(moods.neutral)
    music.playSoundEffect(sounds.communicationHello)
})
```

* Ziehe den Block `||brick:on button||` aus dem Abschnitt „Buttons“ im Steinmenü `||brick:Brick||` in die Programmierfläche.
* Wähle dann im Abschnitt „Screen“ den Block `||brick:show mood||` aus und ziehe ihn in den Block `||brick:on button||`.
* Stelle die Stimmung auf `neutral`.

```block
brick.showMood(moods.neutral)
```

* Wähle den Musikblock `||music:play sound effect||` aus und platziere ihn unter dem Block `||brick:show mood||`.
* Wähle im Block unter „Communication“ den Soundeffekt „`Hello`“.

```block
music.playSoundEffect(sounds.communicationHello)
```

**Herunterladen:** Klicke auf „**Download**“ und befolge die Anweisungen, um deinen Code auf den EV3 Stein herunterzuladen. Drücke die Mittlere Taste auf dem EV3 Stein, um das Programm auszuführen.

## Hat es funktioniert?

![EV3 Stein-Display zeigt Augen an](/static/getting-started/05_EyesOn.png)

Überprüfe, ob durch das Programm, das du gerade erstellt hast, Augen auf dem Stein-Display angezeigt werden. Außerdem sollte der EV3 Stein den Soundeffekt „Hello!“ abspielen.

**Gut gemacht!**

## Run it Again

![EV3 Brick with Try in BrkProg_Save Folder in File Manager](/static/getting-started/try-in-file-manager.png)

Use the Brick Buttons and navigate to the File Manager tab. Open the **BrkProg_SAVE** folder, select **Try** and click the center button to run it again.

## Connect a Large Motor

Jetzt erfährst du, wie du den großen Motor steuern kannst.

![Großer Motor wird an Anschluss D des EV3 Steins angeschlossen](/static/getting-started/06_PlugInLargeMotor.png)

Schließe einen großen Motor mit einem der Anschlusskabel an den **Anschluss D** am EV3 Stein an.

## Create and Run This Program

**Programmieren:** Kopiere das hier abgebildete Programm.

```blocks
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    motors.largeD.run(50, 1, MoveUnit.Rotations)
})
```

* Erstelle ein neues Programm.
* Platziere den Motorblock `||motors:run large A motor||` im Block `||brick:on button||`.
* Stelle anstatt `large motor A` jetzt `large motor D` ein.
* Klicke auf das **(+)**-Symbol.
* Stelle `1` Umdrehung ein.

**Herunterladen:** Klicke auf „**Download**“ und befolge die Anweisungen, um deinen Code auf den EV3 Stein herunterzuladen. Drücke die Mittlere Taste auf dem EV3 Stein, um das Programm auszuführen.

## Dreht er sich?

Überprüfe, ob sich dein Motor einmal vollständig mit der Leistungsstufe 50 dreht und dann anhält.

![Großer Motor D mit Pfeil, Text „WHRRR“, Hand, EV3 Stein](/static/getting-started/08_WorkingLargeMotor.png)

Lade das Programm herunter und führe es so oft aus, wie du möchtest, um zu überprüfen, ob es funktioniert. Du kannst dabei auch mit verschiedenen Leistungsstufen und Umdrehungen experimentieren.

## Connect a Touch Sensor

Jetzt werden wir den großen Motor mit einem Berührungssensor steuern.

![Berührungssensor wird an Anschluss 1 des EV3 Steins angeschlossen](/static/getting-started/09_Connect_Touch.png)

Der große Motor bleibt an **Anschluss D** angeschlossen. Schließe zudem den Berührungssensor über den **Anschluss 1** am EV3 Stein an.

## Modify Your Program

**Code it:** Add code to the program for the Touch Sensor.

```blocks
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    sensors.touch1.pauseUntil(ButtonEvent.Pressed)
    motors.largeD.run(50, 1, MoveUnit.Rotations)
})
```

* Platziere den Sensorblock `||sensors:pause until touch 1 pressed||` über dem Block `||motors:run large motor D||`.

```block
sensors.touch1.pauseUntil(ButtonEvent.Pressed)
```

**Herunterladen:** Klicke auf „**Download**“ und befolge die Anweisungen, um deinen Code auf den EV3 Stein herunterzuladen. Drücke die Mittlere Taste auf dem EV3 Stein, um das Programm auszuführen.

## Berührungssensor berühren

Überprüfe, ob sich der große Motor einmal dreht, NACHDEM du den Berührungssensor berührt hast.

![Hand drückt Berührungssensor, EV3 Stein, großer Motor](/static/getting-started/11_TouchMotorWorking.png)

Lade das Programm herunter und führe es so oft aus, wie du möchtest, um zu überprüfen, ob es funktioniert. Du kannst dabei auch mit verschiedenen Werten für den Berührungssensor und großen Motor experimentieren.

## Connect a Color Sensor

Jetzt werden wir versuchen, den großen Motor mit einem anderen Sensor zu steuern.

![Farbsensor wird an Anschluss 4 angeschlossen, großer Motor D, EV3 Stein](/static/getting-started/12_ConnectColor.png)

Der große Motor bleibt an **Anschluss D** angeschlossen. Schließe zudem den Farbsensor über den **Anschluss 4** am EV3 Stein an.

**Code it:** Modify Your Program to use the Color Sensor.

```blocks
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    sensors.color4.pauseUntilColorDetected(ColorSensorColor.Green)
    motors.largeD.run(50, 1, MoveUnit.Rotations)
})
```

* Verwende das gleiche Programm, aber ersetze den Block `||sensors:pause until touch 1||` mit dem Farbsensor-Block `||sensors:pause color sensor 4||`.

```block
sensors.color4.pauseUntilColorDetected(ColorSensorColor.Green)
```

* Achte darauf, dass du die Farbe auswählst, die erkannt werden soll (z. B. Grün).

**Herunterladen:** Klicke auf „**Download**“ und befolge die Anweisungen, um deinen Code auf den EV3 Stein herunterzuladen. Drücke die Mittlere Taste auf dem EV3 Stein, um das Programm auszuführen.

## Farbigen Stein vor den Farbsensor legen

![Abbildung: Farbige Steine vor dem Farbsensor, Hände, EV3 Stein](/static/getting-started/14_ColorSensorWorking.png)

Überprüfe, ob sich der große Motor einmal dreht, NACHDEM der Farbsensor den farbigen Stein erkannt hat.

Lade das Programm herunter und führe es so oft aus, wie du möchtest, um zu überprüfen, ob es funktioniert. Du kannst dabei auch mit verschiedenen Werten für den Farbsensor und großen Motor experimentieren.

Klicke auf die Schaltfläche **JavaScript** und verändere die Farbe, die der Farbsensor erkennen soll, zu Schwarz, Blau, Grün, Gelb, Rot, Weiß oder Braun. Verwende „Title Case“ für die Farbbezeichnungen.

## Sehr gut!

Jetzt weißt du, wie du einige der Eingänge und Ausgänge deines EV3 Steins verwendest.