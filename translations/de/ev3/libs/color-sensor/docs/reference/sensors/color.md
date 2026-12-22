# Farbe

Get a color that the sensor can detect that is close to the color you asked for.

```sig
sensors.color(ColorSensorColor.Blue)
```

Da der Farbsensor einige Grundfarben genau erkennen kann, kann man ihm nicht einfach den Befehl erteilen, nach einer Farbe zu suchen. Der Sensor kann einige Farbkomponenten der gesuchten Farbe erkennen. So, you can get a simple color that matches some of your color and tell the sensor to look for that.

## Parameter

- **color**: a color to match with a detectable color. The colors to choose from are:

> * `Blau`
> * `Grün`
> * `Gelb`
> * `Rot`
> * `Weiß`
> * `braun`

## Rückgabewert

- a color value that the color sensor can detect. The detectable colors are:

> * `Blau`
> * `Grün`
> * `Gelb`
> * `Rot`
> * `Weiß`
> * `braun`

## ~hint

Currently, the colors you can ask for (input colors) and the colors returned are the same.

## ~

## Beispiel

Turn the status light to `green` if the color detected by the `color 1` sensor is green.

```blocks
forever(function () {
    if (sensors.color1.color() == sensors.color(ColorSensorColor.Green)) {
        brick.setStatusLight(StatusLight.Green)
    } else {
        brick.setStatusLight(StatusLight.Orange)
    }
})
```

## Siehe auch

[color](/reference/sensors/color-sensor/color)