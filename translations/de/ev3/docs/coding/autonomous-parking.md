# Autonomes Einparken

Konstruiere Autos, die ohne Eingreifen des Fahrers sicher einparken können.

![Abbildung: autonomes Parken](/static/coding/autonomous-parking/auto-parking-connect.jpg)

## Verknüpfen

**Überlege dir Folgendes:**

* Wie funktionieren autonome Fahrzeuge?
* Was kann autonome Fahrzeuge sicher machen?
* Welche Arten von Bewegungen müssen autonome Fahrzeuge ausführen?

## Umsetzen

### Bauen

Baue ein @boardname@ Fahrzeug, das ohne Eingreifen des Fahrers einparken kann. Baue zunächst dieses Modell:

[![EV3 Fahrgestell](/static/coding/autonomous-parking/ev3-robot-driving-base.jpg)](https://le-www-live-s.legocdn.com/sc/media/lessons/mindstorms-ev3/building-instructions/ev3-rem-driving-base-79bebfc16bd491186ea9c9069842155e.pdf)

### ~hint

Falls die Anleitung nicht angezeigt wird, wenn du auf die oben gezeigte Abbildung klickst, klicke stattdessen mit der rechten Maustaste auf die Abbildung und wähle „Link speichern als“ aus, um die Anleitung als PDF-Datei herunterzuladen.

### ~

### Prüfen

Bevor du mit dem Programmieren beginnst, überprüfe Folgendes:

* Sind alle Kabel zwischen den Motoren und den Anschlüssen B und C richtig angeschlossen?
* Sind die Räder richtig montiert?
* Können sich die Räder ungehindert drehen?

### Programmieren

Schreibe ein Programm, mit dem sich das Fahrzeug dreimal auf unterschiedliche Weise dreht.

**Überlege dir Folgendes:**

* Was musst du tun, damit sich das Fahrzeug auf unterschiedliche Weise dreht?
* Wie kann das Fahrzeug eine Dreipunktwende ausführen?

### ~hint

Überlege, wie du diese Blöcke in deiner Lösung verwenden kannst:

```block
motors.largeBC.tank(50, 50)
pause(500)
```

### ~

### Beispiellösung – Dreipunktwende

1. Wenn die Steintaste gedrückt wird, nach rechts fahren und nach 1,5 Sekunden anhalten.
2. Dann nach links fahren und nach 1 Sekunde anhalten.
3. Anschließend 3 Sekunden lang geradeaus fahren.

```blocks
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    motors.largeBC.tank(75, 30)
    loops.pause(1500)
    motors.largeBC.tank(-30, -75)
    loops.pause(1000)
    motors.largeBC.tank(50, 50)
    loops.pause(3000)
})
```

### Herunterladen und ausprobieren

Klicke auf „Download“ und befolge die Anweisungen, um deinen Code auf den EV3 Stein herunterzuladen. Drücke die Mittlere Taste auf dem EV3 Stein, um das Programm auszuführen.

## Begreifen

Suche dir eine der folgenden Situationen aus, in denen das autonome Parken zum Einsatz kommt. Erstelle dann ein Programm dafür:

* Parallel einparken
* Vorwärts gerade einparken
* Vorwärts schräg einparken

### ~hint

Zeichne einen Pseudocode für dein Programm auf, bevor du die Programmierblöcke auswählst.

### ~

### Beispiellösung – Parallel einparken

1. Wenn die Steintaste gedrückt wird, 3 Motorumdrehungen lang geradeaus fahren.
2. 1 Sekunde lang warten.
3. 1,5 Umdrehungen ausführen und dabei die Motordrehrichtung wechseln.
4. 1,5 Umdrehungen in die andere Richtung ausführen und dabei erneut die Motordrehrichtung wechseln.
5. 0,5 Umdrehungen lang rückwärts fahren.
6. 0,5 Umdrehungen lang vorwärts fahren.

```blocks
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    motors.largeBC.steer(0, 50, 3, MoveUnit.Rotations)
    pause(1000)
motors.largeBC.steer(-50, -50, 1.5, MoveUnit.Rotations)
    motors.largeBC.steer(50, -50, 1.5, MoveUnit.Rotations)
    motors.largeBC.steer(0, -50, 0.5, MoveUnit.Rotations)
    motors.largeBC.steer(0, 50, 0.5, MoveUnit.Rotations)
})
```

### Herunterladen und ausprobieren

Klicke auf „Download“ und befolge die Anweisungen, um deinen Code auf den EV3 Stein herunterzuladen. Drücke die Mittlere Taste auf dem EV3 Stein, um das Programm auszuführen.

### Differenzierung

Erstelle ein Programm, das die Anzeige von geeigneten Warnleuchten beim Einparken simuliert.

### ~hint

Überlege, wie du diesen Block in deiner Lösung verwenden kannst:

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
8. 0,5 Umdrehungen lang vorwärts fahren.

```blocks
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    motors.largeBC.steer(0, 50, 3, MoveUnit.Rotations)
    pause(1000)
    brick.setStatusLight(StatusLight.OrangeFlash)
    motors.largeBC.steer(-50, -50, 1.5, MoveUnit.Rotations)
    motors.largeBC.steer(50, -50, 1.5, MoveUnit.Rotations)
    motors.largeBC.steer(0, -50, 0.5, MoveUnit.Rotations)
    brick.setStatusLight(StatusLight.Off)
    motors.largeBC.steer(0, 50, 0.5, MoveUnit.Rotations)
})
```

### Herunterladen und ausprobieren

Klicke auf „Download“ und befolge die Anweisungen, um deinen Code auf den EV3 Stein herunterzuladen. Drücke die Mittlere Taste auf dem EV3 Stein, um das Programm auszuführen.

### Teilen

**Überlege dir Folgendes:**

* Welche Schwierigkeiten hattest du?
* Gab es irgendwelche Überraschungen?
* Wie kannst du dein Programm verbessern?
* Kannst du das Programm einfacher machen? Hast du zu viele Blöcke verwendet?
* Gibt es eine effizientere Möglichkeit, das Programm zu schreiben?
* Wie könnte man dein Programm im realen Leben nutzen?

## Erweitern

* Klicke oben auf die Schaltfläche „JavaScript“ und experimentiere mit dem Code, indem du einige Werte darin veränderst.
* Füge Bilder oder Soundeffekte deiner Wahl aus dem Stein- oder Musik-Menü ein.
* Erstelle ein Video von deinem Projekt, in dem du vor allem dein finales Fahrgestell vorstellst und vorführst, wie es funktioniert. Erkläre einige der wichtigsten Merkmale deines Software-Programms.
* Ergänze deine Kommentare durch ein Bild von deinem Programm.
* Füge ein Foto von deinem Team ein!

Du hast es geschafft! Bereit für die nächste Herausforderung?