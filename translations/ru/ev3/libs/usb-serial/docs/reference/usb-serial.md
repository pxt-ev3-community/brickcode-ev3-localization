# USB Serial

Отправка и приём последовательных данных с внешних USB-устройств (USB CDC ACM и адаптеров USB-UART), подключённых к боковому порту **USB-A Host** контроллера @boardname@.

## Настройка

```cards
usbSerial.connect(UsbSerialBaudRate.Baud115200)
usbSerial.disconnect()
usbSerial.isConnected()
usbSerial.status()
usbSerial.statusValue(UsbSerialStatus.Connected)
usbSerial.deviceInfo()
```

## Запись

```cards
usbSerial.writeLine("hello")
usbSerial.writeNumber(0)
usbSerial.writeValue("x", 0)
usbSerial.writeString("hi")
usbSerial.writeNumbers([0, 1])
usbSerial.writeBuffer(control.createBuffer(4))
```

## Чтение

```cards
usbSerial.onDataReceived(usbSerial.delimiters(UsbSerialDelimiters.NewLine), function () {
    brick.clearLine(1)
    brick.showString(usbSerial.readLine(), 1)
})
usbSerial.onLineReceived(function (line) {
    brick.clearLine(1)
    brick.showString(line, 1)
})
usbSerial.readLine()
usbSerial.readUntil(usbSerial.delimiters(UsbSerialDelimiters.Comma))
usbSerial.readString()
usbSerial.readBuffer(0)
usbSerial.available()
usbSerial.clearBuffer()
```

## Подключение и настройка

1. Подключите устройство USB Serial (например, Arduino, BBC micro:bit, Raspberry Pi Pico, NodeMCU, ESP32, STM32, OpenCM9.04 или адаптер USB-UART CH9102 / CP210x / CH340 / FTDI) к боковому порту **USB-A Host** на контроллере @boardname@ (рядом со слотом microSD), а не к верхнему порту **PC** Mini-USB.
2. При необходимости вызовите `||usbSerial:подключить USB Serial||`, чтобы выбрать скорость передачи данных (по умолчанию `115200`). Фоновое автоподключение и повторное подключение при «горячем» подключении работают автоматически.
3. Считывайте входящие строки с помощью `||usbSerial:USB Serial при получении данных||` / `||usbSerial:USB Serial читать строку||` и отправляйте команды блоком `||usbSerial:USB Serial записать строку||`.

### ~ hint

#### Поддерживаемые протоколы USB

- **USB CDC ACM**: устройства с нативным виртуальным COM-портом USB (BBC micro:bit, Arduino, Raspberry Pi Pico, NodeMCU / ESP32 с CH9102, STM32, OpenCM9.04, OpenMV, LEGO SPIKE Essential, ESP32-S2/S3 и др.)
- **CP210x**: мосты USB-UART Silicon Labs (CP2102 NodeMCU / ESP32 и др.)
- **CH340 / CH341**: мосты USB-UART WCH (клоны Arduino, Wemos D1 mini, ESP32-CAM и др.)
- **FTDI**: мосты USB-UART FT232 / FT2232 (клоны Arduino на FT232RL, адаптеры USB-TTL и др.)

### ~

## Ограничения

- Кольцевой буфер приёма вмещает до `8192` байт (при переполнении старые непрочитанные байты перезаписываются).
- Одновременно можно зарегистрировать до `16` различных обработчиков событий по разделителю.

### ~ reminder

#### Питание и скорость порта USB-A Host

Боковой порт **USB-A Host** контроллера @boardname@ работает по стандарту **USB 1.1 (`12` Мбит/с)** и обеспечивает питание **`5` В до `500` мА**. Питайте мощные нагрузки (например, сервоприводы или моторы) от отдельного источника `5` В с общим проводом `GND`, чтобы избежать просадок напряжения и обрывов USB.

### ~

## Примеры

### OpenMV H7 (отслеживание цвета + управление RGB-светодиодом)

