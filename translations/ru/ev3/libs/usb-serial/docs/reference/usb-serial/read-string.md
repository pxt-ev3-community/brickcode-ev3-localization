# USB Serial читать текст

Считывает и удаляет все накопленные байты из буфера приёма USB Serial в виде строки.

```sig
usbSerial.readString()
```

## Возвращает

- [строка](/types/string), содержащая все накопленные байты, или `""`, если буфер пуст.

## Пример

Выводить любой накопленный текст, полученный по USB Serial, каждые `100` мс.

```blocks
loops.forever(function () {
    let text = usbSerial.readString()
    if (text.length > 0) {
        brick.clearLine(1)
        brick.showString(text, 1)
    }
    pause(100)
})
```

## См. также

[USB Serial читать строку](/reference/usb-serial/read-line),
[USB Serial читать до](/reference/usb-serial/read-until),
[USB Serial читать буфер](/reference/usb-serial/read-buffer)

```package
usb-serial
```
