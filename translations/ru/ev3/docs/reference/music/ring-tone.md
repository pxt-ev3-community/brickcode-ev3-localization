# @extends

## Пример #example

Эта программа проверяет скорость большого мотора `A` и использует её для изменения частоты издаваемого тона.

```blocks
loops.forever(function () {
    music.ringTone(motors.largeA.speed() * 100)
})
```