На OpenMV H7 (прошивка `v5.0.1`, файл `main.py` сохранён на камеру): отслеживает самый крупный круглый красный объект через API `csi`, отправляет `x,y,fps\n` на @boardname@ и переключает встроенный RGB-светодиод по командам `R`, `G`, `B`, `OFF`.

https://youtu.be/X5ZRSgeiwOQ

```python-ignore
import csi, time, pyb

csi0 = csi.CSI()
csi0.reset()
csi0.pixformat(csi.RGB565)
csi0.framesize(csi.QQVGA)  # 160x120
csi0.snapshot(time=500)    # skip frames (replaces skip_frames)
csi0.auto_whitebal(False)
csi0.auto_gain(False)

usb = pyb.USB_VCP()
leds = (pyb.LED(1), pyb.LED(2), pyb.LED(3))  # Red, Green, Blue
clock = time.clock()

RED_THRESHOLD = (5, 95, 7, 25, 2, 25)

MIN_PIXELS = 60
MIN_AREA = 80
MIN_ROUNDNESS = 0.55


def set_led(r, g, b):
    leds[0].on() if r else leds[0].off()
    leds[1].on() if g else leds[1].off()
    leds[2].on() if b else leds[2].off()


def pick_ball(blobs):
    candidates = []
    for b in blobs:
        aspect = b.w / max(1, b.h)
        if aspect < 0.55 or aspect > 1.8:
            continue
        if hasattr(b, "roundness") and b.roundness < MIN_ROUNDNESS:
            continue
        candidates.append(b)
    if not candidates:
        return None
    return max(candidates, key=lambda b: b.pixels)


rx_buf = bytearray()

while True:
    clock.tick()
    img = csi0.snapshot()

    blobs = img.find_blobs(
        [RED_THRESHOLD],
        pixels_threshold=MIN_PIXELS,
        area_threshold=MIN_AREA,
        merge=True,
    )

    cx, cy = -1, -1
    ball = pick_ball(blobs)
    if ball is not None:
        cx, cy = ball.cx, ball.cy

    while usb.any():
        chunk = usb.read(usb.any())
        if chunk:
            rx_buf.extend(chunk)
            while b"\n" in rx_buf:
                line, _, rest = rx_buf.partition(b"\n")
                rx_buf = bytearray(rest)
                cmd = line.strip().upper()
                if cmd == b"OFF":
                    set_led(0, 0, 0)
                elif cmd == b"R":
                    set_led(1, 0, 0)
                elif cmd == b"G":
                    set_led(0, 1, 0)
                elif cmd == b"B":
                    set_led(0, 0, 1)

    if usb.isconnected():
        try:
            print("%d,%d,%d" % (cx, cy, int(clock.fps())))
        except OSError:
            pass
```

На @boardname@:

```blocks
let lastLine = ""

usbSerial.onDataReceived(usbSerial.delimiters(UsbSerialDelimiters.NewLine), function () {
    lastLine = usbSerial.readLine()
})

usbSerial.connect(UsbSerialBaudRate.Baud115200)

brick.buttonLeft.onEvent(ButtonEvent.Pressed, function () {
    usbSerial.writeLine("R")
})

brick.buttonUp.onEvent(ButtonEvent.Pressed, function () {
    usbSerial.writeLine("G")
})

brick.buttonRight.onEvent(ButtonEvent.Pressed, function () {
    usbSerial.writeLine("B")
})

brick.buttonDown.onEvent(ButtonEvent.Pressed, function () {
    usbSerial.writeLine("OFF")
})

loops.forever(function () {
    if (!usbSerial.isConnected()) {
        brick.clearLines([1, 2])
        brick.showString("Waiting for USB...", 1)
        brick.showString(usbSerial.deviceInfo(), 2)
        pause(300)
        return
    }

    let parts = lastLine.split(",")
    if (parts.length >= 3) {
        brick.clearLines([1, 2])
        brick.showString("Obj X:" + parts[0] + " Y:" + parts[1], 1)
        brick.showString("FPS:" + parts[2], 2)
    } else {
        brick.clearLines([1, 2])
        brick.showString("USB OK buf:" + usbSerial.available(), 1)
        brick.showString(usbSerial.deviceInfo(), 2)
    }
    pause(50)
})
```

