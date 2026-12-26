# Сделайте его умнее и здоровее

## Шаг 1 — Введение в задание @unplugged

Соберите существо, которое обнаруживает пищу и движется, чтобы получить её. Используйте красную метку, обозначающую пищу, расстояние до неё во рту и плавное движение рукой, чтобы наглядно показать состояния питания и отдыха.

**Продолжительность:** 90–120 мин. · **Уровень:** средний · **Классы:** 6–8 (возраст 11–14 лет)

![Иллюстрация к уроку LEGO Education](/static/lessons/design-engineering/make-it-smarter-and-healthier.png)

## Шаг 2 — Посмотрите видео урока @unplugged

[![Посмотрите официальное видео LEGO Education](/static/lessons/design-engineering/make-it-smarter-and-healthier-video.jpg)](https://legoeducation.23video.com/v.ihtml/player.html?autoMute=0\&autoPlay=0\&hideBigPlay=1\&photo_id=19857974\&showDescriptions=0\&source=embed\&token=9c28ef84dabfa71d008ceefe4c52965e)

[Посмотрите видео урока](https://legoeducation.23video.com/v.ihtml/player.html?autoMute=0&autoPlay=0&hideBigPlay=1&photo_id=19857974&showDescriptions=0&source=embed&token=9c28ef84dabfa71d008ceefe4c52965e)

## Шаг 3 — Соберите систему

Подключите средний мотор **A** к челюсти модели «Удильщик». Направьте датчик цвета в порту **2** на красную пищу, а ультразвуковой датчик в порту **3** — внутрь рта. Закрепите гироскоп в порту **4**, чтобы определять, когда рыба перестаёт поворачиваться. [Откройте инструкции по сборке](https://assets.education.lego.com/v3/assets/blt293eea581807678a/bltdd4432eda451bdd1/5ec7f0faf8b8c35280dbd096/anglerfish-bi.pdf?locale=en-us)

## Шаг 4 — Запрограммируйте поведение системы

«Удильщик» проверяет наличие красной пищи раз в секунду. При обнаружении красного цвета он открывает челюсть мотором A, ждёт, пока пища окажется ближе 4 см, закрывает челюсть, издаёт хруст и делает паузу. Если красного цвета нет, индикатор мигает оранжевым. Если угловая скорость гироскопа в конце цикла равна нулю, рыба выводит изображение Knocked Out, включает красный индикатор, воспроизводит звук Blip 3 и выключает индикатор.

## Шаг 5 — Измерьте угловую скорость гироскопа

Используйте `||sensors:сброс гироскопа||`, пока модель неподвижна, затем `||brick:показать значение||` вместе с `||sensors:частота гироскопа||`, чтобы проверить угловую скорость неподвижной модели и при её плавном покачивании.

```blocks
sensors.gyro4.reset()
forever(function () {
    brick.printValue("deg/s", sensors.gyro4.rate(), 1)
    pause(200)
})
```

## Шаг 6 — Испытайте датчик во рту

Используйте `||loops:приостановить до||`, чтобы проверить обнаружение красного цвета с помощью `||sensors:датчик цвета цвет||` в порту 2 и условие расстояния во рту менее 4 см с помощью `||sensors:ультразвук расстояние||` в порту 3.

```blocks
pauseUntil(() => sensors.color2.color() == ColorSensorColor.Red)
brick.setStatusLight(StatusLight.Green)
pauseUntil(() => sensors.ultrasonic3.distance() < 4)
brick.setStatusLight(StatusLight.OrangePulse)
```

## Шаг 7 — Проверьте полную программу

Перед загрузкой сравните соединения блоков и их параметры с этой полной программой.

```blocks
let jaw = motors.mediumA
jaw.setBrake(true)
music.setVolume(100)
sensors.gyro4.reset()
jaw.clearCounts()
let moving = true
while (moving) {
    pause(1000)
    if (sensors.color2.color() == ColorSensorColor.Red) {
        brick.setStatusLight(StatusLight.Green)
        jaw.run(-50, 1000, MoveUnit.MilliSeconds)
        pauseUntil(() => sensors.ultrasonic3.distance() < 4)
        jaw.run(50, 1000, MoveUnit.MilliSeconds)
        music.playSoundEffectUntilDone(sounds.expressionsCrunching)
        pause(1000)
    } else {
        brick.setStatusLight(StatusLight.OrangePulse)
    }
    moving = sensors.gyro4.rate() != 0
}
brick.clearScreen()
brick.drawImage(images.screenImage(), images.eyesKnockedOut)
brick.setStatusLight(StatusLight.Red)
music.playSoundEffectUntilDone(sounds.mechanicalBlip3)
pause(1000)
brick.setStatusLight(StatusLight.Off)
```

## Шаг 8 — Загрузите и испытайте программу

Нажмите **Скачать** и загрузите программу на модуль EV3. Испытайте систему на свободной поверхности. Запишите результат, внесите одно изменение в конструкцию и повторите испытание в тех же условиях.

### Источник

Адаптировано по материалам урока LEGO® Education MINDSTORMS® EV3 [«Сделайте его умнее и здоровее»](https://education.lego.com/en-us/lessons/ev3-dep/make-it-smarter-and-healthier/).

Архив официальных примеров EV3 Lab: [Скачайте программу-пример LEGO](https://assets.education.lego.com/v3/assets/blt293eea581807678a/bltd83f43415622edc8/5ec7f0be6b04f304666349c9/and-healthier.ev3?locale=en-us).
