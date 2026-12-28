# reset All Motors

Сбросьте все двигатели, работающие в настоящее время на контроллере.

```sig
motors.resetAll();
```

Счётчик энкодеров на двигателей сбрасывается.

## Пример

Запустить приводную платформу EV3 вперёд на половине скорости на 5 секунд и затем остановиться.

```blocks
motors.largeAB.tank(50, 50);
pause(5000);
motors.stopAll();
motors.resetAll();
```

## См. также

[выключить все моторы](/reference/motors/stop-all),
[перезапуск](/reference/motors/motor/reset)
