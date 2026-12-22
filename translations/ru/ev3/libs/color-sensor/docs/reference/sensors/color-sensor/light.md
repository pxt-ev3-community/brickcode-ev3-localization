# свет

Get the amount of ambient or reflected light measured by the sensor.

```sig
sensors.color1.light(LightIntensityMode.Ambient)
```

The light sensor adjusts itself to more accurately measure light depending on the source of the light. You decide if you want to measure _ambient_ light (light all around or direct light) or if you want to know how much light is reflected from a surface. The amount of light measured is in the range of `0` (darkest) to `100` (brightest).

## Параметры

- **mode**: the type of measurement for light. This is either `ambient` or `reflected` light.

## Возвращает

- a number that is the amount of light measured. Темнота составляет `0` и яркий свет `100`.

## Пример

Сделайте свет состояния кирпича `зеленым,` если окружающий свет больше `20`.

```blocks
forever(function () {
    if (sensors.color1.light(LightIntensityMode.Ambient) > 20) {
        brick.setStatusLight(StatusLight.Green)
    } else {
        brick.setStatusLight(StatusLight.Orange)
    }
})
```

## Смотрите также

[калибровка света](/reference/sensors/color-sensor/calibrate-light)