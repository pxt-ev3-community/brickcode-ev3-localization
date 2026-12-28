# USB Serial при получении данных

Выполняет код каждый раз, когда по USB Serial приходит указанный символ-разделитель.

```sig
usbSerial.onDataReceived(usbSerial.delimiters(UsbSerialDelimiters.NewLine), function () {
	
})
```

Можно зарегистрировать до `16` различных обработчиков по разделителю. Внутри обработчика вызовите `||usbSerial:USB Serial читать строку||` или `||usbSerial:USB Serial читать до||`, чтобы прочитать сообщение из буфера.

## Параметры

- **delimiter**: [строка](/types/string), первый символ которой вызывает событие (например, `новая строка (\n)` или `,`).
- **handler**: код, который выполняется при получении разделителя.

## Пример

Считывать и выводить на экран каждую строку, отправленную подключённым устройством USB Serial.

```blocks
usbSerial.onDataReceived(usbSerial.delimiters(UsbSerialDelimiters.NewLine), function () {
    let line = usbSerial.readLine()
    brick.clearLine(1)
    brick.showString(line, 1)
})
```

## См. также

[USB Serial читать строку](/reference/usb-serial/read-line),
[USB Serial читать до](/reference/usb-serial/read-until),
[при получении строки USB Serial](/reference/usb-serial/on-line-received)

```package
usb-serial
```
