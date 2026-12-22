# перезапуск

Сбросить настройки скорости двигателя и его энкодеры.

```sig
motors.largeA.reset()
```

Скорость двигателя возвращается к `0` и **tacho**, **угол**, и **скорость** счетчики установлены на `0`.

## Пример

Посмотрите, какое значение угла отображает энкодер, когда двигатель остановлен. Затем попробуйте снова после сброса.

```blocks
motors.largeA.run(30)
pause(2000)
motors.largeA.stop()
brick.showString("Angle count:", 1)
brick.showNumber(motors.largeA.angle(), 2)
motors.largeA.run(30)
pause(2000)
motors.largeA.reset()
brick.showString("Angle count:", 4)
brick.showNumber(motors.largeA.angle(), 5)
```

## Смотрите также

[stop](/reference/motors/motor/stop), [clear counts](/reference/motors/motor/clear-counts)