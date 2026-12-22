# Welche Farbe ist es?

## Einleitung @unplugged

Benutze den Farbsensor, um verschiedene Farben zu erkennen.

![Simulatoransicht mit Farbsensor](/static/tutorials/what-color/color-detector.gif)

## Schritt 1

Öffne das `||brick:Stein||`-Fach. Ziehe aus dem Abschnitt **Display** einen `||brick:zeige Text an||`-Block auf die Arbeitsfläche, und lass ihn in den `||loops:beim Start||`-Block fallen.

```blocks
brick.showString("Hallo Welt", 1)
```

## Schritt 2

Gib im `||brick:zeige Text an||`-Block den Wert `"Welche Farbe?"` ein und ersetze damit `"Hallo Welt"`.

```blocks
brick.showString("Welche Farbe?", 1) 
```

## Schritt 3

Öffne das Steinmenü `||sensors:Sensoren||`. Ziehe **3** `||sensors:wenn Farbsensor erkennt||`-Blöcke irgendwo auf die Arbeitsfläche.

```blocks
sensors.color3.onColorDetected(ColorSensorColor.Blue, function () {

})
sensors.color3.onColorDetected(ColorSensorColor.Blue, function () {

})
sensors.color3.onColorDetected(ColorSensorColor.Blue, function () {

})
```

## Schritt 4

Benutze in den `||sensors:wenn Farbsensor erkennt||`-Blöcken das zweite Drop-Down-Menü, um rote, grüne, und gelbe Farben auszuwählen.

```blocks
sensors.color3.onColorDetected(ColorSensorColor.Red, function () {

})
sensors.color3.onColorDetected(ColorSensorColor.Green, function () {

})
sensors.color3.onColorDetected(ColorSensorColor.Yellow, function () {

})
brick.showString("Welche Farbe?", 1)
```

## Schritt 5

Öffne das `||brick:Stein||`-Fach. Ziehe aus dem Abschnitt **Tasten** **3** `|| Brick:setze Stein-Statuslicht||`-Blöcke jeweils in einen `||Sensoren:wenn Farbsensor erkannt||`-Block.

```blocks
sensors.color3.onColorDetected(ColorSensorColor.Red, function () {
    brick.setStatusLight(StatusLight.Orange)
})
sensors.color3.onColorDetected(ColorSensorColor.Green, function () {
    brick.setStatusLight(StatusLight.Orange)
})
sensors.color3.onColorDetected(ColorSensorColor.Yellow, function () {
    brick.setStatusLight(StatusLight.Orange)
})
brick.showString("Welche Farbe?", 1)
```

## Schritt 6

Benutz im Block `|| brick:stelle Stein-Statusleuchte auf||` das Dropdown-Menü, um die Lichter je nach erkannter Farbe in Rot, Grün und Orange zu ändern. Es gibt keine gelbe Statusleuchte, daher werden wir Orange stattdessen verwenden.

```blocks
sensors.color3.onColorDetected(ColorSensorColor.Red, function () {
    brick.setStatusLight(StatusLight.Red)
})
sensors.color3.onColorDetected(ColorSensorColor.Green, function () {
    brick.setStatusLight(StatusLight.Green)
})
sensors.color3.onColorDetected(ColorSensorColor.Yellow, function () {
    brick.setStatusLight(StatusLight.Orange)
})
brick.showString("Welche Farbe?", 1)
```

## Schritt 7

Öffne das Bausteinfach `||music:Musik||`. Ziehe **3** `||music:spiele Soundeffekt||`-Blöcke jeweils in einen `||sensors:wenn Farbsensor erkennt||`-Block nach dem `||brick:stelle Stein-Statusleuchte auf||`-Block.

```blocks
sensors.color3.onColorDetected(ColorSensorColor.Red, function () {
    brick.setStatusLight(StatusLight.Red)
    music.playSoundEffect(sounds.animalsCatPurr)
})
sensors.color3.onColorDetected(ColorSensorColor.Green, function () {
    brick.setStatusLight(StatusLight.Green)
    music.playSoundEffect(sounds.animalsCatPurr)
})
sensors.color3.onColorDetected(ColorSensorColor.Yellow, function () {
    brick.setStatusLight(StatusLight.Orange)
    music.playSoundEffect(sounds.animalsCatPurr)
})
brick.showString("Welche Farbe?", 1)
```

## Schritt 8

Benutze in den `||music:spiele Soundeffekt||`-Blöcken das Dropdown-Menü, um je nach erkannter Farbe den Ausdruck `Farbenrot`, `Farben grün` und `Farben gelb` zur Ausgabe auszuwählen.

```blocks
sensors.color3.onColorDetected(ColorSensorColor.Red, function () {
    brick.setStatusLight(StatusLight.Red)
    music.playSoundEffect(sounds.colorsRed)
})
sensors.color3.onColorDetected(ColorSensorColor.Green, function () {
    brick.setStatusLight(StatusLight.Green)
    music.playSoundEffect(sounds.colorsGreen)
})
sensors.color3.onColorDetected(ColorSensorColor.Yellow, function () {
    brick.setStatusLight(StatusLight.Orange)
    music.playSoundEffect(sounds.colorsYellow)
})
brick.showString("Welche Farbe?", 1)
```

## Schritt 9

Verbinde jetzt deinen EV3-Stein über ein USB-Kabel mit dem Computer und klicke am unteren Bildschirmrand auf **Download**. Folge den Anweisungen um das Programm auf deinen EV3-Stein zu speichern.

Schließe einen Farbsensor an Anschluss 3 von deinem EV3-Stein an. Teste dein Programm; halte dazu rotes, grünes und gelbes Papier oder Legosteine vor den Farbsensor.
