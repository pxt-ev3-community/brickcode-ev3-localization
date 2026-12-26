# Сделайте его более умным и адаптируемым

## Шаг 1 — Введение в задание @unplugged

Соберите существо, которое адаптируется к свету и темноте. Используйте челюсть модели «Цветок», чтобы наглядно изменять её поведение выше и ниже порога окружающей освещённости 67%, а для взаимодействия используйте датчик касания 1.

**Продолжительность:** 90–120 мин. · **Уровень:** средний · **Классы:** 6–8 (возраст 11–14 лет)

![Иллюстрация к уроку LEGO Education](/static/lessons/design-engineering/make-it-smarter-and-adaptable.png)

## Шаг 2 — Посмотрите видео урока @unplugged

[![Посмотрите официальное видео LEGO Education](/static/lessons/design-engineering/make-it-smarter-and-adaptable-video.jpg)](https://legoeducation.23video.com/v.ihtml/player.html?autoMute=0\&autoPlay=0\&hideBigPlay=1\&photo_id=19857956\&showDescriptions=0\&source=embed\&token=fc956f552fe2cf64cd1cacf32526d55d)

[Посмотрите видео урока](https://legoeducation.23video.com/v.ihtml/player.html?autoMute=0&autoPlay=0&hideBigPlay=1&photo_id=19857956&showDescriptions=0&source=embed&token=fc956f552fe2cf64cd1cacf32526d55d)

## Шаг 3 — Соберите систему

Используйте средний мотор **A** для привода челюсти модели «Цветок». Следите, чтобы ей не мешали жёсткие ограничители. Установите датчик цвета в порту **3** для измерения окружающей освещённости, а датчик касания в порту **1** — для краткого нажатия и отпускания. [Откройте инструкции по сборке](https://assets.education.lego.com/v3/assets/blt293eea581807678a/blt34e03e40d16bec30/5ec7f0476b79b57b4beaeae9/flower-bi.pdf?locale=en-us)

## Шаг 4 — Запрограммируйте поведение системы

«Цветок» открывается, когда окружающая освещённость превышает 67%, ждёт срабатывания датчика касания 1, быстро закрывается, снова открывается, затем ждёт, пока освещённость станет равной или ниже 67%, и медленно закрывается. Каждое движение выполняется мотором A с торможением; эта последовательность выполняется один раз.

## Шаг 5 — Измерьте окружающую освещённость

Используйте `||brick:показать значение||` вместе с `||sensors:датчик цвета||` в порту 3 в режиме окружающего света, не переключаясь на режим отражённого света.

```blocks
forever(function () {
    brick.printValue("ambient", sensors.color3.light(LightIntensityMode.Ambient), 1)
    pause(200)
})
```

## Шаг 6 — Испытайте открывание и закрывание

Используйте `||loops:приостановить до||`, чтобы проверить открывание при превышении порога освещённости, затем `||sensors:пауза до датчик касания||` для датчика касания 1, чтобы проверить закрывание после нажатия и отпускания.

```blocks
let jaw = motors.mediumA
pauseUntil(() => sensors.color3.light(LightIntensityMode.Ambient) > 67)
jaw.run(-10, 120, MoveUnit.Degrees)
pause(250)
sensors.touch1.pauseUntil(ButtonEvent.Bumped)
jaw.run(50, 130, MoveUnit.Degrees)
```

## Шаг 7 — Проверьте полную программу

Перед загрузкой сравните соединения блоков и их параметры с этой полной программой.

```blocks
let jaw = motors.mediumA
jaw.setBrake(true)
pauseUntil(() => sensors.color3.light(LightIntensityMode.Ambient) > 67)
jaw.run(-10, 120, MoveUnit.Degrees)
pause(250)
sensors.touch1.pauseUntil(ButtonEvent.Bumped)
jaw.run(50, 130, MoveUnit.Degrees)
pause(1000)
jaw.run(-10, 120, MoveUnit.Degrees)
pauseUntil(() => sensors.color3.light(LightIntensityMode.Ambient) <= 67)
jaw.run(5, 130, MoveUnit.Degrees)
```

## Шаг 8 — Загрузите и испытайте программу

Нажмите **Скачать** и загрузите программу на модуль EV3. Испытайте систему на свободной поверхности. Запишите результат, внесите одно изменение в конструкцию и повторите испытание в тех же условиях.

### Источник

Адаптировано по материалам урока LEGO® Education MINDSTORMS® EV3 [«Сделайте его более умным и адаптируемым»](https://education.lego.com/en-us/lessons/ev3-dep/make-it-smarter-and-adaptable/).

Архив официальных примеров EV3 Lab: [Скачайте программу-пример LEGO](https://assets.education.lego.com/v3/assets/blt293eea581807678a/blt5e491e3cd2b7ac3d/5ec7f02fab6c6a270bffe87f/and-adaptable.ev3?locale=en-us).
