# Сделайте его умнее с помощью датчика

## Шаг 1 — Введение в задание @unplugged

Научите модель «Черепаха» определять своё положение и реагировать разными звуками, изображениями глаз и состояниями светового индикатора. Проверьте углы по обе стороны от нуля и на границах ±45°.

**Продолжительность:** 90–120 мин. · **Уровень:** средний · **Классы:** 6–8 (возраст 11–14 лет)

![Иллюстрация к уроку LEGO Education](/static/lessons/design-engineering/make-it-smarter-with-a-sensor.png)

## Шаг 2 — Посмотрите видео урока @unplugged

[![Посмотрите официальное видео LEGO Education](/static/lessons/design-engineering/make-it-smarter-with-a-sensor-video.jpg)](https://legoeducation.23video.com/v.ihtml/player.html?autoMute=0\&autoPlay=0\&hideBigPlay=1\&photo_id=19857971\&showDescriptions=0\&source=embed\&token=f863c793eaa847b4986dc8bddc49f98b)

[Посмотрите видео урока](https://legoeducation.23video.com/v.ihtml/player.html?autoMute=0&autoPlay=0&hideBigPlay=1&photo_id=19857971&showDescriptions=0&source=embed&token=f863c793eaa847b4986dc8bddc49f98b)

## Шаг 3 — Соберите систему

Соберите модель «Черепаха» с гироскопическим датчиком в порту 2. Удерживайте модель неподвижно во время сброса гироскопа, затем поворачивайте её вокруг предусмотренной оси датчика, чтобы проверить положительные и отрицательные углы.

**Подключения:** используйте **гироскопический датчик в порту 2**. Программа не управляет моторами.

[Откройте инструкции по сборке](https://assets.education.lego.com/v3/assets/blt293eea581807678a/blt5b9c83c465c513c1/5ec7efb15988715279424878/turtle-bi.pdf?locale=en-us)

## Шаг 4 — Запрограммируйте поведение системы

«Черепаха» храпит до первого поворота. Затем она проверяет показания гироскопа каждую секунду. При угле больше 45° она показывает открытые глаза и включает зелёный индикатор. При угле больше 0° и до 45° включительно она показывает влюблённые глаза и включает мигающий зелёный индикатор. При угле от −45° до 0° она показывает открытые глаза и включает оранжевый индикатор. При угле меньше −45° она показывает глаза, выражающие головокружение, и включает мигающий красный индикатор.

## Шаг 5 — Проверьте угол гироскопа

Используйте `||sensors:сброс гироскопа||`, пока модель неподвижна, и `||brick:показать значение||` вместе с `||sensors:угол гироскопа||`, чтобы наблюдать за знаком угла при медленном повороте.

```blocks
sensors.gyro2.reset()
forever(function () {
    brick.printValue("deg", sensors.gyro2.angle(), 1)
    pause(250)
})
```

## Шаг 6 — Испытайте реакцию пробуждения

Добавьте состояние сна, затем используйте `||loops:приостановить до||` вместе с `||sensors:угол гироскопа||`, чтобы дождаться первого ненулевого угла, прежде чем показать реакцию пробуждения.

```blocks
sensors.gyro2.reset()
brick.setStatusLight(StatusLight.Green)
brick.drawImage(images.screenImage(), images.eyesSleeping)
pauseUntil(() => sensors.gyro2.angle() != 0)
brick.setStatusLight(StatusLight.Orange)
```

## Шаг 7 — Проверьте полную программу

Перед загрузкой сравните соединения блоков и их параметры с этой полной программой.

```blocks
sensors.gyro2.reset()
music.setVolume(100)
brick.setStatusLight(StatusLight.Green)
brick.clearScreen()
brick.drawImage(images.screenImage(), images.eyesSleeping)
music.playSoundEffectUntilDone(sounds.expressionsSnoring)
while (sensors.gyro2.angle() == 0) {
    music.playSoundEffectUntilDone(sounds.expressionsSnoring)
}
pause(250)
forever(function () {
    let angle = sensors.gyro2.angle()
    if (angle > 45) {
        brick.setStatusLight(StatusLight.Green)
        brick.clearScreen()
        brick.drawImage(images.screenImage(), images.eyesAwake)
    } else if (angle > 0) {
        brick.setStatusLight(StatusLight.GreenPulse)
        brick.clearScreen()
        brick.drawImage(images.screenImage(), images.eyesLove)
    } else if (angle < -45) {
        brick.setStatusLight(StatusLight.RedPulse)
        brick.clearScreen()
        brick.drawImage(images.screenImage(), images.eyesDizzy)
    } else {
        brick.setStatusLight(StatusLight.Orange)
        brick.clearScreen()
        brick.drawImage(images.screenImage(), images.eyesAwake)
    }
    pause(1000)
})
```

## Шаг 8 — Загрузите и испытайте программу

Нажмите **Скачать** и загрузите программу на модуль EV3. Испытайте систему на свободной поверхности. Запишите результат, внесите одно изменение в конструкцию и повторите испытание в тех же условиях.

### Источник

Адаптировано по материалам урока LEGO® Education MINDSTORMS® EV3 [«Сделайте его умнее с помощью датчика»](https://education.lego.com/en-us/lessons/ev3-dep/make-it-smarter-with-a-sensor/).

Архив официальных примеров EV3 Lab: [Скачайте программу-пример LEGO](https://assets.education.lego.com/v3/assets/blt293eea581807678a/blt7da1bfe6817e521d/5ec7ef967f28810f8452197e/with-a-sensor.ev3?locale=en-us).
