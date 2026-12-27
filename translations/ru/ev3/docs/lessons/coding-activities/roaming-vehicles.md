# Автономные транспортные средства

Спроектируйте автономный автомобиль, достаточно безопасный для движения по улицам.

**Продолжительность:** 45–90 мин. · **Уровень:** продвинутый · **Классы:** 6–8 (11–14 лет)

![GPS-навигатор в автомобиле](/static/lessons/coding-activities/roaming-vehicles/roaming-vehicles-gps.jpg)

## Установление взаимосвязей _(5 мин.)_

Этот урок посвящён **массивам** и тому, как с их помощью управлять последовательностью движений колёсного робота — совсем как пошаговыми подсказками GPS-навигатора.

**Подумайте:**

- Как работают беспилотные автомобили?
- Что нужно сделать, чтобы беспилотные автомобили стали безопасными?
- Какие типы движений должны выполнять беспилотные автомобили?
- Как можно запрограммировать пошаговый маршрут для робота, чтобы он проехал по трассе?

## Конструирование _(15–30 мин.)_

### Сборка

Соберите приводную платформу Robot Educator.

[![Приводная платформа робота EV3](/static/lessons/coding-activities/autonomous-parking/ev3-robot-driving-base.jpg)](https://assets.education.lego.com/v3/assets/blt293eea581807678a/blte73f21ed45123cda/5ebeaa49857d582712bcd27f/ev3-rem-driving-base.pdf?locale=en-us)

### ~hint

Если при нажатии на изображение инструкция не открывается, щёлкните по нему правой кнопкой мыши и выберите «Сохранить ссылку как...», чтобы скачать PDF.

### ~

### Проверьте

Перед программированием проверьте:

- Правильно ли подключены кабели от моторов к портам `B` и `C`?
- Правильно ли установлены колёса?
- Свободно ли вращаются колёса?

### Программа

Запрограммируйте робота на выполнение движения по запомненной команде с кнопок модуля EV3:

- щелчок кнопки `Вверх` → движение вперёд
- щелчок кнопки `Вниз` → движение назад
- щелчок кнопки `Влево` → поворот налево
- щелчок кнопки `Вправо` → поворот направо

Разделите программу на две части: сначала сохраните команду в переменную (`drive`), затем подождите `2` секунды и запустите движение робота согласно сохранённой команде.

### ~hint

Попробуйте использовать в своём решении эти блоки:

```block
let drive = 0
brick.buttonUp.onEvent(ButtonEvent.Bumped, function () {
    drive = 4
    music.playSoundEffectUntilDone(sounds.systemClick)
})
```

### ~

### Образец решения — Запись одного действия для движения робота

1. Создайте переменную `drive` с начальным значением `0`.
2. Дождитесь срабатывания одной из кнопок модуля — `Влево` (`1`), `Вправо` (`3`), `Вверх` (`4`) или `Вниз` (`5`), воспроизведите звук щелчка и сохраните номер команды в переменной `drive`.
3. Подождите `2` секунды и воспроизведите звук «Старт» (`Go`).
4. Проверьте значение `drive`, выполните соответствующее действие моторами и затем воспроизведите звук «Конец игры» (`Game Over`).

```blocks
let drive = 0
brick.buttonLeft.onEvent(ButtonEvent.Bumped, function () {
    drive = 1
    music.playSoundEffectUntilDone(sounds.systemClick)
})
brick.buttonRight.onEvent(ButtonEvent.Bumped, function () {
    drive = 3
    music.playSoundEffectUntilDone(sounds.systemClick)
})
brick.buttonUp.onEvent(ButtonEvent.Bumped, function () {
    drive = 4
    music.playSoundEffectUntilDone(sounds.systemClick)
})
brick.buttonDown.onEvent(ButtonEvent.Bumped, function () {
    drive = 5
    music.playSoundEffectUntilDone(sounds.systemClick)
})
pauseUntil(() => drive != 0)
pause(2000)
music.playSoundEffectUntilDone(sounds.communicationGo)
if (drive == 1) {
    motors.largeC.run(50, 360, MoveUnit.Degrees)
} else if (drive == 3) {
    motors.largeB.run(50, 360, MoveUnit.Degrees)
} else if (drive == 4) {
    motors.largeBC.run(50, 2, MoveUnit.Rotations)
} else {
    motors.largeBC.run(-50, 2, MoveUnit.Rotations)
}
music.playSoundEffectUntilDone(sounds.communicationGameOver)
```

### Загрузите и испытайте

Нажмите на кнопку «**Загрузить**» и следуйте инструкциям на экране, чтобы загрузить свою программу в модуль EV3. Нажмите одну из кнопок направления, подождите 2 секунды и убедитесь, что робот выполняет это движение.

## Рефлексия _(35 мин.)_

**Массив** хранит упорядоченную последовательность значений (похожую на таблицу из одной строки с несколькими столбцами). Улучшите программу, используя массив `drive`, чтобы записать **5** последовательных команд с кнопок и затем воспроизвести все 5 действий по порядку.

### Образец решения — Запись пяти действий в массив

1. Создайте пустой числовой массив `drive`.
2. При каждом нажатии кнопок `Влево`, `Вправо`, `Вверх` или `Вниз` добавляйте код команды в массив `drive` и воспроизводите звук щелчка.
3. Дождитесь, пока в `drive` не окажется `5` элементов, сделайте паузу `1` секунду и пройдите в цикле по каждой команде в `drive`, чтобы проехать маршрут.

```blocks
let drive: number[] = []
brick.buttonLeft.onEvent(ButtonEvent.Bumped, function () {
    drive.push(1)
    music.playSoundEffectUntilDone(sounds.systemClick)
})
brick.buttonRight.onEvent(ButtonEvent.Bumped, function () {
    drive.push(3)
    music.playSoundEffectUntilDone(sounds.systemClick)
})
brick.buttonUp.onEvent(ButtonEvent.Bumped, function () {
    drive.push(4)
    music.playSoundEffectUntilDone(sounds.systemClick)
})
brick.buttonDown.onEvent(ButtonEvent.Bumped, function () {
    drive.push(5)
    music.playSoundEffectUntilDone(sounds.systemClick)
})
pauseUntil(() => drive.length >= 5)
pause(1000)
music.playSoundEffectUntilDone(sounds.communicationGo)
for (let d of drive) {
    if (d == 1) {
        motors.largeC.run(50, 360, MoveUnit.Degrees)
    } else if (d == 3) {
        motors.largeB.run(50, 360, MoveUnit.Degrees)
    } else if (d == 4) {
        motors.largeBC.run(50, 360, MoveUnit.Degrees)
    } else {
        motors.largeBC.run(-50, 360, MoveUnit.Degrees)
    }
}
music.playSoundEffectUntilDone(sounds.communicationGameOver)
```

### Дифференциация

Разрешите запись любого числа команд до тех пор, пока пользователь не нажмёт кнопку `Ввод` для запуска маршрута, и вынесите цикл воспроизведения в переиспользуемую функцию `||functions:satNav||`, принимающую массив в качестве параметра.

### Образец решения — Повтор маршрута навигатором (SatNav)

```blocks
let drive: number[] = []
function satNav(commands: number[]) {
    for (let d of commands) {
        if (d == 1) {
            motors.largeC.run(50, 360, MoveUnit.Degrees)
        } else if (d == 3) {
            motors.largeB.run(50, 360, MoveUnit.Degrees)
        } else if (d == 4) {
            motors.largeBC.run(50, 360, MoveUnit.Degrees)
        } else {
            motors.largeBC.run(-50, 360, MoveUnit.Degrees)
        }
    }
}
brick.buttonLeft.onEvent(ButtonEvent.Bumped, function () {
    drive.push(1)
    music.playSoundEffectUntilDone(sounds.systemClick)
})
brick.buttonRight.onEvent(ButtonEvent.Bumped, function () {
    drive.push(3)
    music.playSoundEffectUntilDone(sounds.systemClick)
})
brick.buttonUp.onEvent(ButtonEvent.Bumped, function () {
    drive.push(4)
    music.playSoundEffectUntilDone(sounds.systemClick)
})
brick.buttonDown.onEvent(ButtonEvent.Bumped, function () {
    drive.push(5)
    music.playSoundEffectUntilDone(sounds.systemClick)
})
brick.buttonEnter.pauseUntil(ButtonEvent.Bumped)
pause(1000)
music.playSoundEffectUntilDone(sounds.communicationGo)
satNav(drive)
music.playSoundEffectUntilDone(sounds.communicationGameOver)
```

### Поделиться

**Подумайте:**

- Как можно улучшить программу или сделать функцию с параметрами ещё удобнее для прохождения разных маршрутов?
- Можете ли вы придумать другой способ запрограммировать робота для движения по комнате без предварительной записи каждого поворота?

## Продолжить _(45 мин.)_

- Откройте вкладку **JavaScript** и поэкспериментируйте с изменением углов поворота (`360` градусов) и расстояний (`MoveUnit.Rotations` или `MoveUnit.Seconds`).
- Выводите количество записанных шагов на экран модуля EV3 (`brick.showNumber`) по мере ввода каждой команды.
- Задокументируйте автономный маршрут с помощью видео или кода с комментариями.

## Источник

Адаптировано на основе урока LEGO® Education MINDSTORMS® EV3 [Автономные транспортные средства](https://education.lego.com/en-us/lessons/mindstorms-ev3/roaming-vehicles/).
