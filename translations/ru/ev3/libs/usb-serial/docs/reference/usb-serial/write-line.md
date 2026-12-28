# USB Serial записать строку

Отправляет строку текста с завершающим символом новой строки (`\n`) на подключённое устройство USB Serial.

```sig
usbSerial.writeLine("")
```

## Параметры

- **text**: [строка](/types/string) для отправки по USB Serial.

## Пример

Отправить `"LED1"` при нажатии кнопки «Вверх».

```blocks
brick.buttonUp.onEvent(ButtonEvent.Pressed, function () {
    usbSerial.writeLine("LED1")
})
```

## См. также

[USB Serial записать текст](/reference/usb-serial/write-string),
[USB Serial записать значение](/reference/usb-serial/write-value),
[USB Serial читать строку](/reference/usb-serial/read-line)

```package
usb-serial
```
