# Сделайте его умнее с коммуникацией

## Шаг 1 — Введение в задание @unplugged

Спроектируйте существо, которое распознаёт разные сигналы и реагирует на них по-разному. Используйте приближение, касание и жёлтую метку как отдельные сообщения и сделайте каждую реакцию легко узнаваемой.

**Продолжительность:** 90–120 мин. · **Уровень:** средний · **Классы:** 6–8 (возраст 11–14 лет)

![Иллюстрация к уроку LEGO Education](/static/lessons/design-engineering/make-it-smarter-with-communication.png)

## Шаг 2 — Посмотрите видео урока @unplugged

[![Посмотрите официальное видео LEGO Education](/static/lessons/design-engineering/make-it-smarter-with-communication-video.jpg)](https://legoeducation.23video.com/v.ihtml/player.html?autoMute=0\&autoPlay=0\&hideBigPlay=1\&photo_id=19857961\&showDescriptions=0\&source=embed\&token=d77a67cdcac07daded7b3982fed64833)

[Посмотрите видео урока](https://legoeducation.23video.com/v.ihtml/player.html?autoMute=0&autoPlay=0&hideBigPlay=1&photo_id=19857961&showDescriptions=0&source=embed&token=d77a67cdcac07daded7b3982fed64833)

## Шаг 3 — Соберите систему

Используйте большие моторы **A** и **D** для рук модели «Горилла». Направьте ультразвуковой датчик в порту **4** в сторону руки. Установите датчик касания в порту **1** для нажатия и отпускания, а датчик цвета в порту **3** — над жёлтой меткой. [Откройте инструкции по сборке](https://assets.education.lego.com/v3/assets/blt293eea581807678a/blt3b89ca62aa7580f7/5ec7f0a459887152794248b2/gorilla-bi.pdf?locale=en-us)

## Шаг 4 — Запрограммируйте поведение системы

«Горилла» храпит, ожидая приближения руки на расстояние менее 4 см, поднимает руку мотором A, ждёт срабатывания датчика касания 1, рычит и опускает руку A. Затем она дважды выполняет серию движений рук, ждёт обнаружения жёлтого цвета датчиком цвета 3, после чего опускает руку D и дважды машет рукой A.

## Шаг 5 — Испытайте срабатывание ультразвукового датчика

Используйте `||loops:приостановить до||` вместе с `||sensors:ультразвук расстояние||` для ультразвукового датчика 4, чтобы дождаться приближения руки, затем `||motors:запустить||`, чтобы поднять руку A.

```blocks
let armA = motors.largeA
pauseUntil(() => sensors.ultrasonic4.distance() < 4)
armA.run(35, 120, MoveUnit.Degrees)
```

## Шаг 6 — Испытайте реакцию на касание

Используйте `||sensors:пауза до датчик касания||` для датчика касания 1 и `||music:воспроизвести звук и ждать конца||`, чтобы проверить рычание после нажатия и отпускания, прежде чем добавить остальные жесты.

```blocks
sensors.touch1.pauseUntil(ButtonEvent.Bumped)
music.playSoundEffectUntilDone(sounds.animalsTRexRoar)
```

## Шаг 7 — Проверьте полную программу

Перед загрузкой сравните соединения блоков и их параметры с этой полной программой.

```blocks
let armA = motors.largeA
let armD = motors.largeD
let arms = motors.largeAD
armA.setBrake(true)
armD.setBrake(true)
arms.setBrake(true)
music.setVolume(50)
music.playSoundEffectUntilDone(sounds.expressionsSnoring)
while (sensors.ultrasonic4.distance() >= 4) {
    music.playSoundEffectUntilDone(sounds.expressionsSnoring)
}
music.setVolume(100)
armA.run(35, 120, MoveUnit.Degrees)
sensors.touch1.pauseUntil(ButtonEvent.Bumped)
music.playSoundEffectUntilDone(sounds.animalsTRexRoar)
armA.run(-25, 100, MoveUnit.Degrees)
pause(500)
armA.setBrake(false)
armD.setBrake(false)
for (let beat = 0; beat < 2; beat++) {
    armD.run(25, 100, MoveUnit.Degrees)
    pause(250)
    arms.tank(25, -25, 100, MoveUnit.Degrees)
    pause(250)
    armA.run(-25, 100, MoveUnit.Degrees)
    pause(250)
}
armA.setBrake(true)
armD.setBrake(true)
armD.run(25, 100, MoveUnit.Degrees)
pauseUntil(() => sensors.color3.color() == ColorSensorColor.Yellow)
armD.run(-25, 100, MoveUnit.Degrees)
music.playSoundEffectUntilDone(sounds.expressionsCrunching)
pause(1000)
for (let wave = 0; wave < 2; wave++) {
    armA.run(35, 120, MoveUnit.Degrees)
    pause(250)
    armA.run(-25, 120, MoveUnit.Degrees)
    if (wave == 0) {
        pause(250)
    }
}
```

## Шаг 8 — Загрузите и испытайте программу

Нажмите **Скачать** и загрузите программу на модуль EV3. Испытайте систему на свободной поверхности. Запишите результат, внесите одно изменение в конструкцию и повторите испытание в тех же условиях.

### Источник

Адаптировано по материалам урока LEGO® Education MINDSTORMS® EV3 [«Сделайте его умнее с коммуникацией»](https://education.lego.com/en-us/lessons/ev3-dep/make-it-smarter-with-communication/).

Архив официальных примеров EV3 Lab: [Скачайте программу-пример LEGO](https://assets.education.lego.com/v3/assets/blt293eea581807678a/blt98dd5e7e2085addc/5ec7f068d5c7d2262a38d826/with-communication.ev3?locale=en-us).
