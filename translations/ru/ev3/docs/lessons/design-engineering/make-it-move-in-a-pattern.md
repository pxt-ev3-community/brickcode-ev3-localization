# Сделайте так, чтобы он двигался по схеме

## Шаг 1 — Введение в задание @unplugged

Начертите повторяемую фигуру из трёх сторон. Сравните полученную фигуру с ожидаемым треугольником и отметьте, как угол поворота мотора, сцепление шин и поверхность влияют на поворот.

**Продолжительность:** 90–120 мин. · **Уровень:** средний · **Классы:** 6–8 (возраст 11–14 лет)

![Иллюстрация к уроку LEGO Education](/static/lessons/design-engineering/make-it-move-in-a-pattern.png)

## Шаг 2 — Посмотрите видео урока @unplugged

[![Посмотрите официальное видео LEGO Education](/static/lessons/design-engineering/make-it-move-in-a-pattern-video.jpg)](https://legoeducation.23video.com/v.ihtml/player.html?autoMute=0\&autoPlay=0\&hideBigPlay=1\&photo_id=19857967\&showDescriptions=0\&source=embed\&token=99c9ce0b096aa82bfc99af963cba1f31)

[Посмотрите видео урока](https://legoeducation.23video.com/v.ihtml/player.html?autoMute=0&autoPlay=0&hideBigPlay=1&photo_id=19857967&showDescriptions=0&source=embed&token=99c9ce0b096aa82bfc99af963cba1f31)

## Шаг 3 — Соберите систему

Оснастите робота-чертёжника ручкой и большими моторами **B** и **C**. Поднимите ручку и проверьте, что при отрицательной скорости робот движется вперёд. Опустите ручку для черчения фигуры. Перед черчением сбросьте счётчики обоих энкодеров. [Откройте инструкции по сборке](https://assets.education.lego.com/v3/assets/blt293eea581807678a/blta6bf2d2516b6309c/5ec7ef635a704c3e9ae133dc/plot-bot-bi.pdf?locale=en-us)

## Шаг 4 — Запрограммируйте поведение системы

Робот-чертёжник сбрасывает счётчики обоих энкодеров и повторяет движение для трёх сторон. Для каждой стороны робот движется вперёд со скоростью −75% на один оборот, делает паузу 250 мс, поворачивает при рулевом управлении −200 и скорости +100% на 270° вращения мотора и снова делает паузу. Торможение удерживает робота в каждой конечной точке.

## Шаг 5 — Испытайте движение по прямой

Используйте `||motors:запустить||`, чтобы начертить один прямой отрезок, предварительно проверив направление движения с поднятой ручкой.

```blocks
let drive = motors.largeBC
drive.run(-75, 1, MoveUnit.Rotations)
```

## Шаг 6 — Испытайте поворот мотора

Добавьте `||motors:рулевое управление||` для вращения мотора на 270° и `||basic:пауза||` для коротких пауз. Помните, что 270° — это угол вращения мотора, а не поворот корпуса робота на 270°.

```blocks
let drive = motors.largeBC
drive.setBrake(true)
drive.run(-75, 1, MoveUnit.Rotations)
pause(250)
drive.steer(-200, 100, 270, MoveUnit.Degrees)
pause(250)
```

## Шаг 7 — Проверьте полную программу

Перед загрузкой сравните соединения блоков и их параметры с этой полной программой.

```blocks
let drive = motors.largeBC
let leftWheel = motors.largeB
let rightWheel = motors.largeC
drive.setBrake(true)
leftWheel.clearCounts()
rightWheel.clearCounts()
for (let side = 0; side < 3; side++) {
    drive.run(-75, 1, MoveUnit.Rotations)
    pause(250)
    drive.steer(-200, 100, 270, MoveUnit.Degrees)
    pause(250)
}
```

## Шаг 8 — Загрузите и испытайте программу

Нажмите **Скачать** и загрузите программу на модуль EV3. Испытайте систему на свободной поверхности. Запишите результат, внесите одно изменение в конструкцию и повторите испытание в тех же условиях.

### Источник

Адаптировано по материалам урока LEGO® Education MINDSTORMS® EV3 [«Сделайте так, чтобы он двигался по схеме»](https://education.lego.com/en-us/lessons/ev3-dep/make-it-move-in-a-pattern/).

Архив официальных примеров EV3 Lab: [Скачайте программу-пример LEGO](https://assets.education.lego.com/v3/assets/blt293eea581807678a/blt51a10a4447fe6bb7/5ec7ef3c2238e044d39d2b10/in-a-pattern.ev3?locale=en-us).
