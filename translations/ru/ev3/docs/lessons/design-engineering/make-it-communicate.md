# Сконструируйте систему, которая сообщает о своём местонахождении

## Шаг 1 — Введение в задание @unplugged

Спроектируйте систему, которая движется по заданному маршруту и сообщает о своём местонахождении не менее двух раз. Добавьте зелёные и красные контрольные точки, чтобы определять местонахождение гусеничного робота.

![Иллюстрация к уроку LEGO Education](/static/lessons/design-engineering/make-it-communicate.png)

**Продолжительность:** 90–120 мин. · **Уровень:** средний · **Классы:** 6–8 (возраст 11–14 лет)

## Шаг 2 — Посмотрите видео урока @unplugged

В официальном разделе LEGO о системах приведён пример гусеничного робота. Это видео размещено на странице соответствующего официального урока.

[![Посмотрите официальное видео урока о гусеничном роботе](/static/lessons/design-engineering/make-it-communicate-video.jpg)](https://legoeducation.23video.com/v.ihtml/player.html?autoMute=0\&autoPlay=0\&hideBigPlay=1\&photo_id=19857954\&showDescriptions=0\&source=embed\&token=79c99735f906403a4dd7f2909935983d)

[Посмотрите видео урока о гусеничном роботе](https://legoeducation.23video.com/v.ihtml/player.html?autoMute=0&autoPlay=0&hideBigPlay=1&photo_id=19857954&showDescriptions=0&source=embed&token=79c99735f906403a4dd7f2909935983d)

## Шаг 3 — Соберите систему

Соберите гусеничного робота из рам EV3, двух зеркально расположенных гусеничных узлов и датчика цвета 2, направленного на маршрут. Подключите гусеничные приводы к портам B и C, а датчик — к порту 3. Используйте исходную [инструкцию по сборке гусеничного робота](https://le-www-live-s.legocdn.com/sc/media/lessons/mindstorms-ev3/ev3-dep/building%20instructions/track-rover-bi-6aadb1b053df0c58a0dea108b5ce0eea.pdf).

[![Рамы EV3](/static/lessons/make-it-communicate/ev3-frames.jpg)](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/ev3%20frames-5054ee378e624fb4cb31158d2fc8e5cf.pdf)

[![Гусеницы](/static/lessons/make-it-communicate/ev3-tracks.jpg)](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/tracks-32d7554813af3f25cf5012d54a4bad2b.pdf)

[![Датчик цвета 2](/static/lessons/make-it-communicate/ev3-color-sensor2.jpg)](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/color%20sensor_v2-e7fd54b6fa3cdfe36f414c1d2510f9cb.pdf)

![Исходная модель гусеничного робота](/static/lessons/make-it-communicate/ev3-track-rover2.jpg)

**Подключения:** используйте большие моторы **B и C** для гусениц и датчик цвета в **порту 3** для движения по линии и обнаружения зелёных и красных меток.

[Откройте инструкции по сборке](https://assets.education.lego.com/v3/assets/blt293eea581807678a/blt8253ab6c6dc4fb26/5ec7f368401560610eb7c56a/track-rover-bi.pdf?locale=en-us)

## Шаг 4 — Запрограммируйте поведение системы

Гусеничный робот следует по маршруту: на белом цвете запускается мотор C со скоростью −100%, а B останавливается; на чёрном и других цветах запускается мотор B со скоростью −100%, а C останавливается. На зелёном или красном цвете он останавливается, воспроизводит соответствующий звук, ждёт одну секунду и затем движется, пока датчик не увидит белый цвет или отсутствие цвета. Сохранённый исходный пример BrickCode оставлен как отдельный вариант.

## Шаг 5 — Считайте показания датчика цвета

Используйте `||brick:показать значение||` вместе с `||sensors:датчик цвета цвет||` для датчика цвета 3, чтобы проверить показания чёрного, белого, зелёного и красного цветов до начала движения.

```blocks
forever(function () {
    brick.printValue("color", sensors.color3.color(), 1)
    pause(150)
})
```

## Шаг 6 — Испытайте движение вдоль края линии

Используйте `||logic:если то иначе||`, чтобы проверить реакцию при движении вдоль края линии на белый и другие цвета. Установите робота на приподнятую подставку и используйте `||motors:запустить||` для одной гусеницы, остановив другую. В архивном примере ниже используется скорость −100%; уменьшите модуль скорости для медленного испытания движения, прежде чем добавлять звуковые сигналы для меток.

```blocks
let leftTrack = motors.largeB
let rightTrack = motors.largeC
forever(function () {
    if (sensors.color3.color() == ColorSensorColor.White) {
        rightTrack.run(-100)
        leftTrack.stop()
    } else {
        leftTrack.run(-100)
        rightTrack.stop()
    }
    pause(20)
})
```

## Шаг 7 — Архивное решение LEGO EV3 Lab

Это архивный вариант EV3 Lab, использующий порты, указанные выше. Это отдельный вариант, отличающийся от сохранённого примера BrickCode.

```blocks
let drive = motors.largeBC
let leftTrack = motors.largeB
let rightTrack = motors.largeC
drive.setBrake(true)
leftTrack.setBrake(true)
rightTrack.setBrake(true)
music.setVolume(100)

forever(function () {
    let color = sensors.color3.color()
    while (color != ColorSensorColor.Green && color != ColorSensorColor.Red) {
        if (color == ColorSensorColor.White) {
            rightTrack.run(-100)
            leftTrack.stop()
        } else {
            leftTrack.run(-100)
            rightTrack.stop()
        }
        pause(20)
        color = sensors.color3.color()
    }
    drive.stop()
    if (color == ColorSensorColor.Green) {
        music.playSoundEffectUntilDone(sounds.colorsGreen)
    } else {
        music.playSoundEffectUntilDone(sounds.colorsRed)
    }
    pause(1000)
    drive.run(-100)
    pauseUntil(() => sensors.color3.color() == ColorSensorColor.None || sensors.color3.color() == ColorSensorColor.White)
})
```

## Шаг 8 — Проверьте полную программу

Перед загрузкой сравните соединения блоков и их параметры с этой полной программой.

```blocks
forever(function () {
    if (sensors.color3.color() == ColorSensorColor.Black) {
        motors.largeB.run(-50)
        motors.largeC.run(0)
    } else if (sensors.color3.color() == ColorSensorColor.White) {
        motors.largeC.run(-50)
        motors.largeB.run(0)
    } else if (sensors.color3.color() == ColorSensorColor.Green) {
        motors.stopAll()
        music.playSoundEffectUntilDone(sounds.colorsGreen)
        motors.largeBC.run(-50)
    } else if (sensors.color3.color() == ColorSensorColor.Red) {
        motors.stopAll()
        music.playSoundEffectUntilDone(sounds.colorsRed)
        motors.largeBC.run(-50)
    }
})
```

## Шаг 9 — Загрузите и испытайте программу

Нажмите **Скачать** и убедитесь, что робот сообщает о зелёной и красной метках. Сохранённая версия может повторять звук, пока метка находится в поле зрения датчика. Используйте версию из шага 7, чтобы ждать, пока датчик покинет каждую метку. Если робот пропускает метку, снизьте скорость или сделайте метку шире. Если робот сворачивает с маршрута, проверьте направление вращения моторов.

## Шаг 10 — Подведите итоги и поделитесь результатами

Опишите назначение каждой подсистемы: движения, обнаружения и передачи информации. Запишите работу готового гусеничного робота и объясните, как программа сообщает о его местонахождении. Создайте фотоинструкцию, разбирая модель в обратном порядке, или поделитесь изображением блоков с комментариями.

### Источник

Адаптировано по материалам урока LEGO® Education MINDSTORMS® EV3 [«Сконструируйте систему, которая сообщает о своём местонахождении»](https://education.lego.com/en-us/lessons/ev3-dep/make-a-system-that-communicates/).

Архив официальных примеров EV3 Lab: [Скачайте программу-пример LEGO](https://assets.education.lego.com/v3/assets/blt293eea581807678a/bltad2e0bfc8d8afc2e/5ec7f34d8f512b0f851f6d6d/that-communicates.ev3?locale=en-us).
