# Создайте чертёжный станок с ЧПУ

## Шаг 1 — Задание на проектирование @unplugged

Спроектируйте, соберите и запрограммируйте станок, который точно рисует узор и может его повторить. Определите измеримые критерии успеха и ограничения конструкции. Сделайте первоначальный эскиз и объясните, почему он может соответствовать заданию.

**Продолжительность:** 120+ мин. · **Уровень:** средний · **Классы:** 9–12 (14–18 лет)

![Создайте чертёжный станок с ЧПУ](/static/lessons/cim/make-a-cnc-drawing-machine/cover.jpg)

## Шаг 2 — Посмотрите видео урока @unplugged

[![Посмотреть официальное видео урока «Создайте чертёжный станок с ЧПУ»](/static/lessons/cim/make-a-cnc-drawing-machine/video.jpg)](https://legoeducation.23video.com/v.ihtml/player.html?autoMute=0\&autoPlay=0\&hideBigPlay=1\&photo_id=50473411\&showDescriptions=0\&source=embed\&token=bf9b5bf038fbaee7a4433e2d47d693b5)

[Откройте официальную страницу урока LEGO® Education](https://education.lego.com/en-us/lessons/ev3-cim/make-a-cnc-drawing-machine/)

## Шаг 3 — Соберите прототип @unplugged

Соберите модель по официальной [инструкции по сборке рычага с держателем ручки](https://assets.education.lego.com/v3/assets/blt293eea581807678a/blt913484aaa8bd7f84/5ec69d277976043edd42a60c/pen-arm-bi.pdf?locale=en-us). Изучите возможное решение на этой модели, затем нарисуйте эскиз как минимум одного альтернативного механизма, который может соответствовать заданию.

## Шаг 4 — Спланируйте повторяемое испытание

Определите начальное положение, предмет, маршрут, цель и измеряемые параметры. Подготовьте таблицу результатов как минимум для трёх испытаний. Сохраняйте одинаковые условия, чтобы сравнить результаты.

## Шаг 5 — Соберите и сравните прототипы

Соберите два варианта механизма или компоновки. Отметьте достоинства и недостатки каждого варианта. Сравните их по своим критериям и выберите один для доработки. Воспользуйтесь симулятором слева, чтобы изучить доступную модель и её движение; отметьте, какие части вашей реальной конструкции она представляет.

## Шаг 6 — Запишите исходные результаты

Запустите выбранный прототип как минимум три раза, не меняя настройки. Для каждого испытания запишите результат и этап, на котором произошёл сбой, если он был. Сравните фактические результаты с ожидаемыми.

## Шаг 7 — Задайте начальный угол

Задайте общую исходную точку отсчёта гироскопа для рычага, прежде чем создавать вспомогательные функции перемещения ручки и рычага.

```blocks
let gyroZero = 0
```

## Шаг 8 — Перемещайте ручку

Управляйте перемещением ручки относительно показаний энкодера мотора. Сравнивайте целевое значение с блоком `||motors:угол||` и используйте `||motors:запустить||` только при ненулевом перемещении.

```blocks
function movePen(target: number) {
    let travel = target - motors.largeC.angle()
    if (travel != 0) {
        motors.largeC.run(5, travel, MoveUnit.Degrees)
    }
    pause(1000)
}
```

## Шаг 9 — Поворачивайте рычаг по показаниям гироскопа

Используйте блок `||sensors:угол гироскопа||` на S2 для поворота рычага в обе стороны. Используйте `||control:таймер 1 сброс||`, чтобы запустить пятисекундный контроль времени: если поворот не завершён, система остановится и выведет сообщение о необходимости проверить датчик.

В подсказке для справки приведены предыдущие блоки. Добавьте в конце только новые определения.

```blocks
let gyroZero = 0

function movePen(target: number) {
    let travel = target - motors.largeC.angle()
    if (travel != 0) {
        motors.largeC.run(5, travel, MoveUnit.Degrees)
    }
    pause(1000)
}

function turnArm(target: number) {
    control.timer1.reset()
    if (sensors.gyro2.angle() - gyroZero < target) {
        motors.largeB.run(10)
        while (sensors.gyro2.angle() - gyroZero < target && control.timer1.millis() < 5000) {
            pause(10)
        }
    } else if (sensors.gyro2.angle() - gyroZero > target) {
        motors.largeB.run(-10)
        while (sensors.gyro2.angle() - gyroZero > target && control.timer1.millis() < 5000) {
            pause(10)
        }
    }
    motors.largeB.stop()
    if (control.timer1.millis() >= 5000) {
        movePen(25)
        brick.setStatusLight(StatusLight.RedFlash)
        brick.printString("CHECK GYRO S2", 1)
        while (true) {
            pause(1000)
        }
    }
}
```

## Шаг 10 — Нарисуйте повторяемый узор

Сохраните начальный `||sensors:угол гироскопа||`, затем чередуйте углы поворота рычага с подъёмом и опусканием ручки, чтобы нанести образец узора.

В подсказке для справки приведены предыдущие блоки. Добавьте в конце только новые определения.

```blocks
let gyroZero = 0

function movePen(target: number) {
    let travel = target - motors.largeC.angle()
    if (travel != 0) {
        motors.largeC.run(5, travel, MoveUnit.Degrees)
    }
    pause(1000)
}

function turnArm(target: number) {
    control.timer1.reset()
    if (sensors.gyro2.angle() - gyroZero < target) {
        motors.largeB.run(10)
        while (sensors.gyro2.angle() - gyroZero < target && control.timer1.millis() < 5000) {
            pause(10)
        }
    } else if (sensors.gyro2.angle() - gyroZero > target) {
        motors.largeB.run(-10)
        while (sensors.gyro2.angle() - gyroZero > target && control.timer1.millis() < 5000) {
            pause(10)
        }
    }
    motors.largeB.stop()
    if (control.timer1.millis() >= 5000) {
        movePen(25)
        brick.setStatusLight(StatusLight.RedFlash)
        brick.printString("CHECK GYRO S2", 1)
        while (true) {
            pause(1000)
        }
    }
}

function drawPattern() {
    gyroZero = sensors.gyro2.angle()
    turnArm(15)
    movePen(0)
    turnArm(30)
    movePen(25)
    turnArm(45)
    movePen(0)
    turnArm(60)
    movePen(25)
    turnArm(0)
}
```

## Шаг 11 — Дождитесь рабочей поверхности и кнопки запуска

Используйте `||sensors:датчик цвета обнаружил?||` на порту S3 для ожидания синей или белой бумаги, а затем проверьте `||sensors:датчик касания нажат?||` на порту S4 перед началом рисования.

Добавьте блоки запуска и основного цикла, показанные в полной программе на следующем шаге. Сохраните уже созданные функции.

## Шаг 12 — Проверьте полную программу

Перед загрузкой и испытанием сравните собранные блоки с полной программой ниже. Проверьте порты, последовательность запуска и возврата в исходное положение, целевые значения перемещения, условия датчиков и обработку сбоев.

```blocks
let gyroZero = 0

function movePen(target: number) {
    let travel = target - motors.largeC.angle()
    if (travel != 0) {
        motors.largeC.run(5, travel, MoveUnit.Degrees)
    }
    pause(1000)
}

function turnArm(target: number) {
    control.timer1.reset()
    if (sensors.gyro2.angle() - gyroZero < target) {
        motors.largeB.run(10)
        while (sensors.gyro2.angle() - gyroZero < target && control.timer1.millis() < 5000) {
            pause(10)
        }
    } else if (sensors.gyro2.angle() - gyroZero > target) {
        motors.largeB.run(-10)
        while (sensors.gyro2.angle() - gyroZero > target && control.timer1.millis() < 5000) {
            pause(10)
        }
    }
    motors.largeB.stop()
    if (control.timer1.millis() >= 5000) {
        movePen(25)
        brick.setStatusLight(StatusLight.RedFlash)
        brick.printString("CHECK GYRO S2", 1)
        while (true) {
            pause(1000)
        }
    }
}

function drawPattern() {
    gyroZero = sensors.gyro2.angle()
    turnArm(15)
    movePen(0)
    turnArm(30)
    movePen(25)
    turnArm(45)
    movePen(0)
    turnArm(60)
    movePen(25)
    turnArm(0)
}

motors.largeB.setBrake(true)
motors.largeC.setBrake(true)
motors.largeC.clearCounts()
sensors.gyro2.calibrate()
movePen(25)

forever(function () {
    brick.setStatusLight(StatusLight.Red)
    brick.showImage(images.informationThumbsDown)
    while (!sensors.color3.isColorDetected(ColorSensorColor.Blue) && !sensors.color3.isColorDetected(ColorSensorColor.White)) {
        pause(10)
    }
    brick.setStatusLight(StatusLight.Green)
    brick.showImage(images.informationThumbsUp)
    while (!sensors.touch4.isPressed()) {
        pause(10)
    }
    drawPattern()
})

```

## Шаг 13 — Адаптация и калибровка

Адаптация для PXT: большой мотор B поворачивает рычаг, большой мотор C перемещает ручку; гироскоп S2 задаёт отсчёт угла рычага, датчик цвета S3 определяет синюю или белую бумагу, а датчик касания S4 запускает цикл. Скорость рычага — ±10%, ручки — 5%, а превышение 5-секундного ожидания по гироскопу сигнализирует об ошибке настройки. PXT рассчитывает ход ручки по энкодеру, а угол поворота рычага — по гироскопу. Перед запуском проверьте зубчатые передачи рычага и ручки и откалибруйте гироскоп.

## Шаг 14 — Испытайте и улучшите

Загружайте программу только после полной проверки. Используйте запланированные тестовые сценарии, сохраняйте исходные условия неизменными и записывайте каждый результат. Меняйте за один раз только один параметр или элемент конструкции и повторяйте те же испытания. При появлении сообщения об ошибке датчика, мотора или механизма остановитесь и устраните неисправность перед продолжением.

## Шаг 15 — Представьте результаты

Представьте свою конструкцию, таблицу испытаний и полученные данные. Объясните, какие требования выполняются стабильно, где возникают сбои и что было изменено по итогам испытаний.

### Источник

Адаптировано на основе урока LEGO® Education MINDSTORMS® EV3 [Создайте чертёжный станок с ЧПУ](https://education.lego.com/en-us/lessons/ev3-cim/make-a-cnc-drawing-machine/).
