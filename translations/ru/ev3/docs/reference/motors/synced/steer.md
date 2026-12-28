# Рулевое управление

Рулевое управление использует коэффициент поворота между двумя моторами.

```sig
motors.largeAB.steer(0, 0)
```

A brick driving with two motors can steer itself by changing the speed of one motor compared to the speed of the other. To make a slow turn to the left, you might make the right motor run slightly faster than the left one. To make a fast, or sharp, turn to the right, the left motor could run at least twice as fast as the right one.

The EV3 Brick steers by using a percentage value of _follow_ for one of the motors. This means that the motor in the turn direction will rotate slower than the other. It is the _follower_ motor and the other motor is the _drive_ motor. The drive motor runs at a percentage of full speed set in **speed**. The follower motor runs at a percentage of speed of the drive motor. So, it runs at a percentage of a percentage of full speed.

To make the turn happen you give a _turn ratio_ which is a percentage value of steer to the left or right. If you want to steer to the left at 30% of the of the drive motor speed, use the value of `-30` for **turnRatio**. Left turns use negative values and right turns use positive values. A really sharp turn to the right might use a turn ratio value of `80`.

## Скорость и расстояние

Настройка скорости зависит от полной скорости двигателя. Full speed is the speed that the motors run when the brick supplies maximum output voltage to the port.

If you use just the **speed** number, the motors run continously and won't stop unless you tell them to. You can also give a value for a certain amount of distance you want the motors to rotate for. **Значение** может быть количеством времени, углом поворота в градусах или числом полных вращений.

Если вы решите использовать **значение** расстояния вращения, вам нужно выбрать тип движения **единицы**. Also, if you use a number of milliseconds as movement units, then you don't need to include the unit type. The description in [run](/reference/motors/motor/run) shows how to use different movement units.

## Параметры

- **turnRatio**: a [number](/types/number) that is the percentage of speed of the drive motor. The follower motor runs at this speed. A negative number steers to the left and a positive number steers to the right. This is a number between `-200` and `200`.
- **скорость**: [число](/types/number) это процент полной скорости. A negative value runs the motors in the reverse direction. This is the speed that the drive motor runs at.
- **значение**: [число](/types/number) значение движения, для вращения. Значение `0` означает, что двигатель работает непрерывно.
- **единица**: единица вращения мотора. Это может быть `миллисекунды`, `секунды`, `градусы`, или `обороты`. Если число **значение** равно `0`, то этот параметр не используется.

## ~hint

\*\* Обратный отрицательный оборот\*\*

Steering the brick backwards (in reverse) is simple. Обратный - это просто отрицательная настройка скорости. To steer the brick to the left in reverse at 75% speed:

```block
motors.largeBC.steer(-15, -75)
```

## ~

## ~ hint

Only one set of synchronized motors will run at the same time. Once you launch tank/steer, it will cancel any existing synchronized speed command.

## ~

## Примеры

### Make a slight right

Turn to the right with a turn ratio of 10%.

```block
motors.largeBC.steer(10, 55)
```

### Make a sharp left

Turn sharply to the left.

```block
motors.largeBC.steer(-80, 40)
```

### Steer straight

Use **steer** but go straight ahead.

```block
motors.largeBC.steer(0, 100)
```

### Sneaky snake

Steer the brick in a snake pattern for a short time.

```block
for (let i = 0; i < 4; i++) {
    motors.largeBC.steer(30, 30)
    pause(5000)
    motors.largeBC.steer(-30, 30)
    pause(5000)
}
motors.stopAll()
```

### Steer tester

This program lets you change the values of speed and turn ratio with the buttons.

```typescript
let speed = 0;
let turnRatio = 0;

brick.showString(`steer tester`, 1)
brick.showString(`connect motors BC`, 7)
brick.showString(`up/down for speed`, 8)
brick.showString(`left/right for turn ratio`, 9)

forever(function () {
    brick.showString(`motor B speed ${motors.largeB.speed()}%`, 4)
    brick.showString(`motor C speed ${motors.largeC.speed()}%`, 5)
    pause(100)
})

function updateSteer() {
    motors.largeBC.steer(turnRatio, speed);
    brick.showString(`speed ${speed}%`, 2)
    brick.showString(`turnRatio ${turnRatio}`, 3)
}

brick.buttonUp.onEvent(ButtonEvent.Pressed, function () {
    speed += 10
    updateSteer()
})
brick.buttonDown.onEvent(ButtonEvent.Pressed, function () {
    speed -= 10
    updateSteer()
})
brick.buttonLeft.onEvent(ButtonEvent.Pressed, function () {
    turnRatio -= 10
    updateSteer()
})
brick.buttonRight.onEvent(ButtonEvent.Pressed, function () {
    turnRatio += 10
    updateSteer()
})

updateSteer()
```

## См. также

[tank](/reference/motors/synced/tank), [run](/reference/motors/motor/run)