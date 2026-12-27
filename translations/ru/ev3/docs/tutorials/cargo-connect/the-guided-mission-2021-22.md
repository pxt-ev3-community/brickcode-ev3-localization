# Обучающая миссия 2021-22

### @explicitHints true

## Шаг 1 - Ваша задача @unplugged

Как добраться до дальнего края поля CARGO CONNECT, сбросить груз и вернуться назад, не задев другую модель?

**Продолжительность:** 45–90 мин. · **Уровень:** Начальный · **Классы:** 6–8 (возраст 11–14 лет)

![Обучающая миссия 2021-22](/static/tutorials/cargo-connect/the-guided-mission-2021-22/cover.jpg)

## Шаг 2 - Посмотрите видео к уроку @unplugged

[![Смотреть «Обучающая миссия 2021-22»](/static/tutorials/cargo-connect/the-guided-mission-2021-22/video.jpg)](https://legoeducation.23video.com/v.ihtml/player.html?token=8ceac46d1dc215ce346cc28cdf225baa\&source=embed\&photo%5fid=68760587\&autoPlay=0\&autoMute=0\&hideBigPlay=1\&showDescriptions=0)

[Смотреть видео к уроку](https://legoeducation.23video.com/v.ihtml/player.html?token=8ceac46d1dc215ce346cc28cdf225baa&source=embed&photo%5fid=68760587&autoPlay=0&autoMute=0&hideBigPlay=1&showDescriptions=0)

## Шаг 3 - Соберите робота

Соберите [Приводную платформу](https://assets.education.lego.com/v3/assets/blt293eea581807678a/bltdb0d9e7188f73df5/5ec7bfb29b2ffb61d5c8091a/ev3-rem-driving-base.pdf) с левым мотором на порту **B** и правым мотором на порту **C**. Установите [Датчик цвета (вниз)](https://assets.education.lego.com/v3/assets/blt293eea581807678a/bltf0abfd3aebba904b/5ec7c0f300455b25665ae803/ev3-rem-color-sensor-down-driving-base.pdf) на порт **3**. Воспользуйтесь книгой правил Игры роботов 2021-22, чтобы установить модель Air Drop («Сброс груза»), закрепите её фиксаторами Dual Lock и проверьте механизм сброса вручную.

#### ~ tutorialhint

![Робот для миссии Air Drop](/static/tutorials/cargo-connect/the-guided-mission-2021-22/robot.jpg)

![Размещение модели Air Drop на поле](/static/tutorials/cargo-connect/the-guided-mission-2021-22/setup.jpg)

## Шаг 4 - Задайте начальную точку

Выровняйте колёса и датчик так, как показано на изображении. Проедьте пол-оборота с помощью `||motors:запустить||`, затем используйте `||motors:сбросить счётчики энкодера||` для мотора C. Оба цикла движения по линии будут опираться на эту точку отсчёта.

#### ~ tutorialhint

![Стартовая позиция для Air Drop](/static/tutorials/cargo-connect/the-guided-mission-2021-22/start.jpg)

```blocks
motors.largeBC.run(50, 0.5, MoveUnit.Rotations)
motors.largeC.clearCounts()
```

## Шаг 5 - Двигайтесь по длинной линии

Вычтите 45 из показания `||sensors:датчик цвета — отражённый свет||`. Удвойте поправку для BrickCode и используйте `||motors:рулевое управление||` на скорости 45%, пока `||motors:угол мотора||` C не превысит 2400°.

#### ~ tutorialhint

```blocks
while (motors.largeC.angle() <= 2400) {
    motors.largeBC.steer(2 * (sensors.color3.light(LightIntensityMode.Reflected) - 45), 45)
    pause(10)
}
```

## Шаг 6 - Снизьте скорость возле модели

Продолжайте отсчёт от того же нуля в цикле `||loops:пока||`. Уменьшите скорость до 30% и используйте 90% прежней поправки, пока угол C не превысит 3400°.

#### ~ tutorialhint

```blocks
while (motors.largeC.angle() <= 3400) {
    motors.largeBC.steer(1.8 * (sensors.color3.light(LightIntensityMode.Reflected) - 45), 30)
    pause(10)
}
motors.largeBC.stop()
```

## Шаг 7 - Сбросьте груз

Используйте `||motors:рулевое управление||`, чтобы повернуть направо на 107 градусов мотора. Сделайте паузу в четверть секунды, проедьте 200 градусов на скорости 25% с помощью `||motors:запустить||` и снова сделайте паузу.

#### ~ tutorialhint

```blocks
motors.largeBC.steer(90, 25, 107, MoveUnit.Degrees)
pause(250)
motors.largeBC.run(25, 200, MoveUnit.Degrees)
pause(250)
```

## Шаг 8 - Спланируйте возвращение

Отъедьте назад на 1.2 оборота, развернитесь задним ходом, проедьте 3.5 оборота и выровняйтесь на финальные восемь оборотов с помощью `||motors:запустить||` и `||motors:рулевое управление||`. Убедитесь, что путь для возвращения свободен.

#### ~ tutorialhint

```blocks
motors.largeBC.run(-50, 1.2, MoveUnit.Rotations)
motors.largeBC.steer(-200, -30, 280, MoveUnit.Degrees)
motors.largeBC.run(30, 3.5, MoveUnit.Rotations)
motors.largeBC.steer(160, 30, 160, MoveUnit.Degrees)
motors.largeBC.run(100, 8, MoveUnit.Rotations)
```

## Шаг 9 - Проверьте полную программу

Сравните свои блоки с полной программой задания.

#### ~ tutorialhint

```blocks
motors.largeBC.run(50, 0.5, MoveUnit.Rotations)
motors.largeC.clearCounts()
while (motors.largeC.angle() <= 2400) {
    motors.largeBC.steer(2 * (sensors.color3.light(LightIntensityMode.Reflected) - 45), 45)
    pause(10)
}
while (motors.largeC.angle() <= 3400) {
    motors.largeBC.steer(1.8 * (sensors.color3.light(LightIntensityMode.Reflected) - 45), 30)
    pause(10)
}
motors.largeBC.stop()
motors.largeBC.steer(90, 25, 107, MoveUnit.Degrees)
pause(250)
motors.largeBC.run(25, 200, MoveUnit.Degrees)
pause(250)
motors.largeBC.run(-50, 1.2, MoveUnit.Rotations)
motors.largeBC.steer(-200, -30, 280, MoveUnit.Degrees)
motors.largeBC.run(30, 3.5, MoveUnit.Rotations)
motors.largeBC.steer(160, 30, 160, MoveUnit.Degrees)
motors.largeBC.run(100, 8, MoveUnit.Rotations)
```

## Шаг 10 - Загрузите и проверьте

**Загрузите** программу на модуль EV3. Каждый раз стартуйте от одних и тех же меток на поле. Проверьте оба участка движения по линии, сброс груза и возвращение по отдельности. Верните модель в исходное состояние и повторите три раза. Какое выравнивание даёт самый надёжный сброс груза?

### Источник

Адаптировано из урока LEGO® Education MINDSTORMS® EV3 [Обучающая миссия 2021-22](https://education.lego.com/en-us/lessons/ev3-robot-trainer/ev3-7-the-guided-mission/).
