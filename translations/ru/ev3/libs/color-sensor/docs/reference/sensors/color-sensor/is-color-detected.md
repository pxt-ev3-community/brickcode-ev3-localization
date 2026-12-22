# Is Color Detected

Checks the color is detected

```sig
let b = sensors.color1.isColorDetected(ColorSensorColor.Blue)
```

The [color](/reference/sensors/color) you choose to look for is one of the colors that the sensor can detect. Если вы хотите использовать цвета для отслеживания, то лучше использовать цвет, который является одинаковым или очень близким к тому, что датчик обнаруживает.

## Параметры

* **color**: the [color](/reference/sensors/color) to watch for.

## Пример

Wait for the sensor to see `blue`. Then, show an expression on the screen.

```blocks
brick.showString("Waiting for blue", 1)
while(!sensors.color1.isColorDetected(ColorSensorColor.Blue)) {
    pause(20)
}
brick.clearScreen()
brick.showImage(images.expressionsSick)
```

## См. также

[on color detected](/reference/sensors/color-sensor/on-color-detected), [color](/reference/sensors/color)