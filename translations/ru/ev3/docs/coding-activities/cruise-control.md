# Cruise Control

Learn how to set and adjust motor speeds.

## Упражнение 1

Уменьшите скорость двигателя при нажатии на датчик касания `1`.

```blocks
let speed = 0;
sensors.touch1.onEvent(ButtonEvent.Pressed, function () {
    if (speed < 100)
        speed = speed + 10;
    motors.largeBC.run(speed);
}) 
```

## Упражнение 2

Уменьшите скорость двигателя при нажатии на датчик касания `2` .

```blocks
let speed = 0;
sensors.touch1.onEvent(ButtonEvent.Pressed, function () {
    if (speed < 100)
        speed = speed + 10;
    motors.largeBC.run(speed);
}) 
sensors.touch2.onEvent(ButtonEvent.Pressed, function () {
    if (speed > -100)
        speed = speed - 10;
    motors.largeBC.run(speed);
}) 
```

## Упражнение 3

Refactor your code by moving the speed increase and speed decrease code into `||functions:accelerate||` and `||functions:decelerate||` functions. Запустите моторы с новой скоростью в `||functions:update||` функции.

```blocks
let speed = 0
function decelerate() {
    if (speed > -100) {
        speed = speed - 10
    }
}
function accelerate() {
    if (speed < 100) {
        speed = speed + 10
    }
}
function update() {
    brick.clearScreen()
    brick.showString("speed: " + speed, 1)
    motors.largeBC.run(speed)
}
sensors.touch2.onEvent(ButtonEvent.Pressed, function () {
    accelerate()
    update()
})
sensors.touch1.onEvent(ButtonEvent.Pressed, function () {
    decelerate()
    update()
})
```