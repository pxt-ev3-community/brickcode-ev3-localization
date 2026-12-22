# Отражённый свет

Получить количество обнаруженного окружающего света.

```sig
sensors.color1.reflectedLight()
```

Измеренное количество отраженного света находится в диапазоне от `0` (самых темных) до `100` (самых ярких).

## Возвращает

* [число,](/types/number) которое является количество окружающего света. Темнота составляет `0` и яркий свет `100`.

## Пример

Сделайте цвет состояния кирпича `зеленым,` если окружающий свет больше `20`.

```blocks
forever(function () {
    if (sensors.color1.reflectedLight() > 20) {
        brick.setStatusLight(StatusLight.Green)
    } else {
        brick.setStatusLight(StatusLight.Orange)
    }
})
```

## Смотрите также

[внешнее освещение](/reference/sensors/color-sensor/ambient-light)