# Внешнее освещение

Получить количество обнаруженного окружающего света.

```sig
sensors.color1.ambientLight()
```

Измеренное количество окружающего света находится в диапазоне `0` (темный) до `100` (яркий).

## Возвращает

- [число,](/types/number) которое является количество окружающего света. Темнота составляет `0` и яркий свет `100`.

## Пример

Сделайте свет состояния кирпича `зеленым,` если окружающий свет больше `20`.

```blocks
forever(function () {
    if (sensors.color1.ambientLight() > 20) {
        brick.setStatusLight(StatusLight.Green)
    } else {
        brick.setStatusLight(StatusLight.Orange)
    }
})
```

## Смотрите также

[отражённый свет](/reference/sensors/color-sensor/reflected-light)