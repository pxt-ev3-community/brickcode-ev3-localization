# Сделайте так, чтобы он двигался и отображал скорость

## Шаг 1 — Введение в задание @unplugged

Запрограммируйте скоростного робота на движение на выбранное расстояние и вычисление средней скорости. Сравните отображаемое значение с результатом деления измеренного расстояния на время; повторите заезд для сравнения разных выбранных расстояний.

**Продолжительность:** 90–120 мин. · **Уровень:** средний · **Классы:** 6–8 (возраст 11–14 лет)

![Иллюстрация к уроку LEGO Education](/static/lessons/design-engineering/make-it-move-and-display-speed.png)

## Шаг 2 — Посмотрите видео урока @unplugged

[![Посмотрите официальное видео LEGO Education](/static/lessons/design-engineering/make-it-move-and-display-speed-video.jpg)](https://legoeducation.23video.com/v.ihtml/player.html?autoMute=0\&autoPlay=0\&hideBigPlay=1\&photo_id=19857966\&showDescriptions=0\&source=embed\&token=30b2c2d3695ad107a30b60e475ddd22f)

[Посмотрите видео урока](https://legoeducation.23video.com/v.ihtml/player.html?autoMute=0&autoPlay=0&hideBigPlay=1&photo_id=19857966&showDescriptions=0&source=embed&token=30b2c2d3695ad107a30b60e475ddd22f)

## Шаг 3 — Соберите систему

Установите на скоростного робота одинаковые колёса диаметром 5.6 см и большие моторы **B** и **C**. Оба мотора приводят робота в движение. Используйте энкодер мотора C для измерения расстояния и таймер 1 для измерения времени в секундах. [Откройте инструкции по сборке](https://assets.education.lego.com/v3/assets/blt293eea581807678a/blt6b342666e748e5fa/5ec7ee4eadecb845b74f4c01/speed-bot-bi.pdf?locale=en-us)

## Шаг 4 — Запрограммируйте поведение системы

Скоростной робот выбирает 3–6 оборотов, запускает моторы B+C на 100% с торможением и вычисляет среднюю скорость по числу оборотов мотора C, диаметру колёс 5.6 см и прошедшему времени. Он округляет результат до целого числа и выводит скорость в см/с.

## Шаг 5 — Проверьте энкодер

Используйте `||motors:сбросить счётчики энкодера||` для мотора C, затем `||motors:запустить||` на один оборот. Используйте `||brick:показать значение||` вместе с `||motors:угол||`, чтобы убедиться, что измеренный угол близок к 360°.

```blocks
let wheel = motors.largeC
wheel.clearCounts()
wheel.run(30, 1, MoveUnit.Rotations)
brick.printValue("deg", wheel.angle(), 1)
```

## Шаг 6 — Измерьте время вращения

Используйте `||control:таймер 1 сброс||` перед одним оборотом сдвоенного привода и `||brick:показать значение||` вместе с `||control:таймер 1 сек||`, чтобы вывести измеренное время.

```blocks
let drive = motors.largeBC
control.timer1.reset()
drive.run(50, 1, MoveUnit.Rotations)
brick.printValue("s", control.timer1.seconds(), 1)
```

## Шаг 7 — Проверьте полную программу

Перед загрузкой сравните соединения блоков и их параметры с этой полной программой.

```blocks
let drive = motors.largeBC
let wheel = motors.largeC
drive.setBrake(true)
control.timer1.reset()
wheel.clearCounts()
let chosenRotations = randint(3, 6)
drive.run(100, chosenRotations, MoveUnit.Rotations)
let seconds = control.timer1.seconds()
let measuredRotations = wheel.angle() / 360
let speed = Math.round(measuredRotations * (5.6 * 3.14) / seconds)
brick.clearScreen()
brick.printString("" + speed + " cm/s", 3, 3, FontSize.Medium)
pause(2000)
```

## Шаг 8 — Загрузите и испытайте программу

Нажмите **Скачать** и загрузите программу на модуль EV3. Испытайте систему на свободной поверхности. Запишите результат, внесите одно изменение в конструкцию и повторите испытание в тех же условиях.

### Источник

Адаптировано по материалам урока LEGO® Education MINDSTORMS® EV3 [«Сделайте так, чтобы он двигался и отображал скорость»](https://education.lego.com/en-us/lessons/ev3-dep/make-it-move-and-display-speed/).

Архив официальных примеров EV3 Lab: [Скачайте программу-пример LEGO](https://assets.education.lego.com/v3/assets/blt293eea581807678a/blt416f973985692346/5ec7ee35daab7c7c2a552cd2/display-speed-program.ev3?locale=en-us).
