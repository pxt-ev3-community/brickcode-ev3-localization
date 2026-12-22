# Sicherheits-Gadget

Entwickle ein Sicherheits-Gadget, das dein Hab und Gut schützt, indem es dich warnt.

![Abbildung: Maker – Sicherheits-Gadget](/static/lessons/make-a-security-gadget/lego-maker-security-detect.jpg)

## Verknüpfen

Im Laufe der Zeit gab es schon viele verschiedene Ideen, wie man sein persönliches Hab und Gut vor Dieben schützen kann. Beispiele für solche Erfindungen sind einfache Alarmanlagen oder sogar Fallen!

![3 Stock-Footage-Bilder: Sicherheits-Gadget](/static/lessons/make-a-security-gadget/three-stock.jpg)

Sieh dir die Abbildungen an und überlege dir Folgendes:

* Was siehst du?
* Welche neuen Konstruktionen könnte man dafür entwickeln?
* Welche Probleme kannst du erkennen?
* Wie könntest du dabei die LEGO® Steine, den EV3 Stein, die Motoren und die Sensoren verwenden?

### Das brauchst du für dieses Projekt

* [@boardname@ Set](https://education.lego.com/enus/products/legomindstormseducationev3coreset/5003400)

Weitere Materialien, die du für dein Sicherheits-Gadget verwenden kannst:

* Schnur
* Bastelmaterial, wie zum Beispiel: >* Karton >* Bastelpapier >* Biegeplüsch >* Plastik- oder Pappbecher >* Recycelte Materialien >* Gummibänder >* Draht

### Voraussetzungen

Bei dieser Ausgabe werden die Sensoreingänge verwendet. Es kann daher hilfreich sein, wenn du zuerst die Projekte „[Los geht’s!](/getting-started/use)“ oder „[Objekterkennung]](/coding/object-detection)“ bearbeitest, bevor du mit diesem beginnst. Du kannst aber auch gleich mit dieser Aufgabe beginnen und durch Ausprobieren selbst herausfinden, wie man die Farbsensoreingänge programmiert.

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

1. Du hast jetzt viele Ideen zusammengetragen. Nun musst du entscheiden, welche du bauen willst. 
2. Schreibe zwei oder drei genaue Konstruktionskriterien auf, die das Modell erfüllen muss.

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

### Beispiellösung – Handy-Diebstahlsicherung

Wenn dieses Beispielprogramm mit dem kleinen Modell kombiniert wird, ertönt ein Alarm, sobald jemand das Modell anhebt. Dieses Programm aktiviert einen Alarm, wenn ein Objekt vom Berührungssensor genommen wird.

![Beispiel Nr. 1 für Sicherheits-Gadget – Handy-Diebstahlsicherung](/static/lessons/make-a-security-gadget/lego-maker-security-gadget.jpg)

#### Programmieren

1. Platziere den Sensorblock `||sensors:pause until touch||` im Schleifenblock `||loops:forever||`.
2. Platziere den Musikblock `||music:play sound effect||` unter dem Sensorblock `||sensors:pause until||`.
3. Wähle den Soundeffekt `mechanische horn1` aus.

```blocks
forever(function () {
    sensors.touch1.pauseUntil(ButtonEvent.Pressed)
    music.playSoundEffect(sounds.mechanicalHorn1)
})
```

Klicke auf „**Download**“ und befolge die Anweisungen, um deinen Code auf den EV3 Stein herunterzuladen. Drücke die `Mittlere` Taste auf dem EV3 Stein, um das Programm auszuführen.

### Beispiellösung – Objekterkennung

Wenn dieses Beispielprogramm mit dem kleinen Modell kombiniert wird, ertönt ein Alarm, sobald jemand (oder etwas) am Modell vorbeiläuft. Dieses Programm aktiviert einen Alarm, wenn sich ein Objekt vor dem Ultraschallsensor bewegt.

![Beispiel Nr. 2 für Sicherheits-Gadget – Bewegungsmelder](/static/lessons/make-a-security-gadget/lego-maker-security-detect.jpg)

#### Programmieren

1. Platziere den Sensorblock `||sensors:pause until ultrasonic||` im Schleifenblock `||loops:forever||`.
2. Platziere den Musikblock `||music:play sound effect||` unter dem Sensorblock `||sensors:pause until||`.
3. Wähle den Soundeffekt `mechanical horn1` aus.

```blocks
forever(function () {
    sensors.ultrasonic4.pauseUntil(UltrasonicSensorEvent.ObjectDetected)
    music.playSoundEffect(sounds.mechanicalHorn1)
})
```

Klicke auf „**Download**“ und befolge die Anweisungen, um deinen Code auf den EV3 Stein herunterzuladen. Drücke die `Mittlere` Taste auf dem EV3 Stein, um das Programm auszuführen.