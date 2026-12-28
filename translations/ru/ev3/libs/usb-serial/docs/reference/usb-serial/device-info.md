# сведения об устройстве USB Serial

Получает диагностический текст или `VID:PID` и путь к устройству последней попытки подключения USB Serial.

```sig
usbSerial.deviceInfo()
```

## Возвращает

- [строка](/types/string), описывающая подключённый чип и USB-устройство (например, `"CDC-ACM 37c5:1204 /dev/bus/usb/001/002"`), `"no usb serial device"` или причину ошибки.

## Пример

Вывести диагностическую строку USB Serial в 1-й строке экрана контроллера.

```blocks
loops.forever(function () {
    brick.clearLine(1)
    brick.showString(usbSerial.deviceInfo(), 1)
    pause(500)
})
```

## См. также

[статус USB Serial](/reference/usb-serial/status),
[USB Serial подключён](/reference/usb-serial/is-connected),
[подключить USB Serial](/reference/usb-serial/connect)

```package
usb-serial
```
