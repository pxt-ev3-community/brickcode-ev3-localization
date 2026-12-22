# reflected Light

Get the amount of reflected light dectected.

```sig
sensors.color1.reflectedLight()
```

The amount of reflected light measured is in the range of `0` (darkest) to `100` (brightest).

## Valeur retournée

* a [number](/types/number) that is the amount of ambiernt light measured. No light (darkness) is `0` and the brightest light is `100`.

## Exemple

Make the status light show `green` if the reflected light is greater than `20`.

```blocks
forever(function () {
    if (sensors.color1.reflectedLight() > 20) {
        brick.setStatusLight(StatusLight.Green)
    } else {
        brick.setStatusLight(StatusLight.Orange)
    }
})
```

## Voir Aussi

[lumière ambiante](/reference/sensors/color-sensor/ambient-light)