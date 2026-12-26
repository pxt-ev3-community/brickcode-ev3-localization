# Создайте систему, которая перемещает шарик

## Шаг 1 — Введение в задание @unplugged

Разработайте систему, которая перемещает шарик из одного места в другое с поворотом на 90°. Настройте конвейер так, чтобы он ожидал шарик, выбирал маршрут и возвращался в исходное положение для следующего шарика.

**Продолжительность:** 90–120 мин. · **Уровень:** средний · **Классы:** 6–8 (возраст 11–14 лет)

![Иллюстрация к уроку LEGO Education](/static/lessons/design-engineering/make-a-system-that-moves-a-ball.png)

## Шаг 2 — Посмотрите видео урока @unplugged

[![Посмотрите официальное видео LEGO Education](/static/lessons/design-engineering/make-a-system-that-moves-a-ball-video.jpg)](https://legoeducation.23video.com/v.ihtml/player.html?autoMute=0\&autoPlay=0\&hideBigPlay=1\&photo_id=19188452\&showDescriptions=0\&source=embed\&token=e1acf84d6113cd4a1be95178442f0509)

[Посмотрите видео урока](https://legoeducation.23video.com/v.ihtml/player.html?autoMute=0&autoPlay=0&hideBigPlay=1&photo_id=19188452&showDescriptions=0&source=embed&token=e1acf84d6113cd4a1be95178442f0509)

## Шаг 3 — Соберите систему

Приводите конвейер в движение большим мотором **A**, а заслонку с поворотом на 20° — средним мотором **D**. Направьте датчик цвета в порту **3** на входную деталь. Установите датчик касания в порту **4** в конце пути. Сделайте поворот траектории шарика на 90°. [Откройте инструкции по сборке](https://assets.education.lego.com/v3/assets/blt293eea581807678a/blte4f7e1319ea93b35/5ec7f197a8bb8c02ad277afc/ball-conveyor-bi.pdf?locale=en-us)

## Шаг 4 — Запрограммируйте поведение системы

Конвейер для шариков ожидает интенсивности отражённого света ≥3%, поворачивает мотор конвейера A на 450° и ждёт нажатия датчика касания 4. Случайный выбор маршрута определяет зелёный, оранжевый или красный результат. В двух маршрутах заслонка D поворачивается на 20° в противоположной последовательности; в третьем воспроизводится звук трещотки. После каждого цикла конвейер возвращается в исходное положение.

## Шаг 5 — Измерьте интенсивность отражённого света

Используйте `||brick:показать значение||`, чтобы считать показания блока `||sensors:датчик цвета||` в режиме отражённого света на датчике цвета в порту 3 и различить пустой вход и деталь с шариком.

```blocks
forever(function () {
    brick.printValue("reflect", sensors.color3.light(LightIntensityMode.Reflected), 1)
    pause(200)
})
```

## Шаг 6 — Испытайте конвейер

Используйте `||motors:запустить||`, чтобы проверить поворот конвейера на 450° и возврат, а с помощью `||loops:приостановить до||` и `||sensors:датчик касания нажат?||` для датчика в порту 4 проверяйте прибытие шарика.

```blocks
let conveyor = motors.largeA
conveyor.setBrake(true)
conveyor.run(-30, 450, MoveUnit.Degrees)
pauseUntil(() => sensors.touch4.isPressed())
conveyor.run(30, 450, MoveUnit.Degrees)
```

## Шаг 7 — Проверьте полную программу

Перед загрузкой сравните соединения блоков и их параметры с этой полной программой.

```blocks
let conveyor = motors.largeA
let gate = motors.mediumD
conveyor.setBrake(true)
gate.setBrake(true)
music.setVolume(100)
forever(function () {
    conveyor.clearCounts()
    gate.clearCounts()
    pauseUntil(() => sensors.color3.light(LightIntensityMode.Reflected) >= 3)
    pause(500)
    conveyor.run(-30, 450, MoveUnit.Degrees)
    pauseUntil(() => sensors.touch4.isPressed())
    let route = randint(-1, 1)
    if (route == 1) {
        brick.setStatusLight(StatusLight.Green)
        gate.run(-30, 20, MoveUnit.Degrees)
        pause(1000)
        gate.run(30, 20, MoveUnit.Degrees)
    } else if (route == 0) {
        brick.setStatusLight(StatusLight.Orange)
        gate.run(30, 20, MoveUnit.Degrees)
        pause(1000)
        gate.run(-30, 20, MoveUnit.Degrees)
    } else {
        brick.setStatusLight(StatusLight.Red)
        music.playSoundEffectUntilDone(sounds.mechanicalRatchet)
        pause(1000)
    }
    conveyor.run(30, 450, MoveUnit.Degrees)
})
```

## Шаг 8 — Загрузите и испытайте программу

Нажмите **Скачать** и загрузите программу на модуль EV3. Испытайте систему на свободной поверхности. Запишите результат, внесите одно изменение в конструкцию и повторите испытание в тех же условиях.

### Источник

Адаптировано по материалам урока LEGO® Education MINDSTORMS® EV3 [«Создайте систему, которая перемещает шарик»](https://education.lego.com/en-us/lessons/ev3-dep/make-a-system-that-moves-a-ball/).

Архив официальных примеров EV3 Lab: [Скачайте программу-пример LEGO](https://assets.education.lego.com/v3/assets/blt293eea581807678a/blt222a12a5cdcc5d63/5ec7f1485a704c3e9ae13442/that-moves-a-ball.ev3?locale=en-us).
