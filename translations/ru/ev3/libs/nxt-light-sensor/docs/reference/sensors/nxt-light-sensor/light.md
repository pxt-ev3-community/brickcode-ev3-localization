# свет

Получите значение окружающего или отражённого света, измеренное датчиком.

```sig
sensors.nxtLight1.light(NXTLightIntensityMode.Reflected)
```

The light sensor can measure either **ambient** light (light from the surrounding environment) or **reflected** light (light reflected from a surface illuminated by the sensor's built-in LED).

For each measurement type, you can choose between:

- Измеренное значения света находится в диапазоне от `0` (тёмное) до `100` (яркое). The normalization range can be adjusted using the sensor calibration methods.
- **Raw** mode, which returns the unprocessed analog sensor reading in the range of approximately `0` to `4095`.

## Параметры

- **mode**: тип измерения освещенности. Это либо `окружающий`, либо `отраженный` свет.
    - `Reflected` – normalized reflected light (`0`–`100`)
    - `ReflectedRaw` – raw reflected light (`0`–`4095`)
    - `Ambient` – normalized ambient light (`0`–`100`)
    - `AmbientRaw` – raw ambient light (`0`–`4095`)

## Возвращает

- число, которое представляет собой величину измеренного света. The returned range depends on the selected mode.

## Пример

Установите цвет индикатора состояния контроллера `зеленым`, если окружающий свет больше `20`.

```blocks
forever(function () {
    if (sensors.nxtLight1.light(NXTLightIntensityMode.Reflected) > 20) {
        brick.setStatusLight(StatusLight.Green)
    } else {
        brick.setStatusLight(StatusLight.Orange)
    }
})
```

## See Also

[set reflected range](/reference/sensors/nxt-light-sensor/set-reflected-range),
[set ambient range](/reference/sensors/nxt-light-sensor/set-ambient-range)

```package
nxt-light-sensor
```
