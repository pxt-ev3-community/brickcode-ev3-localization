# Eine Linie erkennen

## Ziel

Entwickle Möglichkeiten, die Sicherheit im Straßenverkehr zu verbessern: Sie sollen verhindern, dass Fahrer einschlafen und Unfälle verursachen.

![Autofahrt auf der Autobahn](/static/lessons/line-detection/car-driving.jpg)

## Verbinden

Stelle sicher, dass Du die folgenden Fragen beantworten kannst:

* Können autonome Fahrzeuge auf unterschiedliche Ampelsignale reagieren?
* Was kann geschehen, wenn ein Fahrer beim Fahren einschläft?
* Wie kann man erkennen, ob ein Fahrer gerade einschläft?

Denke daran, was Du gelernt hast, dann dokumentiere es. Beschreibe das Problem in Deinen eigenen Worten. Erfasse kreativ Deine Ideen und Ergebnisse.

## Umsetzen

Baue zunächst dieses Modell. Lies zuerst die Bauanleitung [hier](https://le-www-live-s.legocdn.com/sc/media/lessons/mindstorms-ev3/building-instructions/ev3-rem-color-sensor-down-driving-base-d30ed30610c3d6647d56e17bc64cf6e2.pdf) durch.

### ~hint

Falls die Anleitung nicht angezeigt wird, wenn du auf die oben gezeigte Abbildung klickst, klicke stattdessen mit der rechten Maustaste auf die Abbildung und wähle „Link speichern als“ aus, um die Anleitung als PDF-Datei herunterzuladen.

### ~

![Farbsensor auf der Antriebsbasis](/static/lessons/line-detection/color-sensor-driving.jpg)

## Programmieren

Autonome Fahrzeuge müssen Ampelsignale automatisch erkennen und darauf reagieren. Erstelle zuerst ein Programm, mit dem dein Fahrzeug an einer roten Ampel anhält. Dabei ist es wichtig, dass das Fahrzeug nur auf die rote Farbe reagiert. Wenn du das geschafft hast, programmiere dein Fahrzeug so, dass es weiter fährt, sobald die Ampel von rot auf grün umschaltet.

Es gibt zwei Programmieraufgaben für diese Lektion:

1. Erstelle ein Programm, mit dem dein Fahrgestell an einer roten Ampel anhält.
2. Erstelle ein Programm, das den Roboter nach vorne fahren lässt, bis der Farbsensor rot erkennt. Der Roboter hält dann an.

## Programmieraufgabe 1 - Stoppe an roten Lichtern

**Ziel:** Erstelle ein Programm, das Deinen Roboter an roten Ampeln stoppen lässt.

### Schritt 1

Erstelle ein Programm, das den Roboter nach vorne fahren lässt, bis der Farbsensor rot erkennt. Der Roboter hält dann an.

Platziere einen `||motors:Lenkung B+C||` Block aus `||motors:Motoren||` unter `||loops:beim Start||`. Ändere die Geschwindigkeit auf 20%.

```blocks
motors.largeBC.steer(0, 20)
```

### Schritt 2

Platziere einen `||loops:while||` Schleifenblock unter `||motors:Lenkung B+C||`.

```blocks
motors.largeBC.steer(0, 20)
while (true) {
}
```

### Schritt 3

Platziere einen `||sensors:warte bis Farbe erkannt||` Block aus `||sensors:Sensoren||` innerhalb des neuen `||loops:während||` Schleifen-Bausteins. Stelle die Farbe auf Rot ein.

```blocks
motors.largeBC.steer(0, 20)
while (true) {
    sensors.color3.pauseUntilColorDetected(ColorSensorColor.Red)
}
```

### Schritt 4

Platziere einen `||motors:stoppe alle Motoren||` Block unter dem `||sensors:warte bis Farbsensor Farbe erkennt||` Block.

Studiere das Programm...was denkst Du macht das Programm?

**Hinweis:** Die Motoren werden laufen, bis der Farbsensor die Farbe Rot erkennt, dann werden alle Motoren gestoppt. Die Motoren laufen so lange, bis die Sensorwerte im während-Block wahr werden.

```blocks
motors.largeBC.steer(0, 20)
while (true) {
    sensors.color3.pauseUntilColorDetected(ColorSensorColor.Red)
    motors.stopAll()
}
```

### Schritt 5

Klicke auf `|Herunterladen|` und folge den Anweisungen um Dein Programm auf Deinen EV3 Stein zu übertragen. Drücke die **mittlere** Taste am EV3 Stein, um das Programm auszuführen.

## Programmieraufgabe 2 - Lichtänderungen erkennen

**Ziel:** Programmiere deinen Roboter so, dass er weiter fährt, sobald das Licht von rot auf grün umschaltet.

### Schritt 1

Platziere einen `||loops:während||` Schleifenblock unter `||loops:beim Start||`.

```blocks
while (true) {

}
```

### Schritt 2

Platziere einen `||motors:Lenkung B+C||` Block aus `||motors:Motoren||` unter den `||loops:während||` Schleifenblock. Ändere die Geschwindigkeit auf 20%.

```blocks
while (true) {
    motors.largeBC.steer(0, 20)
}
```

 

### Schritt 4

Platziere einen `||loops:while||` Schleifenblock unter `||motors:Lenkung B+C||`.

```blocks
while (true) {
    motors.largeBC.steer(0, 20)
    while (true) {

    }
}
```

### Schritt 5

Platziere einen `||sensors:warte bis Farbe erkannt||` Block aus `||sensors:Sensoren||` innerhalb des neuen `||loops:während||` Schleifen-Bausteins. Stelle die Farbe auf Rot ein.

```blocks
while (true) {
    motors.largeBC.steer(0, 20)
    while (true) {
        sensors.color3.pauseUntilColorDetected(ColorSensorColor.Red)
    }
}
```

### Schritt 6

Platziere einen `||motors:stoppe alle Motoren||` Block unter dem `||sensors:warte bis Farbsensor Farbe erkennt||` Block.

```blocks
while (true) {
    motors.largeBC.steer(0, 20)
    while (true) {
        sensors.color3.pauseUntilColorDetected(ColorSensorColor.Red)
        motors.stopAll()
    }
}
```

### Schritt 7

Platziere ein `||loops:während||` Schleifenblock unter dem zweiten `||loops:während||` Schleifenblock.

```blocks
while (true) {
    motors.largeBC.steer(0, 20)
    while (true) {
        sensors.color3.pauseUntilColorDetected(ColorSensorColor.Red)
        motors.stopAll()
    }
    while (true) {

    }
}
```

### Schritt 8

Platziere einen `||sensors:Warte bis Farbe erkannt||` Block innerhalb des neuen `||loops:während||` Schleifen-Baustein. Stelle die Farbe auf Rot ein.

Was denkst Du wird das Programm tun?

**Hinweis:** Die Motoren werden laufen, bis der Farbsensor die Farbe Rot erkennt, dann werden alle Motoren gestoppt. Die Motoren laufen auch und halten nicht an, wenn der Farbsensor die Farbe grün erkennt.

```blocks
while (true) {
    motors.largeBC.steer(0, 20)
    while (true) {
        sensors.color3.pauseUntilColorDetected(ColorSensorColor.Red)
        motors.stopAll()
    }
    while (true) {
        sensors.color3.pauseUntilColorDetected(ColorSensorColor.Red)
    }
}
```

### Schritt 9

Klicke auf `|Herunterladen|` und folge den Anweisungen um Dein Programm auf Deinen EV3 Stein zu übertragen. Drücke die **mittlere** Taste am EV3 Stein, um das Programm auszuführen.  

## Begreifen

Um eine Situation zu simulieren, in der ein Fahrer beim Fahren einschläft, könnte dein Fahrgestell einen Alarm ausgeben, wenn das Fahrzeug die Linie überfährt. Diese Funktion kommt in modernen Fahrzeugen bereits zum Einsatz.

Programmieren dein Fahrgestell so, dass es diese Funktion ausführt.

Denke daran, was Du gelernt hast, dann dokumentiere es. Beschreiben Deinen Pseudocode für diese Aufgabe. Erfasse kreativ Deine Ideen und Ergebnisse.

### Programmierhinweis

```blocks
motors.largeBC.steer(0, 20)
while (true) {
sensors.color3.pauseUntilColorDetected(ColorSensorColor.Yellow)
music.playSoundEffect(sounds.systemGeneralAlert)
}
while (true) {
    while (true) {
        sensors.color3.pauseUntilLightDetected(LightIntensityMode.Reflected, Light.Bright)
        motors.largeB.run(10)
        motors.largeC.run(-10)
    }
    while (true) {
        sensors.color3.pauseUntilLightDetected(LightIntensityMode.Reflected, Light.Bright)
        motors.largeA.run(-10)
        motors.largeA.run(10)
    }
}
```

## Erweitern

Programmiere dein Fahrgestell so, dass es selbstständig einen vorgegebenen Weg entlangfährt. Dazu musst du ein Programm erstellen, mit dem das Fahrzeug eine dunkle Linie (oder eine weiße Linie) erkennt und darauf reagiert. Erstelle ein Programm, mit dem das Fahrzeug einer Linie folgt. Das Fahrzeug muss dabei entlang der Linie fahren und darf den Kontakt zur Linie nicht verlieren.

Du musst immer wieder nach Fehlern in deinem Programm suchen und sie beheben, damit dein Fahrgestell so reibungslos wie möglich an der Linie entlang fährt.

### Programmierhinweis

```blocks
while (true) {
    while (true) {
        sensors.color3.pauseUntilLightDetected(LightIntensityMode.Reflected, Light.Bright)
        motors.largeB.run(10)
        motors.largeC.run(-10)
    }
    while (true) {
        sensors.color3.pauseUntilLightDetected(LightIntensityMode.Reflected, Light.Bright)
        motors.largeB.run(-10)
        motors.largeC.run(10)
    }
}
```

## Teilen

Berücksichtige die folgenden Fragen:

1. Welche Schwierigkeiten hattest du?
2. Gab es irgendwelche Überraschungen?
3. Wie kannst du dein Programm verbessern?
4. Kannst du das Programm einfacher machen?
5. Hast du zu viele Blöcke verwendet?
6. Gibt es eine effizientere Möglichkeit, das Programm zu schreiben?
7. Wie könnte man dein Programm im realen Leben nutzen?

Denke daran, was Du gelernt hast, dann dokumentiere es. Nehme Deine Ideen, Kreationen und Erkenntnisse kreativ auf und präsentiere sie.