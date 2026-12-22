# Roboter in Bewegung – ohne Räder

## Verknüpfen

### Konstruktionsaufgabe

Entwickle, baue und programmiere einen Roboter, der sich ohne Räder selbst bewegt.

![Abbildung: Roboter in Bewegung – ohne Räder](/static/lessons/make-it-move/make-it-move-without-wheels.png)

Dein Roboter wird:

* Eine Strecke von mindestens 30 cm zurücklegen
* Mindestens einen Motor nutzen
* KEINE Räder verwenden

### Ideen sammeln

In der Natur nutzen Lebewesen ganz verschiedene Fortbewegungsarten. Allerdings benutzt kein Lebewesen Räder. Können wir die Fortbewegungsart eines Tiers mit unserem Roboter nachahmen? Baue einen Roboter mit Motoren und Beinen, der sich ohne Räder fortbewegen kann.

## Umsetzen

### Bauen

Überlege, wie sich verschiedene Lebewesen fortbewegen. Soll dein Roboter laufen, kriechen, hüpfen oder watscheln? Der Mechanismus, den du entwickelst, kann an den EV3 Stein montiert werden oder davon getrennt sein. Probiere zunächst die oben abgebildeten LEGO Elemente aus und nutze sie dann für deinen Roboter.

### Tipp zum Bauen

Wenn du etwas Hilfe beim Bauen benötigst, kannst du diese Anleitung verwenden.

[![Wackelnder Roboter](/static/lessons/make-it-move/toddle-bot.jpg)](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/toddle%20bot-3dcad146d7f5deac4753f93e9dcc0739.pdf)

[hier](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/toddle%20bot-3dcad146d7f5deac4753f93e9dcc0739.pdf) klicken

### ~hint

Falls die Anleitung nicht angezeigt wird, wenn du auf die oben gezeigte Abbildung oder den Link klickst, klicke stattdessen mit der rechten Maustaste auf die Abbildung oder den Link und wähle „Link speichern als“ aus, um die Anleitung als PDF-Datei herunterzuladen.

### ~

### Programmieren

Bevor du mit dem Programmieren beginnst, überlege dir Folgendes:

* Wie lässt sich der Roboter so programmieren, dass er sich bewegt?
* Wie lässt sich der Roboter so programmieren, dass er anhält?
* Wie lässt sich der Roboter so programmieren, dass er die zurückgelegte Entfernung anzeigt?

Welche Programmierblöcke wirst du verwenden:

* Um den Motor oder die Motoren ein- und auszuschalten?
* Um die zurückgelegte Entfernung anzuzeigen?

### Beispiel-Code

Beispiel-Code eines Roboters, der sich mit einem Motor, aber ohne Räder fortbewegt:

* Der `Große Motor D` des Roboters dreht sich mit einer Drehzahl von `-100`
* Der Roboter bewegt sich `30000` Millisekunden (30 Sekunden) vorwärts
* Der Roboter hält an
* Der Roboter zeigt „`30 cm`“ an

```blocks
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    motors.largeD.run(-100)
    loops.pause(30000)
    motors.stopAll()
    brick.showString("30cm", 1)
})
```

### Herunterladen und ausprobieren

Klicke auf „**Download**“ und befolge die Anweisungen, um deinen Code auf den EV3 Stein herunterzuladen. Drücke die Mittlere Taste auf dem EV3 Stein, um das Programm auszuführen.

## Begreifen

### Ausprobieren und Analysieren

Überlege dir Folgendes:

* Benutzt der Roboter etwas anderes als Räder, um sich fortzubewegen? Verfolge die Bewegung von der Motorwelle zu der oder den Vorrichtung(en), die den Roboter vorwärts, rückwärts oder seitwärts bewegen. Räder dürfen nur zur Stabilisierung des Roboters verwendet werden – nicht jedoch zum Fahren!
* Zeigt der Roboter die zurückgelegte Entfernung an? Ist die angezeigte Zahl präzise? Woher weißt du das?
* Welcher Aspekt deiner Konstruktion hat besonders gut funktioniert?
* Welche Veränderungen musstest du vornehmen?
* Überlege dir, was du als Nächstes ausprobieren möchtest?

## Erweitern

### Passe dein Projekt individuell an

* Füge LEGO Elemente hinzu oder entferne Elemente, um die Bewegungen des Roboters zu verbessern. Wird dein Roboter laufen, kriechen, hüpfen oder watscheln? Wird er sich langsamer, schneller oder weiter weg bewegen?
* Klicke oben auf die Schaltfläche „JavaScript“ und experimentiere mit dem Code, indem du einige Werte darin veränderst.
* Füge Bilder oder Soundeffekte deiner Wahl hinzu, indem du Blöcke aus dem Stein- oder Musik-Menü einfügst.
* Ähnelt dein Roboter einem Lebewesen? Verwende Bastelmaterial, um dein Projekt zu erweitern.

## Ergebnisse vorstellen

* Erstelle ein Video von deinem Projekt, in dem du vor allem dein finales Fahrgestell vorstellst und vorführst, wie es funktioniert.
* Erkläre einige der wichtigsten Merkmale deines Software-Programms.
* Fertige eine Bauanleitung für dein Modell an. Nimm dazu eine Reihe von Fotos auf, während du das Modell auseinanderbaust.
* Ergänze deine Kommentare durch ein Bild von deinem Programm.
* Füge ein Foto von deinem Team ein!

Du hast es geschafft! Bereit für die nächste Herausforderung?