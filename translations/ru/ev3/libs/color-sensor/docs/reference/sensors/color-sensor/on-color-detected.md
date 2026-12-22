# on Color Detected

Run some code when the color you want to watch for is detected.

```sig
sensors.color1.onColorDetected(ColorSensorColor.Blue, function () { })
```

The [color](/reference/sensors/color) you choose to look for is one of the colors that the sensor can detect. Если вы хотите использовать цвета для отслеживания, то лучше использовать цвет, который является одинаковым или очень близким к тому, что датчик обнаруживает.

## Параметры

* **color**: the [color](/reference/sensors/color) to watch for.
* **handler**: the code you want to run when the color is detected.

## Пример

Show an expression on the screen when the color sensor `color 1` sees `blue`.

```blocks
sensors.color1.onColorDetected(ColorSensorColor.Blue, function () {
    brick.showImage(images.expressionsSick)
})
```

## См. также

[pause until color detected](/reference/sensors/color-sensor/pause-until-color-detected), [color](/reference/sensors/color)