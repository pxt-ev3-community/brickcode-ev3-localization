# pause Until Color Detected

Wait for the sensor to see a certain color.

```sig
sensors.color1.pauseUntilColorDetected(ColorSensorColor.Blue)
```

The [color](/reference/sensors/color) you choose to look for is one of the colors that the sensor can detect. Если вы хотите использовать цвета для отслеживания, то лучше использовать цвет, который является одинаковым или очень близким к тому, что датчик обнаруживает.

## Параметры

- **color**: the [color](/reference/sensors/color) to watch for.

## Пример

Wait for the sensor to see `blue`. Then, show an expression on the screen.

```blocks
brick.showString("Waiting for blue", 1)
sensors.color1.pauseUntilColorDetected(ColorSensorColor.Blue)
brick.clearScreen()
brick.showImage(images.expressionsSick)
```

## См. также

[on color detected](/reference/sensors/color-sensor/on-color-detected), [color](/reference/sensors/color)