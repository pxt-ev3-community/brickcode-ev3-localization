# angle

Получить текущий угол вращения двигателя в градусах.

```sig
motors.largeA.angle()
```

Когда двигатель запускается впервые или после сброса, угол поворота начинается на `0` градусов. Полный поворот (поворот в один оборот) равен `360` градусов. При `360` градусов угол двигателя не возвращается к `0` но сохраняет подсчет в градусах. Таким образом, один с половиной оборотов добавляется до `540` градусов общего вращения.

## Возвращает

- [число](/types/number), которое является текущим углом вращения двигателя.

## Пример

Запустить двигатель, подключенный к порту **A** в течение 2 секунд при скорости `30`. Stop and get the current angle of rotation.

```blocks
let motorAngle = 0;
motors.largeA.reset()
motors.largeA.run(45)
pause(2000)
motors.largeA.stop()
motorAngle = motors.largeA.angle()
```

## Смотрите также

[speed](/reference/motors/motor/speed), [reset](/reference/motors/motor/reset), [clear counts](/reference/motors/motor/clear-counts)