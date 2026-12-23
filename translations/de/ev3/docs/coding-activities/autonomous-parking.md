# Autonomes Einparken

Konstruiere Autos, die ohne Eingreifen des Fahrers sicher einparken können.

**Duration:** 45–90 min. · **Level:** Beginner · **Grades:** 6–8 (ages 11–14)

[![Autonomous parking — click to watch Connect video](/static/lessons/coding-activities/autonomous-parking/auto-parking-connect.jpg)](https://legoeducation.23video.com/v.ihtml/player.html?token=2a6bac3258214b3af3ba77d2c1dfe44b\&source=embed\&photo%5fid=19280101)

## Connect _(5 min.)_

Click the image above (or open the [Connect video](https://legoeducation.23video.com/v.ihtml/player.html?token=2a6bac3258214b3af3ba77d2c1dfe44b&source=embed&photo%5fid=19280101)) to watch the intro video.

**Überlege dir Folgendes:**

- Wie funktionieren autonome Fahrzeuge?
- Was kann autonome Fahrzeuge sicher machen?
- Welche Arten von Bewegungen müssen autonome Fahrzeuge ausführen?

## Construct _(15–30 min.)_

### Bauen

Baue ein @boardname@ Fahrzeug, das ohne Eingreifen des Fahrers einparken kann. Baue zunächst dieses Modell:

[![EV3 Robot Driving Base](/static/lessons/coding-activities/autonomous-parking/ev3-robot-driving-base.jpg)](https://le-www-live-s.legocdn.com/sc/media/lessons/mindstorms-ev3/building-instructions/ev3-rem-driving-base-79bebfc16bd491186ea9c9069842155e.pdf)

### ~hint

Falls die Anleitung nicht angezeigt wird, wenn du auf die oben gezeigte Abbildung klickst, klicke stattdessen mit der rechten Maustaste auf die Abbildung und wähle „Link speichern als“ aus, um die Anleitung als PDF-Datei herunterzuladen.

### ~

### Prüfen

Bevor du mit dem Programmieren beginnst, überprüfe Folgendes:

- Are all the wires correctly connected from the motors to ports `B` and `C`?
- Sind die Räder richtig montiert?
- Können sich die Räder ungehindert drehen?

### Programmieren

Schreibe ein Programm, mit dem sich das Fahrzeug dreimal auf unterschiedliche Weise dreht.

**Überlege dir Folgendes:**

- How will you make the robot turn in different ways?
- Wie kann das Fahrzeug eine Dreipunktwende ausführen?

### ~hint

Überlege, wie du diesen Block in deiner Lösung verwenden kannst:

```block
motors.largeBC.tank(50, 50, 1, MoveUnit.Seconds)
```

### ~

### Beispiellösung – Dreipunktwende

1. When the brick button is pressed, turn the driving base right for 1.5 seconds.
2. Turn the driving base left for 1 second.
3. Anschließend 3 Sekunden lang geradeaus fahren.

```blocks
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    motors.largeBC.tank(75, 30, 1.5, MoveUnit.Seconds)
    motors.largeBC.tank(-30, -75, 1, MoveUnit.Seconds)
    motors.largeBC.tank(50, 50, 3, MoveUnit.Seconds)
})
```

### Herunterladen und ausprobieren

Click **Download** and follow the instructions to get your code onto your EV3 Brick. Press the `center` button on the EV3 Brick to run the program.

## Contemplate _(35 min.)_

Choose one of the following autonomous driving scenarios and create a program for it:

- Parallel einparken
- Vorwärts gerade einparken
- Vorwärts schräg einparken

### ~hint

Zeichne einen Pseudocode für dein Programm auf, bevor du die Programmierblöcke auswählst.

### ~

### Beispiellösung – Parallel einparken

1. Wenn die Steintaste gedrückt wird, 3 Motorumdrehungen lang geradeaus fahren.
2. 1 Sekunde lang warten.
3. 1,5 Umdrehungen ausführen und dabei die Motordrehrichtung wechseln.
4. 1,5 Umdrehungen in die andere Richtung ausführen und dabei erneut die Motordrehrichtung wechseln.
5. 0,5 Umdrehungen lang rückwärts fahren.
6. Drive forward in a straight line for 1 rotation.

```blocks
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    motors.largeBC.steer(0, 50, 3, MoveUnit.Rotations)
    pause(1000)
    motors.largeBC.steer(-50, -50, 1.5, MoveUnit.Rotations)
    motors.largeBC.steer(50, -50, 1.5, MoveUnit.Rotations)
    motors.largeBC.steer(0, -50, 0.5, MoveUnit.Rotations)
    motors.largeBC.steer(0, 50, 1, MoveUnit.Rotations)
})
```

### Herunterladen und ausprobieren

Click **Download** and follow the instructions to get your code onto your EV3 Brick. Press the `center` button on the EV3 Brick to run the program.

### Differenzierung

Erstelle ein Programm, das die Anzeige von geeigneten Warnleuchten beim Einparken simuliert.

### ~hint

Consider using this block in your solution:

```block
brick.setStatusLight(StatusLight.OrangeFlash)
```

### ~

### Beispiellösung – Simulation von Rückwärtsgang und Rückfahrlicht

1. Wenn die Steintaste gedrückt wird, 3 Motorumdrehungen lang geradeaus fahren.
2. 1 Sekunde lang warten.
3. Die Stein-Statusleuchte auf „orange flash“ stellen.
4. 1,5 Umdrehungen ausführen und dabei die Motordrehrichtung wechseln.
5. 1,5 Umdrehungen in die andere Richtung ausführen und dabei erneut die Motordrehrichtung wechseln.
6. 0,5 Umdrehungen lang rückwärts fahren.
7. Die Stein-Statusleuchte auf „off“ stellen.
8. Drive forward in a straight line for 1 rotation.

```blocks
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    motors.largeBC.steer(0, 50, 3, MoveUnit.Rotations)
    pause(1000)
    brick.setStatusLight(StatusLight.OrangeFlash)
    motors.largeBC.steer(-50, -50, 1.5, MoveUnit.Rotations)
    motors.largeBC.steer(50, -50, 1.5, MoveUnit.Rotations)
    motors.largeBC.steer(0, -50, 0.5, MoveUnit.Rotations)
    brick.setStatusLight(StatusLight.Off)
    motors.largeBC.steer(0, 50, 1, MoveUnit.Rotations)
})
```

### Herunterladen und ausprobieren

Click **Download** and follow the instructions to get your code onto your EV3 Brick. Press the `center` button on the EV3 Brick to run the program.

### Teilen

**Überlege dir Folgendes:**

- Welche Schwierigkeiten hattest du?
- Gab es irgendwelche Überraschungen?
- Wie kannst du dein Programm verbessern?
- Kannst du das Programm einfacher machen? Hast du zu viele Blöcke verwendet?
- Gibt es eine effizientere Möglichkeit, das Programm zu schreiben?
- Wie könnte man dein Programm im realen Leben nutzen?

## Continue _(45 min.)_

- Click on the **JavaScript** tab and experiment with changing the values in the code.
- Add a custom image or sounds from the `||brick:Brick||` or `||music:Music||` menus.
- Erstelle ein Video von deinem Projekt, in dem du vor allem dein finales Fahrgestell vorstellst und vorführst, wie es funktioniert. Erkläre einige der wichtigsten Merkmale deines Software-Programms.
- Ergänze deine Kommentare durch ein Bild von deinem Programm.
- Füge ein Foto von deinem Team ein!

## Source

Adapted from the LEGO® Education MINDSTORMS® EV3 lesson [Autonomous Parking](https://education.lego.com/en-us/lessons/mindstorms-ev3/autonomous-parking/).
