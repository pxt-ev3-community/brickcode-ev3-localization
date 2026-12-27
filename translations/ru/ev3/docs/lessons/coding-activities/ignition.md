# Зажигание

Изучите события и состояния датчиков.

## Упражнение 1

Ждите, пока датчик касания не нажмут или ультразвуковой датчик не распознает препятствие. Выводите на экран соответствующее изображение при наступлении события.

```blocks
sensors.touch1.onEvent(ButtonEvent.Pressed, function () {
    brick.showImage(images.eyesDizzy)
})
sensors.ultrasonic4.onEvent(UltrasonicSensorEvent.ObjectDetected, function () {
    brick.showImage(images.eyesTiredMiddle)
})
brick.showImage(images.eyesSleeping)
```

## Упражнение 2

Воспроизвести некоторые звуки, если датчик касания `1` нажат в тот же момент, когда и объект приближается.

```blocks
while (true) {
    if (sensors.touch1.isPressed() &&
        sensors.ultrasonic4.distance() < 10) {
        music.playSoundEffectUntilDone(sounds.mechanicalMotorStart)
        music.playSoundEffectUntilDone(sounds.mechanicalMotorIdle);
    }
}
```

## Упражнение 3

Воспроизвести некоторые звуки, если датчик касания `1` нажат, когда на контроллере нажимается клавиша `enter` и объект приближается.

```blocks
while (true) {
    if (sensors.ultrasonic4.distance() < 10 &&
        sensors.touch1.isPressed() &&
        brick.buttonEnter.isPressed()) {
        music.playSoundEffectUntilDone(sounds.mechanicalMotorStart)
        music.playSoundEffectUntilDone(sounds.mechanicalMotorIdle);
    }
}
```