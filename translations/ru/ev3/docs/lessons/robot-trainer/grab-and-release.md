# Захватить и отпустить

### @explicitHints true

## Шаг 1 - Ваша задача @unplugged

Как робот может вернуть кубоид на место, если начальное расстояние до него меняется?

**Продолжительность:** 45–90 мин. · **Уровень:** Начальный · **Классы:** 6–8 (возраст 11–14 лет)

![Захватить и отпустить](/static/lessons/robot-trainer/grab-and-release/cover.jpg)

## Шаг 2 - Посмотрите видео к уроку @unplugged

[![Смотреть «Захватить и отпустить»](/static/lessons/robot-trainer/grab-and-release/video.jpg)](https://legoeducation.23video.com/v.ihtml/player.html?token=964414968792568b1a38aa1edbc8476c\&source=embed\&photo%5fid=55847237\&autoPlay=0\&autoMute=0\&hideBigPlay=1\&showDescriptions=0)

[Смотреть видео к уроку](https://legoeducation.23video.com/v.ihtml/player.html?token=964414968792568b1a38aa1edbc8476c&source=embed&photo%5fid=55847237&autoPlay=0&autoMute=0&hideBigPlay=1&showDescriptions=0)

## Шаг 3 - Соберите робота

Соберите [Приводную платформу](https://assets.education.lego.com/v3/assets/blt293eea581807678a/bltdb0d9e7188f73df5/5ec7bfb29b2ffb61d5c8091a/ev3-rem-driving-base.pdf) с левым мотором на порту **B** и правым мотором на порту **C**. Установите [Средний мотор](https://education.lego.com/v3/assets/blt293eea581807678a/blt5c3aa94ebe1a56ac/5ec7c08df1de13036f79abf7/ev3-medium-motor-driving-base.pdf) на порт **A**, а [Ультразвуковой датчик](https://education.lego.com/v3/assets/blt293eea581807678a/bltedef29b6f889ec04/5ec7bfe42de1237ddb71fd6a/ev3-ultrasonic-sensor-driving-base.pdf) на порт **4**. Соберите [Кубоид](https://education.lego.com/v3/assets/blt293eea581807678a/blte4254820c190a5cb/5ec7bfe8bda9fc0fb1cde3fd/ev3-cuboid.pdf) и начните с поднятым захватом.

#### ~ tutorialhint

![Приводная платформа для урока «Захватить и отпустить»](/static/lessons/robot-trainer/grab-and-release/build.png)

## Шаг 4 - Проверьте захват

Используйте событие `||brick:при кнопке||` «Влево», чтобы опустить захват, повернуться назад на один оборот и поднять захват с помощью `||motors:запустить||` на среднем моторе. Кнопку «Вправо» используйте, чтобы проехать одну секунду перед захватом. Проверьте каждое событие на свободном месте.

#### ~ tutorialhint

```blocks
brick.buttonLeft.onEvent(ButtonEvent.Pressed, function () {
    motors.mediumA.run(-30, 100, MoveUnit.Degrees)
    motors.largeBC.steer(100, -50, 1, MoveUnit.Rotations)
    motors.mediumA.run(30, 100, MoveUnit.Degrees)
})
brick.buttonRight.onEvent(ButtonEvent.Pressed, function () {
    motors.largeBC.run(50, 1, MoveUnit.Seconds)
    motors.mediumA.run(-30, 100, MoveUnit.Degrees)
    pause(1000)
    motors.mediumA.run(30, 100, MoveUnit.Degrees)
})
```

## Шаг 5 - Спланируйте обратный путь

Попробуйте захватить груз, проехать вперёд, отпустить его и отъехать назад на то же число оборотов. Теперь удалите оба события кнопок. Для неизвестного расстояния перед движением используйте `||motors:сбросить счётчики энкодера||` для мотора B. Датчик `||sensors:ультразвук — расстояние||` возвращает целые см, поэтому первое показание меньше 3.8 будет равно 3 или меньше.

#### ~ tutorialhint

```blocks
motors.largeB.clearCounts()
motors.largeBC.run(20)
while (sensors.ultrasonic4.distance() >= 3.8) {
    pause(10)
}
motors.largeBC.stop()
motors.mediumA.run(-30, 100, MoveUnit.Degrees)
```

## Шаг 6 - Считайте угол колеса

Сохраните `||motors:угол мотора||` B в переменную. Используйте `||logic:если||`, чтобы ехать назад с помощью `||motors:запустить||` только в том случае, если угол больше нуля. Нулевой угол означает, что обратный ход не требуется; если счётчик отрицательный, проверьте направление мотора перед повторной попыткой. Поднимите захват после возврата или если возврат был пропущен.

#### ~ tutorialhint

```blocks
let returnAngle = motors.largeB.angle()
if (returnAngle > 0) {
    motors.largeBC.run(-50, returnAngle, MoveUnit.Degrees)
}
motors.mediumA.run(30, 100, MoveUnit.Degrees)
```

## Шаг 7 - Проверьте полную программу

Сравните свои блоки с полной программой задания.

#### ~ tutorialhint

```blocks
motors.largeB.clearCounts()
motors.largeBC.run(20)
while (sensors.ultrasonic4.distance() >= 3.8) {
    pause(10)
}
motors.largeBC.stop()
motors.mediumA.run(-30, 100, MoveUnit.Degrees)
let returnAngle = motors.largeB.angle()
if (returnAngle > 0) {
    motors.largeBC.run(-50, returnAngle, MoveUnit.Degrees)
}
motors.mediumA.run(30, 100, MoveUnit.Degrees)
```

## Шаг 8 - Загрузите и проверьте

**Загрузите** программу на модуль EV3. Отметьте положение оси колеса. Запустите программу дважды при разном расположении кубоида. Каждый раз измеряйте погрешность возврата. Если захват промахивается, проверьте высоту датчика и начальный угол захвата.

### Источник

Адаптировано из урока LEGO® Education MINDSTORMS® EV3 [Захватить и отпустить](https://education.lego.com/en-us/lessons/ev3-robot-trainer/3-grab-and-release/).
