# Eine Linie erkennen

Entwickle Möglichkeiten, die Sicherheit im Straßenverkehr zu verbessern: Sie sollen verhindern, dass Fahrer einschlafen und Unfälle verursachen.

![Ein Auto, das einer Linie auf der Straße folgt](/static/coding/line-detection/car-road-line.jpg)

## Verknüpfen

Überlege dir Folgendes:

* Wie können autonome Fahrzeuge auf unterschiedliche Ampelsignale reagieren?
* Was kann geschehen, wenn ein Fahrer beim Fahren einschläft?
* Wie kann man erkennen, ob ein Fahrer gerade einschläft?

## Umsetzen

### Bauen

Baue ein @boardname@ Fahrzeug, das verhindert, dass Fahrer einschlafen und Unfälle verursachen. Baue zunächst dieses Modell:

[![EV3 Fahrgestell mit Farbsensor](/static/coding/line-detection/ev3-robot-color-sensor-down.jpg)](https://le-www-live-s.legocdn.com/sc/media/lessons/mindstorms-ev3/building-instructions/ev3-rem-color-sensor-down-driving-base-d30ed30610c3d6647d56e17bc64cf6e2.pdf)

Baue rote und grüne „Ampelsignale“, die das Fahrgestell erkennen soll. Du kannst dazu auch LEGO Steine, farbiges Klebeband oder Buntstifte auf weißem Papier verwenden. Bauanleitung:

[![ABBILDUNG: Farbquadrate](/static/coding/line-detection/ev3-color-squares.jpg)](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/color%20squares-0a88dfd98bb2e64b5b8151fc422bae36.pdf)

### ~hint

Falls die Anleitung nicht angezeigt wird, wenn du auf die oben gezeigten Abbildungen klickst, klicke stattdessen mit der rechten Maustaste auf eine Abbildung und wähle „Link speichern als“ aus, um die Anleitung als PDF-Datei herunterzuladen.

### ~

### Prüfen

Bevor du mit dem Programmieren beginnst, überprüfe Folgendes:

* Sind alle Kabel zwischen den Motoren und den Anschlüssen B und C richtig angeschlossen?
* Sind die Räder richtig montiert?
* Können sich die Räder ungehindert drehen?
* Sind die Kabel zwischen Farbsensor und Anschluss 3 richtig angeschlossen?

![EV3 Fahrgestell](/static/coding/line-detection/ev3-robot-driving-base.jpg)

### Programmieren

Autonome Fahrzeuge müssen Ampelsignale automatisch erkennen und darauf reagieren. Erstelle ein Programm, mit dem dein Fahrgestell an einer roten Ampel anhält. Dabei ist es wichtig, dass das Fahrgestell nur auf die rote Farbe reagiert. Wenn du das geschafft hast, programmiere dein Fahrgestell so, dass es weiter fährt, sobald die Ampel von rot auf grün umschaltet.

Bevor du mit dem Programmieren beginnst, überlege dir Folgendes:

* Wie lässt sich der Roboter so programmieren, dass er eine Farbe erkennt?
* Wie kannst du das Fahrgestell so programmieren, dass es bei einer bestimmten Farbe anhält?
* Welche Programmierblöcke wirst du verwenden?

### ~ hint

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

Entwickle nun dein Programm weiter und lass dein Fahrgestell weiterfahren, sobald die Ampel von rot auf grün umschaltet.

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

## Begreifen

Um eine Situation zu simulieren, in der ein Fahrer beim Fahren einschläft, könnte dein Fahrgestell einen Alarm ausgeben, wenn das Fahrzeug die Linie überfährt. Diese Funktion kommt in modernen Fahrzeugen bereits zum Einsatz.

Programmieren dein Fahrgestell so, dass es diese Funktion ausführt.

Bereite eine dunkle Linie vor, die dein Fahrgestell überfahren soll. Verwende dazu farbiges Klebeband oder einen Buntstift.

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

#### Herunterladen und ausprobieren

Klicke auf „**Download**“ und befolge die Anweisungen, um deinen Code auf den EV3 Stein herunterzuladen.

#### Differenzierung

Programmiere dein Fahrgestell so, dass es selbstständig einen vorgegebenen Weg entlangfährt. Dazu musst du ein Programm erstellen, mit dem das Fahrzeug eine dunkle Linie (oder eine weiße Linie) erkennt und darauf reagiert. Erstelle ein Programm, mit dem das Fahrzeug einer Linie folgt. Das Fahrzeug muss dabei entlang der Linie fahren und darf den Kontakt zur Linie nicht verlieren.

Du musst immer wieder nach Fehlern in deinem Programm suchen und sie beheben, damit dein Fahrgestell so reibungslos wie möglich an der Linie entlang fährt.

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

#### 1\. Möglichkeit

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

#### 2\. Möglichkeit

1. Wenn der Farbsensor die Farbe Schwarz erkennt, Motoren `B` und `C` starten (vorwärts fahren und dabei eine Kurve in Richtung Linie machen). Sobald der Farbsensor die Farbe Weiß erkennt, Motoren `B` und `C` starten (vorwärts fahren und dabei eine Kurve in Richtung Linie machen).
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

Überlege dir Folgendes:

* Welche Schwierigkeiten hattest du?
* Gab es irgendwelche Überraschungen?
* Wie kannst du dein Programm verbessern?
* Kannst du das Programm einfacher machen? Hast du zu viele Blöcke verwendet?
* Gibt es eine effizientere Möglichkeit, das Programm zu schreiben?
* Wie könnte man dein Programm im realen Leben nutzen?

Individuell anpassen:

* Klicke oben auf die Schaltfläche „**JavaScript**“ und experimentiere mit dem Code, indem du einige Werte darin veränderst.
* Füge Bilder oder Soundeffekte deiner Wahl aus den Menüs `||brick:Brick||` oder `||music:Music||` ein.
* Erstelle ein Video von deinem Projekt, in dem du vor allem dein finales Fahrgestell vorstellst und vorführst, wie es funktioniert. Erkläre einige der wichtigsten Merkmale deines Software-Programms.
* Ergänze deine Kommentare durch ein Bild von deinem Programm.
* Füge ein Foto von deinem Team ein!

Du hast es geschafft! Bereit für die nächste Herausforderung?