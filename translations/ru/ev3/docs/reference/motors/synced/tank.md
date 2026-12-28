# Независимое управление

Управление двумя моторами с синхронизацией.

```sig
motors.largeAB.tank(50, 50)
```

Tanking the brick will drive two motors in synchronization. This means that both motors will start at the same time. Also, each motor uses the same amount of rotation when running at the same speed. You can use different speed values for each motor to perform turns or spins.

## Скорость и расстояние

Настройка скорости зависит от полной скорости двигателя. Full speed is the speed that the motors run when the brick supplies maximum output voltage to the port.

If you use just the **speed** number, the motors run continously and won't stop unless you tell them to. You can also give a value for a certain amount of distance you want the motors to rotate for. **Значение** может быть количеством времени, углом поворота в градусах или числом полных вращений.

Если вы решите использовать **значение** расстояния вращения, вам нужно выбрать тип движения **единицы**. Also, if you use a number of milliseconds as movement units, then you don't need to include the unit type. The description in [run](/reference/motors/motor/run) shows how to use different movement units.

## Параметры

- **speedLeft**: [number](/types/number) это процент полной скорости для двигателя, прикрепленного слева от робота. Отрицательное значение запускается двигателем в обратном направлении.
- **speedRight**: [number](/types/number) это процент полной скорости для двигателя, прикрепленного справа от робота. Отрицательное значение запускается двигателем в обратном направлении.
- **значение**: [число](/types/number) значение движения, для вращения. Значение `0` означает, что двигатель работает непрерывно.
- **единица**: единица вращения мотора. Это может быть `миллисекунды`, `секунды`, `градусы`, или `обороты`. Если число **значение** равно `0`, то этот параметр не используется.

## ~hint

\*\* Обратный отрицательный оборот\*\*

Поворот двигателя в обратном направлении (задний ход) прост. Обратный - это просто отрицательная настройка скорости. Чтобы запустить двигатель задним ходом на скорости 75%:

```block
motors.largeBC.tank(-75, -75)
```

## ~

## ~ hint

Only one set of synchronized motors will run at the same time. Once you launch tank/steer, it will cancel any existing synchronized speed command.

## ~

## Примеры

### Tank forward and backward

Переместите робота прямо вперед, а затем вернитесь назад.

```blocks
motors.largeAB.tank(75, 75)
pause(10000)
motors.largeAB.tank(-55, -55)
pause(10000)
motors.stopAll()
```

### Slip steer

Run the right motor at 50% and let the left motor spin freely.

```blocks
motors.largeAB.tank(0, 50)
```

### Skid steer

Set the brake on the right motor. Run the left motor at 60% and let the right motor skid.

```blocks
motors.largeB.setBrake(true)
motors.largeAB.tank(60, 0)
```

### Spin around

Run both motors in opposite directions to spin the brick around to the left.

```blocks
motors.largeAB.tank(-30, 30)
pause(5000)
motors.stopAll()
```

### Tank tester

This program lets you change the tank values using the brick buttons.

```typescript
let tankB = 0;
let tankC = 0;

brick.showString(`tank tester`, 1)
brick.showString(`connect motors BC`, 7)
brick.showString(`up/down for tank B`, 8)
brick.showString(`left/right for tank C`, 9)

forever(function () {
    brick.showString(`motor B speed ${motors.largeB.speed()}%`, 4)
    brick.showString(`motor C speed ${motors.largeC.speed()}%`, 5)
    pause(100)
})

function updateTank() {
    brick.showString(`tank A: ${tankB}%`, 2)
    brick.showString(`tank B: ${tankC}%`, 3)
    motors.largeBC.tank(tankB, tankC);
}

brick.buttonUp.onEvent(ButtonEvent.Pressed, function () {
    tankB += 10
    updateTank();
})
brick.buttonDown.onEvent(ButtonEvent.Pressed, function () {
    tankB -= 10
    updateTank();
})
brick.buttonRight.onEvent(ButtonEvent.Pressed, function () {
    tankC += 10
    updateTank();
})
brick.buttonLeft.onEvent(ButtonEvent.Pressed, function () {
    tankC -= 10
    updateTank();
})

updateTank();
```

## См. также

[steer](/reference/motors/synced/steer), [run](/reference/motors/motor/run)