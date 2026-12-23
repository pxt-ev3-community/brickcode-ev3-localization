# Bewegungsmelder

Dieses Programm aktiviert einen Alarm, wenn sich ein Objekt vor dem Ultraschallsensor bewegt.

```blocks
sensors.ultrasonic4.onEvent(UltrasonicSensorEvent.ObjectNear, function () {
    music.playSoundEffectUntilDone(sounds.informationActivate)
})
```