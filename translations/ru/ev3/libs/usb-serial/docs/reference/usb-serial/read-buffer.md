# USB Serial читать буфер

Считывает и удаляет до `length` байт из буфера приёма USB Serial в виде [буфера](/types/buffer).

```sig
usbSerial.readBuffer(0)
```

Передача `0` (или отрицательного числа) считывает все доступные на данный момент байты из буфера.

## Параметры

- **length**: максимальное количество считываемых байт или `0` для чтения всех байт из буфера.

## Возвращает

- [буфер](/types/buffer) со считанными байтами (может быть пустым, если данных нет).

## Пример

Считывать до `16` сырых байт всякий раз, когда доступны данные.

```blocks
loops.forever(function () {
    if (usbSerial.available() > 0) {
        let data = usbSerial.readBuffer(16)
        brick.clearLine(1)
        brick.showValue("bytes", data.length, 1)
    }
    pause(50)
})
```

## См. также

[USB Serial записать буфер](/reference/usb-serial/write-buffer),
[доступно байтов USB Serial](/reference/usb-serial/available),
[очистить буфер USB Serial](/reference/usb-serial/clear-buffer)

```package
usb-serial
```
