# Objekterkennung

Entwickle Möglichkeiten, um Unfälle zu verhindern, bei denen Fahrzeuge mit Objekten auf der Straße zusammenprallen.

**Duration:** 45–90 min. · **Level:** Intermediate · **Grades:** 6–8 (ages 11–14)

![Deer in the road](/static/lessons/coding-activities/object-detection/road-deer.jpg)

## Connect _(5 min.)_

**Think about:**

- In welchen Verkehrssituationen kann es passieren, dass ein Auto mit einem Hindernis zusammenstößt?
- Worauf muss man achten, um einen Zusammenstoß mit einem Hindernis zu verhindern?
- Wodurch entstehen Staus auf viel befahrenen Straßen?

## Construct _(15–30 min.)_

### Bauen

Entwickle ein @boardname@ Fahrzeug, das einen Zusammenprall mit Objekten auf der Straße verhindern kann. Baue zunächst dieses Modell:

[![EV3 Ultrasonic Sensor Driving Base](/static/lessons/common/ev3-ultrasonic-sensor-driving-base.jpg)](https://le-www-live-s.legocdn.com/sc/media/lessons/mindstorms-ev3/building-instructions/ev3-ultrasonic-sensor-driving-base-61ffdfa461aee2470b8ddbeab16e2070.pdf)

Baue ein Hindernis, das das Fahrgestell erkennen soll. Du kannst das **Quader-Modell** aus LEGO Steinen bauen oder ein anderes Hindernis deiner Wahl auswählen.

[![Cuboid block](/static/lessons/coding-activities/object-detection/ev3-cuboid.jpg)](https://le-www-live-s.legocdn.com/sc/media/lessons/mindstorms-ev3/building-instructions/ev3-cuboid-dc93b2e60bed2981e76b3bac9ea04558.pdf)

### ~hint

Falls die Anleitung nicht angezeigt wird, wenn du auf die oben gezeigten Abbildungen klickst, klicke stattdessen mit der rechten Maustaste auf eine Abbildung und wähle „Link speichern als“ aus, um die Anleitung als PDF-Datei herunterzuladen.

### ~

### Prüfen

Bevor du mit dem Programmieren beginnst, überprüfe Folgendes:

- Are all the wires correctly connected from the motors to ports `B` and `C`?
- Sind die Räder richtig montiert?
- Können sich die Räder ungehindert drehen?
- Are the wires connected from the Ultrasonic Sensor to port `4`?

### Programmieren

- Program your robot to detect any obstacles that might appear while the robot is moving forward (or backward).
- Lass das Fahrgestell anhalten, sobald es ein Objekt erkennt, das weniger als 20 cm entfernt ist.

**Before you program, think about:**

- How will you program the robot to detect obstacles?
- How will you program the robot to stop at obstacles?
- Welche Programmierblöcke wirst du verwenden?

### ~hint

Überlege, wie du diese Blöcke in deiner Lösung verwenden kannst:

```block
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {

})
motors.largeBC.steer(0, 50)
pauseUntil(() => true)
let near = sensors.ultrasonic4.distance() < 20
motors.stopAll()
```

### ~

### Beispiellösung

1. Das Programm starten, wenn die EV3 `Enter`-Taste gedrückt wird.
2. Motoren `B` und `C` mit Drehzahl `50` einschalten.
3. Warten, bis der Ultraschallsensor ein Hindernis erkennt, das sich weniger als `20` cm entfernt befindet.
4. Stop all motors.

```blocks
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    motors.largeBC.steer(0, 50)
    pauseUntil(() => sensors.ultrasonic4.distance() < 20)
    motors.stopAll()
})
```

### Herunterladen und ausprobieren

Klicke auf „**Download**“ und befolge die Anweisungen, um deinen Code auf den EV3 Stein herunterzuladen. Press the `center` button on the EV3 Brick to run the program.

## Contemplate _(35 min.)_

On the road, when a driver sees an object, they slow their car down before coming to a full stop.

Programmiere dein EV3 Fahrgestell so, dass es sich ebenso verhält.

Wenn der Ultraschallsensor:

- Ein Objekt erkennt, das weniger als `10` cm entfernt ist, das Fahrgestell anhalten.
- Ein Objekt erkennt, das zwischen `10` und `20` cm entfernt ist, die Geschwindigkeit verringern.
- Wenn kein Objekt erkannt wird, mit voller Geschwindigkeit weiterfahren.

### ~hint

Überlege, wie du diesen Block in deiner Lösung verwenden kannst:

```block
if (true) {
}
```

### ~

### Sample Solution - Detect Objects and React

1. Loop forever.
2. If the Ultrasonic Sensor detects an object less than `10` cm away, stop all motors.
3. Otherwise, if it detects an object less than `20` cm away, slow down to speed `10`.
4. Otherwise, turn motors `B` and `C` on at speed `50`.

```blocks
loops.forever(function () {
    if (sensors.ultrasonic4.distance() < 10) {
        motors.stopAll()
    } else if (sensors.ultrasonic4.distance() < 20) {
        motors.largeBC.steer(0, 10)
    } else {
        motors.largeBC.steer(0, 50)
    }
})
```

### Herunterladen und ausprobieren

Klicke auf „**Download**“ und befolge die Anweisungen, um deinen Code auf den EV3 Stein herunterzuladen. Press the `center` button on the EV3 Brick to run the program.

### Differentiation

- Get together with other building teams and make a traffic jam by placing all of your robots in a line with varying amounts of space between them.
- Have everyone start their robots at the same time and see what happens.
- Entwickelt eure Programme weiter, bis alle Fahrgestelle mit der gleichen Geschwindigkeit weiterfahren, ohne dass sich der Abstand zwischen ihnen verändert.

### Teilen

**Think about:**

- Erkläre, was du dir unter „effizientem Programmieren“ vorstellst.
- Explore the different solutions other programmers came up with.

## Continue _(45 min.)_

- Click on the **JavaScript** tab and experiment with changing the values in the code.
- Add a custom image or sounds from the `||brick:Brick||` or `||music:Music||` menus.
- Erstelle ein Video von deinem Projekt, in dem du vor allem dein finales Fahrgestell vorstellst und vorführst, wie es funktioniert. Erkläre einige der wichtigsten Merkmale deines Software-Programms.
- Ergänze deine Kommentare durch ein Bild von deinem Programm.
- Füge ein Foto von deinem Team ein!

## Source

Adapted from the LEGO® Education MINDSTORMS® EV3 lesson [Object Detection](https://education.lego.com/en-us/lessons/mindstorms-ev3/object-detection/).