### BBC micro:bit (значки, телеметрия и кнопки)

На BBC micro:bit (скорость `115200` бод через USB DAPLink): отображает значки, стрелки или столбиковую диаграмму освещённости по командам от @boardname@ (`HEART`, `HAPPY`, `LEFT`, `RIGHT`, `TEMP`) и отправляет обратно телеметрию температуры/освещённости, а также события `BTN_A`, `BTN_B`, `BTN_AB` и `SHAKE`.

https://youtu.be/oVaGssApdJk

```ts-ignore
let cmd = ""

serial.redirectToUSB()

serial.onDataReceived(serial.delimiters(Delimiters.NewLine), function () {
    cmd = serial.readUntil(serial.delimiters(Delimiters.NewLine))
    if (cmd == "HEART") {
        basic.showIcon(IconNames.Heart)
        serial.writeLine("ICON:HEART")
    } else if (cmd == "HAPPY") {
        basic.showIcon(IconNames.Happy)
        serial.writeLine("ICON:HAPPY")
    } else if (cmd == "LEFT") {
        basic.showArrow(ArrowNames.West)
        serial.writeLine("ARROW:LEFT")
    } else if (cmd == "RIGHT") {
        basic.showArrow(ArrowNames.East)
        serial.writeLine("ARROW:RIGHT")
    } else if (cmd == "TEMP") {
        led.plotBarGraph(input.lightLevel(), 255)
        serial.writeLine("T:" + input.temperature() + " L:" + input.lightLevel())
    } else {
        basic.showString(cmd)
        serial.writeLine("ECHO:" + cmd)
    }
})

input.onButtonPressed(Button.A, function () {
    basic.showString("A")
    serial.writeLine("BTN_A")
})

input.onButtonPressed(Button.B, function () {
    basic.showString("B")
    serial.writeLine("BTN_B")
})

input.onButtonPressed(Button.AB, function () {
    basic.clearScreen()
    serial.writeLine("BTN_AB")
})

input.onGesture(Gesture.Shake, function () {
    basic.showIcon(IconNames.Skull)
    serial.writeLine("SHAKE")
})

basic.showIcon(IconNames.Yes)
serial.writeLine("MB_READY")
```

На @boardname@:

```blocks
let lastLine = ""
let lastTx = ""
let rxCount = 0

usbSerial.onDataReceived(usbSerial.delimiters(UsbSerialDelimiters.NewLine), function () {
    lastLine = usbSerial.readLine()
    rxCount += 1
    if (lastLine == "SHAKE") {
        brick.setStatusLight(StatusLight.RedFlash)
    } else if (lastLine == "BTN_A") {
        brick.setStatusLight(StatusLight.Green)
    } else if (lastLine == "BTN_B") {
        brick.setStatusLight(StatusLight.Orange)
    } else {
        brick.setStatusLight(StatusLight.GreenPulse)
    }
})

usbSerial.connect(UsbSerialBaudRate.Baud115200)

brick.buttonUp.onEvent(ButtonEvent.Pressed, function () {
    lastTx = "HEART"
    usbSerial.writeLine(lastTx)
})

brick.buttonDown.onEvent(ButtonEvent.Pressed, function () {
    lastTx = "HAPPY"
    usbSerial.writeLine(lastTx)
})

brick.buttonLeft.onEvent(ButtonEvent.Pressed, function () {
    lastTx = "LEFT"
    usbSerial.writeLine(lastTx)
})

brick.buttonRight.onEvent(ButtonEvent.Pressed, function () {
    lastTx = "RIGHT"
    usbSerial.writeLine(lastTx)
})

brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    lastTx = "TEMP"
    usbSerial.writeLine(lastTx)
})

loops.forever(function () {
    if (!usbSerial.isConnected()) {
        brick.clearLines([1, 2, 3, 4])
        brick.showString("Waiting for USB...", 1)
        brick.showString(usbSerial.deviceInfo(), 2)
        pause(300)
        return
    }

    brick.clearLines([1, 2, 3, 4])
    brick.showString(usbSerial.deviceInfo(), 1)
    brick.showString("TX: " + lastTx, 2)
    brick.showString("RX: " + lastLine, 3)
    brick.showString("PKT: " + rxCount, 4)
    pause(100)
})
```

