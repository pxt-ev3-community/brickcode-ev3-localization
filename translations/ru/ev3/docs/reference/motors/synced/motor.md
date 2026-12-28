# мотор

Получить левый или правый одиночный мотор из синхронизированной пары моторов.

```sig
motors.largeBC.motor(MotorPairSide.Left)
```

Используйте **мотор**, когда вы работаете с парой моторов (или переменной с ней) и нужно обратиться только к одному из моторов — например, считать угол энкодера или скорость, сбросить счётчик, запустить отдельно или настроить его параметры.

Каждая встроенная пара моторов сопоставляет свою **левую** и **правую** стороны со следующими отдельными моторами:

| Пара моторов     | Левый (`MotorPairSide.Left`) | Правый (`MotorPairSide.Right`) |
| ---------------- | ---------------------------- | ------------------------------ |
| `motors.largeBC` | `motors.largeB`              | `motors.largeC`                |
| `motors.largeAD` | `motors.largeA`              | `motors.largeD`                |
| `motors.largeAB` | `motors.largeA`              | `motors.largeB`                |
| `motors.largeCD` | `motors.largeC`              | `motors.largeD`                |

Возвращаемый объект является тем же самым экземпляром `Motor`, что и отдельный мотор (например, `motors.largeBC.motor(MotorPairSide.Left)` — это `motors.largeB`), поэтому такие настройки, как [торможение](/reference/motors/motor/set-brake), [реверс](/reference/motors/motor/set-inverted) и [регулирование](/reference/motors/motor/set-regulated), у них общие.

## ~hint

Каждая пара моторов и каждый отдельный мотор хранят собственный независимый набор настроек: [setBrake](/reference/motors/motor/set-brake), [setBrakeSettleTime](/reference/motors/motor/set-brake-settle-time), [setInverted](/reference/motors/motor/set-inverted), [setRegulated](/reference/motors/motor/set-regulated), [setRunPhase](/reference/motors/motor/set-run-phase) и `setPauseOnRun`.

Изменение этих настроек для пары моторов влияет только на операции самой пары (`tank`, `steer`, `run`, `ramp`, `stop`), а не на отдельный мотор, возвращаемый через **мотор** — и наоборот. Аппаратное состояние (счётчики энкодеров и команды, отправляемые в порт) является общим, так как относится к одному и тому же физическому мотору.

## ~

## Параметры

- **side**: выбираемая сторона пары моторов. Используйте `MotorPairSide.Left` для первого мотора или `MotorPairSide.Right` для второго мотора.

## Возвращает

- экземпляр `Motor`, представляющий выбранный мотор из пары. Его можно подставить в любой блок для одиночного или универсального мотора, например [угол](/reference/motors/motor/angle), [скорость](/reference/motors/motor/speed), [сбросить счётчики энкодера](/reference/motors/motor/clear-counts), [Запустить](/reference/motors/motor/run), [остановить](/reference/motors/motor/stop) или [перезапуск](/reference/motors/motor/reset).

## Примеры

### Чтение угла энкодера одного мотора

Сохраните пару моторов **B+C** в переменную `chassisMotors`, сбросьте её, двигайтесь вперёд 2 секунды на скорости 50%, остановитесь и выведите угол энкодера левого мотора на экран контроллера. Чтобы позже переключиться на другую пару портов, достаточно изменить `chassisMotors` в одном месте.

```blocks
let chassisMotors = motors.largeBC
chassisMotors.reset()
chassisMotors.tank(50, 50, 2, MoveUnit.Seconds)
chassisMotors.stop()
let leftAngle = chassisMotors.motor(MotorPairSide.Left).angle()
brick.showValue("left angle", leftAngle, 1)
```

### Сброс и отслеживание энкодера правого мотора

Сбросьте счётчик энкодера правого мотора через `chassisMotors`, начните движение вперёд и непрерывно отображайте угол поворота правого мотора.

```blocks
let chassisMotors = motors.largeBC
chassisMotors.motor(MotorPairSide.Right).clearCounts()
chassisMotors.tank(40, 40)
forever(function () {
    brick.showValue("right angle", chassisMotors.motor(MotorPairSide.Right).angle(), 1)
    pause(100)
})
```

## См. также

[Независимое управление](/reference/motors/synced/tank), [Рулевое управление](/reference/motors/synced/steer), [угол](/reference/motors/motor/angle), [скорость](/reference/motors/motor/speed), [сбросить счётчики энкодера](/reference/motors/motor/clear-counts)
