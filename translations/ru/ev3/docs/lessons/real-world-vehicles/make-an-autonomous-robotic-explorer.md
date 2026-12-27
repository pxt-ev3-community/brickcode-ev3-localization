# Автономный робот-исследователь

## Шаг 1 - Проектное задание @unplugged

Разработайте и соберите автономного робота-исследователя, который движется по маршруту и как минимум дважды сообщает о своём положении. Определите маршрут, контрольные точки, критерий успешного отчёта о положении и условия повторяемых испытаний.

**Продолжительность:** Более 120 мин. · **Уровень:** Средний · **Классы:** 9–11 (возраст 14–18 лет)

## Шаг 2 - Обзор официального урока

[Открыть официальный урок](https://education.lego.com/en-us/lessons/ev3-real-world-vehicles/make-an-autonomous-robotics-explorer/). Где лучше закрепить датчик, чтобы он мог отслеживать край линии?

[![Открыть иллюстрированный урок LEGO Education](/static/lessons/real-world-vehicles/make-an-autonomous-robotic-explorer/preview.jpg)](https://education.lego.com/en-us/lessons/ev3-real-world-vehicles/make-an-autonomous-robotics-explorer/)

## Шаг 3 - Сборка и разметка маршрута

Подключите большие моторы к портам **B** (левый) и **C** (правый). Направьте датчик цвета **3** на левый край чёрной линии на белом фоне. Добавьте синюю и зелёную станции, а также красную финишную отметку поперёк маршрута. Проверьте распознавание каждого цвета на рабочей высоте движения. Смотрите инструкции по сборке [мотора с колесом](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/large%20motor%20and%20wheel-09beab731139029f937bddaf76f0e15d.pdf) и [крепления датчика цвета](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/color%20sensor_v1-16a7231bdc187cd88a8da120c68f58d5.pdf).

## Шаг 4 - Определение поверхностей

Используйте блок `||sensors:датчик цвета цвет||` вместе с `||brick:показать число||` в цикле `||basic:постоянно||`. Проведите каждый маркер под датчиком S3. Запишите показания для линии, фона и всех трёх маркеров.

```blocks
forever(function () {
    brick.printNumber(sensors.color3.color(), 1)
    pause(100)
})
```

## Шаг 5 - Отчёт об одной станции

Замените предыдущий тест. Добавьте `||loops:пауза до||` с блоком `||sensors:датчик цвета обнаружил?||` на S3 для синего цвета. Поднесите синий маркер под S3 и проверьте вывод `||brick:показать строку||` перед добавлением логики движения.

```blocks
pauseUntil(() => sensors.color3.isColorDetected(ColorSensorColor.Blue))
brick.printString("BLUE STATION", 1)
```

## Шаг 6 - Исследователь — отчёт о двух станциях

Замените тестовые блоки. Этот **адаптированный учебный пример** представляет собой решение на BrickCode для открытого задания LEGO. Робот следует вдоль левого края линии и по одному разу сообщает о каждой станции на экране. Используйте `||logic:если то иначе||` для выбора действия на каждой поверхности и `||control:таймер 1 сброс||` перед запуском заезда с ограничением по времени. Движение останавливается на красном цвете или через 45 секунд.

```blocks
let blueReported = false
let greenReported = false
let finished = false
let reports = 0

function announceStation(station: string) {
    motors.largeBC.stop()
    reports += 1
    brick.clearScreen()
    brick.printString(station, 1)
    brick.printNumber(reports, 2)
    pause(800)
}

function followLeftEdge(surface: number) {
    if (surface == ColorSensorColor.Black) {
        motors.largeBC.steer(-30, 20)
    } else if (surface == ColorSensorColor.Blue || surface == ColorSensorColor.Green) {
        motors.largeBC.steer(0, 15)
    } else {
        motors.largeBC.steer(30, 20)
    }
}

motors.largeBC.setBrake(true)
brick.printString("FOLLOW LEFT EDGE", 1)
control.timer1.reset()

while (!finished && control.timer1.millis() < 45000) {
    let surface = sensors.color3.color()
    if (surface == ColorSensorColor.Red) {
        finished = true
    } else if (surface == ColorSensorColor.Blue && !blueReported) {
        blueReported = true
        announceStation("BLUE STATION")
    } else if (surface == ColorSensorColor.Green && !greenReported) {
        greenReported = true
        announceStation("GREEN STATION")
    } else {
        followLeftEdge(surface)
    }
    pause(20)
}

motors.largeBC.stop()
brick.clearScreen()
if (finished && reports == 2) {
    brick.setStatusLight(StatusLight.Green)
    brick.printString("FINISH", 1)
} else if (finished) {
    brick.setStatusLight(StatusLight.Orange)
    brick.printString("MISSING STATION", 1)
} else {
    brick.setStatusLight(StatusLight.Red)
    brick.printString("TIMEOUT", 1)
}
brick.printNumber(reports, 2)
```

## Шаг 7 - Проверьте всю программу

Перед загрузкой проверьте порты моторов B/C, порт датчика цвета S3, цвета маркеров, положение на линии, таймер, флаги станций, остановку и индикацию подсветки состояния. Затем испытайте каждый маршрут на собранной модели.

Откройте подсказку, чтобы сравнить вашу полную программу с адаптированным примером из шага 6.

```blocks
let blueReported = false
let greenReported = false
let finished = false
let reports = 0

function announceStation(station: string) {
    motors.largeBC.stop()
    reports += 1
    brick.clearScreen()
    brick.printString(station, 1)
    brick.printNumber(reports, 2)
    pause(800)
}

function followLeftEdge(surface: number) {
    if (surface == ColorSensorColor.Black) {
        motors.largeBC.steer(-30, 20)
    } else if (surface == ColorSensorColor.Blue || surface == ColorSensorColor.Green) {
        motors.largeBC.steer(0, 15)
    } else {
        motors.largeBC.steer(30, 20)
    }
}

motors.largeBC.setBrake(true)
brick.printString("FOLLOW LEFT EDGE", 1)
control.timer1.reset()

while (!finished && control.timer1.millis() < 45000) {
    let surface = sensors.color3.color()
    if (surface == ColorSensorColor.Red) {
        finished = true
    } else if (surface == ColorSensorColor.Blue && !blueReported) {
        blueReported = true
        announceStation("BLUE STATION")
    } else if (surface == ColorSensorColor.Green && !greenReported) {
        greenReported = true
        announceStation("GREEN STATION")
    } else {
        followLeftEdge(surface)
    }
    pause(20)
}

motors.largeBC.stop()
brick.clearScreen()
if (finished && reports == 2) {
    brick.setStatusLight(StatusLight.Green)
    brick.printString("FINISH", 1)
} else if (finished) {
    brick.setStatusLight(StatusLight.Orange)
    brick.printString("MISSING STATION", 1)
} else {
    brick.setStatusLight(StatusLight.Red)
    brick.printString("TIMEOUT", 1)
}
brick.printNumber(reports, 2)
```

## Шаг 8 - Тестирование и улучшение

Проверьте маршрут синий → зелёный → красный, а затем синий → синий → красный. Убедитесь, что итоговое число отчётов равно 2 и 1 соответственно. Проверьте срабатывание тайм-аута без красной финишной линии. Корректируйте скорость движения по линии только после замеров на собранной модели.

### Источник

Адаптировано из урока LEGO® Education MINDSTORMS® EV3 [Автономный робот-исследователь](https://education.lego.com/en-us/lessons/ev3-real-world-vehicles/make-an-autonomous-robotics-explorer/).
