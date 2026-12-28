# нажат?

Проверяет, нажат ли датчик касания NXT в данный момент.

```sig
sensors.nxtTouch1.isPressed()
```
## Возвращает

- [логическое значение](/types/boolean): `true`, если датчик нажат в данный момент. Равно `false`, если датчик не нажат.

## Пример

Если датчик касания NXT `датчик касания NXT 1` нажат, включить `зелёный` индикатор состояния. Иначе включить `оранжевый` индикатор состояния.

```blocks
forever(function () {
    if (sensors.nxtTouch1.isPressed()) {
        brick.setStatusLight(StatusLight.Green)
    } else {
        brick.setStatusLight(StatusLight.Orange)
    }
})
```

## См. также

[был нажат?](/reference/sensors/nxt-touch-sensor/was-pressed), [при событии](/reference/sensors/nxt-touch-sensor/on-event)

```package
nxt-touch-sensor
```
