# Создайте систему, которая берёт и ставит предметы

## Шаг 1 — Введение в задание @unplugged

Разработайте систему, которая поднимает кубоид в одном месте и ставит его в другом. Задайте безопасное исходное положение, захватите предмет, поверните систему и отпустите предмет.

**Продолжительность:** 90–120 мин. · **Уровень:** средний · **Классы:** 6–8 (возраст 11–14 лет)

![Иллюстрация к уроку LEGO Education](/static/lessons/design-engineering/make-a-system-that-picks-and-places.png)

## Шаг 2 — Посмотрите видео урока @unplugged

[![Посмотрите официальное видео LEGO Education](/static/lessons/design-engineering/make-a-system-that-picks-and-places-video.jpg)](https://legoeducation.23video.com/v.ihtml/player.html?autoMute=0\&autoPlay=0\&hideBigPlay=1\&photo_id=19857963\&showDescriptions=0\&source=embed\&token=bb4d0ae1403a4e9f33e80c2d154caaef)

[Посмотрите видео урока](https://legoeducation.23video.com/v.ihtml/player.html?autoMute=0&autoPlay=0&hideBigPlay=1&photo_id=19857963&showDescriptions=0&source=embed&token=bb4d0ae1403a4e9f33e80c2d154caaef)

## Шаг 3 — Соберите систему

Используйте официальную [инструкцию по сборке системы захвата и перемещения](https://assets.education.lego.com/v3/assets/blt293eea581807678a/bltc7b95d86943a2b3e/5ec7f21b2bcd084408603689/pick-and-place-bi.pdf?locale=en-us). Подключите поворотную платформу к порту B, захват — к порту C, датчик касания 4 установите у упора исходного положения, гироскопический датчик 2 используйте для измерения угла поворота, а датчик цвета 3 разместите так, чтобы перекрытие света останавливало систему.

**Подключения:** используйте большой мотор **B** для поворотной платформы, большой мотор **C** для захвата, гироскопический датчик в **порту 2**, датчик цвета в **порту 3** в режиме внешнего освещения и датчик касания в **порту 4** в качестве упора исходного положения.

## Шаг 4 — Запрограммируйте поведение системы

Система захвата и перемещения многократно возвращает мотор B в исходное положение, закрывает захват C на 500 мс, поворачивает B до достижения гироскопическим датчиком 2 угла −45°, затем открывает захват C. Параллельно снижение внешней освещённости ниже 10% на датчике цвета 3 останавливает оба мотора и предотвращает начало нового цикла.

## Шаг 5 — Найдите исходное положение

Без кубоида используйте `||motors:запустить||` для поворотной платформы B и `||loops:приостановить до||` вместе с `||sensors:датчик касания нажат?||` для датчика в порту 4, чтобы найти упор исходного положения.

```blocks
let turntable = motors.largeB
turntable.setBrake(true)
turntable.run(25)
pauseUntil(() => sensors.touch4.isPressed())
turntable.stop()
```

## Шаг 6 — Испытайте поворот с гироскопическим датчиком

Используйте `||sensors:сброс гироскопа||` для гироскопического датчика в порту 2, пока система неподвижна. Испытайте поворот до достижения значения −45° блока `||sensors:угол гироскопа||` с помощью `||loops:приостановить до||`, затем остановите мотор.

```blocks
let turntable = motors.largeB
turntable.setBrake(true)
sensors.gyro2.reset()
turntable.run(-25)
pauseUntil(() => sensors.gyro2.angle() <= -45)
turntable.stop()
```

## Шаг 7 — Проверьте полную программу

Перед загрузкой сравните соединения блоков и их параметры с этой полной программой.

```blocks
let turntable = motors.largeB
let grabber = motors.largeC
let stopped = false
turntable.setBrake(true)
grabber.setBrake(true)

control.runInParallel(function () {
    pauseUntil(() => sensors.color3.light(LightIntensityMode.Ambient) < 10)
    stopped = true
    turntable.stop()
    grabber.stop()
})

while (!stopped) {
    turntable.run(25)
    pauseUntil(() => stopped || sensors.touch4.isPressed())
    if (stopped) {
        break
    }
    turntable.stop()
    sensors.gyro2.reset()
    if (stopped) {
        break
    }
    grabber.run(-20, 500, MoveUnit.MilliSeconds)
    pause(1000)
    if (stopped) {
        break
    }
    turntable.run(-25)
    pauseUntil(() => stopped || sensors.gyro2.angle() <= -45)
    turntable.stop()
    pause(1000)
    if (stopped) {
        break
    }
    grabber.run(20, 500, MoveUnit.MilliSeconds)
    pause(1000)
}
```

## Шаг 8 — Загрузите и испытайте программу

Нажмите **Скачать** и загрузите программу на модуль EV3. Испытайте систему на свободной поверхности. Запишите результат, внесите одно изменение в конструкцию и повторите испытание в тех же условиях.

### Источник

Адаптировано по материалам урока LEGO® Education MINDSTORMS® EV3 [«Создайте систему, которая берёт и ставит предметы»](https://education.lego.com/en-us/lessons/ev3-dep/make-a-system-that-picks-and-places/).

Архив официальных примеров EV3 Lab: [Скачайте программу-пример LEGO](https://assets.education.lego.com/v3/assets/blt293eea581807678a/bltc01a08848a8cf014/5ec7f1ca9b2ffb61d5c810d6/that-picks-and-places.ev3?locale=en-us).
