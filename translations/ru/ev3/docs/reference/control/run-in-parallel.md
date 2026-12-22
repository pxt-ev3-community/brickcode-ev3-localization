# @extends

## Separate tasks #tasks

Например, у вас может быть небольшая задача, которая проверяет уровень заряда батареи и выдает предупреждение, когда она падает ниже 15 процентов. Это находится внутри элемента управления `||control:run in parallel||` блок:

```block
let powerCheck = false;

control.runInParallel(() => {
    while (!powerCheck) {
        if (brick.batteryLevel() <= 15) {
            brick.setStatusLight(StatusLight.RedFlash)
            powerCheck = true;
        } else {
            pause(5000);
        }
    }
})
```

Код основной программы просто приводит контроллер в постоянное состояние, пока проверка батареи в параллельной задаче не скажет, что уровень заряда батареи слишком низкий.

```block
let powerCheck = false;
while (!powerCheck) {
    motors.largeBC.tank(50, 50, 5, MoveUnit.Seconds)
    motors.largeBC.steer(5, 50, 6, MoveUnit.Rotations)
}
motors.stopAll()
```

## #example

Tank the brick in a pattern until the battery warning variable is set. Отдельная задача - проверить уровень заряда батареи и установить переменную предупреждения, когда уровень ниже `5` процентов.

```blocks
let powerCheck = false;

control.runInParallel(() => {
    while (!powerCheck) {
        if (brick.batteryLevel() < 5) {
            powerCheck = true;
        } else {
            pause(5000);
        }
    }
})

while (!powerCheck) {
    motors.largeBC.tank(20, 20, 5, MoveUnit.Seconds)
    motors.largeBC.steer(15, 20, 6, MoveUnit.Rotations)
    motors.largeBC.tank(40, 40, 5, MoveUnit.Seconds)
    motors.largeBC.steer(-10, 20, 3, MoveUnit.Rotations)
}
motors.stopAll()
```

## См. также #seealso

[постоянно](/reference/loops/forever)