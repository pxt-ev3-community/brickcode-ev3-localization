# Создайте сортировочную машину

## Шаг 1 — Задание на проектирование @unplugged

Спроектируйте машину, которая распознаёт элементы LEGO® как минимум трёх цветов и сортирует их по разным отсекам. Определите измеримые критерии успеха и ограничения конструкции. Сделайте первоначальный эскиз и объясните, почему он может соответствовать заданию.

**Продолжительность:** 120+ мин. · **Уровень:** средний · **Классы:** 9–12 (14–18 лет)

![Создайте сортировочную машину](/static/lessons/cim/make-a-sorting-machine/cover.jpg)

## Шаг 2 — Посмотрите видео урока @unplugged

[![Посмотреть официальное видео урока «Создайте сортировочную машину»](/static/lessons/cim/make-a-sorting-machine/video.jpg)](https://legoeducation.23video.com/v.ihtml/player.html?autoMute=0\&autoPlay=0\&hideBigPlay=1\&photo_id=50473354\&showDescriptions=0\&source=embed\&token=6f1e8723207b8915996004293704c363)

[Откройте официальную страницу урока LEGO® Education](https://education.lego.com/en-us/lessons/ev3-cim/make-a-sorting-machine/)

## Шаг 3 — Соберите прототип @unplugged

Соберите модель по официальной [инструкции по сборке сортировщика цветов из базового набора EV3](https://assets.education.lego.com/v3/assets/blt293eea581807678a/bltc741f30fc9e451b5/5ec69f5bbda9fc0fb1cdc083/ev3-model-core-set-color-sorter.pdf?locale=en-us). Изучите возможное решение на этой модели, затем нарисуйте эскиз как минимум одного альтернативного механизма, который может соответствовать заданию.

## Шаг 4 — Спланируйте повторяемое испытание

Определите начальное положение, предмет, маршрут, цель и измеряемые параметры. Подготовьте таблицу результатов как минимум для трёх испытаний. Сохраняйте одинаковые условия, чтобы сравнить результаты.

## Шаг 5 — Соберите и сравните прототипы

Соберите два варианта механизма или компоновки. Отметьте достоинства и недостатки каждого варианта. Сравните их по своим критериям и выберите один для доработки. Воспользуйтесь симулятором слева, чтобы изучить доступную модель и её движение; отметьте, какие части вашей реальной конструкции она представляет.

## Шаг 6 — Запишите исходные результаты

Запустите выбранный прототип как минимум три раза, не меняя настройки. Для каждого испытания запишите результат и этап, на котором произошёл сбой, если он был. Сравните фактические результаты с ожидаемыми.

## Шаг 7 — Верните податчик и сортировщик в исходное положение

Найдите упор механизма подачи средним мотором A с помощью `||motors:пауза до стопора||`, затем верните сортировщик в исходное положение с помощью `||sensors:датчик касания нажат?||` на S1 и большого мотора D. По истечении времени ожидания выводятся отдельные сообщения об ошибке.

```blocks
function sorterFault(message: string) {
    brick.setStatusLight(StatusLight.RedFlash)
    brick.printString(message, 1)
    while (true) {
        pause(1000)
    }
}

function homeSorter() {
    motors.mediumA.setBrake(false)
    motors.mediumA.setRegulated(false)
    control.timer1.reset()
    motors.mediumA.run(15)
    motors.mediumA.pauseUntilStalled(2500)
    motors.mediumA.stop()
    if (control.timer1.millis() >= 2500) {
        sorterFault("CHECK FEED A")
    }
    motors.mediumA.setRegulated(true)
    motors.mediumA.run(30, -180, MoveUnit.Degrees)

    motors.largeD.setBrake(false)
    control.timer1.reset()
    motors.largeD.run(-50)
    while (!sensors.touch1.isPressed() && control.timer1.millis() < 6000) {
        pause(10)
    }
    motors.largeD.stop()
    if (!sensors.touch1.isPressed()) {
        sorterFault("CHECK HOME S1")
    }
    pause(1000)
    motors.largeD.clearCounts()
}
```

## Шаг 8 — Создайте список для партии цветов

Создайте пустой массив (список) для хранения распознанных цветов перед циклом сканирования.

```blocks
let batch: number[] = []
```

## Шаг 9 — Отсканируйте партию цветов

Считывайте цвета с помощью `||sensors:датчик цвета цвет||` на порту S3 и сохраняйте до восьми распознанных элементов. Убирайте каждый отсканированный элемент от датчика перед тем, как опустить его в лоток: программа ждёт, пока цвет перестанет определяться, чтобы избежать повторного считывания. Проверяйте `||brick:кнопка нажата?||` для кнопки «Ввод», чтобы завершить сканирование досрочно во время ожидания следующего элемента. Кнопка «Ввод» не пропускает ожидание удаления предыдущего элемента от датчика.

В подсказке для справки приведены предыдущие блоки. Добавьте в конце только новые определения.

```blocks
let batch: number[] = []

function isSortable(color: number) {
    return color == ColorSensorColor.Red || color == ColorSensorColor.Green || color == ColorSensorColor.Blue || color == ColorSensorColor.Yellow
}

function scanBatch() {
    batch = []
    let finished = false
    while (batch.length < 8 && !finished) {
        brick.clearScreen()
        brick.printString("SCAN ->", 1)
        brick.printNumber(batch.length, 2)
        let color = sensors.color3.color()
        while (!brick.buttonEnter.isPressed() && !isSortable(color)) {
            pause(10)
            color = sensors.color3.color()
        }
        if (brick.buttonEnter.isPressed()) {
            finished = true
        } else {
            music.playTone(1000, 100)
            batch.push(color)
            while (isSortable(sensors.color3.color())) {
                pause(10)
            }
            music.playTone(2000, 100)
            brick.showImage(images.informationBackward)
            pause(2000)
        }
    }
}
```

## Шаг 10 — Переместите ленту и сбросьте элементы

Переместите сортировщик к заданному положению по энкодеру для каждого сохранённого цвета, затем используйте `||motors:запустить||` вперёд и назад для сброса элемента.

В подсказке для справки приведены предыдущие блоки. Добавьте в конце только новые определения.

```blocks
let batch: number[] = []

function moveBelt(target: number) {
    let travel = target - motors.largeD.angle()
    if (travel != 0) {
        motors.largeD.run(50, travel, MoveUnit.Degrees)
    }
}

function sortBatch() {
    music.playSoundEffectUntilDone(sounds.systemReady)
    brick.showImage(images.legoEv3)
    for (let color of batch) {
        pause(1000)
        if (color == ColorSensorColor.Blue) {
            music.playSoundEffectUntilDone(sounds.colorsBlue)
            moveBelt(10)
        } else if (color == ColorSensorColor.Green) {
            music.playSoundEffectUntilDone(sounds.colorsGreen)
            moveBelt(132)
        } else if (color == ColorSensorColor.Yellow) {
            music.playSoundEffectUntilDone(sounds.colorsYellow)
            moveBelt(360)
        } else {
            music.playSoundEffectUntilDone(sounds.colorsRed)
            moveBelt(530)
        }
        motors.mediumA.run(100, 90, MoveUnit.Degrees)
        motors.mediumA.run(100, -90, MoveUnit.Degrees)
    }
}
```

## Шаг 11 — Повторяйте цикл сортировки

Используйте `||music:установить громкость||`, верните механизмы в исходное положение, вызовите `||brick:очистить экран||`, отсканируйте партию, отсортируйте каждый элемент и дождитесь отжатия кнопки «Ввод» перед повтором.

Добавьте блоки запуска и основного цикла, показанные в полной программе на следующем шаге. Сохраните уже созданные функции.

## Шаг 12 — Проверьте полную программу

Перед загрузкой и испытанием сравните собранные блоки с полной программой ниже. Проверьте порты, последовательность запуска и возврата в исходное положение, целевые значения перемещения, условия датчиков и обработку сбоев.

```blocks
let batch: number[] = []

function sorterFault(message: string) {
    brick.setStatusLight(StatusLight.RedFlash)
    brick.printString(message, 1)
    while (true) {
        pause(1000)
    }
}

function homeSorter() {
    motors.mediumA.setBrake(false)
    motors.mediumA.setRegulated(false)
    control.timer1.reset()
    motors.mediumA.run(15)
    motors.mediumA.pauseUntilStalled(2500)
    motors.mediumA.stop()
    if (control.timer1.millis() >= 2500) {
        sorterFault("CHECK FEED A")
    }
    motors.mediumA.setRegulated(true)
    motors.mediumA.run(30, -180, MoveUnit.Degrees)

    motors.largeD.setBrake(false)
    control.timer1.reset()
    motors.largeD.run(-50)
    while (!sensors.touch1.isPressed() && control.timer1.millis() < 6000) {
        pause(10)
    }
    motors.largeD.stop()
    if (!sensors.touch1.isPressed()) {
        sorterFault("CHECK HOME S1")
    }
    pause(1000)
    motors.largeD.clearCounts()
}

function isSortable(color: number) {
    return color == ColorSensorColor.Red || color == ColorSensorColor.Green || color == ColorSensorColor.Blue || color == ColorSensorColor.Yellow
}

function scanBatch() {
    batch = []
    let finished = false
    while (batch.length < 8 && !finished) {
        brick.clearScreen()
        brick.printString("SCAN ->", 1)
        brick.printNumber(batch.length, 2)
        let color = sensors.color3.color()
        while (!brick.buttonEnter.isPressed() && !isSortable(color)) {
            pause(10)
            color = sensors.color3.color()
        }
        if (brick.buttonEnter.isPressed()) {
            finished = true
        } else {
            music.playTone(1000, 100)
            batch.push(color)
            while (isSortable(sensors.color3.color())) {
                pause(10)
            }
            music.playTone(2000, 100)
            brick.showImage(images.informationBackward)
            pause(2000)
        }
    }
}

function moveBelt(target: number) {
    let travel = target - motors.largeD.angle()
    if (travel != 0) {
        motors.largeD.run(50, travel, MoveUnit.Degrees)
    }
}

function sortBatch() {
    music.playSoundEffectUntilDone(sounds.systemReady)
    brick.showImage(images.legoEv3)
    for (let color of batch) {
        pause(1000)
        if (color == ColorSensorColor.Blue) {
            music.playSoundEffectUntilDone(sounds.colorsBlue)
            moveBelt(10)
        } else if (color == ColorSensorColor.Green) {
            music.playSoundEffectUntilDone(sounds.colorsGreen)
            moveBelt(132)
        } else if (color == ColorSensorColor.Yellow) {
            music.playSoundEffectUntilDone(sounds.colorsYellow)
            moveBelt(360)
        } else {
            music.playSoundEffectUntilDone(sounds.colorsRed)
            moveBelt(530)
        }
        motors.mediumA.run(100, 90, MoveUnit.Degrees)
        motors.mediumA.run(100, -90, MoveUnit.Degrees)
    }
}

music.setVolume(100)
forever(function () {
    homeSorter()
    brick.clearScreen()
    scanBatch()
    sortBatch()
    while (brick.buttonEnter.isPressed()) {
        pause(10)
    }
})

```

## Шаг 13 — Адаптация и калибровка

Адаптация для PXT: средний мотор A подаёт элементы, большой мотор D перемещает сортировочную ленту; датчик касания S1 задаёт исходное положение, а датчик цвета S3 выполняет сканирование. Список сканирования принимает красный, зелёный, синий и жёлтый цвета и ограничен восемью элементами; по заданию на проектирование требуется не менее трёх цветов. Целевые углы для ленты: 10°, 132°, 360° и 530° при скорости 50%; ход механизма подачи — ±90° при скорости 100%. Откалибруйте определение цветов, положение концевого выключателя, стопор податчика и каждую точку выгрузки на собранном сортировщике.

## Шаг 14 — Испытайте и улучшите

Загружайте программу только после полной проверки. Используйте запланированные тестовые сценарии, сохраняйте исходные условия неизменными и записывайте каждый результат. Меняйте за один раз только один параметр или элемент конструкции и повторяйте те же испытания. При появлении сообщения об ошибке датчика, мотора или механизма остановитесь и устраните неисправность перед продолжением.

## Шаг 15 — Представьте результаты

Представьте свою конструкцию, таблицу испытаний и полученные данные. Объясните, какие требования выполняются стабильно, где возникают сбои и что было изменено по итогам испытаний.

### Источник

Адаптировано на основе урока LEGO® Education MINDSTORMS® EV3 [Создайте сортировочную машину](https://education.lego.com/en-us/lessons/ev3-cim/make-a-sorting-machine/).
