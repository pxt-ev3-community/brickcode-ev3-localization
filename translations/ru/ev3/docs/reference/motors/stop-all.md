# Остановить все моторы

Остановит все моторы, работающие на контроллере.

```sig
motors.stopAll();
```

Двигатели останавливаются, но движение, вызванное ранее работающим двигателем, продолжается до тех пор пока инерция не остановит робота. Если ваш робот едет, а затем вы останавливаете двигатели, он будет некоторое время двигаться, прежде чем остановиться.

## Пример

Tank the EV3 Brick forward at half speed for 5 seconds and then stop.

```blocks
motors.largeAB.tank(50, 50);
pause(5000);
motors.stopAll();
```

## Смотрите также

[stop](/reference/motors/motor/stop), [reset](/reference/motors/motor/reset), [reset-all](/reference/motors/motor/reset-all), [set brake](/reference/motors/motor/set-brake)