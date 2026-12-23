# light

Get the amount of ambient or reflected light measured by the sensor.

```sig
sensors.nxtLight1.light(NXTLightIntensityMode.Reflected)
```

The light sensor adjusts itself to more accurately measure light depending on the source of the light. You decide if you want to measure _ambient_ light (light all around or direct light) or if you want to know how much light is reflected from a surface.

For each measurement type, you can choose between:

- **Normalized** mode, which returns a value from `0` (darkest) to `100` (brightest). The normalization range can be adjusted using the sensor calibration methods.
- **Raw** mode, which returns the unprocessed analog sensor reading in the range of approximately `0` to `4095`.

## Paramètres

- **mode**: the type of measurement for light. This is either `ambient` or `reflected` light.
    - `Reflected` – normalized reflected light (`0`–`100`)
    - `ReflectedRaw` – raw reflected light (`0`–`4095`)
    - `Ambient` – normalized ambient light (`0`–`100`)
    - `AmbientRaw` – raw ambient light (`0`–`4095`)

## Valeur retournée

- a number that is the amount of light measured. The returned range depends on the selected mode.

## Exemple

Make the status light show `green` if the ambient light is greater than `20`.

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
