# отключить USB Serial

Закрывает активное соединение USB Serial и приостанавливает фоновое автоподключение.

```sig
usbSerial.disconnect()
```

Автоподключение остаётся приостановленным до повторного вызова `||usbSerial:подключить USB Serial||`.

## Пример

Отключиться от устройства USB Serial при нажатии кнопки «Вниз».

```blocks
brick.buttonDown.onEvent(ButtonEvent.Pressed, function () {
    usbSerial.disconnect()
})
```

## См. также

[подключить USB Serial](/reference/usb-serial/connect),
[USB Serial подключён](/reference/usb-serial/is-connected),
[статус USB Serial](/reference/usb-serial/status)

```package
usb-serial
```
