# сбросить счётчики энкодера

Установить все счётчики для двигателя обратно к нулю.

```sig
motors.largeA.clearCounts()
```

Счетчики для мотора: **тахо**, **угол**, и **скорость**. Каждый из этих счётчиков будет установлен для повторного подсчета на `0`. Это способ начать новые подсчёт без сброса двигателя.

## Пример

Смотрите, если двигатель поворачивает одинаковое количество раз для каждого из двух периодов подсчета. Запустите двигатель, подключенный к порту **A** дважды в течение 10 секунд и сравните значения tacho.

```blocks
let tachoCount = 0;
motors.largeA.reset()
motors.largeA.run(50)
pause(10000)
tachoCount = motors.largeA.angle()
motors.largeA.clearCounts()
motors.largeA.run(50)
pause(10000)
if (tachoCount == motors.largeA.angle()) {
    brick.showString("Motor turns equal.", 1)
} else {
    brick.showString("Motor turns NOT equal.", 1)
}
motors.largeA.stop()
```

## Смотрите также

[angle](/reference/motors/motor/angle), [speed](/reference/motors/motor/speed), [reset](/reference/motors/motor/reset)