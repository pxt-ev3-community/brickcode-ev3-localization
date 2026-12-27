# Создайте заводской конвейер

## Шаг 1 — Задание на проектирование @unplugged

Спроектируйте роботизированную систему, перемещающую шарик по траектории с поворотом на 90 градусов и использующую как минимум один мотор и один датчик. Определите измеримые критерии успеха и ограничения конструкции. Сделайте первоначальный эскиз и объясните, почему он может соответствовать заданию.

**Продолжительность:** 120+ мин. · **Уровень:** средний · **Классы:** 9–12 (14–18 лет)

![Создайте заводской конвейер](/static/lessons/cim/make-a-factory-conveyor/cover.jpg)

## Шаг 2 — Посмотрите видео урока @unplugged

[![Посмотреть официальное видео урока «Создайте заводской конвейер»](/static/lessons/cim/make-a-factory-conveyor/video.jpg)](https://legoeducation.23video.com/v.ihtml/player.html?autoMute=0\&autoPlay=0\&hideBigPlay=1\&photo_id=50473528\&showDescriptions=0\&source=embed\&token=6974b4c6e20851322041b255c3a77682)

[Откройте официальную страницу урока LEGO® Education](https://education.lego.com/en-us/lessons/ev3-cim/make-a-factory-conveyor/)

## Шаг 3 — Соберите прототип @unplugged

Соберите модель по официальной [инструкции по сборке шарикового конвейера](https://assets.education.lego.com/v3/assets/blt293eea581807678a/blt3aac838596753e08/5ec69dc2a8bb8c02ad274fa1/ball-conveyor-bi.pdf?locale=en-us). Изучите возможное решение на этой модели, затем нарисуйте эскиз как минимум одного альтернативного механизма, который может соответствовать заданию.

## Шаг 4 — Спланируйте повторяемое испытание

Определите начальное положение, предмет, маршрут, цель и измеряемые параметры. Подготовьте таблицу результатов как минимум для трёх испытаний. Сохраняйте одинаковые условия, чтобы сравнить результаты.

## Шаг 5 — Соберите и сравните прототипы

Соберите два варианта механизма или компоновки. Отметьте достоинства и недостатки каждого варианта. Сравните их по своим критериям и выберите один для доработки. Воспользуйтесь симулятором слева, чтобы изучить доступную модель и её движение; отметьте, какие части вашей реальной конструкции она представляет.

## Шаг 6 — Запишите исходные результаты

Запустите выбранный прототип как минимум три раза, не меняя настройки. Для каждого испытания запишите результат и этап, на котором произошёл сбой, если он был. Сравните фактические результаты с ожидаемыми.

## Шаг 7 — Верните ленту в исходное положение и обработайте сбой

Задайте направление мотора A для ленты и используйте `||motors:удержание при остановке||`. Найдите механический упор с помощью `||motors:пауза до стопора||` и ограничения по времени 3,5 с, а затем вызовите `||motors:сбросить счётчики энкодера||`. При истечении времени ожидания лента останавливается и на экран выводится сообщение о проверке.

```blocks
function conveyorFault(message: string) {
    motors.largeA.setBrake(true)
    motors.largeA.stop()
    brick.setStatusLight(StatusLight.RedFlash)
    brick.printString(message, 1)
    while (true) {
        pause(1000)
    }
}

function homeBelt() {
    motors.largeA.setInverted(true)
    motors.largeA.setBrake(true)
    motors.largeA.setRegulated(false)
    control.timer1.reset()
    motors.largeA.run(-25)
    motors.largeA.pauseUntilStalled(3500)
    motors.largeA.stop()
    if (control.timer1.millis() >= 3500) {
        conveyorFault("CHECK BELT A")
    }
    motors.largeA.clearCounts()
    motors.largeA.setRegulated(true)
}
```

## Шаг 8 — Поднимите шарик и подтвердите прибытие

Используйте `||motors:запустить||` для перемещения ленты к ловушке и проверяйте `||sensors:датчик касания нажат?||` на порту S4. Остановите работу с сообщением об ошибке, если шарик не обнаружен в ловушке в течение 8 секунд.

В подсказке для справки приведены предыдущие блоки. Добавьте в конце только новые определения.

```blocks
function conveyorFault(message: string) {
    motors.largeA.setBrake(true)
    motors.largeA.stop()
    brick.setStatusLight(StatusLight.RedFlash)
    brick.printString(message, 1)
    while (true) {
        pause(1000)
    }
}

function liftBall() {
    motors.largeA.setBrake(false)
    motors.largeA.setPauseOnRun(false)
    let travel = 450 - motors.largeA.angle()
    if (travel != 0) {
        motors.largeA.run(25, travel, MoveUnit.Degrees)
    }
    control.timer1.reset()
    while (!sensors.touch4.isPressed() && control.timer1.millis() < 8000) {
        pause(10)
    }
    if (!sensors.touch4.isPressed()) {
        conveyorFault("CHECK CATCH S4")
    }
}
```

## Шаг 9 — Переместите ловушку и выберите маршрут

Используйте `||logic:если то иначе||`, чтобы выбрать одно из двух положений ловушки или индикацию ошибки. Мотор D возвращает ловушку в центральное положение после каждой передачи с помощью `||motors:запустить||`. Красный индикатор и звук трещотки сигнализируют об ошибке; они не перемещают шарик в третье положение.

```blocks
function moveCatch(target: number) {
    let travel = target - motors.mediumD.angle()
    if (travel != 0) {
        motors.mediumD.run(27, travel, MoveUnit.Degrees)
    }
}

function routeBall() {
    let route = randint(-1, 1)
    if (route == 1) {
        brick.setStatusLight(StatusLight.Green)
        motors.mediumD.setBrake(false)
        moveCatch(-20)
        pause(1000)
        motors.mediumD.setBrake(true)
        moveCatch(0)
    } else if (route == 0) {
        brick.setStatusLight(StatusLight.Orange)
        motors.mediumD.setBrake(false)
        moveCatch(20)
        pause(1000)
        motors.mediumD.setBrake(true)
        moveCatch(0)
    } else {
        brick.setStatusLight(StatusLight.Red)
        music.playSoundEffectUntilDone(sounds.mechanicalRatchet)
        pause(1000)
    }
}
```

## Шаг 10 — Запустите цикл конвейера

Дождитесь показания отражённого света от блока `||sensors:датчик цвета||` на порту S3, сделайте паузу, чтобы шарик зафиксировался, поднимите и направьте его, затем верните ленту в начальное положение по энкодеру. После сигнала ошибки дождитесь полной остановки ленты и ловушки, вручную уберите оставшийся шарик и убедитесь, что датчик касания S4 отжат, прежде чем подавать новый шарик.

Добавьте блоки запуска и основного цикла, показанные в полной программе на следующем шаге. Сохраните уже созданные функции.

## Шаг 11 — Проверьте полную программу

Перед загрузкой и испытанием сравните собранные блоки с полной программой ниже. Проверьте порты, последовательность запуска и возврата в исходное положение, целевые значения перемещения, условия датчиков и обработку сбоев.

```blocks
function conveyorFault(message: string) {
    motors.largeA.setBrake(true)
    motors.largeA.stop()
    brick.setStatusLight(StatusLight.RedFlash)
    brick.printString(message, 1)
    while (true) {
        pause(1000)
    }
}

function homeBelt() {
    motors.largeA.setInverted(true)
    motors.largeA.setBrake(true)
    motors.largeA.setRegulated(false)
    control.timer1.reset()
    motors.largeA.run(-25)
    motors.largeA.pauseUntilStalled(3500)
    motors.largeA.stop()
    if (control.timer1.millis() >= 3500) {
        conveyorFault("CHECK BELT A")
    }
    motors.largeA.clearCounts()
    motors.largeA.setRegulated(true)
}

function moveCatch(target: number) {
    let travel = target - motors.mediumD.angle()
    if (travel != 0) {
        motors.mediumD.run(27, travel, MoveUnit.Degrees)
    }
}

function liftBall() {
    motors.largeA.setBrake(false)
    motors.largeA.setPauseOnRun(false)
    let travel = 450 - motors.largeA.angle()
    if (travel != 0) {
        motors.largeA.run(25, travel, MoveUnit.Degrees)
    }
    control.timer1.reset()
    while (!sensors.touch4.isPressed() && control.timer1.millis() < 8000) {
        pause(10)
    }
    if (!sensors.touch4.isPressed()) {
        conveyorFault("CHECK CATCH S4")
    }
}

function routeBall() {
    let route = randint(-1, 1)
    if (route == 1) {
        brick.setStatusLight(StatusLight.Green)
        motors.mediumD.setBrake(false)
        moveCatch(-20)
        pause(1000)
        motors.mediumD.setBrake(true)
        moveCatch(0)
    } else if (route == 0) {
        brick.setStatusLight(StatusLight.Orange)
        motors.mediumD.setBrake(false)
        moveCatch(20)
        pause(1000)
        motors.mediumD.setBrake(true)
        moveCatch(0)
    } else {
        brick.setStatusLight(StatusLight.Red)
        music.playSoundEffectUntilDone(sounds.mechanicalRatchet)
        pause(1000)
    }
}

homeBelt()
motors.mediumD.clearCounts()

forever(function () {
    while (sensors.color3.light(LightIntensityMode.Reflected) < 5) {
        pause(10)
    }
    pause(500)
    liftBall()
    routeBall()
    motors.largeA.setPauseOnRun(true)
    let travel = 0 - motors.largeA.angle()
    if (travel != 0) {
        motors.largeA.run(25, travel, MoveUnit.Degrees)
    }
})

```

## Шаг 12 — Адаптация и калибровка

Адаптация для PXT: большой мотор A приводит в движение ленту и возвращает её в исходное положение; средний мотор D поворачивает ловушку; датчик цвета S3 запускает цикл при значении отражённого света 5; датчик касания S4 подтверждает попадание в ловушку. Скорость ленты составляет 25%, скорость ловушки — 27%, а положения задаются в градусах энкодера. Для возврата ленты задано ограничение 3,5 с, а для срабатывания ловушки — 8 с. Проверьте направление ленты, механический упор, расположение датчика касания и порог отражённого света на собранной модели.

## Шаг 13 — Испытайте и улучшите

Загружайте программу только после полной проверки. Используйте запланированные тестовые сценарии, сохраняйте исходные условия неизменными и записывайте каждый результат. Меняйте за один раз только один параметр или элемент конструкции и повторяйте те же испытания. При появлении сообщения об ошибке датчика, мотора или механизма остановитесь и устраните неисправность перед продолжением.

## Шаг 14 — Представьте результаты

Представьте свою конструкцию, таблицу испытаний и полученные данные. Объясните, какие требования выполняются стабильно, где возникают сбои и что было изменено по итогам испытаний.

### Источник

Адаптировано на основе урока LEGO® Education MINDSTORMS® EV3 [Создайте заводской конвейер](https://education.lego.com/en-us/lessons/ev3-cim/make-a-factory-conveyor/).
