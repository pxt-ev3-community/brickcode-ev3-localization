# Освобождение робота MSL

## Шаг 1 - Обсуждение миссии @unplugged

Марсоход Mars Science Laboratory (MSL) застрял на краю кратера. Сможете ли вы освободить его, не опрокинув? Спасательная операция завершена, когда все шесть колёс марсохода стоят на поле за пределами кратера.

**Продолжительность:** 90–120 мин. · **Уровень:** Средний · **Классы:** 6–8 (возраст 11–14 лет)

![Марсоход Mars Science Laboratory на поверхности Марса](/static/lessons/space-challenge/free-the-msl-robot/cover.jpg)

## Шаг 2 - Посмотрите видео урока @unplugged

[![Посмотрите видео урока](/static/lessons/space-challenge/free-the-msl-robot/mission.jpg)](https://legoeducation.23video.com/v.ihtml/player.html?token=4fed6a3902cfd1ca4fa8a116839b4237\&source=embed\&photo%5fid=12545986\&autoPlay=0\&autoMute=0\&hideBigPlay=1\&showDescriptions=0)

[Посмотрите видео урока](https://legoeducation.23video.com/v.ihtml/player.html?token=4fed6a3902cfd1ca4fa8a116839b4237&source=embed&photo%5fid=12545986&autoPlay=0&autoMute=0&hideBigPlay=1&showDescriptions=0)

## Шаг 3 - Соберите робота

Соберите [космическую приводную платформу](https://education.lego.com/v3/assets/blt293eea581807678a/blt9bb3c75df83a0b6b/5ec6ccaa2238e044d39d060f/45570_digit_mod09.pdf), [модуль передачи](https://education.lego.com/v3/assets/blt293eea581807678a/blt2fc4783625579622/5ec6cbfb7ec01344da56f2e7/45570_digit_mod12.pdf) и [модуль сбора](https://education.lego.com/v3/assets/blt293eea581807678a/blte7b9256621eea5b5/5ec6cbfa2faa6a2560625827/45570_digit_mod13.pdf). [Инструкции по сборке](https://education.lego.com/v3/assets/blt293eea581807678a/blt2c269b9a28a3533c/5ec6cb677ec01344da56f2d9/45570_digit_mod19.pdf). Используйте моторы **B+C** для колёс и **A** для модуля сбора.

![Космическая приводная платформа с поднятой рамой модуля сбора](/static/lessons/space-challenge/free-the-msl-robot/robot.jpg)

## Шаг 4 - Спланируйте маршрут

Верните модель [Кратер и MSL](https://education.lego.com/v3/assets/blt293eea581807678a/blt81ad367680c7f52e/5ec6ca7f1df2000f9ba95b24/45570_digit_mod03.pdf) в исходное положение. Поднимите модуль сбора и прицельтесь вдоль пандуса со **старта 1**. Если образец породы преграждает путь, сначала выполните миссию **Доставка образцов пород**. Набросайте схему положения рамы, в котором она сможет захватить марсоход.

## Шаг 5 - Направьте робота к пандусу

В блоке `||basic:при начале||` добавьте `||brick:пауза пока кнопка «Ввод» не будет нажата||`. Включите удержание при торможении для моторов **B+C** и **A**. Добавьте `||motors:запустить||` для большого мотора **B** со скоростью **30%** на **65 градусов**. Робот повернётся вокруг неподвижного колеса.

```blocks
brick.buttonEnter.pauseUntil(ButtonEvent.Pressed)
motors.largeBC.setBrake(true)
motors.mediumA.setBrake(true)
motors.largeB.run(30, 65, MoveUnit.Degrees)
```

## Шаг 6 - Поднимитесь к краю кратера

Затем добавьте `||motors:рулевое управление||` для моторов **B+C**. Установите коэффициент поворота **0** и скорость **30%**, затем раскройте **(+)** и выберите **5,4 оборота**. **Загрузите** программу и проведите испытание со старта **1**. Сначала настройте поворот, затем расстояние, чтобы открытая рама оказалась над марсоходом.

```blocks
motors.largeBC.steer(0, 30, 5.4, MoveUnit.Rotations)
```

## Шаг 7 - Захватите марсоход

Добавьте `||motors:запустить||` для среднего мотора **A** со скоростью **-10%** на **100 градусов**. Наблюдайте за роботом сбоку. Рама должна захватить марсоход, не надавливая на его колёса. Если рама задевает мачту, скорректируйте подъезд.

```blocks
motors.mediumA.run(-10, 100, MoveUnit.Degrees)
```

## Шаг 8 - Спустите марсоход с пандуса

Дайте моторам **B+C** обратный ход на **3,4 оборота**. Слегка поднимите раму на **20 градусов**, затем проедьте вперёд на **100 градусов**, чтобы снять с неё нагрузку. Проверьте последовательность действий. Какие колёса первыми коснулись поля?

```blocks
motors.largeBC.steer(0, -30, 3.4, MoveUnit.Rotations)
motors.mediumA.run(30, 20, MoveUnit.Degrees)
motors.largeBC.steer(0, 30, 100, MoveUnit.Degrees)
```

## Шаг 9 - Освободите марсоход и отъедьте

Поднимите раму мотором **A**, пока марсоход не освободится. Двигайтесь назад на **2 оборота**, затем развернитесь мотором **B**. Убедитесь, что открытая рама не задевает мачту и все колёса марсохода находятся за пределами пандуса.

```blocks
motors.mediumA.run(10, 100, MoveUnit.Degrees)
motors.largeBC.steer(0, -30, 2, MoveUnit.Rotations)
motors.largeB.run(-30, 60, MoveUnit.Degrees)
```

## Шаг 10 - Проверьте полную программу

Сравните свои блоки с полной программой ниже.

```blocks
brick.buttonEnter.pauseUntil(ButtonEvent.Pressed)
motors.largeBC.setBrake(true)
motors.mediumA.setBrake(true)
motors.largeB.run(30, 65, MoveUnit.Degrees)
motors.largeBC.steer(0, 30, 5.4, MoveUnit.Rotations)
motors.mediumA.run(-10, 100, MoveUnit.Degrees)
motors.largeBC.steer(0, -30, 3.4, MoveUnit.Rotations)
motors.mediumA.run(30, 20, MoveUnit.Degrees)
motors.largeBC.steer(0, 30, 100, MoveUnit.Degrees)
motors.mediumA.run(10, 100, MoveUnit.Degrees)
motors.largeBC.steer(0, -30, 2, MoveUnit.Rotations)
motors.largeB.run(-30, 60, MoveUnit.Degrees)
```

## Шаг 11 - Испытайте робота на поле

Верните марсоход и модуль сбора в исходное положение. **Загрузите** программу, поставьте робота на старт **1** и нажмите **Enter**. Не прикасайтесь к роботу за пределами базы. Посчитайте, сколько колёс стоит на поле после того, как робот отъедет. Если марсоход опрокидывается, уменьшите скорость буксировки и сравните две попытки.

## Шаг 12 - Оцените выполнение миссии

**Бронза** — вы предприняли попытку спасения. **Серебро** — марсоход сдвинулся, но всё ещё касается кратера или одно из колёс висит в воздухе. **Золото** — все шесть колёс стоят на поле, марсоход освобождён.

**Платина** — добавьте собственное улучшение к выполнению миссии на золото. Может ли направляющая удерживать марсоход в центре?

### Источник

Адаптировано из урока LEGO® Education MINDSTORMS® EV3 [Освобождение робота MSL](https://education.lego.com/en-us/lessons/ev3-space-challenge/4-free-the-msl-robot/).
