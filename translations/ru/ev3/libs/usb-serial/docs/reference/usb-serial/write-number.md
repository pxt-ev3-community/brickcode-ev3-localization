# USB Serial записать число

Отправляет число в текстовом виде на подключённое устройство USB Serial (без символа новой строки в конце).

```sig
usbSerial.writeNumber(0)
```

## Параметры

- **value**: [число](/types/number) для отправки.

## Пример

Отправить текущий угол гиродатчика с последующим переводом строки.

```blocks
usbSerial.writeNumber(sensors.gyro1.angle())
usbSerial.writeLine("")
```

## См. также

[USB Serial записать значение](/reference/usb-serial/write-value),
[USB Serial записать числа](/reference/usb-serial/write-numbers),
[USB Serial записать строку](/reference/usb-serial/write-line)

```package
usb-serial
```
