# Создайте систему, которая сортирует цвета

## Шаг 1 — Введение в задание @unplugged

Разработайте систему, которая распознаёт не менее трёх цветов деталей LEGO и сортирует их по отдельным местам. Используйте датчик расстояния, чтобы поместить детали каждого цвета в отдельный контейнер.

**Продолжительность:** 90–120 мин. · **Уровень:** средний · **Классы:** 6–8 (возраст 11–14 лет)

![Иллюстрация к уроку LEGO Education](/static/lessons/design-engineering/make-a-system-that-sorts-colors.png)

## Шаг 2 — Посмотрите видео урока @unplugged

[![Посмотрите официальное видео LEGO Education](/static/lessons/design-engineering/make-a-system-that-sorts-colors-video.jpg)](https://legoeducation.23video.com/v.ihtml/player.html?autoMute=0\&autoPlay=0\&hideBigPlay=1\&photo_id=19857972\&showDescriptions=0\&source=embed\&token=76c227cc29ae2dcc3d7e6a302a3e71dc)

[Посмотрите видео урока](https://legoeducation.23video.com/v.ihtml/player.html?autoMute=0&autoPlay=0&hideBigPlay=1&photo_id=19857972&showDescriptions=0&source=embed&token=76c227cc29ae2dcc3d7e6a302a3e71dc)

## Шаг 3 — Соберите систему

Используйте большие моторы **B** и **C** для движения, а средний мотор **A** — для толкателя. Убедитесь, что толкатель не задевает колёса. Направьте датчик цвета в порту **3** на деталь, а ультразвуковой датчик в порту **4** — на стену. [Откройте инструкции по сборке](https://assets.education.lego.com/v3/assets/blt293eea581807678a/bltf4e8fd4e006765fa/5ec7f3141df2000f9ba9804a/sorter-bot-bi.pdf?locale=en-us)

## Шаг 4 — Запрограммируйте поведение робота

Нажмите кнопку «Ввод», чтобы проверить до пяти деталей. Жёлтые детали направляются к отметке 20 см, красные — к 50 см, а синие — к 35 см. Толкатель поворачивается на 360°, а робот возвращается к отметке 10 см. Зелёные детали выталкиваются на месте. Если цвет не обнаружен, программа завершает работу, выводя изображение знака остановки. Детали других обнаруженных цветов направляются по маршруту для синих деталей.

## Шаг 5 — Измерьте расстояние до стены

Используйте `||brick:показать значение||` вместе с `||sensors:ультразвук расстояние||` для ультразвукового датчика в порту 4 рядом со стеной и отметьте положения 10, 20, 35 и 50 см.

```blocks
forever(function () {
    brick.printValue("cm", sensors.ultrasonic4.distance(), 1)
    pause(200)
})
```

## Шаг 6 — Испытайте толкатель

Используйте `||motors:запустить||`, чтобы выполнить один рабочий ход толкателя на 360° мотором A независимо от привода.

```blocks
let pusher = motors.mediumA
pusher.setBrake(true)
pusher.run(50, 360, MoveUnit.Degrees)
```

## Шаг 7 — Проверьте полную программу

Перед загрузкой сравните соединения блоков и их параметры с этой полной программой.

```blocks
let drive = motors.largeBC
let pusher = motors.mediumA

function deliver(distance: number) {
    drive.tank(20, -20)
    pauseUntil(() => sensors.ultrasonic4.distance() >= distance)
    drive.stop()
    pusher.run(50, 360, MoveUnit.Degrees)
    drive.tank(-20, 20)
    pauseUntil(() => sensors.ultrasonic4.distance() <= 10)
    drive.stop()
}

drive.setBrake(true)
pusher.setBrake(true)
brick.clearScreen()
brick.drawImage(images.screenImage(), images.progressHourglass0, 0, 20)
brick.buttonEnter.pauseUntil(ButtonEvent.Pressed)
brick.clearScreen()
for (let item = 0; item < 5; item++) {
    let color = sensors.color3.color()
    if (color == ColorSensorColor.None) {
        brick.clearScreen()
        brick.drawImage(images.screenImage(), images.informationStop1, 0, 20)
        pause(2000)
        brick.clearScreen()
        break
    } else if (color == ColorSensorColor.Yellow) {
        music.setVolume(100)
        music.playSoundEffectUntilDone(sounds.colorsYellow)
        deliver(20)
    } else if (color == ColorSensorColor.Red) {
        music.setVolume(100)
        music.playSoundEffectUntilDone(sounds.colorsRed)
        deliver(50)
    } else if (color == ColorSensorColor.Green) {
        music.setVolume(20)
        music.playSoundEffectUntilDone(sounds.communicationSorry)
        pause(3000)
        pusher.run(50, 360, MoveUnit.Degrees)
    } else {
        music.setVolume(100)
        music.playSoundEffectUntilDone(sounds.colorsBlue)
        deliver(35)
    }
}
```

## Шаг 8 — Загрузите и испытайте программу

Нажмите **Скачать** и загрузите программу на модуль EV3. Испытайте систему на свободной поверхности. Запишите результат, внесите одно изменение в конструкцию и повторите испытание в тех же условиях.

### Источник

Адаптировано по материалам урока LEGO® Education MINDSTORMS® EV3 [«Создайте систему, которая сортирует цвета»](https://education.lego.com/en-us/lessons/ev3-dep/make-a-system-that-sorts-colors/).

Архив официальных примеров EV3 Lab: [Скачайте программу-пример LEGO](https://assets.education.lego.com/v3/assets/blt293eea581807678a/blta4ba81fee7212534/5ec7f2da6b04f30466634a23/that-sorts-colors.ev3?locale=en-us).
