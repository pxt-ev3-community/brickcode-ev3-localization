# Klang der Farbe

Dieses Programm wird verschiedene Klänge abspielen, wenn das Rad gedreht wird. Der Ton wird durch die Farbe bestimmt, die vor dem Farbsensor platziert wird.

```blocks
sensors.color3.onColorDetected(ColorSensorColor.Blue, function () {
    music.playTone(Note.G4, music.beat(BeatFraction.Half))
})
sensors.color3.onColorDetected(ColorSensorColor.Red, function () {
    music.playTone(Note.C5, music.beat(BeatFraction.Half))
})
sensors.color3.onColorDetected(ColorSensorColor.Green, function () {
    music.playTone(Note.D5, music.beat(BeatFraction.Half))
})
```