# Los geht’s!

Baue einen Roboter und tauche in die Welt der Robotik ein!

![Fertiges EV3 Fahrgestell mit Quader](/static/getting-started/EV3_GettingStarted_13.jpg)

In diesem Projekt erfährst du, wie du ein Fahrgestellmodell bauen und es so programmieren kannst, dass es sich bewegt. Außerdem wirst du ein Objekterkennungsmodul bauen und es so programmieren, dass es ein Objekt erkennt. Bevor du dieses Projekt beginnst, solltest du zuerst das Projekt „[Erster Versuch](/getting-started/try)“ ausprobieren.

## Verknüpfen

Was wäre, wenn es in deiner Schule einen Mehrzweck-Roboter gäbe? Wofür würdest du ihn benutzen?

![Apfel-Pflücker-Roboter](/static/getting-started/02_ApplePickerRobot.jpg)

Würdest du ihn verwenden, um die Schule aufzuräumen oder Bäume zu pflanzen?

## Dein Fahrgestellmodell bauen

Baue das Fahrgestellmodell:

[![EV3 Fahrgestell](/static/lessons/common/ev3-driving-base.jpg)](https://le-www-live-s.legocdn.com/sc/media/lessons/mindstorms-ev3/building-instructions/ev3-rem-driving-base-79bebfc16bd491186ea9c9069842155e.pdf)

### ~hint

Falls die Anleitung nicht angezeigt wird, wenn du auf die oben gezeigte Abbildung klickst, klicke stattdessen mit der rechten Maustaste auf die Abbildung und wähle „Link speichern als“ aus, um die Anleitung als PDF-Datei herunterzuladen.

### ~

## In Bewegung versetzen

**Programmieren:** Erstelle ein Programm, das das Fahrgestellmodell geradeaus fahren und an einer Ziellinie anhalten lässt, die sich `1` m entfernt befindet.

Erstelle zunächst dieses Programm:

```blocks
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    motors.largeBC.steer(0, 50, 1, MoveUnit.Rotations)
})
```

* Ziehe den Block `||motors:steer large motors B+C||` in den Block `||brick:on button||`.
* Klicke auf das **(+)**-Symbol.
* Stelle `1` Umdrehung ein.

### ~hint

**Tipp:** Du musst die Anzahl an Umdrehungen so lange anpassen, bis du die richtige Anzahl gefunden hast, damit das Fahrgestell 1 Meter vorwärts fährt und dann anhält.

### ~

**Herunterladen:** Klicke auf „**Download**“ und befolge die Anweisungen, um deinen Code auf den EV3 Stein herunterzuladen. Drücke die Mittlere Taste auf dem EV3 Stein, um das Programm auszuführen.

## Sich drehen

**Programmieren:** Erstelle ein neues Programm, mit dem sich das Fahrgestellmodell um 180 Grad dreht.

```blocks
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    motors.largeBC.steer(-50, 50, 1, MoveUnit.Rotations)
})
```

### ~hint

**Tipp:** Du musst das Drehverhältnis und die Anzahl an Umdrehungen so lange anpassen, bis sich das Fahrgestell um 180 Grad dreht.

### ~

**Herunterladen:** Klicke auf „**Download**“ und befolge die Anweisungen, um deinen Code auf den EV3 Stein herunterzuladen. Drücke die Mittlere Taste auf dem EV3 Stein, um das Programm auszuführen.

## Dein Fahrgestellmodell mit einem Ultraschallsensor ausstatten

Baue einen Ultraschallsensor und montiere ihn am Fahrgestell:

[![Abbildung: Bauanleitung des EV3 Fahrgestells mit Ultraschallsensor](/static/lessons/common/ev3-ultrasonic-sensor-driving-base.jpg)](https://le-www-live-s.legocdn.com/sc/media/lessons/mindstorms-ev3/building-instructions/ev3-ultrasonic-sensor-driving-base-61ffdfa461aee2470b8ddbeab16e2070.pdf)

### ~hint

Falls die Anleitung nicht angezeigt wird, wenn du auf die oben gezeigte Abbildung klickst, klicke stattdessen mit der rechten Maustaste auf die Abbildung und wähle „Link speichern als“ aus, um die Anleitung als PDF-Datei herunterzuladen.

### ~

## Ein Objekt erkennen

**Programmieren:** Erstelle ein Programm, mit dem sich das Fahrgestellmodell bewegt und in einem Abstand von `6` cm zum Quader anhält.

Erstelle ein neues Programm:

```blocks
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    motors.largeBC.tank(50, 50)
    sensors.ultrasonic4.setThreshold(UltrasonicSensorEvent.ObjectDetected, 6)
    sensors.ultrasonic4.pauseUntil(UltrasonicSensorEvent.ObjectDetected);
    motors.stopAll()
})
```

* Platziere einen Motorblock `||motors:tank large motors B+C||` im Block `||brick:on button||`.
* Platziere den Sensorgrenzwert-Block `||sensors:set ultrasonic 4||` unter dem Motorblock.
* Platziere den Sensorblock `|sensors:pause until ultrasonic 4||` unter dem Sensorgrenzwert-Block.
* Platziere den Motorblock `||motors:stop all motors||` unter dem Sensorblock.

### ~hint

**Tipp:** Du musst die Anzahl an Umdrehungen im Ultraschallsensor-Block so lange verändern, bis das Modell die gewünschte Stelle erreicht hat.

### ~

**Herunterladen:** Klicke auf „**Download**“ und befolge die Anweisungen, um deinen Code auf den EV3 Stein herunterzuladen. Drücke die Mittlere Taste auf dem EV3 Stein, um das Programm auszuführen.

Klicke auf die Schaltfläche **JavaScript**. Experimentiere mit dem Zahlenwert des Ultraschallsensors.

```typescript
sensors.ultrasonic4.setThreshold(UltrasonicSensorEvent.ObjectDetected, 10)
```

**Du hast es geschafft!**

Jetzt bist du bereit für die nächsten Projekte. Probiere als Nächstes eine [Konstruktionsaufgabe](/design-engineering), ein [Programmierprojekt]](/coding) oder eine [Maker](/maker)-Übung aus.