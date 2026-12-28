# сырые RGB

Получить текущие сырые значения красного, зелёного и синего света с датчика цвета в виде массива.

```sig
sensors.color1.rgbRaw()
```

Датчик переключается в режим сырых значений RGB и возвращает массив из трёх чисел `[red, green, blue]`. Эти сырые измерения полезны, когда требуется более точное различение цветов, чем дают предустановленные значения блока `||sensors:цвет||`.

## Возвращает

- [массив](/types/array) из трёх [числовых](/types/number) значений, представляющих сырые показания `[red, green, blue]`.

## Пример

Непрерывно считывать сырые значения RGB с датчика `цвета 1` и выводить их на экран контроллера.

```blocks
forever(function () {
    let rgb = sensors.color1.rgbRaw()
    brick.showValue("red", rgb[0], 1)
    brick.showValue("green", rgb[1], 2)
    brick.showValue("blue", rgb[2], 3)
})
```

## См. также

[цвет](/reference/sensors/color-sensor/color), [свет](/reference/sensors/color-sensor/light)
