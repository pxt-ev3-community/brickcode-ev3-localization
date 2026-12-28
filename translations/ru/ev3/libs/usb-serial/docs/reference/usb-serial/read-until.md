# USB Serial читать до

Считывает без блокировки текст из буфера приёма USB Serial до указанного символа-разделителя.

```sig
usbSerial.readUntil(usbSerial.delimiters(UsbSerialDelimiters.Comma))
```

Найденный символ-разделитель удаляется из буфера. Если разделитель ещё не пришёл, возвращается пустая строка `""`.

## Параметры

- **delimiter**: [строка](/types/string), первый символ которой служит разделителем (или выберите стандартный из `UsbSerialDelimiters`).

## Возвращает

- [строка](/types/string), содержащая байты до разделителя, или `""`, если разделитель ещё не найден.

## Пример

Считывать значения, разделённые запятыми, по мере их поступления.

```blocks
usbSerial.onDataReceived(usbSerial.delimiters(UsbSerialDelimiters.Comma), function () {
    let part = usbSerial.readUntil(usbSerial.delimiters(UsbSerialDelimiters.Comma))
    brick.clearLine(1)
    brick.showString(part, 1)
})
```

## См. также

[USB Serial читать строку](/reference/usb-serial/read-line),
[USB Serial при получении данных](/reference/usb-serial/on-data-received),
[USB Serial читать текст](/reference/usb-serial/read-string)

```package
usb-serial
```
