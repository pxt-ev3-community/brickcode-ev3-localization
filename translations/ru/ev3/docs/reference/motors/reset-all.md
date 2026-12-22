# reset All Motors

Сбросьте все двигатели, работающие в настоящее время на контроллере.

```sig
motors.resetAll();
```

Счётчик энкодеров на двигателей сбрасывается.

## Пример

Tank the EV3 Brick forward at half speed for 5 seconds and then stop.

```blocks
motors.largeAB.tank(50, 50);
pause(5000);
motors.stopAll();
motors.resetAll();
```

## См. также

[stop all](/reference/motors/motor/stop-all), [reset](/reference/motors/motor/reset)
