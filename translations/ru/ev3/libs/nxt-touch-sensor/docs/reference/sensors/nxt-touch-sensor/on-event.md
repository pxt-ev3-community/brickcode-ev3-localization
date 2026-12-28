# при событии

Выполняет код при нажатии, отпускании или щелчке (нажатии и отпускании) датчика касания NXT.

```sig
sensors.nxtTouch1.onEvent(ButtonEvent.Pressed, function () {
})
```

## Параметры

- **ev**: ожидаемое действие датчика касания. Доступные действия: нажата (`pressed`), отпущена (`released`) или щёлкнута (`bumped`).
- **body**: код, который выполняется при наступлении события.

## Пример

Включить `зелёный` индикатор состояния при нажатии на датчик касания NXT.

```blocks
sensors.nxtTouch1.onEvent(ButtonEvent.Pressed, function () {
    brick.setStatusLight(StatusLight.Green)
})
```

## См. также

[пауза до](/reference/sensors/nxt-touch-sensor/pause-until)

```package
nxt-touch-sensor
```
