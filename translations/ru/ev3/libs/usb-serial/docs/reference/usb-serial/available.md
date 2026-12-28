# доступно байтов USB Serial

Получает количество непрочитанных байт, находящихся в буфере приёма USB Serial.

```sig
usbSerial.available()
```

## Возвращает

- [число](/types/number) от `0` до `8192`, обозначающее количество непрочитанных байт в буфере.

## Пример

Показать количество байт в буфере приёма в 1-й строке экрана.

```blocks
loops.forever(function () {
    brick.clearLine(1)
    brick.showValue("RX buf", usbSerial.available(), 1)
    pause(50)
})
```

## См. также

[USB Serial читать буфер](/reference/usb-serial/read-buffer),
[USB Serial читать текст](/reference/usb-serial/read-string),
[очистить буфер USB Serial](/reference/usb-serial/clear-buffer)

```package
usb-serial
```
