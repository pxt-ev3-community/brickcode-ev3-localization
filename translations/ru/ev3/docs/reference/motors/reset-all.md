# reset All Motors

Сбросьте все двигатели, работающие в настоящее время на контроллере.

```sig
motors.resetAll();
```

Счётчик энкодеров на двигателей сбрасывается.

## Пример

Независимое управление на контроллере вперёд с половиной скоростью в течении 5 секунд и затем останавливаться.

```blocks
motors.largeAB.tank(50, 50);
pause(5000);
motors.stopAll();
motors.resetAll();
```

## См. также

[stop all](/reference/motors/motor/stop-all), [reset](/reference/motors/motor/reset)