### Raspberry Pi Pico (светодиод и кнопка)

На Raspberry Pi Pico (CircuitPython `code.py` на накопителе `CIRCUITPY`): управляет светодиодом на `GP16` по командам `ON` / `OFF` / `TOGGLE` от @boardname@ и отправляет `BTN_GP15` при нажатии кнопки на `GP15` (`Pull.UP`, замыкание на `GND`).

https://youtu.be/eSdtMGVs5fM

```python-ignore
import time
import sys
import board
import digitalio
import supervisor

led = digitalio.DigitalInOut(board.GP16)
led.direction = digitalio.Direction.OUTPUT
led.value = False

btn = digitalio.DigitalInOut(board.GP15)
btn.direction = digitalio.Direction.INPUT
btn.pull = digitalio.Pull.UP

last_pressed = False

while True:
    while supervisor.runtime.serial_bytes_available:
        line = sys.stdin.readline().strip()
        if line == "ON":
            led.value = True
            print("LED:ON")
        elif line == "OFF":
            led.value = False
            print("LED:OFF")
        elif line == "TOGGLE":
            led.value = not led.value
            print("LED:ON" if led.value else "LED:OFF")

    pressed = not btn.value
    if pressed and not last_pressed:
        print("BTN_GP15")
        time.sleep(0.05)
    last_pressed = pressed

    time.sleep(0.02)
```

На @boardname@:

```blocks
let lastLine = ""
let lastTx = ""
let rxCount = 0
let ev3Light = false

usbSerial.onDataReceived(usbSerial.delimiters(UsbSerialDelimiters.NewLine), function () {
    lastLine = usbSerial.readLine()
    rxCount += 1
    if (lastLine == "BTN_GP15") {
        ev3Light = !ev3Light
        if (ev3Light) {
            brick.setStatusLight(StatusLight.Red)
        } else {
            brick.setStatusLight(StatusLight.Off)
        }
    } else if (lastLine == "LED:ON") {
        brick.setStatusLight(StatusLight.Green)
    } else if (lastLine == "LED:OFF") {
        brick.setStatusLight(StatusLight.Off)
    }
})

usbSerial.connect(UsbSerialBaudRate.Baud115200)

brick.buttonUp.onEvent(ButtonEvent.Pressed, function () {
    lastTx = "ON"
    usbSerial.writeLine(lastTx)
})

brick.buttonDown.onEvent(ButtonEvent.Pressed, function () {
    lastTx = "OFF"
    usbSerial.writeLine(lastTx)
})

brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    lastTx = "TOGGLE"
    usbSerial.writeLine(lastTx)
})

loops.forever(function () {
    if (!usbSerial.isConnected()) {
        brick.clearLines([1, 2, 3, 4])
        brick.showString("Waiting for USB...", 1)
        brick.showString(usbSerial.deviceInfo(), 2)
        pause(300)
        return
    }

    brick.clearLines([1, 2, 3, 4])
    brick.showString(usbSerial.deviceInfo(), 1)
    brick.showString("TX: " + lastTx, 2)
    brick.showString("RX: " + lastLine, 3)
    brick.showString("PKT: " + rxCount, 4)
    pause(100)
})
```

### Arduino Uno (потенциометр и Geekservo 360)

На Arduino Uno (скорость `115200` бод): считывает потенциометр на входе `A0`, преобразует значение в скорость мотора `-100..100` (мёртвая зона `±8`), отправляет её на @boardname@ каждые `50` мс и управляет сервоприводом постоянного вращения Geekservo 360 на выводе `9` (`0` = влево, `180` = вправо, `90` = стоп) по командам `L` / `R` / `S`.

