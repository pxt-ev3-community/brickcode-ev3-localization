# Klangmaschine

Baue eine Klangmaschine, die einen Rhythmus, eine Melodie oder einfach nur ein Geräusch abspielen kann.

**Duration:** 45–90 min. · **Level:** Beginner · **Grades:** 6–8 (ages 11–14)

![Maker – Make a Sound Machine Main Image](/static/lessons/maker/make-a-sound-machine/lego-maker-sound-machine-1.jpg)

## Verknüpfen

Musik besteht aus einer Kombination aus Klängen, Noten und Rhythmen. Ein Rhythmus ist eine regelmäßige Bewegung oder ein sich wiederholendes Muster von Bewegungen, das in verschiedensten Anwendungen genutzt wird. Bei mechanischen Maschinen trägt ein Rhythmus dazu bei, dass die Maschine reibungslos funktioniert. In der Musik spielt der Rhythmus beim Bestimmen des zeitlichen Verlaufs von Tönen und Pausen eine Rolle.

![Sound Machine 3 Stock Footage Images](/static/lessons/maker/make-a-sound-machine/three-stock.jpg)

**Look at the photos and think about:**

- Was siehst du?
- Can you see any new design opportunities?
- Welche Probleme kannst du erkennen?
- Wie könntest du dabei die LEGO® Steine, den EV3 Stein, die Motoren und die Sensoren verwenden?

### Things You’ll Need

