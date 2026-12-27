# Буфер (Buffer)

_Буфер_ (`Buffer`) — это последовательность сырых байтов фиксированного размера (от `0` до `255` на каждый байт).

## #intro

Буферы полезны при работе с двоичными данными, например с необработанными пакетами по USB Serial, файлами или низкоуровневыми командами памяти и оборудования.

В JavaScript и TypeScript буфер можно создать с помощью `control.createBuffer` или `pins.createBuffer`, а читать и записывать целые числа — методами `getNumber` и `setNumber`.

```typescript
let buf = control.createBuffer(4)
buf.setNumber(NumberFormat.UInt8LE, 0, 0x55)
buf.setNumber(NumberFormat.UInt8LE, 1, 0xAA)
let first = buf.getNumber(NumberFormat.UInt8LE, 0)
```

## См. также

[USB Serial читать буфер](/reference/usb-serial/read-buffer), [USB Serial записать буфер](/reference/usb-serial/write-buffer)
