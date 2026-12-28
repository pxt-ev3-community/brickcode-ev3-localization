# статус USB Serial

Получает текущее состояние соединения хост-драйвера USB Serial.

```sig
usbSerial.status()
```

## Возвращает

- значение `UsbSerialStatus`: `Disconnected` (`0`), `Searching` (`1`), `Connected` (`2`) или `Error` (`3`).

## Пример

Проверить, возникла ли ошибка в драйвере USB Serial, и вывести диагностическую информацию на экран.

```blocks
if (usbSerial.status() == UsbSerialStatus.Error) {
    brick.clearLine(1)
    brick.showString(usbSerial.deviceInfo(), 1)
}
```

## См. также

[USB Serial подключён](/reference/usb-serial/is-connected),
[сведения об устройстве USB Serial](/reference/usb-serial/device-info),
[подключить USB Serial](/reference/usb-serial/connect)

```package
usb-serial
```
