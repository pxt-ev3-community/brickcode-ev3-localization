# Заводской робот

### @explicitHints true

## Шаг 1 - Ваша задача @unplugged

Сконструируйте два навесных модуля или объедините предыдущие конструкции. Насколько близко вы сможете подъехать к центру мишени, а затем к зарядной станции, не задев её?

**Продолжительность:** 90–120 мин. · **Уровень:** Средний · **Классы:** 6–8 (возраст 11–14 лет)

![Заводской робот](/static/lessons/robot-trainer/the-factory-robot/cover.jpg)

## Шаг 2 - Разметьте пол завода @unplugged

[![Заводской маршрут с размерами](/static/lessons/robot-trainer/the-factory-robot/path.png)](https://education.lego.com/en-us/lessons/ev3-robot-trainer/6-the-factory-robot/)

Используйте чёрную ленту, рулетку и маркер, чтобы воссоздать [заводской маршрут](https://education.lego.com/en-us/lessons/ev3-robot-trainer/6-the-factory-robot/). Отметьте целевой круг и поставьте крупный предмет у зарядной станции.

## Шаг 3 - Соберите робота

Соберите [Приводную платформу](https://assets.education.lego.com/v3/assets/blt293eea581807678a/bltdb0d9e7188f73df5/5ec7bfb29b2ffb61d5c8091a/ev3-rem-driving-base.pdf) с левым мотором на порту **B** и правым мотором на порту **C**. Соберите [Кубоид](https://education.lego.com/v3/assets/blt293eea581807678a/blte4254820c190a5cb/5ec7bfe8bda9fc0fb1cde3fd/ev3-cuboid.pdf). Для образцового решения объедините [Средний мотор](https://education.lego.com/v3/assets/blt293eea581807678a/blt5c3aa94ebe1a56ac/5ec7c08df1de13036f79abf7/ev3-medium-motor-driving-base.pdf) (**A**), [Гироскопический датчик](https://assets.education.lego.com/v3/assets/blt293eea581807678a/blt51ab0df04cfb5661/5ec7c14c1df2000f9ba978ef/ev3-gyro-sensor-driving-base.pdf) (**2**), [Датчик цвета (вниз)](https://assets.education.lego.com/v3/assets/blt293eea581807678a/bltf0abfd3aebba904b/5ec7c0f300455b25665ae803/ev3-rem-color-sensor-down-driving-base.pdf) (**3**) и [Ультразвуковой датчик](https://education.lego.com/v3/assets/blt293eea581807678a/bltedef29b6f889ec04/5ec7bfe42de1237ddb71fd6a/ev3-ultrasonic-sensor-driving-base.pdf) (**4**). Держите гироскоп неподвижно во время запуска.

## Шаг 4 - Подберите груз

Создайте функцию `||functions:grabCuboid||`. Медленно приближайтесь, пока `||sensors:ультразвук — расстояние||` не опустится ниже 3.8 см, остановитесь и опустите захват на 100°. Датчик EV3 показывает расстояние в целых сантиметрах.

#### ~ tutorialhint

```blocks
function grabCuboid() {
    motors.largeBC.run(20)
    while (sensors.ultrasonic4.distance() >= 3.8) {
        pause(10)
    }
    motors.largeBC.stop()
    motors.mediumA.run(-30, 100, MoveUnit.Degrees)
}
```

## Шаг 5 - Нацельтесь на центр

Создайте функцию `||functions:dropOff||`. Проедьте 4.8 оборота, поверните больше чем на 43° на малой скорости по показаниям `||sensors:угол гироскопа||` и проедьте 2.8 оборота, прежде чем поднять захват. Каждый раз стартуйте с одной и той же отметки.

#### ~ tutorialhint

```blocks
function dropOff() {
    motors.largeBC.run(40, 4.8, MoveUnit.Rotations)
    sensors.gyro2.reset()
    motors.largeBC.steer(200, 10)
    while (Math.abs(sensors.gyro2.angle()) <= 43) {
        pause(10)
    }
    motors.largeBC.stop()
    motors.largeBC.run(40, 2.8, MoveUnit.Rotations)
    motors.mediumA.run(30, 100, MoveUnit.Degrees)
}
```

## Шаг 6 - Найдите край линии

Создайте функцию `||functions:findLine||`. Двигайтесь назад по дуге, пока угол не изменится более чем на 45°. Поверните на чёрную линию, затем медленно двигайтесь назад, пока `||sensors:датчик цвета — отражённый свет||` не превысит 50%.

#### ~ tutorialhint

```blocks
function findLine() {
    sensors.gyro2.reset()
    motors.largeBC.steer(-40, -70)
    while (Math.abs(sensors.gyro2.angle()) <= 45) {
        pause(10)
    }
    motors.largeBC.stop()
    motors.largeBC.steer(100, 40)
    while (sensors.color3.light(LightIntensityMode.Reflected) >= 50) {
        pause(10)
    }
    motors.largeBC.steer(60, -10)
    while (sensors.color3.light(LightIntensityMode.Reflected) <= 50) {
        pause(10)
    }
    motors.largeBC.stop()
}
```

## Шаг 7 - Подъедьте к зарядной станции

Создайте функцию `||functions:followLine||`. Используйте разницу с 50% в блоке `||motors:рулевое управление||`. Удвойте коррекцию из EV3 Classroom для BrickCode. Остановитесь при расстоянии менее 6 см.

#### ~ tutorialhint

```blocks
function followLine() {
    while (sensors.ultrasonic4.distance() >= 6) {
        motors.largeBC.steer(2 * (50 - sensors.color3.light(LightIntensityMode.Reflected)), 25)
        pause(10)
    }
    motors.largeBC.stop()
}
```

## Шаг 8 - Проверьте полную программу

Поместите четыре вызова по порядку в блок `||basic:при начале||`. Определения функций оставьте отдельно.

#### ~ tutorialhint

```blocks
function grabCuboid() {
    motors.largeBC.run(20)
    while (sensors.ultrasonic4.distance() >= 3.8) {
        pause(10)
    }
    motors.largeBC.stop()
    motors.mediumA.run(-30, 100, MoveUnit.Degrees)
}
function dropOff() {
    motors.largeBC.run(40, 4.8, MoveUnit.Rotations)
    sensors.gyro2.reset()
    motors.largeBC.steer(200, 10)
    while (Math.abs(sensors.gyro2.angle()) <= 43) {
        pause(10)
    }
    motors.largeBC.stop()
    motors.largeBC.run(40, 2.8, MoveUnit.Rotations)
    motors.mediumA.run(30, 100, MoveUnit.Degrees)
}
function findLine() {
    sensors.gyro2.reset()
    motors.largeBC.steer(-40, -70)
    while (Math.abs(sensors.gyro2.angle()) <= 45) {
        pause(10)
    }
    motors.largeBC.stop()
    motors.largeBC.steer(100, 40)
    while (sensors.color3.light(LightIntensityMode.Reflected) >= 50) {
        pause(10)
    }
    motors.largeBC.steer(60, -10)
    while (sensors.color3.light(LightIntensityMode.Reflected) <= 50) {
        pause(10)
    }
    motors.largeBC.stop()
}
function followLine() {
    while (sensors.ultrasonic4.distance() >= 6) {
        motors.largeBC.steer(2 * (50 - sensors.color3.light(LightIntensityMode.Reflected)), 25)
        pause(10)
    }
    motors.largeBC.stop()
}
grabCuboid()
dropOff()
findLine()
followLine()
```

## Шаг 9 - Загрузите и проверьте

**Загрузите** программу на модуль EV3. Сначала проверьте только первые два вызова. Измерьте, насколько далеко от центра оказывается кубоид. Затем выполните все четыре вызова и измерьте зазор у зарядной станции. Изменяйте за раз только один параметр.

### Источник

Адаптировано из урока LEGO® Education MINDSTORMS® EV3 [Заводской робот](https://education.lego.com/en-us/lessons/ev3-robot-trainer/6-the-factory-robot/).
