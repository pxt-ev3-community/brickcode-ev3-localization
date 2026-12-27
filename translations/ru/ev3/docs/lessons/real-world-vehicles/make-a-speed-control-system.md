# Система круиз-контроля

## Шаг 1 - Проектное задание @unplugged

Разработайте систему круиз-контроля, которая изменяет скорость транспортного средства по нажатию кнопки. Задайте измеримые критерии изменения скорости и времени отклика и опишите условия повторяемых испытаний.

**Продолжительность:** Более 120 мин. · **Уровень:** Средний · **Классы:** 9–11 (возраст 14–18 лет)

## Шаг 2 - Обзор официального урока

[Открыть официальный урок](https://education.lego.com/en-us/lessons/ev3-real-world-vehicles/speed-control-system/). Какая кнопка будет увеличивать скорость? А какая будет замедлять транспортное средство?

[![Открыть иллюстрированный урок LEGO Education](/static/lessons/real-world-vehicles/make-a-speed-control-system/preview.jpg)](https://education.lego.com/en-us/lessons/ev3-real-world-vehicles/speed-control-system/)

## Шаг 3 - Сборка автомобиля

Соберите приводную платформу Robot Educator по официальным [инструкциям «Приводная платформа с датчиком касания»](https://assets.education.lego.com/v3/assets/blt293eea581807678a/blt21b1ad4aeb504517/5ec6621356542b5199dba9df/ev3-touch-sensor-driving-base.pdf?locale=en-us). Используйте два датчика касания для увеличения и уменьшения скорости. Моторы подключаются к портам B (левый) и C (правый), датчики — к портам S1 и S2. Убедитесь, что датчики свободно отпускаются, а колёса вращаются без заеданий.

## Шаг 4 - Проверка одной кнопки

Используйте `||sensors:датчик касания||` на порту S1, выбрав событие **отжат**. Нажмите и отпустите датчик S1 один раз. Убедитесь, что `||brick:показать число||` отображает увеличение на 10 только после отпускания.

```blocks
let speed = 0
sensors.touch1.onEvent(ButtonEvent.Released, function () {
    speed += 10
    brick.printNumber(speed, 1)
})
```

## Шаг 5 - Проверка привода

Замените предыдущий тест. Приподнимите колёса над поверхностью. Добавьте `||motors:удержание при остановке||` и `||motors:рулевое управление||`, затем проверьте, что оба колеса вращаются вперёд в течение полсекунды и останавливаются.

```blocks
motors.largeBC.setBrake(true)
motors.largeBC.steer(0, 20, 500, MoveUnit.MilliSeconds)
```

## Шаг 6 - EV3 Lab — Увеличение скорости через переменную

Замените тестовые блоки. Выбирайте по одной версии программы за раз. Запускайте программу с нуля при приподнятых колёсах. Используйте `||variables:изменить speed на||`, чтобы каждое отпускание S1 добавляло 10 процентных пунктов. Это адаптирует событие «щёлкнут» из EV3 Lab к `ButtonEvent.Released`. Остановите программу, чтобы завершить проверку этой версии.

```blocks
let speed = 0
let previousSpeed = 0

sensors.touch1.onEvent(ButtonEvent.Released, function () {
    speed += 10
})

forever(function () {
    if (speed != previousSpeed) {
        previousSpeed = speed
        motors.largeBC.steer(0, previousSpeed)
    }
    pause(10)
})
```

## Шаг 7 - EV3 Lab — Увеличение и уменьшение скорости через переменную

Добавьте второй блок события `||sensors:датчик касания||` для S2 в режиме **отжат**, чтобы вычитать 10 из скорости. Верните заданное значение к нулю, чтобы остановить моторы. Отрицательные значения переключают движение на задний ход.

```blocks
let speed = 0
let previousSpeed = 0

sensors.touch1.onEvent(ButtonEvent.Released, function () {
    speed += 10
})

sensors.touch2.onEvent(ButtonEvent.Released, function () {
    speed -= 10
})

forever(function () {
    if (speed != previousSpeed) {
        previousSpeed = speed
        motors.largeBC.steer(0, previousSpeed)
    }
    pause(10)
})
```

## Шаг 8 - EV3 Lab — Увеличение и уменьшение скорости с переменной и выводом на экран

Вынесите оба действия в функции `||functions:accelerate||` и `||functions:decelerate||`, и выводите заданный процент на экран с помощью `||brick:показать число||`.

```blocks
let speed = 0
let previousSpeed = 0

function accelerate() {
    speed += 10
}

function decelerate() {
    speed -= 10
}

sensors.touch1.onEvent(ButtonEvent.Released, function () {
    accelerate()
})

sensors.touch2.onEvent(ButtonEvent.Released, function () {
    decelerate()
})

brick.printString("Speed (%)", 1)
brick.printNumber(0, 2)
forever(function () {
    if (speed != previousSpeed) {
        previousSpeed = speed
        motors.largeBC.steer(0, previousSpeed)
        brick.clearLine(2)
        brick.printNumber(previousSpeed, 2)
    }
    pause(10)
})
```

## Шаг 9 - MicroPython — Увеличение скорости

Для колеса диаметром 56 мм задайте начальное значение `fullSpeedMmPerSecond` равным 489. Откалибруйте это значение на своей платформе. Команда на моторы ограничена диапазоном ±100%, даже если запрашиваемая скорость продолжает расти.

Проверяйте `||sensors:датчик касания нажат?||` внутри цикла `||basic:постоянно||`. Удерживайте S1, чтобы прибавлять 10 мм/с каждые 200 мс. Остановите программу, чтобы завершить проверку версии с одной кнопкой.

```blocks
let speed = 0
let previousSpeed = 0
let fullSpeedMmPerSecond = 489

motors.largeBC.stop()
forever(function () {
    if (sensors.touch1.isPressed()) {
        speed += 10
    }
    if (speed != previousSpeed) {
        previousSpeed = speed
        motors.largeBC.steer(0, Math.round(previousSpeed * 100 / fullSpeedMmPerSecond))
    }
    pause(200)
})
```

## Шаг 10 - MicroPython — Увеличение и уменьшение скорости

Опрашивайте оба датчика блоком `||sensors:датчик касания нажат?||` и используйте `||basic:пауза||` на 200 мс. Удержание обеих кнопок сразу должно оставлять скорость без изменений.

```blocks
let speed = 0
let previousSpeed = 0
let fullSpeedMmPerSecond = 489

motors.largeBC.stop()
forever(function () {
    if (sensors.touch1.isPressed()) {
        speed += 10
    }
    if (sensors.touch2.isPressed()) {
        speed -= 10
    }
    if (speed != previousSpeed) {
        previousSpeed = speed
        motors.largeBC.steer(0, Math.round(previousSpeed * 100 / fullSpeedMmPerSecond))
    }
    pause(200)
})
```

## Шаг 11 - MicroPython — Увеличение и уменьшение скорости с выводом на экран

Используйте `||brick:показать число||` для вывода заданной скорости в мм/с и сравните её со значением, полученным делением пройденного расстояния на время.

```blocks
let speed = 0
let previousSpeed = 0
let fullSpeedMmPerSecond = 489

motors.largeBC.stop()
brick.printString("Speed (mm/s)", 1)
brick.printNumber(0, 2)
forever(function () {
    if (sensors.touch1.isPressed()) {
        speed += 10
    }
    if (sensors.touch2.isPressed()) {
        speed -= 10
    }
    if (speed != previousSpeed) {
        previousSpeed = speed
        motors.largeBC.steer(0, Math.round(previousSpeed * 100 / fullSpeedMmPerSecond))
        brick.clearLine(2)
        brick.printNumber(previousSpeed, 2)
    }
    pause(200)
})
```

## Шаг 12 - Проверьте всю программу

Перед загрузкой проверьте всю выбранную версию целиком. Проверьте порты моторов B/C, порты датчиков S1/S2, срабатывание событий, калибровку скорости и условия испытаний. Затем загрузите программу и протестируйте её на модели EV3.

В подсказке показана итоговая версия MicroPython с выводом на экран. Для остальных вариантов используйте готовые программы из шагов 6–10.

```blocks
let speed = 0
let previousSpeed = 0
let fullSpeedMmPerSecond = 489

motors.largeBC.stop()
brick.printString("Speed (mm/s)", 1)
brick.printNumber(0, 2)
forever(function () {
    if (sensors.touch1.isPressed()) {
        speed += 10
    }
    if (sensors.touch2.isPressed()) {
        speed -= 10
    }
    if (speed != previousSpeed) {
        previousSpeed = speed
        motors.largeBC.steer(0, Math.round(previousSpeed * 100 / fullSpeedMmPerSecond))
        brick.clearLine(2)
        brick.printNumber(previousSpeed, 2)
    }
    pause(200)
})
```

## Шаг 13 - Тестирование и улучшение

При приподнятых колёсах сравните короткие и длинные нажатия. Проверяйте S2 только в тех версиях, где этот датчик используется. Сверяйте запрашиваемое значение на экране в версиях с дисплеем. Остановите программу перед тем, как опускать модель на поверхность. Уточните калибровку по результатам измерений на собранной платформе.

### Источник

Адаптировано из урока LEGO® Education MINDSTORMS® EV3 [Система круиз-контроля](https://education.lego.com/en-us/lessons/ev3-real-world-vehicles/speed-control-system/).