https://youtu.be/OHOQxhWyjeE

```cpp
#include <Servo.h>

Servo geekServo;

const int POT_PIN = A0;
const int SERVO_PIN = 9;

String rxBuf = "";
unsigned long lastSendMs = 0;

void setup() {
  Serial.begin(115200);
  geekServo.attach(SERVO_PIN);
  geekServo.write(90); // stop for 360 continuous rotation servo
}

void loop() {
  while (Serial.available() > 0) {
    char c = (char)Serial.read();
    if (c == '\n' || c == '\r') {
      rxBuf.trim();
      if (rxBuf == "L") {
        geekServo.write(0);
      } else if (rxBuf == "R") {
        geekServo.write(180);
      } else if (rxBuf == "S") {
        geekServo.write(90);
      }
      rxBuf = "";
    } else {
      rxBuf += c;
    }
  }

  unsigned long now = millis();
  if (now - lastSendMs >= 50) {
    lastSendMs = now;
    int raw = analogRead(POT_PIN);
    int speed = map(raw, 0, 1023, -100, 100);
    if (speed > -8 && speed < 8) {
      speed = 0;
    }
    Serial.println(speed);
  }
}
```

На @boardname@:

```blocks
let lastLine = ""
let speed = 0

usbSerial.onDataReceived(usbSerial.delimiters(UsbSerialDelimiters.NewLine), function () {
    lastLine = usbSerial.readLine()
    speed = parseInt(lastLine)
    if (speed >= -100 && speed <= 100) {
        if (speed == 0) {
            motors.largeB.stop()
        } else {
            motors.largeB.run(speed)
        }
    } else {
        speed = 0
        motors.largeB.stop()
    }
})

usbSerial.connect(UsbSerialBaudRate.Baud115200)

brick.buttonLeft.onEvent(ButtonEvent.Pressed, function () {
    usbSerial.writeLine("L")
})

brick.buttonRight.onEvent(ButtonEvent.Pressed, function () {
    usbSerial.writeLine("R")
})

brick.buttonDown.onEvent(ButtonEvent.Pressed, function () {
    usbSerial.writeLine("S")
})

loops.forever(function () {
    if (!usbSerial.isConnected()) {
        motors.largeB.stop()
        brick.clearLines([1, 2])
        brick.showString("Waiting for USB...", 1)
        brick.showString(usbSerial.deviceInfo(), 2)
        pause(300)
        return
    }

    brick.clearLines([1, 2])
    brick.showString(usbSerial.deviceInfo(), 1)
    brick.showString("Motor B: " + speed + "%", 2)
    pause(50)
})
```

## См. также

[подключить USB Serial](/reference/usb-serial/connect),
[отключить USB Serial](/reference/usb-serial/disconnect),
[USB Serial подключён](/reference/usb-serial/is-connected),
[статус USB Serial](/reference/usb-serial/status),
[сведения об устройстве USB Serial](/reference/usb-serial/device-info),
[USB Serial записать строку](/reference/usb-serial/write-line),
[USB Serial записать число](/reference/usb-serial/write-number),
[USB Serial записать значение](/reference/usb-serial/write-value),
[USB Serial записать текст](/reference/usb-serial/write-string),
[USB Serial записать числа](/reference/usb-serial/write-numbers),
[USB Serial записать буфер](/reference/usb-serial/write-buffer),
[USB Serial читать строку](/reference/usb-serial/read-line),
[USB Serial читать до](/reference/usb-serial/read-until),
[USB Serial при получении данных](/reference/usb-serial/on-data-received),
[при получении строки USB Serial](/reference/usb-serial/on-line-received),
[USB Serial читать текст](/reference/usb-serial/read-string),
[USB Serial читать буфер](/reference/usb-serial/read-buffer),
[доступно байтов USB Serial](/reference/usb-serial/available),
[очистить буфер USB Serial](/reference/usb-serial/clear-buffer)

```package
usb-serial
```
