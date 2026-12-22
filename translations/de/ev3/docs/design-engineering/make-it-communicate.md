# System mit Kommunikationsfunktion

## Verknüpfen

### Konstruktionsaufgabe

Konstruiere, baue und programmiere ein Robotersystem, das einem bestimmten Weg folgt und seine Position mindestens zweimal meldet (kommuniziert), während es diese Strecke zurücklegt.

https://www.youtube.com/watch?v=6piMI1JPDQc

* Robotersysteme werden aus kleineren zusammengehörigen Teilsystemen aufgebaut. Sieh dir das in dem Video gezeigte System aus der Automobilherstellung an. Welche Teilsysteme kannst du erkennen?
* Welche Arten von Robotern folgen einem vorgegebenen Weg?
* Welche Art von Robotersystem möchtest du bauen?

### Ideen sammeln

Diskutiert im Team über verschiedene Möglichkeiten, wie man diese Konstruktionsaufgabe lösen kann.

Überlege dir Folgendes:

* Welche Art von motorisiertem Mechanismus kann verwendet werden, um die Bewegungen eines Roboters zu steuern?
* Wie kann der Roboter wahrnehmen, ob er sich auf dem richtigen Weg befindet?
* Wie kann der Roboter seine Position melden (kommunizieren)?

![EV3 + LEGO Steine](/static/lessons/make-it-communicate/ev3-plus-parts.jpg)

## Umsetzen

### Bauen

Probiere zunächst die abgebildeten LEGO Elemente aus und nutze sie dann für deinen Roboter.

Weitere Ideen zum Bauen:

[![EV3 Gestelle](/static/lessons/make-it-communicate/ev3-frames.jpg)](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/ev3%20frames-5054ee378e624fb4cb31158d2fc8e5cf.pdf)

[![Ketten](/static/lessons/make-it-communicate/ev3-tracks.jpg)](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/tracks-32d7554813af3f25cf5012d54a4bad2b.pdf)

[![Farbsensor 2](/static/lessons/make-it-communicate/ev3-color-sensor2.jpg)](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/color%20sensor_v2-e7fd54b6fa3cdfe36f414c1d2510f9cb.pdf)

### ~hint

Falls die Anleitung nicht angezeigt wird, wenn du auf die oben gezeigten Abbildungen klickst, klicke stattdessen mit der rechten Maustaste auf eine Abbildung und wähle „Link speichern als“ aus, um die Anleitung als PDF-Datei herunterzuladen.

### ~

Baue einen Weg, dem dein Roboter folgen soll. Verwende dazu Isolierband, das du auf dem Fußboden aufklebst, oder einen Buntstift und Papier. Du kannst verschiedene Objekte als Meilensteine verwenden, um einen Weg vorzugeben, der vom Berührungssensor, Farbsensor oder Ultraschallsensor erkannt wird.

### Programmieren

Bevor du mit dem Programmieren beginnst, überlege dir Folgendes:

* Wie lässt sich der Roboter so programmieren, dass er einem vorgegebenen Weg folgt?
* Wie lässt sich der Roboter so programmieren, dass er seine Position meldet?
* Welche Programmierblöcke wirst du verwenden?

### ~hint

Mache dich mit den verschiedenen Motor- und Sensor-Blöcken im Programmiermenü vertraut.

### ~

### Beispiellösung

