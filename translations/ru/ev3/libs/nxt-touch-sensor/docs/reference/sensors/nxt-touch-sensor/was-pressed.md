# был нажат?

Проверяет, был ли датчик касания NXT нажат с момента прошлой проверки.

```sig
sensors.nxtTouch1.wasPressed()
```

## Возвращает

- [логическое значение](/types/boolean): `true`, если датчик был нажат ранее. Равно `false`, если датчик не был нажат.

## Пример

Проверить, был ли нажат датчик касания NXT. Если да, вывести сообщение на экран.

```blocks
forever(function () {
    if (sensors.nxtTouch1.wasPressed()) {
        brick.showString("Pressed!", 1)
    }
})
```

## См. также

[нажат?](/reference/sensors/nxt-touch-sensor/is-pressed)

```package
nxt-touch-sensor
```
