# Roboter in Bewegung – ohne Räder

## Ziel @unplugged

Einen Roboter, der sich selbst bewegen kann, entwerfen, erstellen und programmieren:

Dein Roboter wird:

* Eine Strecke von mindestens 30 cm zurücklegen
* Mindestens einen Motor nutzen
* KEINE Räder verwenden

![@boardname@ mit Teilen](/static/lessons/make-it-move/locomotion-no-wheels.jpg)

## Konstruieren @unplugged

Baue einen Walker Bot!

Der Walker Bot ist ein Beispiel für viele mögliche Lösungen für die Bewegung eines Roboters ohne Räder.

Der Walker Bot kombiniert einen EV3 Rahmen und zwei Beine, die Spiegelbilder sind, um linke und rechte Beine zu erzeugen.

Die Beine im Walker Bot zeigen auf, wie man die Drehbewegung eines Motors in wechselnde Bewegung umwandelt.

Lies zunächst [diese](https://le-www-live-s.legocdn.com/sc/media/lessons/mindstorms-ev3/ev3-dep/building%20instructions/walker-bot-bi-180fc24f9298e1dd6201099627d43903.pdf) Anweisungen.

### ~hint

Falls die Anleitung nicht angezeigt wird, wenn du auf die oben gezeigte Abbildung klickst, klicke stattdessen mit der rechten Maustaste auf die Abbildung und wähle „Link speichern als“ aus, um die Anleitung als PDF-Datei herunterzuladen.

### ~

![@boardname@ Walker Bot](/static/lessons/make-it-move/walker-bot.jpg)

 

## Programm 1 @fullscreen

In der Natur nutzen Lebewesen ganz verschiedene Fortbewegungsarten. Allerdings benutzt kein Lebewesen Räder. Können wir die Fortbewegungsart eines Tiers mit unserem Roboter nachahmen? Mit Motoren und Beinen bewegst Du den Roboter ohne Räder.

Platziere einen `||motors:Kettenfahrzeug B+C||` Block aus `||motors:Motoren||` unter `||loops:beim Start||`.

Ändere die Geschwindigkeit auf `-60%` (für Motor B) und `+60%` (für Motor C). Stelle die Umdrehungen auf `9` ein.

`Der ||motors:Kettenfahzeug B+C||` Block wird für `9` Rotationen ausgeführt, wenn die **Mittlere** Taste auf dem EV3 Baustein gedrückt wird. Die Motoren sind auf die umgekehrte Richtung eingestellt, da sie in diesem Modell nach unten montiert sind.

```blocks
motors.largeBC.tank(-60, 60, 9, MoveUnit.Rotations)
```

## Programm 2 @fullscreen

Platziere einen `||motors:stoppe alle Motoren||` Block unter dem `||motors:Kettenfahrzeug B+C||` Block.

`Der ||motors:Kettenfahzeug B+C||` Block wird für `9` Rotationen ausgeführt, wenn die **Mittlere** Taste auf dem EV3 Baustein gedrückt wird und stoppt dann.

```blocks
motors.largeBC.tank(-60, 60, 9, MoveUnit.Rotations)
motors.stopAll()
```

## Programm 3 @fullscreen

Platzieren sie ein `||brick:zeige Text||` Block unter `||motors:stoppen ale Motoren||`. Ändere den `"Hallo Welt"` Text auf `"30 cm"`.

`Der ||motors:Kettenfahzeug B+C||` Block wird für `9` Rotationen ausgeführt, wenn die **Mittlere** Taste auf dem EV3 Baustein gedrückt wird, stoppt dann und zeigt dann "30 cm" auf dem Display des EV3-Steins an.

```blocks
motors.largeBC.tank(-60, 60, 9, MoveUnit.Rotations)
motors.stopAll()
brick.showString("30 cm", 1)
```

## Herunterladen @fullscreen

Klicke auf `|Herunterladen|` und folge den Anweisungen um Dein Programm auf Deinen EV3 Stein zu übertragen. Drücke die **mittlere** Taste am EV3 Stein, um das Programm auszuführen.