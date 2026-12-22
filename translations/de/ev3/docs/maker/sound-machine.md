# Klangmaschine

Baue eine Klangmaschine, die einen Rhythmus, eine Melodie oder einfach nur ein Geräusch abspielen kann.

![Abbildung: Maker – Klangmaschine](/static/lessons/make-a-sound-machine/lego-maker-sound-machine-1.jpg)

## Verknüpfen

Musik besteht aus einer Kombination aus Klängen, Noten und Rhythmen. Ein Rhythmus ist eine regelmäßige Bewegung oder ein sich wiederholendes Muster von Bewegungen, das in verschiedensten Anwendungen genutzt wird. Bei mechanischen Maschinen trägt ein Rhythmus dazu bei, dass die Maschine reibungslos funktioniert. In der Musik spielt der Rhythmus beim Bestimmen des zeitlichen Verlaufs von Tönen und Pausen eine Rolle.

![3 Stock-Footage-Bilder: Klangmaschine](/static/lessons/make-a-sound-machine/three-stock.jpg)

Sieh dir die Abbildungen an und überlege dir Folgendes:

* Was siehst du?
* Welche neuen Konstruktionen könnte man dafür entwickeln?
* Welche Probleme kannst du erkennen?
* Wie könntest du dabei die LEGO® Steine, den EV3 Stein, die Motoren und die Sensoren verwenden?

### Das brauchst du für dieses Projekt

* [@boardname@ Set](https://education.lego.com/enus/products/legomindstormseducationev3coreset/5003400)

Weitere Materialien, die du für deine Klangmaschine verwenden kannst:

* Kleine Musikinstrumente (z. B. Glöckchen oder kleine Trommeln)
* Bastelmaterial, wie zum Beispiel: >* Karton >* Bastelpapier >* Biegeplüsch >* Plastik- oder Pappbecher >* Recycelte Materialien >* Gummibänder >* Draht

### Voraussetzungen

Bei dieser Aufgabe kommen Motorumdrehungen und Sensoreingänge zum Einsatz. Es kann daher hilfreich sein, wenn du zuerst die Projekte „[Los geht’s!](/getting-started/use)“ oder „[Objekterkennung]](/coding/object-detection)“ bearbeitest, bevor du mit diesem beginnst. Du kannst aber auch gleich mit dieser Aufgabe beginnen und durch Ausprobieren selbst herausfinden, wie man die Motoren und Farbsensoreingänge programmiert.

## Begreifen

Befolge bei dieser Aufgabe den *Maker-Konstruktionsprozess*:

* Das Problem bestimmen
* Ideen sammeln
* Konstruktionskriterien festlegen
* Bauen und umsetzen
* Beurteilen und überarbeiten
* Präsentieren

### Das Problem bestimmen

1. Welche Probleme sind dir eingefallen? 
2. Wähle ein Problem aus und erkläre es deinem Partner.

### Ideen sammeln

Du hast das Problem bereits beschrieben. Sammle jetzt Ideen, wie man dieses Problem lösen könnte.

### ~hint

Einige Dinge, die du beim Sammeln von Ideen ausprobieren kannst:

* Verwende die Steine aus dem LEGO Set, um Anregungen zu finden oder deine Ideen auf Papier zu skizzieren.
* Das Ziel dabei ist, so viele Lösungswege wie möglich zusammenzutragen. Als Einstiegshilfe kannst du die Anregungen zum Experimentieren nutzen, die du unter den Beispiellösungen unten findest.
* Stelle deine Ideen deinem Partner vor und höre dir an, was er oder sie dazu sagt. Vielleicht fallen euch dadurch noch mehr Ideen ein!

### ~

### Konstruktionskriterien festlegen

* Du hast jetzt viele Ideen zusammengetragen. Nun musst du entscheiden, welche du bauen willst. 
* Schreibe zwei oder drei genaue Konstruktionskriterien auf, die das Modell erfüllen muss.

### Bauen und umsetzen

Jetzt ist es Zeit, die Modelle zu bauen.

* Verwende die Elemente aus dem @boardname@ Set und weitere Bastelmaterialien, um deine Lösung zu bauen. 
* Teste und analysiere die Konstruktion immer wieder und zeichne alle Verbesserungen auf, die du vornimmst. 

### Beurteilen und überarbeiten

* Konntet du das Problem lösen, das du am Anfang bestimmt hast? 
* Schau dir die Konstruktionskriterien noch einmal an. Wie gut funktioniert deine Lösung? 
* Wie kannst du deine Konstruktion verbessern?

### Präsentieren

Wenn du deine Lösung fertiggestellt hast, kannst du Folgendes tun:

* Fertige eine Skizze, ein Foto oder ein Video von deinem Modell an.
* Markiere die drei wichtigsten Komponenten und erkläre, wie sie funktionieren.
* Stelle deine Lösung anderen vor.

## Erweitern

### Beispiellösung – Rhythmus-Maschine

Dieses Beispielprogramm wird in Kombination mit dem kleinen Modell einen Rhythmus auf einer beliebigen Oberfläche klopfen, wenn das Programm ausgeführt wird.

![Beispiellösung – Klangmaschine](/static/lessons/make-a-sound-machine/lego-maker-sound-machine.jpg)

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

Klicke auf „**Download**“ und befolge die Anweisungen, um deinen Code auf den EV3 Stein herunterzuladen. Drücke die `Mittlere` Taste auf dem EV3 Stein, um das Programm auszuführen.

### Beispiellösung – Farbsensor

Du kannst auch mit den verschiedenen Sensoren experimentieren.

![Klangmaschine – Farbsensor](/static/lessons/make-a-sound-machine/lego-maker-sound-machine-color-sensor.jpg)

#### Programmieren

1. Platziere den Logikblock `||logic:if else||` im Schleifenblock `||loops:forever||`.
2. Platziere den Sensorblock `||sensors:pause color sensor||` im Logikblock `||logic:if true then||`.
3. Stelle die Farbe auf `Blue` ein.
4. Platziere den Musikblock `||music:play tone||` unter dem Sensorblock.
5. Stelle den Ton auf `Middle G`, d. h. 392 Hz ein.
6. Platziere den Sensorblock `||sensors:pause color sensor||` im Logikblock `||logic:if||`.
7. Stelle die Farbe auf `Red` ein.
8. Platziere den Musikblock `||music:play tone||` unter dem neuen Sensorblock.
9. Stelle den Ton auf `High C`, d. h. 523 Hz ein.
10. Klicke auf **(+)**.
11. Platziere den Sensorblock `||sensors:pause color sensor||` im Logikblock `||logic:else if||`.
12. Stelle die Farbe auf `Green` ein.
13. Platziere den Musikblock `||music:play tone||` unter dem neuen Sensorblock.
14. Stelle den Ton auf `High B`, d. h. 587 Hz ein.

```blocks
forever(function () {
    if (true) {
        sensors.color3.pauseUntilColorDetected(ColorSensorColor.Blue)
        music.playTone(392, music.beat(BeatFraction.Whole))
    } else if (false) {
        sensors.color3.pauseUntilColorDetected(ColorSensorColor.Red)
        music.playTone(523, music.beat(BeatFraction.Half))
    } else {
        sensors.color3.pauseUntilColorDetected(ColorSensorColor.Green)
        music.playTone(587, music.beat(BeatFraction.Half))
    }
})
```

Klicke auf „**Download**“ und befolge die Anweisungen, um deinen Code auf den EV3 Stein herunterzuladen. Drücke die `Mittlere` Taste auf dem EV3 Stein, um das Programm auszuführen.