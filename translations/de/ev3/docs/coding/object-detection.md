# Objekterkennung

Entwickle Möglichkeiten, um Unfälle zu verhindern, bei denen Fahrzeuge mit Objekten auf der Straße zusammenprallen.

![Hirsch auf der Straße](/static/coding/object-detection/road-deer.jpg)

## Verknüpfen

Überlege dir Folgendes:

* In welchen Verkehrssituationen kann es passieren, dass ein Auto mit einem Hindernis zusammenstößt?
* Worauf muss man achten, um einen Zusammenstoß mit einem Hindernis zu verhindern?
* Wodurch entstehen Staus auf viel befahrenen Straßen?

## Umsetzen

### Bauen

Entwickle ein @boardname@ Fahrzeug, das einen Zusammenprall mit Objekten auf der Straße verhindern kann. Baue zunächst dieses Modell:

[![[EV3 Fahrgestell](/static/coding/object-detection/ev3-robot-driving-base.jpg)](https://le-www-live-s.legocdn.com/sc/media/lessons/mindstorms-ev3/building-instructions/ev3-ultrasonic-sensor-driving-base-61ffdfa461aee2470b8ddbeab16e2070.pdf)

Baue ein Hindernis, das das Fahrgestell erkennen soll. Du kannst das **Quader-Modell** aus LEGO Steinen bauen oder ein anderes Hindernis deiner Wahl auswählen.

[![Quader-Modell](/static/coding/object-detection/ev3-cuboid.jpg)](https://le-www-live-s.legocdn.com/sc/media/lessons/mindstorms-ev3/building-instructions/ev3-cuboid-dc93b2e60bed2981e76b3bac9ea04558.pdf)

### ~hint

Falls die Anleitung nicht angezeigt wird, wenn du auf die oben gezeigten Abbildungen klickst, klicke stattdessen mit der rechten Maustaste auf eine Abbildung und wähle „Link speichern als“ aus, um die Anleitung als PDF-Datei herunterzuladen.

### ~

### Prüfen

Bevor du mit dem Programmieren beginnst, überprüfe Folgendes:

* Sind alle Kabel zwischen den Motoren und den Anschlüssen B und C richtig angeschlossen?
* Sind die Räder richtig montiert?
* Können sich die Räder ungehindert drehen?
* Sind die Kabel zwischen Ultraschallsensor und Anschluss 4 richtig angeschlossen?

### Programmieren

* Programmiere dein Fahrgestell so, dass es alle Hindernisse erkennt, die sich möglicherweise auf der Straße befinden, während das Fahrgestell vorwärts (oder rückwärts) fährt.
* Lass das Fahrgestell anhalten, sobald es ein Objekt erkennt, das weniger als 20 cm entfernt ist.

Bevor du mit dem Programmieren beginnst, überlege dir Folgendes:

* Wie lässt sich das Fahrgestell so programmieren, dass es Hindernisse erkennt?
* Wie lässt sich das Fahrgestell so programmieren, dass es vor den Hindernissen anhält?
* Welche Programmierblöcke wirst du verwenden?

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
4. Alle Motoren abschalten.

```blocks
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {

})
motors.largeBC.steer(0, 50)
pauseUntil(() => true)
let near = sensors.ultrasonic4.distance() < 20
motors.stopAll()
```

### Herunterladen und ausprobieren

Klicke auf „**Download**“ und befolge die Anweisungen, um deinen Code auf den EV3 Stein herunterzuladen. Drücke die `Mittlere` Taste auf dem EV3 Stein, um das Programm auszuführen.

## Begreifen

Wenn ein Fahrer auf der Straße ein Objekt erkennt, verringert er die Geschwindigkeit immer weiter, bis das Auto schließlich anhält.

Programmiere dein EV3 Fahrgestell so, dass es sich ebenso verhält.

Wenn der Ultraschallsensor:

* Ein Objekt erkennt, das weniger als `10` cm entfernt ist, das Fahrgestell anhalten.
* Ein Objekt erkennt, das zwischen `10` und `20` cm entfernt ist, die Geschwindigkeit verringern.
* Wenn kein Objekt erkannt wird, mit voller Geschwindigkeit weiterfahren.

### ~hint

Überlege, wie du diesen Block in deiner Lösung verwenden kannst:

```block
if (true) {
}
```

### ~

### Beispiellösung

```blocks
loops.forever(function () {
    motors.largeBC.steer(0, 50)
    if (sensors.ultrasonic4.distance() < 10) {
        motors.stopAll()
    } else if (sensors.ultrasonic4.distance() < 20) {
        motors.largeBC.steer(0, 10)
    }
})
```

### Herunterladen und ausprobieren

Klicke auf „**Download**“ und befolge die Anweisungen, um deinen Code auf den EV3 Stein herunterzuladen. Drücke die `Mittlere` Taste auf dem EV3 Stein, um das Programm auszuführen.

## Erweitern

* Arbeitet mit anderen Teams zusammen und stellt gemeinsam einen Stau nach. Stellt dazu alle eure Fahrgestelle in einer Reihe auf und lasst dazwischen jeweils unterschiedlich große Lücken.
* Startet jetzt gleichzeitig alle eure Fahrzeuge und beobachtet, was geschieht.
* Entwickelt eure Programme weiter, bis alle Fahrgestelle mit der gleichen Geschwindigkeit weiterfahren, ohne dass sich der Abstand zwischen ihnen verändert.
* Klicke oben auf die Schaltfläche „JavaScript“ und experimentiere mit dem Code, indem du einige Werte darin veränderst.
* Füge Bilder oder Soundeffekte deiner Wahl aus dem Stein- oder Musik-Menü ein.

### Teilen

* Erkläre, was du dir unter „effizientem Programmieren“ vorstellst.
* Frage auch die anderen, was sie sich darunter vorstellen.
* Erstelle ein Video von deinem Projekt, in dem du vor allem dein finales Fahrgestell vorstellst und vorführst, wie es funktioniert. Erkläre einige der wichtigsten Merkmale deines Software-Programms.
* Ergänze deine Kommentare durch ein Bild von deinem Programm.
* Füge ein Foto von deinem Team ein!

Du hast es geschafft! Bereit für die nächste Herausforderung?