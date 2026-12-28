# USB Serial записать числа

Отправляет массив чисел в виде строки со значениями через запятую, оканчивающейся символом `\n`.

```sig
usbSerial.writeNumbers([0, 1])
```

## Параметры

- **values**: [массив](/types/array) чисел для форматирования в виде `a,b,c\n`.

## Пример

Отправить углы поворота двух моторов одной строкой.

```blocks
usbSerial.writeNumbers([motors.largeB.angle(), motors.largeC.angle()])
```

## См. также

[USB Serial записать число](/reference/usb-serial/write-number),
[USB Serial записать значение](/reference/usb-serial/write-value),
[USB Serial записать строку](/reference/usb-serial/write-line)

```package
usb-serial
```
