# USB Serial записать текст

Отправляет необработанный текст UTF-8 на подключённое устройство USB Serial без добавления символа новой строки.

```sig
usbSerial.writeString("")
```

## Параметры

- **text**: [строка](/types/string) для отправки по USB Serial.

## Пример

Отправить `"OK"` без символа новой строки.

```blocks
usbSerial.writeString("OK")
```

## См. также

[USB Serial записать строку](/reference/usb-serial/write-line),
[USB Serial записать буфер](/reference/usb-serial/write-buffer),
[USB Serial читать текст](/reference/usb-serial/read-string)

```package
usb-serial
```
