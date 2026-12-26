# Eine Linie erkennen

Entwickle Möglichkeiten, die Sicherheit im Straßenverkehr zu verbessern: Sie sollen verhindern, dass Fahrer einschlafen und Unfälle verursachen.

**Duration:** 45–90 min. · **Level:** Intermediate · **Grades:** 6–8 (ages 11–14)

[![Car following the line on the road — click to watch Connect video](/static/lessons/coding-activities/line-detection/car-road-line.jpg)](https://legoeducation.23video.com/v.ihtml/player.html?token=ee87465314f1ca7eb6a90c973c074756\&source=embed\&photo%5fid=19837734)

## Connect _(5 min.)_

Click the image above (or open the [Connect video](https://legoeducation.23video.com/v.ihtml/player.html?token=ee87465314f1ca7eb6a90c973c074756&source=embed&photo%5fid=19837734)) to watch the intro video.

**Think about:**

- Wie können autonome Fahrzeuge auf unterschiedliche Ampelsignale reagieren?
- Was kann geschehen, wenn ein Fahrer beim Fahren einschläft?
- Wie kann man erkennen, ob ein Fahrer gerade einschläft?

## Construct _(15–30 min.)_

### Bauen

Baue ein @boardname@ Fahrzeug, das verhindert, dass Fahrer einschlafen und Unfälle verursachen. Baue zunächst dieses Modell:

[![EV3 robot with color sensor](/static/lessons/coding-activities/line-detection/ev3-robot-color-sensor-down.jpg)](https://le-www-live-s.legocdn.com/sc/media/lessons/mindstorms-ev3/building-instructions/ev3-rem-color-sensor-down-driving-base-d30ed30610c3d6647d56e17bc64cf6e2.pdf)

Baue rote und grüne „Ampelsignale“, die das Fahrgestell erkennen soll. Du kannst dazu auch LEGO Steine, farbiges Klebeband oder Buntstifte auf weißem Papier verwenden. Bauanleitung:

[![Color Squares](/static/lessons/coding-activities/line-detection/ev3-color-squares.jpg)](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/color%20squares-0a88dfd98bb2e64b5b8151fc422bae36.pdf)

### ~hint

Falls die Anleitung nicht angezeigt wird, wenn du auf die oben gezeigten Abbildungen klickst, klicke stattdessen mit der rechten Maustaste auf eine Abbildung und wähle „Link speichern als“ aus, um die Anleitung als PDF-Datei herunterzuladen.

### ~

### Prüfen

Bevor du mit dem Programmieren beginnst, überprüfe Folgendes:

- Are all the wires correctly connected from the motors to ports `B` and `C`?
- Sind die Räder richtig montiert?
- Können sich die Räder ungehindert drehen?
- Are the wires connected from the Color Sensor to port `3`?

![EV3 Driving Base](/static/lessons/coding-activities/line-detection/ev3-robot-driving-base.jpg)

### Programmieren

Autonome Fahrzeuge müssen Ampelsignale automatisch erkennen und darauf reagieren. Erstelle ein Programm, mit dem dein Fahrgestell an einer roten Ampel anhält. Dabei ist es wichtig, dass das Fahrgestell nur auf die rote Farbe reagiert. Wenn du das geschafft hast, programmiere dein Fahrgestell so, dass es weiter fährt, sobald die Ampel von rot auf grün umschaltet.

**Before you program, think about:**

- Wie lässt sich der Roboter so programmieren, dass er eine Farbe erkennt?
- Wie kannst du das Fahrgestell so programmieren, dass es bei einer bestimmten Farbe anhält?
- Welche Programmierblöcke wirst du verwenden?

### ~hint

Überlege, wie du diese Blöcke in deiner Lösung verwenden kannst:

```block
loops.forever(function () {

})
motors.largeBC.steer(0, 50)
sensors.color3.pauseUntilColorDetected(ColorSensorColor.Red)
motors.stopAll()
```

### ~

### Beispiellösung – Rote Ampel erkennen

1. Endlosschleife.
2. Motoren `B` und `C` starten (vorwärts fahren).
3. Warten, bis der Farbsensor die Farbe Rot erkennt.
4. Alle Motoren abschalten.

```blocks
loops.forever(function () {
    motors.largeBC.steer(0, 50)
    sensors.color3.pauseUntilColorDetected(ColorSensorColor.Red)
    motors.stopAll()
})
```

### Herunterladen und ausprobieren

Klicke auf „**Download**“ und befolge die Anweisungen, um deinen Code auf den EV3 Stein herunterzuladen.

Du hast es geschafft! Dein Fahrgestell kann an einer roten Ampel anhalten.

Now add to your program and have your robot drive forward again when the light changes from red to green.

### Beispiellösung – Rote und grüne Ampel wiederholt erkennen

1. Motoren `B` und `C` starten (vorwärts fahren).
2. Warten, bis der Farbsensor die Farbe Rot erkennt.
3. Alle Motoren abschalten.
4. Warten, bis der Farbsensor die Farbe Grün erkennt.
5. Endlosschleife.

```blocks
loops.forever(function () {
    motors.largeBC.steer(0, 50)
    sensors.color3.pauseUntilColorDetected(ColorSensorColor.Red)
    motors.stopAll()
    sensors.color3.pauseUntilColorDetected(ColorSensorColor.Green)
})
```

### Herunterladen und ausprobieren

Klicke auf „**Download**“ und befolge die Anweisungen, um deinen Code auf den EV3 Stein herunterzuladen.

## Contemplate _(35 min.)_

Um eine Situation zu simulieren, in der ein Fahrer beim Fahren einschläft, könnte dein Fahrgestell einen Alarm ausgeben, wenn das Fahrzeug die Linie überfährt. Diese Funktion kommt in modernen Fahrzeugen bereits zum Einsatz.

Program your robot to perform this function.

Draw a dark line with tape or marker for your robot to cross.

### ~hint

Überlege, wie du diese Blöcke in deiner Lösung verwenden kannst:

```block
motors.largeBC.steer(0, 50)
music.playSoundEffect(sounds.systemGeneralAlert)
```
### ~

### Beispiellösung – Wiederholt eine Linie erkennen

1. Motoren `B` und `C` starten (vorwärts fahren und dabei eine Kurve in Richtung Linie machen).
2. Warten, bis der Farbsensor die Farbe Schwarz erkennt.
3. Soundeffekt `system general alert` abspielen.
4. Motoren `B` und `C` starten (vorwärts fahren und dabei eine Kurve weg von der Linie machen).
5. Warten, bis der Farbsensor die Farbe Weiß erkennt.
6. Endlosschleife.

```blocks
loops.forever(function () {
    motors.largeBC.steer(-30, 20)
    sensors.color3.pauseUntilColorDetected(ColorSensorColor.Black)
    music.playSoundEffect(sounds.systemGeneralAlert)
    motors.largeBC.steer(30, 20)
    sensors.color3.pauseUntilColorDetected(ColorSensorColor.White)
})
```

### Herunterladen und ausprobieren

Klicke auf „**Download**“ und befolge die Anweisungen, um deinen Code auf den EV3 Stein herunterzuladen.

### Differenzierung

Programmiere dein Fahrgestell so, dass es selbstständig einen vorgegebenen Weg entlangfährt. You will need to create a program that recognizes and responds to a dark line (or white line). You will create a line-following program and your robot will need to travel along the line without losing contact with it.

You will need to constantly debug your program in order to make your robot travel as smoothly as possible along the line.

### ~hint

Überlege, wie du diese Blöcke in deiner Lösung verwenden kannst:

```block
while (true) {

}
motors.largeBC.steer(0, 50)
```

> **- ODER -**

```block
if (true) {

} else {

}
```

### ~

### Beispiellösung – Wiederholt einer Linie folgen

#### Method 1

1. Während der Farbsensor die Farbe Schwarz erkennt, Motoren `B` und `C` starten (vorwärts fahren und dabei eine Kurve in Richtung Linie machen).
2. Während der Farbsensor die Farbe Weiß erkennt, Motoren `B` und `C` starten (vorwärts fahren und dabei eine Kurve in Richtung Linie machen).
3. Endlosschleife.

```blocks
forever(function () {
    while (sensors.color3.color() == ColorSensorColor.Black) {
        motors.largeBC.steer(-30, 50)
    }
    while (sensors.color3.color() == ColorSensorColor.White) {
        motors.largeBC.steer(30, 50)
    }
})
```

#### Method 2

1. Wenn der Farbsensor die Farbe Schwarz erkennt, Motoren `B` und `C` starten (vorwärts fahren und dabei eine Kurve in Richtung Linie machen).
Sobald der Farbsensor die Farbe Weiß erkennt, Motoren `B` und `C` starten (vorwärts fahren und dabei eine Kurve in Richtung Linie machen).
2. Endlosschleife.

```blocks
forever(function () {
    if (sensors.color3.color() == ColorSensorColor.Black) {
        motors.largeBC.steer(-30, 50)
    } else {
        motors.largeBC.steer(30, 50)
    }
})
```

### Herunterladen und ausprobieren

Klicke auf „**Download**“ und befolge die Anweisungen, um deinen Code auf den EV3 Stein herunterzuladen.

### Teilen

**Think about:**

- Welche Schwierigkeiten hattest du?
- Gab es irgendwelche Überraschungen?
- Wie kannst du dein Programm verbessern?
- Kannst du das Programm einfacher machen? Hast du zu viele Blöcke verwendet?
- Gibt es eine effizientere Möglichkeit, das Programm zu schreiben?
- Wie könnte man dein Programm im realen Leben nutzen?

## Continue _(45 min.)_

- Klicke oben auf die Schaltfläche „**JavaScript**“ und experimentiere mit dem Code, indem du einige Werte darin veränderst.
- Füge Bilder oder Soundeffekte deiner Wahl aus den Menüs `||brick:Brick||` oder `||music:Music||` ein.
- Erstelle ein Video von deinem Projekt, in dem du vor allem dein finales Fahrgestell vorstellst und vorführst, wie es funktioniert. Erkläre einige der wichtigsten Merkmale deines Software-Programms.
- Ergänze deine Kommentare durch ein Bild von deinem Programm.
- Füge ein Foto von deinem Team ein!

## Source

Adapted from the LEGO® Education MINDSTORMS® EV3 lesson [Line Detection](https://education.lego.com/en-us/lessons/mindstorms-ev3/line-detection/).