[![Video: EV3 Kettenfahrzeug](/static/lessons/make-it-communicate/ev3-track-rover.jpg)](https://legoeducation.23video.com/v.ihtml/player.html?token=79c99735f906403a4dd7f2909935983d&source=embed&photo%5fid=19857954)

Das Kettenfahrzeug nutzt den Farbsensor, um dem Weg zu folgen. Es erkennt zwei Markierungen anhand ihrer Farbe.

Bei diesem Kettenfahrzeug wurden die folgenden Bauideen kombiniert:

* EV3 Gestelle
* Ketten
* Farbsensor 2

Es werden zwei Ketten gebaut: eine für die rechte Seite und eine seitenverkehrte Kette für die linke Seite.

[![Zusammengebautes Kettenfahrzeug](/static/lessons/make-it-communicate/ev3-track-rover2.jpg)](https://le-www-live-s.legocdn.com/sc/media/lessons/mindstorms-ev3/ev3-dep/building%20instructions/track-rover-bi-6aadb1b053df0c58a0dea108b5ce0eea.pdf)

### ~hint

Falls die Anleitung nicht angezeigt wird, wenn du auf die oben gezeigte Abbildung klickst, klicke stattdessen mit der rechten Maustaste auf die Abbildung und wähle „Link speichern als“ aus, um die Anleitung als PDF-Datei herunterzuladen.

### ~

### Beispielprogramm

Das Programm wurde für das Kettenfahrzeug geschrieben. Wenn du ein anderes Robotersystem baust, musst du das Programm dementsprechend anpassen.

Zusammenfassung des Programms:

* Wenn der Farbsensor die Farbe Schwarz erkennt, Motor B mit einer Leistung von -50 laufen lassen und Motor C abschalten.
* Wenn der Farbsensor die Farbe Weiß erkennt, Motor B abschalten und Motor C mit einer Leistung von -50 laufen lassen.
* Wenn der Farbsensor die Farbe Grün erkennt, alle Motoren abschalten und den Soundeffekt „Green“ abspielen.
* 1 Sekunde lang warten und dann vorwärts fahren.
* Wenn der Farbsensor die Farbe Rot erkennt, alle Motoren abschalten und den Soundeffekt „Red“ abspielen.
* 1 Sekunde lang warten und dann vorwärts fahren.
* Endlosschleife.

```blocks
forever(function () {
    if (sensors.color3.color() == ColorSensorColor.Black) {
        motors.largeB.run(-50)
        motors.largeC.run(0)
    } else if (sensors.color3.color() == ColorSensorColor.White) {
        motors.largeC.run(-50)
        motors.largeB.run(0)
    } else if (sensors.color3.color() == ColorSensorColor.Green) {
        motors.stopAll()
        music.playSoundEffectUntilDone(sounds.colorsGreen)
        motors.largeBC.run(-50)
    } else if (sensors.color3.color() == ColorSensorColor.Red) {
        motors.stopAll()
        music.playSoundEffectUntilDone(sounds.colorsRed)
        motors.largeBC.run(-50)
    }
})
```

### Herunterladen und ausprobieren

Klicke auf „Download“ und befolge die Anweisungen, um deinen Code auf den EV3 Stein herunterzuladen. Drücke die Mittlere Taste auf dem EV3 Stein, um das Programm auszuführen.

## Begreifen

### Ausprobieren und Analysieren

Während du deine Lösung weiter verbessert:

1. Beschreibe einen Aspekt deiner Konstruktion, der besonders gut funktioniert.
2. Beschreibe eine Änderung, die du an deiner Konstruktion vornehmen musstest.
3. Überlege dir, was du als Nächstes ausprobieren möchtest?

### Beurteilen und Verbessern

Nimm dir einen Moment Zeit, um deine Lösung noch einmal zu durchdenken.

Überlege dir Folgendes:

* Lässt sich die Bewegung des Roboters noch präziser gestalten?
* Wie haben andere Teams das Problem gelöst?

Beschreibe mindestens zwei Möglichkeiten, wie du deinen Roboter verbessern könntest.

## Erweitern

### Passe dein Projekt individuell an

* Füge LEGO Elemente hinzu oder entferne Elemente, um die Bewegungen des Roboters zu verbessern.
* Klicke oben auf die Schaltfläche „JavaScript“ und experimentiere mit dem Code, indem du einige Werte darin veränderst.
* Füge Bilder oder Soundeffekte deiner Wahl hinzu, indem du Blöcke aus dem Stein- oder Musik-Menü einfügst.

## Ergebnisse vorstellen

Hier sind einige Ideen, wie du deine Lösung vorstellen kannst:

* Erstelle ein Video von deinem Projekt, in dem du vor allem dein finales Fahrgestell vorstellst und vorführst, wie es funktioniert.
* Erkläre einige der wichtigsten Merkmale deines Software-Programms.
* Fertige eine Bauanleitung für dein Modell an. Nimm dazu eine Reihe von Fotos auf, während du das Modell auseinanderbaust.
* Ergänze deine Kommentare durch ein Bild von deinem Programm.
* Füge ein Foto von deinem Team ein!

Du hast es geschafft! Bereit für die nächste Herausforderung?