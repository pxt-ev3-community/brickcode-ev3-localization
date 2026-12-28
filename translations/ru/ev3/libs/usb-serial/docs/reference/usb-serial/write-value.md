# USB Serial записать значение

Отправляет строку вида `name:value` на подключённое устройство USB Serial.

```sig
usbSerial.writeValue("x", 0)
```

## Параметры

- **name**: [строка](/types/string) с названием значения (если пустая, отправляются только число и символ новой строки).
- **value**: [число](/types/number) для отправки.

## Пример

Передавать расстояние от ультразвукового датчика каждые `100` мс.

```blocks
loops.forever(function () {
    usbSerial.writeValue("dist", sensors.ultrasonic1.distance())
    pause(100)
})
```

## См. также

[USB Serial записать число](/reference/usb-serial/write-number),
[USB Serial записать строку](/reference/usb-serial/write-line),
[USB Serial записать числа](/reference/usb-serial/write-numbers)

```package
usb-serial
```