- [@boardname@ Core Set](https://education.lego.com/en-us/products/legomindstormseducationev3coreset/5003400)

Weitere Materialien, die du für deine Klangmaschine verwenden kannst:

- Kleine Musikinstrumente (z. B. Glöckchen oder kleine Trommeln)
- Arts and crafts materials such as:
> * Cardboard
> * Construction paper
> * Pipe cleaners
> * Plastic or paper cups
> * Recycled materials
> * Rubber bands
> * Wire

### Prior Knowledge

Bei dieser Aufgabe kommen Motorumdrehungen und Sensoreingänge zum Einsatz. You may want to try the [Use](/getting-started/use) or [Object Detection](/lessons/coding-activities/object-detection) activity before this one. Du kannst aber auch gleich mit dieser Aufgabe beginnen und durch Ausprobieren selbst herausfinden, wie man die Motoren und Farbsensoreingänge programmiert.

## Präsentieren

Befolge bei dieser Aufgabe den _Maker-Konstruktionsprozess_:

- Das Problem bestimmen
- Ideen sammeln
- Konstruktionskriterien festlegen
- Go Make
- Review and Revise Your Solution
- Communicate Your Solution

### Das Problem bestimmen

1. Welche Probleme sind dir eingefallen?
2. Wähle ein Problem aus und erkläre es deinem Partner.

### Brainstorm

Now that you have defined a problem, start to generate ideas for solving it.

### ~hint

Einige Dinge, die du beim Sammeln von Ideen ausprobieren kannst:

- Verwende die Steine aus dem LEGO Set, um Anregungen zu finden oder deine Ideen auf Papier zu skizzieren.
- Das Ziel dabei ist, so viele Lösungswege wie möglich zusammenzutragen. Als Einstiegshilfe kannst du die Anregungen zum Experimentieren nutzen, die du unter den Beispiellösungen unten findest.
- Stelle deine Ideen deinem Partner vor und höre dir an, was er oder sie dazu sagt. Vielleicht fallen euch dadurch noch mehr Ideen ein!

### ~

### Konstruktionskriterien festlegen

- Du hast jetzt viele Ideen zusammengetragen. Nun musst du entscheiden, welche du bauen willst.
- Schreibe zwei oder drei genaue Konstruktionskriterien auf, die das Modell erfüllen muss.

### Go Make

It is time to start making!

- Verwende die Elemente aus dem @boardname@ Set und weitere Bastelmaterialien, um deine Lösung zu bauen.
- Teste und analysiere die Konstruktion immer wieder und zeichne alle Verbesserungen auf, die du vornimmst.

### Review and Revise Your Solution

- Konntet du das Problem lösen, das du am Anfang bestimmt hast?
- Schau dir die Konstruktionskriterien noch einmal an. Wie gut funktioniert deine Lösung?
- Wie kannst du deine Konstruktion verbessern?

### Communicate Your Solution

Now that you have finished you can:

- Fertige eine Skizze, ein Foto oder ein Video von deinem Modell an.
- Markiere die drei wichtigsten Komponenten und erkläre, wie sie funktionieren.
- Share your work with others.

## Continue

### Beispiellösung – Rhythmus-Maschine

Dieses Beispielprogramm wird in Kombination mit dem kleinen Modell einen Rhythmus auf einer beliebigen Oberfläche klopfen, wenn das Programm ausgeführt wird.

![Sound Machine Tinkering Example](/static/lessons/maker/make-a-sound-machine/lego-maker-sound-machine.jpg)

#### Programmieren

1. Platziere den Motorblock `||motors:large motor A||` im Schleifenblock `||loops:forever||`.
2. Klicke auf **(+)**.
3. Stelle die Umdrehungen auf `2` ein.
4. Platziere den Schleifenblock `||loops:pause||` unter dem Motorblock.
5. Stelle die Dauer auf `200` ms ein.
6. Platziere den Motorblock `||motors:run large motor A||` im Schleifenblock `||loops:forever||`.
7. Klicke auf **(+)**.
8. Stelle die Leistungsstufe auf `100` ein.
9. Stelle die Umdrehungen auf `1` ein.

```blocks
forever(function () {
    motors.largeA.run(50, 2, MoveUnit.Rotations)
    pause(200)
    motors.largeA.run(100, 1, MoveUnit.Rotations)
})
```

Klicke auf „**Download**“ und befolge die Anweisungen, um deinen Code auf den EV3 Stein herunterzuladen. Press the `center` button on the EV3 Brick to run the program.

### Beispiellösung – Farbsensor

Du kannst auch mit den verschiedenen Sensoren experimentieren.

![Sound Machine Color Sensor](/static/lessons/maker/make-a-sound-machine/lego-maker-sound-machine-color-sensor.jpg)

#### Programmieren

1. Platziere den Logikblock `||logic:if else||` im Schleifenblock `||loops:forever||`.
2. Add a comparison checking if `||sensors:color sensor 3 color||` equals `blue`.
3. Drag a `||music:play tone||` block inside the `||logic:if||` branch and set the tone to `Middle G` (`392` Hz) for `1` beat.
4. Press **(+)** on `||logic:if else||` to add an `||logic:else if||` branch checking if `||sensors:color sensor 3 color||` equals `red`.
5. Inside it, play `High C` (`523` Hz) for `1/2` beat.
6. Press **(+)** again to add another `||logic:else if||` branch checking if `||sensors:color sensor 3 color||` equals `green`.
7. Inside it, play `High D` (`587` Hz) for `1/2` beat.

```blocks
forever(function () {
    if (sensors.color3.color() == ColorSensorColor.Blue) {
        music.playTone(392, music.beat(BeatFraction.Whole))
    } else if (sensors.color3.color() == ColorSensorColor.Red) {
        music.playTone(523, music.beat(BeatFraction.Half))
    } else if (sensors.color3.color() == ColorSensorColor.Green) {
        music.playTone(587, music.beat(BeatFraction.Half))
    }
})
```

Klicke auf „**Download**“ und befolge die Anweisungen, um deinen Code auf den EV3 Stein herunterzuladen. Press the `center` button on the EV3 Brick to run the program.

## Source

Adapted from the LEGO® Education MINDSTORMS® EV3 Maker lesson [Make a Sound Machine](https://education.lego.com/en-us/lessons/maker-middleschool/make-a-sound-machine/).
