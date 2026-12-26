# Доставка образцов пород

## Шаг 1 - Обсуждение миссии @unplugged

Что три марсианских образца пород могут рассказать о прошлом планеты? Продумайте, как собрать все образцы за один выезд. Образец засчитывается только после доставки на базу.

**Продолжительность:** 90–120 мин. · **Уровень:** Средний · **Классы:** 6–8 (возраст 11–14 лет)

![Образцы пород на поверхности Марса](/static/lessons/space-challenge/return-the-rock-samples/cover.jpg)

## Шаг 2 - Посмотрите видео урока @unplugged

[![Посмотрите видео урока](/static/lessons/space-challenge/return-the-rock-samples/mission.jpg)](https://legoeducation.23video.com/v.ihtml/player.html?token=71d566ca7061b91e8552730e1b305568\&source=embed\&photo%5fid=12545991\&autoPlay=0\&autoMute=0\&hideBigPlay=1\&showDescriptions=0)

[Посмотрите видео урока](https://legoeducation.23video.com/v.ihtml/player.html?token=71d566ca7061b91e8552730e1b305568&source=embed&photo%5fid=12545991&autoPlay=0&autoMute=0&hideBigPlay=1&showDescriptions=0)

## Шаг 3 - Соберите робота

Соберите [космическую приводную платформу](https://education.lego.com/v3/assets/blt293eea581807678a/blt9bb3c75df83a0b6b/5ec6ccaa2238e044d39d060f/45570_digit_mod09.pdf), [модуль передачи](https://education.lego.com/v3/assets/blt293eea581807678a/blt2fc4783625579622/5ec6cbfb7ec01344da56f2e7/45570_digit_mod12.pdf) и [модуль сбора](https://education.lego.com/v3/assets/blt293eea581807678a/blte7b9256621eea5b5/5ec6cbfa2faa6a2560625827/45570_digit_mod13.pdf). [Инструкции по сборке](https://education.lego.com/v3/assets/blt293eea581807678a/blt2c269b9a28a3533c/5ec6cb677ec01344da56f2d9/45570_digit_mod19.pdf). Используйте моторы **B+C** для колёс и мотор **A** для модуля сбора.

![Космическая приводная платформа с широким откидным модулем сбора](/static/lessons/space-challenge/free-the-msl-robot/robot.jpg)

## Шаг 4 - Спланируйте маршрут

Верните модели [Образцы пород](https://education.lego.com/v3/assets/blt293eea581807678a/blt76f04d336106bc06/5ec6ca1756542b5199dbb885/45570_digit_mod02.pdf) на три отмеченных места. От **старта 2** наметьте маршрут мимо образца с белой верхушкой и двух образцов с красными верхушками. Убедитесь, что открытая рамка модуля сбора свободно проходит над образцом, а внутри неё помещаются все три образца.

## Шаг 5 - Поверните к первому образцу

В `||basic:при начале||` добавьте `||brick:пауза пока кнопка «Ввод» не будет нажата||` и включите удержание при торможении моторов **B+C** и **A**. Добавьте `||motors:запустить||` для большого мотора **C** со скоростью **30%** на **1 оборот**. Начните с поднятого модуля сбора.

```blocks
brick.buttonEnter.pauseUntil(ButtonEvent.Pressed)
motors.largeBC.setBrake(true)
motors.mediumA.setBrake(true)
motors.largeC.run(30, 1, MoveUnit.Rotations)
```

## Шаг 6 - Выровняйте модуль сбора

Используйте `||motors:рулевое управление||` с коэффициентом поворота **0** и скоростью **30%** на **860 градусов**. Добавьте поворот мотора **C** на **210 градусов**. **Загрузите** программу и проведите испытание со старта **2**. Первый образец должен оказаться между боковыми направляющими.

```blocks
motors.largeBC.steer(0, 30, 860, MoveUnit.Degrees)
motors.largeC.run(30, 210, MoveUnit.Degrees)
```

## Шаг 7 - Направьтесь ко второму образцу

Добавьте `||motors:запустить||` для среднего мотора **A** со скоростью **20%** на **1 секунду**, чтобы установить рамку в нужное положение. Проедьте **610 градусов** и выполните поворот мотором **C**. Посмотрите сверху и убедитесь, что первый образец остался на пути модуля сбора.

```blocks
motors.mediumA.run(20, 1, MoveUnit.Seconds)
motors.largeBC.steer(0, 30, 610, MoveUnit.Degrees)
motors.largeC.run(30, 210, MoveUnit.Degrees)
```

## Шаг 8 - Доберитесь до третьего образца

Добавьте два прямолинейных движения на **320** и **420 градусов**, между ними выполните поворот мотором **C** на **210 градусов**. Поверните мотор **B** на **390 градусов**, чтобы робот развернулся в направлении базы. Если образец выскальзывает в сторону, изменяйте по одному повороту за раз.

```blocks
motors.largeBC.steer(0, 30, 320, MoveUnit.Degrees)
motors.largeC.run(30, 210, MoveUnit.Degrees)
motors.largeBC.steer(0, 30, 420, MoveUnit.Degrees)
motors.largeB.run(30, 390, MoveUnit.Degrees)
```

## Шаг 9 - Опустите рамку и вернитесь на базу

Опустите рамку мотором **A** со скоростью **-10%** на **190 градусов**. Двигайтесь назад на **4 оборота**, чтобы доставить образцы на базу. Поднимите рамку на **100 градусов**, чтобы освободить образцы. Настройте расстояние обратного пути так, чтобы последний образец пересёк линию базы.

```blocks
motors.mediumA.run(-10, 190, MoveUnit.Degrees)
motors.largeBC.steer(0, -30, 4, MoveUnit.Rotations)
motors.mediumA.run(20, 100, MoveUnit.Degrees)
```

## Шаг 10 - Проверьте полную программу

Сравните свои блоки с полной программой ниже.

```blocks
brick.buttonEnter.pauseUntil(ButtonEvent.Pressed)
motors.largeBC.setBrake(true)
motors.mediumA.setBrake(true)
motors.largeC.run(30, 1, MoveUnit.Rotations)
motors.largeBC.steer(0, 30, 860, MoveUnit.Degrees)
motors.largeC.run(30, 210, MoveUnit.Degrees)
motors.mediumA.run(20, 1, MoveUnit.Seconds)
motors.largeBC.steer(0, 30, 610, MoveUnit.Degrees)
motors.largeC.run(30, 210, MoveUnit.Degrees)
motors.largeBC.steer(0, 30, 320, MoveUnit.Degrees)
motors.largeC.run(30, 210, MoveUnit.Degrees)
motors.largeBC.steer(0, 30, 420, MoveUnit.Degrees)
motors.largeB.run(30, 390, MoveUnit.Degrees)
motors.mediumA.run(-10, 190, MoveUnit.Degrees)
motors.largeBC.steer(0, -30, 4, MoveUnit.Rotations)
motors.mediumA.run(20, 100, MoveUnit.Degrees)
```

## Шаг 11 - Испытайте робота на поле

**Загрузите** программу, верните образцы на исходные позиции и нажмите **Enter** на старте **2**. Подсчитайте доставленные образцы и количество выездов. Если вы коснулись робота вне базы, пока он вёз образцы, верните их на отмеченные места и начните заново. Отметьте место, где выпал каждый потерянный образец.

## Шаг 12 - Оцените выполнение миссии

**Бронза** — вы доставили один образец. **Серебро** — вы доставили не менее двух образцов за любое количество выездов. **Золото** — все три образца доставлены за один выезд.

**Платина** — добавьте собственное улучшение к выполнению миссии на золото. Сможете ли вы сделать так, чтобы образцы не выкатывались при повороте?

### Источник

Адаптировано из урока LEGO® Education MINDSTORMS® EV3 [Доставка образцов пород](https://education.lego.com/en-us/lessons/ev3-space-challenge/6-return-the-rock-samples/).
