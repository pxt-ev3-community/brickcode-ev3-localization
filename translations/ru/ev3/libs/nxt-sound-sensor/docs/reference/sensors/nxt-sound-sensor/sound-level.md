# уровень звука

Получает текущий уровень звука, измеренный датчиком звука NXT, в процентах.

```sig
sensors.nxtSound1.soundLevel(NXTSoundSensorMode.DbA)
```

## Параметры

- **mode**: используемый режим измерения.
  - `dB`: невзвешенный уровень звукового давления. Измеряет общую громкость на всех частотах (включая механические шумы).
  - `dBA`: уровень звука со взвешиванием типа A. Фильтрует частоты в соответствии с чувствительностью человеческого уха (лучше всего подходит для распознавания голоса и хлопков).

## Возвращает

- [число](/types/number) от `0` (полная тишина) до `100` (очень громко).

## Пример

Дождаться громкого звука (например, хлопка) в режиме `dBA`, чтобы показать улыбку на экране EV3.

```blocks
forever(function () {
    if (sensors.nxtSound1.soundLevel(NXTSoundSensorMode.DbA) > 50) {
        brick.showImage(images.expressionsBigSmile)
    } else {
        brick.clearScreen()
    }
})
```

## См. также

[уровень звука (сырой)](/reference/sensors/nxt-sound-sensor/sound-level-raw),
[установить диапазон дБ](/reference/sensors/nxt-sound-sensor/set-db-range),
[установить диапазон дБА](/reference/sensors/nxt-sound-sensor/set-dba-range)

```package
nxt-sound-sensor
```
