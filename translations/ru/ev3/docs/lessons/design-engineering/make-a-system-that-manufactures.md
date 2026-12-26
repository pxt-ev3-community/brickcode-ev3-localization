# Создайте систему, которая изготавливает

## Шаг 1 — Введение в задание @unplugged

Разработайте систему, которая точно рисует узор и повторяет это задание. Проверьте, может ли система возвращаться в одну и ту же точку старта, рисовать одинаковые линии и промежутки между ними и не оставлять следа при заключительном возврате.

**Продолжительность:** 90–120 мин. · **Уровень:** средний · **Классы:** 6–8 (возраст 11–14 лет)

![Иллюстрация к уроку LEGO Education](/static/lessons/design-engineering/make-a-system-that-manufactures.png)

## Шаг 2 — Посмотрите видео урока @unplugged

[![Посмотрите официальное видео LEGO Education](/static/lessons/design-engineering/make-a-system-that-manufactures-video.jpg)](https://legoeducation.23video.com/v.ihtml/player.html?autoMute=0\&autoPlay=0\&hideBigPlay=1\&photo_id=19857953\&showDescriptions=0\&source=embed\&token=3b94869494fcdf0b030c80f5e940a3b5)

[Посмотрите видео урока](https://legoeducation.23video.com/v.ihtml/player.html?autoMute=0&autoPlay=0&hideBigPlay=1&photo_id=19857953&showDescriptions=0&source=embed&token=3b94869494fcdf0b030c80f5e940a3b5)

## Шаг 3 — Соберите систему

Используйте официальную [инструкцию по сборке рычага с держателем ручки](https://assets.education.lego.com/v3/assets/blt293eea581807678a/blt86f188fa17e7a1e2/5ec7f28fab6c6a270bffe91e/pen-arm-bi.pdf?locale=en-us). [Поворотная платформа](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/turntable-5b8d008f3462db1c4d967dcb44a834ea.pdf) поворачивает держатель ручки; [качающийся рычаг](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/seesaw-a043221c3dae01ca265c3e975a89dc18.pdf) поднимает ручку. Установите датчик цвета 3 над бумагой, а датчик касания 4 — в начальном положении.

**Подключения:** используйте большой мотор **B** для поворотной платформы, большой мотор **C** для рычага с держателем ручки, гироскопический датчик в **порту 2**, датчик цвета в **порту 3** и датчик касания в **порту 4** для запуска прохода.

## Шаг 4 — Запрограммируйте поведение системы

Рычаг с держателем ручки проверяет наличие синей или белой бумаги, ждёт нажатия датчика касания 4, сбрасывает показания гироскопического датчика 2, а затем выполняет четыре поворота на 15° с движениями ручки между ними для рисования узора. В завершение система с поднятой ручкой выполняет относительный обратный поворот на −90°.

## Шаг 5 — Проверьте датчик бумаги

Используйте `||loops:приостановить до||` с блоком `||sensors:датчик цвета цвет||` для датчика в порту 3, чтобы дождаться синей или белой бумаги, затем используйте `||brick:установить индикатор на||` для зелёного сигнала готовности.

```blocks
pauseUntil(() => sensors.color3.color() == ColorSensorColor.Blue || sensors.color3.color() == ColorSensorColor.White)
brick.setStatusLight(StatusLight.Green)
```

## Шаг 6 — Испытайте поворот с гироскопическим датчиком

При поднятой ручке используйте `||sensors:сброс гироскопа||` для гироскопического датчика в порту 2 и `||sensors:угол гироскопа||`, чтобы проверить один относительный поворот на 15°. Запустите и остановите поворотную платформу, как показано в примере.

```blocks
let turntable = motors.largeB
turntable.setBrake(true)
sensors.gyro2.reset()
turntable.run(30)
let startAngle = sensors.gyro2.angle()
pauseUntil(() => Math.abs(sensors.gyro2.angle() - startAngle) >= 15)
turntable.stop()
```

## Шаг 7 — Проверьте полную программу

Перед загрузкой сравните соединения блоков и их параметры с этой полной программой.

```blocks
let turntable = motors.largeB
let pen = motors.largeC

function turnBy(speed: number, degrees: number) {
    turntable.run(speed)
    let startAngle = sensors.gyro2.angle()
    pauseUntil(() => Math.abs(sensors.gyro2.angle() - startAngle) >= degrees)
    turntable.stop()
}

turntable.setBrake(true)
pen.setBrake(true)
brick.setStatusLight(StatusLight.RedPulse)
pen.run(25, 30, MoveUnit.Degrees)
pen.stop()
pause(1000)

forever(function () {
    brick.clearScreen()
    brick.drawImage(images.screenImage(), images.informationThumbsDown)
    pauseUntil(() => sensors.color3.color() == ColorSensorColor.White || sensors.color3.color() == ColorSensorColor.Blue)
    brick.setStatusLight(StatusLight.Green)
    brick.clearScreen()
    brick.drawImage(images.screenImage(), images.informationThumbsUp)
    pauseUntil(() => sensors.touch4.isPressed())
    sensors.gyro2.reset()
    turnBy(30, 15)
    pause(1000)
    pen.run(-15, 15, MoveUnit.Degrees)
    pause(1000)
    turnBy(30, 15)
    pause(1000)
    pen.run(15, 25, MoveUnit.Degrees)
    pause(1000)
    turnBy(30, 15)
    pause(1000)
    pen.run(-15, 25, MoveUnit.Degrees)
    pause(1000)
    turnBy(30, 15)
    pause(1000)
    pen.run(25, 25, MoveUnit.Degrees)
    pause(1000)
    turnBy(-30, 90)
})
```

## Шаг 8 — Загрузите и испытайте программу

Нажмите **Скачать** и загрузите программу на модуль EV3. Испытайте систему на свободной поверхности. Запишите результат, внесите одно изменение в конструкцию и повторите испытание в тех же условиях.

### Источник

Адаптировано по материалам урока LEGO® Education MINDSTORMS® EV3 [«Создайте систему, которая изготавливает»](https://education.lego.com/en-us/lessons/ev3-dep/make-a-system-that-manufactures/).

Архив официальных примеров EV3 Lab: [Скачайте программу-пример LEGO](https://assets.education.lego.com/v3/assets/blt293eea581807678a/blt1a9f49e955bea5c1/5ec7f248694dd13eb3ff896c/that-manufactures.ev3?locale=en-us).
