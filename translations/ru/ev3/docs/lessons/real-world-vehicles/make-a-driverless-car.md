# Беспилотный автомобиль

## Шаг 1 - Проектное задание @unplugged

Разработайте автономное транспортное средство, которое выполняет команды движения, заданные пользователем. Составьте карту маршрута со стартом, пунктом назначения и поворотами. Определите способ записи команд и критерии успешного прохождения маршрута.

**Продолжительность:** Более 120 мин. · **Уровень:** Средний · **Классы:** 9–11 (возраст 14–18 лет)

## Шаг 2 - Обзор официального урока

[Открыть официальный урок](https://education.lego.com/en-us/lessons/ev3-real-world-vehicles/make-a-driverless-car/). Как бы вы описали ваш маршрут, используя всего четыре кнопки направления?

[![Открыть иллюстрированный урок LEGO Education](/static/lessons/real-world-vehicles/make-a-driverless-car/preview.jpg)](https://education.lego.com/en-us/lessons/ev3-real-world-vehicles/make-a-driverless-car/)

## Шаг 3 - Сборка автомобиля

Соберите приводную платформу Robot Educator по официальным [инструкциям «Приводная платформа EV3»](https://assets.education.lego.com/v3/assets/blt293eea581807678a/blt2e5749e65f653497/5ec662896b4f987c36ce2048/ev3-rem-driving-base.pdf?locale=en-us). Подключите большие моторы к портам B (левый) и C (правый) и оставьте свободный доступ к кнопкам направления на модуле EV3. В программах используются коды Влево=1, Вправо=3, Вверх=4 и Вниз=5; центральная кнопка не приводит машину в движение.

## Шаг 4 - Запись нажатия кнопки

Используйте `||brick:пауза пока кнопка Влево не будет нажата||` и второй такой же блок в режиме **отжата**. Нажмите и отпустите кнопку «Влево», затем проверьте вывод команды 1 с помощью `||brick:показать число||`.

```blocks
brick.buttonLeft.pauseUntil(ButtonEvent.Pressed)
brick.buttonLeft.pauseUntil(ButtonEvent.Released)
brick.printNumber(1, 1)
```

## Шаг 5 - Проверка одного поворота

Замените предыдущий тест. Отметьте исходное направление. Используйте `||motors:удержание при остановке||` и `||motors:рулевое управление||`, чтобы выполнить один поворот налево на свободной поверхности и измерить угол.

```blocks
motors.largeBC.setBrake(true)
motors.largeBC.steer(-96, 50, 1, MoveUnit.Rotations)
```

## Шаг 6 - EV3 Lab — Запись одного действия

Замените тестовые блоки. Пробуйте по одной версии программы за раз. Используйте `||brick:кнопка нажата?||` внутри `||logic:если то иначе||`, чтобы определить направление. Нажмите и отпустите кнопку нужного направления. Команда движения по прямой поворачивает колёса на два оборота. Для поворотов руление ±48 в EV3 Lab соответствует ±96 в BrickCode.

```blocks
function direction() {
    if (brick.buttonLeft.isPressed()) {
        return 1
    } else if (brick.buttonRight.isPressed()) {
        return 3
    } else if (brick.buttonUp.isPressed()) {
        return 4
    } else if (brick.buttonDown.isPressed()) {
        return 5
    }
    return 0
}

function waitForDirection() {
    let command = direction()
    while (command == 0) {
        pause(10)
        command = direction()
    }
    return command
}

function drive(command: number, straightRotations: number) {
    if (command == 1) {
        motors.largeBC.steer(-96, 50, 1, MoveUnit.Rotations)
    } else if (command == 3) {
        motors.largeBC.steer(96, 50, 1, MoveUnit.Rotations)
    } else if (command == 4) {
        motors.largeBC.steer(0, 50, straightRotations, MoveUnit.Rotations)
    } else if (command == 5) {
        motors.largeBC.steer(0, -50, straightRotations, MoveUnit.Rotations)
    }
}

motors.largeBC.setBrake(true)
let command = waitForDirection()
while (direction() != 0) {
    pause(10)
}
music.playSoundEffectUntilDone(sounds.systemClick)
pause(2000)
music.playSoundEffectUntilDone(sounds.communicationGo)
drive(command, 2)
music.playSoundEffectUntilDone(sounds.communicationGameOver)
```

## Шаг 7 - EV3 Lab — Запись пяти действий

Сохраняйте пять направлений по порядку с помощью `||arrays:добавить значение в конец||`. Теперь каждая команда движения по прямой поворачивает колёса на один оборот.

```blocks
function direction() {
    if (brick.buttonLeft.isPressed()) {
        return 1
    } else if (brick.buttonRight.isPressed()) {
        return 3
    } else if (brick.buttonUp.isPressed()) {
        return 4
    } else if (brick.buttonDown.isPressed()) {
        return 5
    }
    return 0
}

function waitForDirection() {
    let command = direction()
    while (command == 0) {
        pause(10)
        command = direction()
    }
    return command
}

function drive(command: number, straightRotations: number) {
    if (command == 1) {
        motors.largeBC.steer(-96, 50, 1, MoveUnit.Rotations)
    } else if (command == 3) {
        motors.largeBC.steer(96, 50, 1, MoveUnit.Rotations)
    } else if (command == 4) {
        motors.largeBC.steer(0, 50, straightRotations, MoveUnit.Rotations)
    } else if (command == 5) {
        motors.largeBC.steer(0, -50, straightRotations, MoveUnit.Rotations)
    }
}

motors.largeBC.setBrake(true)
let commands: number[] = []
while (commands.length < 5) {
    let command = waitForDirection()
    while (direction() != 0) {
        pause(10)
    }
    commands.push(command)
    music.playSoundEffectUntilDone(sounds.systemClick)
}
pause(2000)
music.playSoundEffectUntilDone(sounds.communicationGo)
for (let command of commands) {
    drive(command, 1)
}
music.playSoundEffectUntilDone(sounds.communicationGameOver)
```

## Шаг 8 - EV3 Lab — Мой блок SatNav, три действия

Вызовите функцию `||functions:satNav||` с параметром 3, чтобы записать и воспроизвести три направления.

```blocks
function direction() {
    if (brick.buttonLeft.isPressed()) {
        return 1
    } else if (brick.buttonRight.isPressed()) {
        return 3
    } else if (brick.buttonUp.isPressed()) {
        return 4
    } else if (brick.buttonDown.isPressed()) {
        return 5
    }
    return 0
}

function waitForDirection() {
    let command = direction()
    while (command == 0) {
        pause(10)
        command = direction()
    }
    return command
}

function drive(command: number, straightRotations: number) {
    if (command == 1) {
        motors.largeBC.steer(-96, 50, 1, MoveUnit.Rotations)
    } else if (command == 3) {
        motors.largeBC.steer(96, 50, 1, MoveUnit.Rotations)
    } else if (command == 4) {
        motors.largeBC.steer(0, 50, straightRotations, MoveUnit.Rotations)
    } else if (command == 5) {
        motors.largeBC.steer(0, -50, straightRotations, MoveUnit.Rotations)
    }
}

function satNav(commandCount: number) {
    let commands: number[] = []
    while (commands.length < commandCount) {
        let command = waitForDirection()
        while (direction() != 0) {
            pause(10)
        }
        commands.push(command)
        music.playSoundEffectUntilDone(sounds.systemClick)
    }
    pause(2000)
    music.playSoundEffectUntilDone(sounds.communicationGo)
    for (let command of commands) {
        drive(command, 1)
    }
    music.playSoundEffectUntilDone(sounds.communicationGameOver)
}

motors.largeBC.setBrake(true)
satNav(3)
```

## Шаг 9 - MicroPython — Одно действие

В адаптациях из MicroPython вместо оборотов колёс используется время. В блоке `||motors:рулевое управление||` раскройте **(+)** и выберите миллисекунды. Попробуйте поворот на 1 секунду или движение прямо на 3 секунды. Измерьте полученный результат перед корректировкой скорости.

```blocks
function direction() {
    if (brick.buttonLeft.isPressed()) {
        return 1
    } else if (brick.buttonRight.isPressed()) {
        return 3
    } else if (brick.buttonUp.isPressed()) {
        return 4
    } else if (brick.buttonDown.isPressed()) {
        return 5
    }
    return 0
}

function waitForDirection() {
    let command = direction()
    while (command == 0) {
        pause(10)
        command = direction()
    }
    return command
}

function drive(command: number) {
    if (command == 1) {
        motors.largeBC.steer(-96, 39, 1000, MoveUnit.MilliSeconds)
    } else if (command == 3) {
        motors.largeBC.steer(96, 39, 1000, MoveUnit.MilliSeconds)
    } else if (command == 4) {
        motors.largeBC.steer(0, 20, 3000, MoveUnit.MilliSeconds)
    } else if (command == 5) {
        motors.largeBC.steer(0, -20, 3000, MoveUnit.MilliSeconds)
    }
}

motors.largeBC.setBrake(false)
let command = waitForDirection()
music.playSoundEffectUntilDone(sounds.systemClick)
pause(2000)
music.playSoundEffectUntilDone(sounds.communicationGo)
pause(1000)
drive(command)
music.playSoundEffectUntilDone(sounds.communicationGameOver)
pause(2000)
```

## Шаг 10 - MicroPython — Пять действий

Запишите пять направлений в массив с помощью `||arrays:добавить значение в конец||` и воспроизведите их с помощью движений по времени.

```blocks
function direction() {
    if (brick.buttonLeft.isPressed()) {
        return 1
    } else if (brick.buttonRight.isPressed()) {
        return 3
    } else if (brick.buttonUp.isPressed()) {
        return 4
    } else if (brick.buttonDown.isPressed()) {
        return 5
    }
    return 0
}

function waitForDirection() {
    let command = direction()
    while (command == 0) {
        pause(10)
        command = direction()
    }
    return command
}

function drive(command: number) {
    if (command == 1) {
        motors.largeBC.steer(-96, 39, 1000, MoveUnit.MilliSeconds)
    } else if (command == 3) {
        motors.largeBC.steer(96, 39, 1000, MoveUnit.MilliSeconds)
    } else if (command == 4) {
        motors.largeBC.steer(0, 20, 3000, MoveUnit.MilliSeconds)
    } else if (command == 5) {
        motors.largeBC.steer(0, -20, 3000, MoveUnit.MilliSeconds)
    }
}

motors.largeBC.setBrake(false)
let commands: number[] = []
while (commands.length < 5) {
    let command = waitForDirection()
    commands.push(command)
    music.playSoundEffectUntilDone(sounds.systemClick)
    while (direction() != 0) {
        pause(10)
    }
}
pause(2000)
music.playSoundEffectUntilDone(sounds.communicationGo)
pause(1000)
for (let command of commands) {
    drive(command)
}
music.playSoundEffectUntilDone(sounds.communicationGameOver)
pause(2000)
```

## Шаг 11 - Проверьте всю программу

Перед загрузкой проверьте приоритет кнопок, отслеживание отпускания, длину массива, порты моторов B/C, удержание при остановке, звуки, паузы, единицы (обороты или время) и таблицу проверки маршрута. Затем загрузите и протестируйте выбранную версию на модели EV3.

В подсказке показана итоговая версия MicroPython с пятью действиями. Для остальных вариантов используйте готовые программы из шагов 6–9.

```blocks
function direction() {
    if (brick.buttonLeft.isPressed()) {
        return 1
    } else if (brick.buttonRight.isPressed()) {
        return 3
    } else if (brick.buttonUp.isPressed()) {
        return 4
    } else if (brick.buttonDown.isPressed()) {
        return 5
    }
    return 0
}

function waitForDirection() {
    let command = direction()
    while (command == 0) {
        pause(10)
        command = direction()
    }
    return command
}

function drive(command: number) {
    if (command == 1) {
        motors.largeBC.steer(-96, 39, 1000, MoveUnit.MilliSeconds)
    } else if (command == 3) {
        motors.largeBC.steer(96, 39, 1000, MoveUnit.MilliSeconds)
    } else if (command == 4) {
        motors.largeBC.steer(0, 20, 3000, MoveUnit.MilliSeconds)
    } else if (command == 5) {
        motors.largeBC.steer(0, -20, 3000, MoveUnit.MilliSeconds)
    }
}

motors.largeBC.setBrake(false)
let commands: number[] = []
while (commands.length < 5) {
    let command = waitForDirection()
    commands.push(command)
    music.playSoundEffectUntilDone(sounds.systemClick)
    while (direction() != 0) {
        pause(10)
    }
}
pause(2000)
music.playSoundEffectUntilDone(sounds.communicationGo)
pause(1000)
for (let command of commands) {
    drive(command)
}
music.playSoundEffectUntilDone(sounds.communicationGameOver)
pause(2000)
```

## Шаг 12 - Тестирование и улучшение

Пройдите один и тот же маршрут несколько раз. Для вариантов из EV3 Lab проверьте количество оборотов при повороте и движении по прямой. Для адаптаций из MicroPython проверьте поворот на 90 градусов и проезд по прямой примерно на 30 см, затем откалибруйте скорость и длительность на собранной платформе. Протестируйте запись 1, 3 и 5 действий и убедитесь, что порядок выполнения совпадает.

### Источник

Адаптировано из урока LEGO® Education MINDSTORMS® EV3 [Беспилотный автомобиль](https://education.lego.com/en-us/lessons/ev3-real-world-vehicles/make-a-driverless-car/).
