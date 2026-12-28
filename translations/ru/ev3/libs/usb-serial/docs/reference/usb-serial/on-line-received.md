# при получении строки USB Serial

Выполняет код с полученной строкой каждый раз, когда по USB Serial поступает сообщение, завершающееся символом новой строки (`\n`).

```sig
usbSerial.onLineReceived(function (line) {
	
})
```

Этот обработчик автоматически извлекает все полные строки с завершением `\n` из буфера приёма и передаёт каждую строку (без `\r\n`) в параметр `line`.

## Параметры

- **handler**: код, выполняемый для каждой входящей строки; получает `line` как [строку](/types/string).

## Пример

Показать последнюю строку, полученную от устройства USB Serial, в 1-й строке экрана.

```blocks
usbSerial.onLineReceived(function (line) {
    brick.clearLine(1)
    brick.showString(line, 1)
})
```

## См. также

[USB Serial при получении данных](/reference/usb-serial/on-data-received),
[USB Serial читать строку](/reference/usb-serial/read-line),
[USB Serial читать до](/reference/usb-serial/read-until)

```package
usb-serial
```
