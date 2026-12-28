# USB Serial подключён

Проверяет, открыто ли и активно ли сейчас устройство USB Serial в порту USB-A Host контроллера @boardname@.

```sig
usbSerial.isConnected()
```

## Возвращает

- [логическое значение](/types/boolean): `true`, если устройство USB Serial подключено, и `false` в противном случае.

## Пример

Включить зелёный индикатор состояния контроллера, пока устройство USB Serial подключено.

```blocks
loops.forever(function () {
    if (usbSerial.isConnected()) {
        brick.setStatusLight(StatusLight.Green)
    } else {
        brick.setStatusLight(StatusLight.Orange)
    }
    pause(200)
})
```

## См. также

[подключить USB Serial](/reference/usb-serial/connect),
[отключить USB Serial](/reference/usb-serial/disconnect),
[статус USB Serial](/reference/usb-serial/status),
[сведения об устройстве USB Serial](/reference/usb-serial/device-info)

```package
usb-serial
```
