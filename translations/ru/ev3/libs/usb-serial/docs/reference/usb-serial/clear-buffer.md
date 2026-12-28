# очистить буфер USB Serial

Удаляет все непрочитанные байты, находящиеся в буфере приёма USB Serial.

```sig
usbSerial.clearBuffer()
```

## Пример

Очистить все старые байты из буфера при нажатии центральной кнопки.

```blocks
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    usbSerial.clearBuffer()
})
```

## См. также

[доступно байтов USB Serial](/reference/usb-serial/available),
[USB Serial читать буфер](/reference/usb-serial/read-buffer),
[USB Serial читать текст](/reference/usb-serial/read-string)

```package
usb-serial
```
