# Углы и фигуры

### @explicitHints true

## Шаг 1 - Ваша задача @unplugged

Как приводная платформа может выполнять одинаковый поворот, даже когда колёса проскальзывают?

**Продолжительность:** 45–90 мин. · **Уровень:** Средний · **Классы:** 6–8 (возраст 11–14 лет)

![Углы и фигуры](/static/lessons/robot-trainer/angles-and-patterns/cover.jpg)

## Шаг 2 - Посмотрите видео к уроку @unplugged

[![Смотреть «Углы и фигуры»](/static/lessons/robot-trainer/angles-and-patterns/video.jpg)](https://legoeducation.23video.com/v.ihtml/player.html?token=d52b0f6a8d68f2a3db237f8066959073\&source=embed\&photo%5fid=55847242\&autoPlay=0\&autoMute=0\&hideBigPlay=1\&showDescriptions=0)

[Смотреть видео к уроку](https://legoeducation.23video.com/v.ihtml/player.html?token=d52b0f6a8d68f2a3db237f8066959073&source=embed&photo%5fid=55847242&autoPlay=0&autoMute=0&hideBigPlay=1&showDescriptions=0)

## Шаг 3 - Соберите робота

Соберите [Приводную платформу](https://assets.education.lego.com/v3/assets/blt293eea581807678a/bltdb0d9e7188f73df5/5ec7bfb29b2ffb61d5c8091a/ev3-rem-driving-base.pdf) с левым мотором на порту **B** и правым мотором на порту **C**. Подключите [Гироскопический датчик](https://assets.education.lego.com/v3/assets/blt293eea581807678a/blt51ab0df04cfb5661/5ec7c14c1df2000f9ba978ef/ev3-gyro-sensor-driving-base.pdf) к порту **2**. Держите робота неподвижно при запуске и во время каждого сброса гироскопа.

#### ~ tutorialhint

![Приводная платформа для урока «Углы и фигуры»](/static/lessons/robot-trainer/angles-and-patterns/build.png)

## Шаг 4 - Измерьте поворот на месте

Используйте `||brick:при нажатии кнопки «Влево»||` для разворота на 45° со скоростью 40% с последующим одним оборотом колеса. Перед поворотом используйте `||sensors:сброс гироскопа||` и берите абсолютное значение `||sensors:угол гироскопа||`, чтобы программа работала при любой ориентации датчика.

#### ~ tutorialhint

```blocks
brick.buttonLeft.onEvent(ButtonEvent.Pressed, function () {
    sensors.gyro2.reset()
    motors.largeBC.steer(100, 40)
    while (Math.abs(sensors.gyro2.angle()) <= 45) {
        pause(10)
    }
    motors.largeBC.stop()
    motors.largeBC.run(50, 1, MoveUnit.Rotations)
})
```

## Шаг 5 - Попробуйте траекторию

Создайте функцию `||functions:pattern||` и вызовите её из блока `||brick:при нажатии кнопки «Вправо»||`. Загрузите программу и сравните оба запуска. Сможете ли вы изменить первый поворот на 90° и выполнить эту фигуру после него?

#### ~ tutorialhint

```blocks
function pattern() {
    for (let index = 0; index < 3; index++) {
        motors.largeBC.run(50, 2, MoveUnit.Rotations)
        sensors.gyro2.reset()
        motors.largeBC.steer(200, 10)
        while (Math.abs(sensors.gyro2.angle()) <= 120) {
            pause(10)
        }
        motors.largeBC.stop()
    }
}
brick.buttonRight.onEvent(ButtonEvent.Pressed, function () {
    pattern()
})
```

## Шаг 6 - Создайте переиспользуемый фрагмент

Замените эксперименты одной функцией `||functions:segment||`, принимающей угол. Проедьте два оборота со скоростью 50% с помощью `||motors:запустить||`, затем поверните на месте с помощью `||motors:рулевое управление||` на 10%. Останавливайтесь на два градуса раньше, чтобы компенсировать инерцию.

#### ~ tutorialhint

```blocks
function segment(angle: number) {
    motors.largeBC.run(50, 2, MoveUnit.Rotations)
    sensors.gyro2.reset()
    motors.largeBC.steer(200, 10)
    while (Math.abs(sensors.gyro2.angle()) <= angle - 2) {
        pause(10)
    }
    motors.largeBC.stop()
}
```

## Шаг 7 - Задайте многоугольники

Вызовите `||functions:segment||` четыре раза для квадрата и три раза для треугольника с помощью циклов повторения. Почему внешний угол поворота для треугольника равен 120°?

Подсказка включает функцию segment из предыдущего шага. Сохраните это определение и добавьте только функции square и triangle.

#### ~ tutorialhint

```blocks
function segment(angle: number) {
    motors.largeBC.run(50, 2, MoveUnit.Rotations)
    sensors.gyro2.reset()
    motors.largeBC.steer(200, 10)
    while (Math.abs(sensors.gyro2.angle()) <= angle - 2) {
        pause(10)
    }
    motors.largeBC.stop()
}
function square() {
    for (let index = 0; index < 4; index++) {
        segment(90)
    }
}
function triangle() {
    for (let index = 0; index < 3; index++) {
        segment(120)
    }
}
```

## Шаг 8 - Задайте порядок вызовов

В блоке `||basic:при начале||` поместите вызов `||functions:square||` внутрь цикла повторения. Добавьте один вызов `||functions:triangle||` ниже цикла, за его пределами.

## Шаг 9 - Проверьте полную программу

Сравните свои блоки с полной программой задания.

#### ~ tutorialhint

```blocks
function segment(angle: number) {
    motors.largeBC.run(50, 2, MoveUnit.Rotations)
    sensors.gyro2.reset()
    motors.largeBC.steer(200, 10)
    while (Math.abs(sensors.gyro2.angle()) <= angle - 2) {
        pause(10)
    }
    motors.largeBC.stop()
}
function square() {
    for (let index = 0; index < 4; index++) {
        segment(90)
    }
}
function triangle() {
    for (let index = 0; index < 3; index++) {
        segment(120)
    }
}
for (let index = 0; index < 3; index++) {
    square()
}
triangle()
```

## Шаг 10 - Загрузите и проверьте

**Загрузите** программу на модуль EV3. Оставьте достаточно места для обеих фигур. Отметьте первый угол и отсчитайте три прохода квадрата перед треугольником. Скорректируйте поправку в два градуса, если углы смещаются.

### Источник

Адаптировано из урока LEGO® Education MINDSTORMS® EV3 [Углы и фигуры](https://education.lego.com/en-us/lessons/ev3-robot-trainer/5-angles-and-patterns/).
