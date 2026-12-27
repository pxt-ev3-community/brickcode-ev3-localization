# Создайте робота-манипулятора

## Шаг 1 — Задание на проектирование @unplugged

Спроектируйте роботизированную систему, которая захватывает объект в одном месте и переносит его в другое. Определите измеримые критерии успеха и ограничения конструкции. Сделайте первоначальный эскиз и объясните, почему он может соответствовать заданию.

**Продолжительность:** 120+ мин. · **Уровень:** средний · **Классы:** 9–12 (14–18 лет)

![Создайте робота-манипулятора](/static/lessons/cim/make-a-pick-and-place-robot/cover.jpg)

## Шаг 2 — Посмотрите видео урока @unplugged

[![Посмотреть официальное видео урока «Создайте робота-манипулятора»](/static/lessons/cim/make-a-pick-and-place-robot/video.jpg)](https://legoeducation.23video.com/v.ihtml/player.html?autoMute=0\&autoPlay=0\&hideBigPlay=1\&photo_id=12546008\&showDescriptions=0\&source=embed\&token=57ab19f40347795a2020d9901a5d3158)

[Откройте официальную страницу урока LEGO® Education](https://education.lego.com/en-us/lessons/ev3-cim/make-a-pick-and-place-robot/)

## Шаг 3 — Соберите прототип @unplugged

Соберите модель по официальной [инструкции по сборке роборуки H25 из базового набора EV3](https://assets.education.lego.com/v3/assets/blt293eea581807678a/bltf48a02cf8ed28af1/5ec69e866b04f30466631eeb/ev3-model-core-set-robot-arm-h25.pdf?locale=en-us). Изучите возможное решение на этой модели, затем нарисуйте эскиз как минимум одного альтернативного механизма, который может соответствовать заданию.

## Шаг 4 — Спланируйте повторяемое испытание

Определите начальное положение, предмет, маршрут, цель и измеряемые параметры. Подготовьте таблицу результатов как минимум для трёх испытаний. Сохраняйте одинаковые условия, чтобы сравнить результаты.

## Шаг 5 — Соберите и сравните прототипы

Соберите два варианта механизма или компоновки. Отметьте достоинства и недостатки каждого варианта. Сравните их по своим критериям и выберите один для доработки. Воспользуйтесь симулятором слева, чтобы изучить доступную модель и её движение; отметьте, какие части вашей реальной конструкции она представляет.

## Шаг 6 — Запишите исходные результаты

Запустите выбранный прототип как минимум три раза, не меняя настройки. Для каждого испытания запишите результат и этап, на котором произошёл сбой, если он был. Сравните фактические результаты с ожидаемыми.

## Шаг 7 — Верните локоть и основание в исходное положение

Используйте `||sensors:датчик цвета||` на порту S3 для поиска исходного положения локтя и `||sensors:датчик касания нажат?||` на порту S1 для поиска исходного положения основания. Вызывайте `||control:таймер 1 сброс||` перед каждым непрерывным поиском исходной точки, чтобы контролировать лимит времени и явно фиксировать сбой.

```blocks
function armFault(message: string) {
    brick.setStatusLight(StatusLight.RedFlash)
    brick.printString(message, 1)
    while (true) {
        pause(1000)
    }
}

function homeElbow() {
    motors.largeB.setInverted(true)
    motors.largeB.setBrake(false)
    motors.largeB.run(-15, 1000, MoveUnit.MilliSeconds)
    control.timer1.reset()
    motors.largeB.run(8)
    while (sensors.color3.light(LightIntensityMode.Reflected) < 30 && control.timer1.millis() < 6000) {
        pause(10)
    }
    motors.largeB.setBrake(true)
    motors.largeB.stop()
    if (sensors.color3.light(LightIntensityMode.Reflected) < 30) {
        armFault("CHECK ELBOW S3")
    }
    motors.largeB.clearCounts()
}

function homeBase() {
    motors.largeC.setInverted(true)
    motors.largeC.setBrake(true)
    control.timer1.reset()
    motors.largeC.run(-18)
    while (!sensors.touch1.isPressed() && control.timer1.millis() < 8000) {
        pause(10)
    }
    motors.largeC.stop()
    if (!sensors.touch1.isPressed()) {
        armFault("CHECK BASE S1")
    }
    motors.largeC.clearCounts()
}
```

## Шаг 8 — Открывайте и закрывайте захват

Запустите мотор A для закрытия захвата, затем используйте `||motors:пауза до стопора||` с ограничением по времени на случай, если стопор не наступит. Перед захватом откройте клешни до нужного положения по энкодеру с помощью блока `||motors:запустить||`.

В подсказке для справки приведены предыдущие блоки. Добавьте в конце только новые определения.

```blocks
function armFault(message: string) {
    brick.setStatusLight(StatusLight.RedFlash)
    brick.printString(message, 1)
    while (true) {
        pause(1000)
    }
}

function closeGripper(brake: boolean) {
    motors.mediumA.setBrake(brake)
    motors.mediumA.setRegulated(false)
    control.timer1.reset()
    motors.mediumA.run(25)
    motors.mediumA.pauseUntilStalled(2500)
    motors.mediumA.stop()
    if (control.timer1.millis() >= 2500) {
        armFault("CHECK GRIPPER A")
    }
    motors.mediumA.setRegulated(true)
}

function openGripper() {
    motors.mediumA.setBrake(false)
    let travel = -90 - motors.mediumA.angle()
    if (travel != 0) {
        motors.mediumA.run(13, travel, MoveUnit.Degrees)
    }
}
```

## Шаг 9 — Перемещайте основание и локоть

Переведите целевые положения в перемещение по энкодеру с помощью `||motors:угол||`, выберите направление по знаку разности и выполняйте каждое движение через `||motors:плавно запустить||`. Заданные коэффициенты пересчёта равны 3 для основания и 5 для локтя.

```blocks
function moveBase(target: number) {
    let travel = target * 3 - motors.largeC.angle()
    if (travel != 0) {
        let speed = 18
        if (travel < 0) {
            speed = -18
        }
        let phase = Math.min(45, Math.floor(Math.abs(travel) / 3))
        motors.largeC.ramp(speed, Math.abs(travel) - 2 * phase, MoveUnit.Degrees, phase, phase)
    }
}

function moveElbow(target: number, brake: boolean) {
    motors.largeB.setBrake(brake)
    let travel = target * 5 - motors.largeB.angle()
    if (travel != 0) {
        let speed = 30
        if (travel < 0) {
            speed = -30
        }
        let phase = Math.min(75, Math.floor(Math.abs(travel) / 3))
        motors.largeB.ramp(speed, Math.abs(travel) - 2 * phase, MoveUnit.Degrees, phase, phase)
    }
}
```

## Шаг 10 — Захватите и перенесите объект

Повернитесь в выбранную точку захвата, опустите локоть, закройте захват, поднимите манипулятор, затем повернитесь к цели выгрузки и отпустите объект.

В подсказке для справки приведены предыдущие блоки. Добавьте в конце только новые определения.

```blocks
function armFault(message: string) {
    brick.setStatusLight(StatusLight.RedFlash)
    brick.printString(message, 1)
    while (true) {
        pause(1000)
    }
}

function closeGripper(brake: boolean) {
    motors.mediumA.setBrake(brake)
    motors.mediumA.setRegulated(false)
    control.timer1.reset()
    motors.mediumA.run(25)
    motors.mediumA.pauseUntilStalled(2500)
    motors.mediumA.stop()
    if (control.timer1.millis() >= 2500) {
        armFault("CHECK GRIPPER A")
    }
    motors.mediumA.setRegulated(true)
}

function openGripper() {
    motors.mediumA.setBrake(false)
    let travel = -90 - motors.mediumA.angle()
    if (travel != 0) {
        motors.mediumA.run(13, travel, MoveUnit.Degrees)
    }
}

function moveBase(target: number) {
    let travel = target * 3 - motors.largeC.angle()
    if (travel != 0) {
        let speed = 18
        if (travel < 0) {
            speed = -18
        }
        let phase = Math.min(45, Math.floor(Math.abs(travel) / 3))
        motors.largeC.ramp(speed, Math.abs(travel) - 2 * phase, MoveUnit.Degrees, phase, phase)
    }
}

function moveElbow(target: number, brake: boolean) {
    motors.largeB.setBrake(brake)
    let travel = target * 5 - motors.largeB.angle()
    if (travel != 0) {
        let speed = 30
        if (travel < 0) {
            speed = -30
        }
        let phase = Math.min(75, Math.floor(Math.abs(travel) / 3))
        motors.largeB.ramp(speed, Math.abs(travel) - 2 * phase, MoveUnit.Degrees, phase, phase)
    }
}

function pickUp(position: number) {
    moveBase(position)
    moveElbow(-45, false)
    closeGripper(true)
    moveElbow(0, true)
}

function dropOff() {
    moveBase(100)
    moveElbow(-45, false)
    openGripper()
    moveElbow(0, true)
}
```

## Шаг 11 — Выберите точку захвата и перенесите объект

Используйте `||brick:кнопка нажата?||` для чтения кнопок модуля «Вверх» и «Вниз» при выборе точки захвата, а затем «Ввод» для подтверждения выбора. После этого программа выполняет цикл захвата и переноса.

Добавьте блоки запуска и основного цикла, показанные в полной программе на следующем шаге. Сохраните уже созданные функции.

## Шаг 12 — Проверьте полную программу

Перед загрузкой и испытанием сравните собранные блоки с полной программой ниже. Проверьте порты, последовательность запуска и возврата в исходное положение, целевые значения перемещения, условия датчиков и обработку сбоев.

```blocks
function armFault(message: string) {
    brick.setStatusLight(StatusLight.RedFlash)
    brick.printString(message, 1)
    while (true) {
        pause(1000)
    }
}

function homeElbow() {
    motors.largeB.setInverted(true)
    motors.largeB.setBrake(false)
    motors.largeB.run(-15, 1000, MoveUnit.MilliSeconds)
    control.timer1.reset()
    motors.largeB.run(8)
    while (sensors.color3.light(LightIntensityMode.Reflected) < 30 && control.timer1.millis() < 6000) {
        pause(10)
    }
    motors.largeB.setBrake(true)
    motors.largeB.stop()
    if (sensors.color3.light(LightIntensityMode.Reflected) < 30) {
        armFault("CHECK ELBOW S3")
    }
    motors.largeB.clearCounts()
}

function homeBase() {
    motors.largeC.setInverted(true)
    motors.largeC.setBrake(true)
    control.timer1.reset()
    motors.largeC.run(-18)
    while (!sensors.touch1.isPressed() && control.timer1.millis() < 8000) {
        pause(10)
    }
    motors.largeC.stop()
    if (!sensors.touch1.isPressed()) {
        armFault("CHECK BASE S1")
    }
    motors.largeC.clearCounts()
}

function closeGripper(brake: boolean) {
    motors.mediumA.setBrake(brake)
    motors.mediumA.setRegulated(false)
    control.timer1.reset()
    motors.mediumA.run(25)
    motors.mediumA.pauseUntilStalled(2500)
    motors.mediumA.stop()
    if (control.timer1.millis() >= 2500) {
        armFault("CHECK GRIPPER A")
    }
    motors.mediumA.setRegulated(true)
}

function openGripper() {
    motors.mediumA.setBrake(false)
    let travel = -90 - motors.mediumA.angle()
    if (travel != 0) {
        motors.mediumA.run(13, travel, MoveUnit.Degrees)
    }
}

function moveBase(target: number) {
    let travel = target * 3 - motors.largeC.angle()
    if (travel != 0) {
        let speed = 18
        if (travel < 0) {
            speed = -18
        }
        let phase = Math.min(45, Math.floor(Math.abs(travel) / 3))
        motors.largeC.ramp(speed, Math.abs(travel) - 2 * phase, MoveUnit.Degrees, phase, phase)
    }
}

function moveElbow(target: number, brake: boolean) {
    motors.largeB.setBrake(brake)
    let travel = target * 5 - motors.largeB.angle()
    if (travel != 0) {
        let speed = 30
        if (travel < 0) {
            speed = -30
        }
        let phase = Math.min(75, Math.floor(Math.abs(travel) / 3))
        motors.largeB.ramp(speed, Math.abs(travel) - 2 * phase, MoveUnit.Degrees, phase, phase)
    }
}

function pickUp(position: number) {
    moveBase(position)
    moveElbow(-45, false)
    closeGripper(true)
    moveElbow(0, true)
}

function dropOff() {
    moveBase(100)
    moveElbow(-45, false)
    openGripper()
    moveElbow(0, true)
}

homeElbow()
homeBase()
closeGripper(false)
motors.mediumA.clearCounts()
openGripper()
moveBase(100)

forever(function () {
    brick.showImage(images.informationQuestionMark)
    while (!brick.buttonUp.isPressed() && !brick.buttonDown.isPressed()) {
        pause(10)
    }
    let position = 200
    if (brick.buttonUp.isPressed()) {
        position = 0
    }

    music.playSoundEffectUntilDone(sounds.mechanicalAirRelease)
    if (position == 0) {
        brick.showImage(images.informationForward)
    } else {
        brick.showImage(images.informationBackward)
    }
    while (!brick.buttonEnter.isPressed()) {
        pause(10)
    }
    brick.showImage(images.informationAccept)
    pickUp(position)
    dropOff()
})

```

## Шаг 13 — Адаптация и калибровка

Адаптация для PXT: большой мотор B управляет локтем, большой мотор C — основанием, а средний мотор A — захватом. Датчик цвета S3 задаёт исходное положение локтя при отражённом свете 30; датчик касания S1 задаёт исходное положение основания. Коэффициенты пересчёта для энкодера: 5 (локоть) и 3 (основание); ограничения по времени при возврате домой — 6 с и 8 с. Перед запуском откалибруйте порог датчика, направление/реверс, режим остановки, передаточные отношения и порог стопора захвата на собранном манипуляторе.

## Шаг 14 — Испытайте и улучшите

Загружайте программу только после полной проверки. Используйте запланированные тестовые сценарии, сохраняйте исходные условия неизменными и записывайте каждый результат. Меняйте за один раз только один параметр или элемент конструкции и повторяйте те же испытания. При появлении сообщения об ошибке датчика, мотора или механизма остановитесь и устраните неисправность перед продолжением.

## Шаг 15 — Представьте результаты

Представьте свою конструкцию, таблицу испытаний и полученные данные. Объясните, какие требования выполняются стабильно, где возникают сбои и что было изменено по итогам испытаний.

### Источник

Адаптировано на основе урока LEGO® Education MINDSTORMS® EV3 [Создайте робота-манипулятора](https://education.lego.com/en-us/lessons/ev3-cim/make-a-pick-and-place-robot/).
