# пауза до

Ждёт, пока датчик касания NXT не будет нажат, отпущен или щёлкнут (нажат и отпущен).

```sig
sensors.nxtTouch1.pauseUntil(ButtonEvent.Pressed)
```

## Параметры

- **ev**: ожидаемое действие датчика касания. Доступные действия: нажата (`pressed`), отпущена (`released`) или щёлкнута (`bumped`).

## Пример

Дождаться нажатия датчика касания NXT и включить `зелёный` индикатор состояния.

```blocks
sensors.nxtTouch1.pauseUntil(ButtonEvent.Pressed)
brick.setStatusLight(StatusLight.Green)
```

## См. также

[при событии](/reference/sensors/nxt-touch-sensor/on-event)

```package
nxt-touch-sensor
```
