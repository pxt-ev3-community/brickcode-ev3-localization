# Sicherheits-Gadget

Entwickle ein Sicherheits-Gadget, das dein Hab und Gut schützt, indem es dich warnt.

**Duration:** 45–90 min. · **Level:** Advanced · **Grades:** 6–8 (ages 11–14)

![Maker – Make a Security Gadget Main Image](/static/lessons/maker/make-a-security-gadget/lego-maker-security-detect.jpg)

## Verknüpfen

Im Laufe der Zeit gab es schon viele verschiedene Ideen, wie man sein persönliches Hab und Gut vor Dieben schützen kann. Beispiele für solche Erfindungen sind einfache Alarmanlagen oder sogar Fallen!

![Make a Security Gadget 3 Stock Footage Images](/static/lessons/maker/make-a-security-gadget/three-stock.jpg)

**Look at the photos and think about:**

- Was siehst du?
- Can you see any new design opportunities?
- Welche Probleme kannst du erkennen?
- Wie könntest du dabei die LEGO® Steine, den EV3 Stein, die Motoren und die Sensoren verwenden?

### Things You’ll Need

- [@boardname@ Core Set](https://education.lego.com/en-us/products/legomindstormseducationev3coreset/5003400)

Weitere Materialien, die du für dein Sicherheits-Gadget verwenden kannst:

- String
- Arts and crafts materials such as:
> * Cardboard
> * Construction paper
> * Pipe cleaners
> * Plastic or paper cups
> * Recycled materials
> * Rubber bands
> * Wire

### Prior Knowledge

Bei dieser Ausgabe werden die Sensoreingänge verwendet. You may want to try the [Use](/getting-started/use) or [Object Detection](/lessons/coding-activities/object-detection) activity before this one. Du kannst aber auch gleich mit dieser Aufgabe beginnen und durch Ausprobieren selbst herausfinden, wie man die Farbsensoreingänge programmiert.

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

### Beispiellösung – Handy-Diebstahlsicherung

Wenn dieses Beispielprogramm mit dem kleinen Modell kombiniert wird, ertönt ein Alarm, sobald jemand das Modell anhebt. Dieses Programm aktiviert einen Alarm, wenn ein Objekt vom Berührungssensor genommen wird.

![Security Gadget Tinkering Example #1 – Phone Stand](/static/lessons/maker/make-a-security-gadget/lego-maker-security-gadget.jpg)

#### Programmieren

1. Platziere den Sensorblock `||sensors:pause until touch||` im Schleifenblock `||loops:forever||`.
2. Change the event to `released` so the alarm triggers when the object is lifted off Touch Sensor `1`.
3. Platziere den Musikblock `||music:play sound effect||` unter dem Sensorblock `||sensors:pause until||`.
4. Wähle den Soundeffekt `mechanical horn1` aus.

```blocks
forever(function () {
    sensors.touch1.pauseUntil(ButtonEvent.Released)
    music.playSoundEffect(sounds.mechanicalHorn1)
})
```

Klicke auf „**Download**“ und befolge die Anweisungen, um deinen Code auf den EV3 Stein herunterzuladen. Press the `center` button on the EV3 Brick to run the program.

### Beispiellösung – Objekterkennung

Wenn dieses Beispielprogramm mit dem kleinen Modell kombiniert wird, ertönt ein Alarm, sobald jemand (oder etwas) am Modell vorbeiläuft. Dieses Programm aktiviert einen Alarm, wenn sich ein Objekt vor dem Ultraschallsensor bewegt.

![Security Gadget Tinkering Example #2 – Mouse detector](/static/lessons/maker/make-a-security-gadget/lego-maker-security-detect.jpg)

#### Programmieren

1. Platziere den Sensorblock `||sensors:pause until ultrasonic||` im Schleifenblock `||loops:forever||`.
2. Platziere den Musikblock `||music:play sound effect||` unter dem Sensorblock `||sensors:pause until||`.
3. Wähle den Soundeffekt `mechanische horn1` aus.

```blocks
forever(function () {
    sensors.ultrasonic4.pauseUntil(UltrasonicSensorEvent.ObjectDetected)
    music.playSoundEffect(sounds.mechanicalHorn1)
})
```

Klicke auf „**Download**“ und befolge die Anweisungen, um deinen Code auf den EV3 Stein herunterzuladen. Press the `center` button on the EV3 Brick to run the program.

## Source

Adapted from the LEGO® Education MINDSTORMS® EV3 Maker lesson [Make a Security Gadget](https://education.lego.com/en-us/lessons/maker-middleschool/make-a-security-gadget/).
