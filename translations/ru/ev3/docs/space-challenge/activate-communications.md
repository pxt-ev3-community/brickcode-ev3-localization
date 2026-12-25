# Активация связи

## Шаг 1 - Обсуждение миссии @unplugged

Как экипаж на Марсе может направить антенну в сторону Земли? Подведите робота к станции связи и толкните красную балку ровно настолько, чтобы антенна самостоятельно осталась в вертикальном положении.

**Продолжительность:** 90–120 мин. · **Уровень:** Средний · **Классы:** 6–8 (возраст 11–14 лет)

![Спутниковая антенна для связи с дальним космосом](/static/lessons/space-challenge/activate-communications/cover.jpg)

## Шаг 2 - Посмотрите видео урока @unplugged

[![Посмотрите видео урока](/static/lessons/space-challenge/activate-communications/mission.jpg)](https://legoeducation.23video.com/v.ihtml/player.html?token=60a1f54afccf16173594619aa89c5e2e\&source=embed\&photo%5fid=12545952\&autoPlay=0\&autoMute=0\&hideBigPlay=1\&showDescriptions=0)

[Посмотрите видео урока](https://legoeducation.23video.com/v.ihtml/player.html?token=60a1f54afccf16173594619aa89c5e2e&source=embed&photo%5fid=12545952&autoPlay=0&autoMute=0&hideBigPlay=1&showDescriptions=0)

## Шаг 3 - Соберите робота

Соберите [космическую приводную платформу](https://education.lego.com/v3/assets/blt293eea581807678a/blt9bb3c75df83a0b6b/5ec6ccaa2238e044d39d060f/45570_digit_mod09.pdf), [ориентированный вниз датчик цвета](https://education.lego.com/v3/assets/blt293eea581807678a/blt5f0ef820b148befd/5ec6cc9ba8bb8c02ad275636/45570_digit_mod10.pdf) и [сборку ультразвукового датчика](https://education.lego.com/v3/assets/blt293eea581807678a/blta2a6177e5ba9f97a/5ec6cacef8b8c35280dbab1a/45570_digit_mod11.pdf). [Инструкции по сборке](https://education.lego.com/v3/assets/blt293eea581807678a/bltfbd5ffe162365bb6/5ec6cac8cd4cf750c888dc4c/45570_digit_mod18.pdf). Используйте порты **B+C** для колёс, **3** для датчика цвета и **4** для датчика расстояния.

![Космическая приводная платформа с датчиком цвета, направленным вниз, и ультразвуковым датчиком, направленным вперёд](/static/lessons/space-challenge/activate-communications/robot.jpg)

## Шаг 4 - Спланируйте маршрут

Верните в исходное положение [станцию связи](https://education.lego.com/v3/assets/blt293eea581807678a/blt885d890c1f42c8e8/5ec6ca3ff8b8c35280dbab12/45570_digit_mod01.pdf). От **старта 1** наметьте маршрут через светлую границу Марса к красной балке. Как показание датчика на тёмном участке поможет определить момент поворота? Используйте значения для моторов из подсказок как начальные.

## Шаг 5 - Измерьте контраст

Поместите блок `||brick:показать значение||` в `||basic:при начале||`. Считайте показания `||sensors:датчик цвета — отражённый свет||` в режиме отражённого света. **Загрузите** программу и перезапустите её на светлом и тёмном участках маршрута. Выберите число между полученными показаниями. В примере используется **50**.

```blocks
brick.printValue("Light", sensors.color3.light(LightIntensityMode.Reflected), 1)
```

## Шаг 6 - Покиньте базу

Замените проверочный блок на `||brick:пауза пока кнопка «Ввод» не будет нажата||`. Включите торможение моторов **B+C**. Используйте `||motors:рулевое управление||` с коэффициентом поворота **0**, углом **460 градусов** и скоростью **30%**, чтобы пересечь стартовую полосу. Раскройте **(+)**, чтобы задать угол в градусах.

```blocks
brick.buttonEnter.pauseUntil(ButtonEvent.Pressed)
motors.largeBC.setBrake(true)
motors.largeBC.steer(0, 30, 460, MoveUnit.Degrees)
```

## Шаг 7 - Найдите границу

Сбросьте `||control:таймер 1||` и двигайтесь со скоростью **20%**. Дважды используйте `||loops:ждать до||`: сначала дождитесь показания освещённости выше среднего значения, затем ниже него. Добавьте `||logic:или||`, чтобы ограничить ожидание **8 секундами**. Остановите робота и завершите программу, если время вышло.

```blocks
control.timer1.reset()
motors.largeBC.steer(0, 20)
pauseUntil(() => sensors.color3.light(LightIntensityMode.Reflected) > 50 || control.timer1.seconds() >= 8)
pauseUntil(() => sensors.color3.light(LightIntensityMode.Reflected) < 50 || control.timer1.seconds() >= 8)
motors.largeBC.stop()
if (control.timer1.seconds() >= 8) {
    brick.exitProgram()
}
```

## Шаг 8 - Поверните к станции

Добавьте `||motors:запустить||` для большого мотора **B** со скоростью **-30%** на **140 градусов**. Оставьте мотор **C** неподвижным. Проверьте поворот, установив станцию на место. Ультразвуковой датчик направлен прямо на красную балку?

```blocks
motors.largeB.run(-30, 140, MoveUnit.Degrees)
```

## Шаг 9 - Приблизьтесь к балке

Добавьте повторный сброс таймера и медленно двигайтесь вперёд. Дождитесь, пока показание блока `||sensors:ультразвук — расстояние||` на порту **4** станет меньше **5 см**, или истечёт **6 секунд**. Остановите робота и используйте `||logic:если||`, чтобы завершить программу при истечении времени, прежде чем толкать балку.

```blocks
control.timer1.reset()
motors.largeBC.steer(0, 20)
pauseUntil(() => sensors.ultrasonic4.distance() < 5 || control.timer1.seconds() >= 6)
motors.largeBC.stop()
if (control.timer1.seconds() >= 6) {
    brick.exitProgram()
}
```

## Шаг 10 - Поднимите антенну

Толкните балку прямо, задав **100 градусов** при скорости **15%**. Двигайтесь назад на **3,7 оборота** с небольшим поворотом. Изменяйте угол толчка на **10 градусов** за попытку, пока антенна не останется поднятой.

```blocks
motors.largeBC.steer(0, 15, 100, MoveUnit.Degrees)
motors.largeBC.steer(-10, -33, 3.7, MoveUnit.Rotations)
```

## Шаг 11 - Проверьте полную программу

Сравните свои блоки с полной программой ниже.

```blocks
brick.buttonEnter.pauseUntil(ButtonEvent.Pressed)
motors.largeBC.setBrake(true)
motors.largeBC.steer(0, 30, 460, MoveUnit.Degrees)
control.timer1.reset()
motors.largeBC.steer(0, 20)
pauseUntil(() => sensors.color3.light(LightIntensityMode.Reflected) > 50 || control.timer1.seconds() >= 8)
pauseUntil(() => sensors.color3.light(LightIntensityMode.Reflected) < 50 || control.timer1.seconds() >= 8)
motors.largeBC.stop()
if (control.timer1.seconds() >= 8) {
    brick.exitProgram()
}
motors.largeB.run(-30, 140, MoveUnit.Degrees)
control.timer1.reset()
motors.largeBC.steer(0, 20)
pauseUntil(() => sensors.ultrasonic4.distance() < 5 || control.timer1.seconds() >= 6)
motors.largeBC.stop()
if (control.timer1.seconds() >= 6) {
    brick.exitProgram()
}
motors.largeBC.steer(0, 15, 100, MoveUnit.Degrees)
motors.largeBC.steer(-10, -33, 3.7, MoveUnit.Rotations)
```

## Шаг 12 - Испытайте робота на поле

**Загрузите** программу, выровняйте робота на старте **1** и нажмите **Enter**. Не прикасайтесь к роботу после того, как он покинет базу. Если антенна падает вперёд, уменьшите длину толчка. Если она останавливается слишком низко, увеличьте длину толчка. Верните станцию в исходное положение и сравните три попытки.

## Шаг 13 - Оцените выполнение миссии

**Бронза** — антенна сдвинулась, но упала обратно. **Серебро** — антенна осталась частично поднятой. **Золото** — антенна осталась полностью поднятой.

**Платина** — добавьте собственное улучшение к выполнению миссии на золото. Может ли ваш робот подать сигнал, если цель не достигнута?

### Источник

Адаптировано из урока LEGO® Education MINDSTORMS® EV3 [Активация связи](https://education.lego.com/en-us/lessons/ev3-space-challenge/2-activate-communications/).
