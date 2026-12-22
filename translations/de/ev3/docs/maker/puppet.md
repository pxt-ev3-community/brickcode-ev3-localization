# Marionette

Benutze dieses Programm mit dem Programmierbaren Stein und dem großen Motor.

```blocks
forever(function () {
    motors.largeA.run(30)
    pause(100)
    motors.largeA.stop()
    music.playSoundEffectUntilDone(sounds.animalsCatPurr)
    motors.largeA.run(-30)
    pause(100)
    motors.largeA.stop()
})
```
