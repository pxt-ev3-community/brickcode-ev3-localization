# Управление с ускорением

Запланирует фазу ускорения, постоянной скорости и замедления при заданной скорости.

```sig
motors.largeA.ramp(50, 100, 500, 100)
```

Настройка скорости составляет процент от полной скорости двигателя. Полная скорость - это скорость, который двигатель может выполнять, когда контроллер обеспечивает максимальное напряжение в порту.


## Параметры

* **скорость**: [число](/types/number) в процентах от полной скорости. Отрицательное значение запускается двигателем в обратном направлении.
* </strong>ускорения **: [число](/types/number) вращения двигателя для ускорения.</li>
* **значение**: [число](/types/number) единиц движения на сколько необходимо мотору вращаться.
* **замедление**: [число](/types/number) вращения двигателя, которое нужно для замедления.
* **единица измерения**: единица вращения мотора. Это может быть `миллисекунды`, `секунды`, `градусы`, или `обороты`. Если число **значение** равно `0`, то этот параметр не используется.</ul>

## Пример

Это интерактивная программа, которая позволяет изменять значения ускорения и замедления и просматривать как это будет работать.

```blocks
let steady = 0
let dec = 0
let acc = 0
brick.buttonLeft.onEvent(ButtonEvent.Pressed, function () {
    acc += -100
})
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    motors.largeB.ramp(50, steady, MoveUnit.MilliSeconds, acc, dec)
})
brick.buttonRight.onEvent(ButtonEvent.Pressed, function () {
    acc += 100
})
brick.buttonUp.onEvent(ButtonEvent.Pressed, function () {
    dec += 100
})
brick.buttonDown.onEvent(ButtonEvent.Pressed, function () {
    dec += -100
})
acc = 500
steady = 1000
acc = 500
forever(function () {
    brick.showValue("acc", acc, 1)
    brick.showValue("steady", steady, 2)
    brick.showValue("dec", dec, 3)
    brick.showString("acc: left/right", 5)
    brick.showString("dec: up/down", 6)
    brick.showString("run large B: enter", 7)
})
```

## Смотрите также

[tank](/reference/motors/synced/tank), [steer](/reference/motors/synced/steer), [stop](/reference/motors/motor/stop)