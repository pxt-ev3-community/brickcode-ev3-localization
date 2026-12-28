# USB Serial читать строку

Считывает без блокировки одну строку, оканчивающуюся символом новой строки (`\n`), из буфера приёма USB Serial.

```sig
usbSerial.readLine()
```

Завершающие символы `\r` (для окончаний строк `\r\n`) удаляются автоматически. Если в буфере пока нет ни одной завершённой строки, возвращается пустая строка `""`.

## Возвращает

- [строка](/types/string), содержащая следующую полную строку, или `""`, если строка ещё не готова.

## Пример

Выводить каждую входящую строку внутри `||usbSerial:USB Serial при получении данных||`.

```blocks
usbSerial.onDataReceived(usbSerial.delimiters(UsbSerialDelimiters.NewLine), function () {
    brick.clearLine(1)
    brick.showString(usbSerial.readLine(), 1)
})
```

## См. также

[USB Serial при получении данных](/reference/usb-serial/on-data-received),
[при получении строки USB Serial](/reference/usb-serial/on-line-received),
[USB Serial читать до](/reference/usb-serial/read-until),
[USB Serial читать текст](/reference/usb-serial/read-string)

```package
usb-serial
```
