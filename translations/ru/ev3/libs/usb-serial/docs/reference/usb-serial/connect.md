# подключить USB Serial

Устанавливает скорость передачи данных, включает фоновое автоподключение и соединяется с устройством USB Serial через порт USB-A Host контроллера @boardname@.

```sig
usbSerial.connect(UsbSerialBaudRate.Baud115200)
```

Если устройство USB Serial уже подключено, вызов `||usbSerial:подключить USB Serial||` сразу обновляет скорость линии. Если устройство подключить позже или отключить и снова подключить, фоновый менеджер автоматически переподключается каждые `500` мс до вызова `||usbSerial:отключить USB Serial||`.

## Параметры

- **baudRate**: скорость последовательного порта (`115200`, `57600`, `38400`, `19200` или `9600` в блоках; любое значение от `300` до `3000000` в JavaScript). Для мостов USB-UART (`CP210x`, `CH340`, `FTDI`) она должна совпадать со скоростью прошивки устройства; для нативных устройств USB CDC-ACM (`OpenMV`, `Raspberry Pi Pico`, `BBC micro:bit`) достаточно значения по умолчанию `115200`.

## Пример

Подключиться на скорости `115200` бод и вывести сведения об обнаруженном устройстве на экран контроллера.

```blocks
usbSerial.connect(UsbSerialBaudRate.Baud115200)
brick.clearLine(1)
brick.showString(usbSerial.deviceInfo(), 1)
```

## См. также

[отключить USB Serial](/reference/usb-serial/disconnect),
[USB Serial подключён](/reference/usb-serial/is-connected),
[статус USB Serial](/reference/usb-serial/status),
[сведения об устройстве USB Serial](/reference/usb-serial/device-info)

```package
usb-serial
```
