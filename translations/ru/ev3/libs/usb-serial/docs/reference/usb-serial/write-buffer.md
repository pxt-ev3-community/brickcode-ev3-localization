# USB Serial записать буфер

Отправляет [буфер](/types/buffer) сырых байтов на подключённое устройство USB Serial.

```sig
usbSerial.writeBuffer(control.createBuffer(4))
```

## Параметры

- **buf**: [буфер](/types/buffer) байтов для передачи через канал Bulk OUT.

## Пример

Отправить 4-байтовый двоичный командный пакет.

```typescript
let pkt = control.createBuffer(4)
pkt.setNumber(NumberFormat.UInt8LE, 0, 0x55)
pkt.setNumber(NumberFormat.UInt8LE, 1, 0xAA)
usbSerial.writeBuffer(pkt)
```

## См. также

[USB Serial читать буфер](/reference/usb-serial/read-buffer),
[USB Serial записать текст](/reference/usb-serial/write-string)

```package
usb-serial
```
