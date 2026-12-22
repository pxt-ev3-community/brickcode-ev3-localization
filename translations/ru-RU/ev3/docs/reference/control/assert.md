# @дополнения

## Пример #example

Остановить программу, если гироскоп определяет угол более 45 градусов.

```blocks
forever(function () {
    control.assert(sensors.gyro2.angle() > 45, 15)
    pause(300)
})
```