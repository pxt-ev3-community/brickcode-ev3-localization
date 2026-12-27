# Движения и повороты

### @explicitHints true

## Шаг 1 - Ваша задача @unplugged

Как команда на заводе может заранее определить, где остановится робот? Сравните время, угол поворота колеса и обороты.

**Продолжительность:** 45–90 мин. · **Уровень:** Начальный · **Классы:** 6–8 (возраст 11–14 лет)

![Движения и повороты](/static/lessons/robot-trainer/moves-and-turns/cover.jpg)

## Шаг 2 - Посмотрите видео к уроку @unplugged

[![Смотреть «Движения и повороты»](/static/lessons/robot-trainer/moves-and-turns/video.jpg)](https://legoeducation.23video.com/v.ihtml/player.html?token=c391b6e90e5718cda079a427a4114c20\&source=embed\&photo%5fid=55847236\&autoPlay=0\&autoMute=0\&hideBigPlay=1\&showDescriptions=0)

[Смотреть видео к уроку](https://legoeducation.23video.com/v.ihtml/player.html?token=c391b6e90e5718cda079a427a4114c20&source=embed&photo%5fid=55847236&autoPlay=0&autoMute=0&hideBigPlay=1&showDescriptions=0) или изучите [введение в Робот-тренажёр](https://legoeducation.23video.com/v.ihtml/player.html?token=0d0731b2e57df3e0477fecfe11d9ba6c&source=embed&photo%5fid=55846976&autoPlay=0&autoMute=0&hideBigPlay=1&showDescriptions=0).

## Шаг 3 - Соберите робота

Соберите [Приводную платформу](https://assets.education.lego.com/v3/assets/blt293eea581807678a/bltdb0d9e7188f73df5/5ec7bfb29b2ffb61d5c8091a/ev3-rem-driving-base.pdf) с левым мотором на порту **B** и правым мотором на порту **C**. Отметьте положение передней оси на свободном участке пола.

#### ~ tutorialhint

![Приводная платформа для урока «Движения и повороты»](/static/lessons/robot-trainer/moves-and-turns/build.png)

## Шаг 4 - Сравните расстояния

В блоке `||brick:при нажатии кнопки «Влево»||` добавьте три блока `||motors:запустить||` с односекундными паузами. Какие два проезда компенсируют друг друга?

#### ~ tutorialhint

```blocks
brick.buttonLeft.onEvent(ButtonEvent.Pressed, function () {
    motors.largeBC.run(50, 2, MoveUnit.Rotations)
    pause(1000)
    motors.largeBC.run(-50, 720, MoveUnit.Degrees)
    pause(1000)
    motors.largeBC.run(50, 1, MoveUnit.Seconds)
})
```

## Шаг 5 - Разворот на месте, поворот вокруг колеса и дуга

Добавьте событие `||brick:при нажатии кнопки «Вправо»||`. В BrickCode используется удвоенное значение рулевого управления из EV3 Classroom. В блоке `||motors:рулевое управление||` попробуйте значение 200 для разворота на месте, 100 для поворота вокруг одного колеса и 50 для движения по дуге. Загрузите программу и протестируйте каждую кнопку отдельно.

#### ~ tutorialhint

```blocks
brick.buttonRight.onEvent(ButtonEvent.Pressed, function () {
    motors.largeBC.steer(200, 50, 685, MoveUnit.Degrees)
    pause(1000)
    motors.largeBC.steer(100, 50, 1380, MoveUnit.Degrees)
    pause(1000)
    motors.largeBC.steer(50, 50, 2, MoveUnit.Rotations)
})
```

## Шаг 6 - Спланируйте доставку

Запишите словами маршрут из трёх шагов, затем переставьте блоки `||motors:запустить||`, чтобы проверить его. Для итогового задания удалите события кнопок. Разделите 84 см на расстояние, которое колесо проходит за один оборот (около 17.5 см).

## Шаг 7 - Проверьте полную программу

Сравните свои блоки с полной программой задания.

#### ~ tutorialhint

```blocks
motors.largeBC.run(50, 4.8, MoveUnit.Rotations)
```

## Шаг 8 - Загрузите и проверьте

**Загрузите** программу на модуль EV3. Начните с отметки и измерьте смещение оси. Если робот не попал точно в 84 см, умножьте 4.8 на 84 и разделите на измеренное расстояние в см. Повторите проверку.

### Источник

Адаптировано из урока LEGO® Education MINDSTORMS® EV3 [Движения и повороты](https://education.lego.com/en-us/lessons/ev3-robot-trainer/1-moves-and-turns/).
