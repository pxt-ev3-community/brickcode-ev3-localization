# Комплектация экипажа

## Шаг 1 - Обсуждение миссии @unplugged

На лунной базе находятся два космонавта. Как робот может отличить их друг от друга? Распознайте метки, поднимите командира экипажа и поставьте её внутри зоны базы.

**Продолжительность:** 90–120 мин. · **Уровень:** Средний · **Классы:** 6–8 (возраст 11–14 лет)

![Космонавт в скафандре](/static/lessons/space-challenge/assemble-your-crew/cover.jpg)

## Шаг 2 - Посмотрите видео урока @unplugged

[![Посмотрите видео урока](/static/lessons/space-challenge/assemble-your-crew/mission.jpg)](https://legoeducation.23video.com/v.ihtml/player.html?token=f03b24f95b7913a0ffb765de8c3c837f\&source=embed\&photo%5fid=12545984\&autoPlay=0\&autoMute=0\&hideBigPlay=1\&showDescriptions=0)

[Посмотрите видео урока](https://legoeducation.23video.com/v.ihtml/player.html?token=f03b24f95b7913a0ffb765de8c3c837f&source=embed&photo%5fid=12545984&autoPlay=0&autoMute=0&hideBigPlay=1&showDescriptions=0)

## Шаг 3 - Соберите робота

Соберите [космическую приводную платформу](https://education.lego.com/v3/assets/blt293eea581807678a/blt9bb3c75df83a0b6b/5ec6ccaa2238e044d39d060f/45570_digit_mod09.pdf), [модуль передачи](https://education.lego.com/v3/assets/blt293eea581807678a/blt2fc4783625579622/5ec6cbfb7ec01344da56f2e7/45570_digit_mod12.pdf), [модуль экипажа](https://education.lego.com/v3/assets/blt293eea581807678a/blt779d009863340700/5ec6cb0cd35f150f9021352c/45570_digit_mod14.pdf) и [ориентированный вниз датчик цвета](https://education.lego.com/v3/assets/blt293eea581807678a/blt5f0ef820b148befd/5ec6cc9ba8bb8c02ad275636/45570_digit_mod10.pdf). [Инструкции по сборке](https://education.lego.com/v3/assets/blt293eea581807678a/bltd307634da5ea9eeb/5ec6cb08d6d1293eb9efd576/45570_digit_mod20.pdf). Используйте **B+C** для колёс, **A** для рычага и **1** для датчика цвета.

![Космическая приводная платформа с длинным захватным рычагом и датчиком цвета сбоку](/static/lessons/space-challenge/assemble-your-crew/robot.jpg)

## Шаг 4 - Спланируйте маршрут

Верните в исходное положение модель [экипажа](https://education.lego.com/v3/assets/blt293eea581807678a/bltf9e172b40740c006/5ec6ca375a704c3e9ae10ea7/45570_digit_mod04.pdf) и выровняйте робота на **старте 2**. Найдите две белые полосы перед Луной. Проверьте, какая метка обозначает командира. Начните с горизонтального положения рычага, чтобы он мог зайти под точку захвата.

## Шаг 5 - Считайте метки экипажа

В блоке `||basic:при начале||` используйте `||brick:показать значение||` для отражённого света с датчика на порту **1**. **Загрузите** программу и перезапустите её над каждой меткой. Выберите промежуточное значение (попробуйте **20**). Здесь более светлая метка обозначает командира.

```blocks
brick.printValue("Tile", sensors.color1.light(LightIntensityMode.Reflected), 1)
```

## Шаг 6 - Направьте робота к Луне

Замените проверочный блок на `||brick:пауза пока кнопка «Ввод» не будет нажата||`. Включите торможение моторов **B+C** и **A**. Используйте `||motors:рулевое управление||` на **100 градусов**, чтобы покинуть старт, затем `||motors:запустить||` для мотора **C** на **60 градусов**, чтобы направить робота к полосам.

```blocks
brick.buttonEnter.pauseUntil(ButtonEvent.Pressed)
motors.largeBC.setBrake(true)
motors.mediumA.setBrake(true)
motors.largeBC.steer(0, 30, 100, MoveUnit.Degrees)
motors.largeC.run(50, 60, MoveUnit.Degrees)
```

## Шаг 7 - Сосчитайте полосы

Сбросьте `||control:таймер 1||`. Двигайтесь со скоростью **20%**. Используйте `||loops:приостановить до||` для последовательного обнаружения белого, чёрного и снова белого цвета датчиком на порту **1**. Добавьте `||logic:или||`, чтобы ограничить общее время ожидания **12 секундами**. Остановите робота и завершите программу, если время вышло.

```blocks
control.timer1.reset()
motors.largeBC.steer(0, 20)
pauseUntil(() => sensors.color1.isColorDetected(ColorSensorColor.White) || control.timer1.seconds() >= 12)
pauseUntil(() => sensors.color1.isColorDetected(ColorSensorColor.Black) || control.timer1.seconds() >= 12)
pauseUntil(() => sensors.color1.isColorDetected(ColorSensorColor.White) || control.timer1.seconds() >= 12)
motors.largeBC.stop()
if (control.timer1.seconds() >= 12) {
    brick.exitProgram()
}
```

## Шаг 8 - Выровняйтесь напротив первого космонавта

Добавьте медленный поворот мотором **B** на **70 градусов**, затем движение вперёд на **280 градусов**. Сделайте паузу на одну секунду. Проверьте, что датчик цвета остановился над меткой, а рычаг достиг точки захвата. Скорректируйте подъезд, прежде чем продолжить.

```blocks
motors.largeB.run(10, 70, MoveUnit.Degrees)
motors.largeBC.steer(0, 20, 280, MoveUnit.Degrees)
pause(1000)
```

## Шаг 9 - Проверьте метку

Добавьте `||logic:если то иначе||`. Сравните отражённый свет с датчика на порту **1** с выбранным порогом. В ветви для светлой метки поднимите рычаг мотором **A**, вернитесь задним ходом на базу, поверните мотором **B** и опустите рычаг. Пока выведите **Other side** в ветви для тёмной метки.

```blocks
if (sensors.color1.light(LightIntensityMode.Reflected) > 20) {
    motors.mediumA.run(20, 45, MoveUnit.Degrees)
    motors.largeBC.steer(0, -50, 5.2, MoveUnit.Rotations)
    motors.largeB.run(-30, 570, MoveUnit.Degrees)
    motors.mediumA.run(-20, 45, MoveUnit.Degrees)
} else {
    brick.printString("Other side", 1)
}
```

## Шаг 10 - Подъедьте ко второму космонавту

Замените **Other side** в ветви **иначе** блоками из подсказки. Отъедьте назад, поверните в сторону, продвиньтесь вперёд, затем повернитесь обратно лицом к другому космонавту. Поднимите командира, вернитесь задним ходом на **5,6 оборота** и поставьте её на базу.

```blocks
motors.largeBC.steer(0, -30, 180, MoveUnit.Degrees)
motors.largeB.run(-30, 330, MoveUnit.Degrees)
motors.largeBC.steer(0, 20, 180, MoveUnit.Degrees)
motors.largeB.run(30, 300, MoveUnit.Degrees)
motors.largeBC.steer(0, 30, 180, MoveUnit.Degrees)
motors.mediumA.run(20, 45, MoveUnit.Degrees)
motors.largeBC.steer(0, -50, 5.6, MoveUnit.Rotations)
motors.largeB.run(-30, 560, MoveUnit.Degrees)
motors.mediumA.run(-20, 45, MoveUnit.Degrees)
```

## Шаг 11 - Проверьте полную программу

Сравните свои блоки с полной программой ниже.

```blocks
brick.buttonEnter.pauseUntil(ButtonEvent.Pressed)
motors.largeBC.setBrake(true)
motors.mediumA.setBrake(true)
motors.largeBC.steer(0, 30, 100, MoveUnit.Degrees)
motors.largeC.run(50, 60, MoveUnit.Degrees)
control.timer1.reset()
motors.largeBC.steer(0, 20)
pauseUntil(() => sensors.color1.isColorDetected(ColorSensorColor.White) || control.timer1.seconds() >= 12)
pauseUntil(() => sensors.color1.isColorDetected(ColorSensorColor.Black) || control.timer1.seconds() >= 12)
pauseUntil(() => sensors.color1.isColorDetected(ColorSensorColor.White) || control.timer1.seconds() >= 12)
motors.largeBC.stop()
if (control.timer1.seconds() >= 12) {
    brick.exitProgram()
}
motors.largeB.run(10, 70, MoveUnit.Degrees)
motors.largeBC.steer(0, 20, 280, MoveUnit.Degrees)
pause(1000)
if (sensors.color1.light(LightIntensityMode.Reflected) > 20) {
    motors.mediumA.run(20, 45, MoveUnit.Degrees)
    motors.largeBC.steer(0, -50, 5.2, MoveUnit.Rotations)
    motors.largeB.run(-30, 570, MoveUnit.Degrees)
    motors.mediumA.run(-20, 45, MoveUnit.Degrees)
} else {
    motors.largeBC.steer(0, -30, 180, MoveUnit.Degrees)
    motors.largeB.run(-30, 330, MoveUnit.Degrees)
    motors.largeBC.steer(0, 20, 180, MoveUnit.Degrees)
    motors.largeB.run(30, 300, MoveUnit.Degrees)
    motors.largeBC.steer(0, 30, 180, MoveUnit.Degrees)
    motors.mediumA.run(20, 45, MoveUnit.Degrees)
    motors.largeBC.steer(0, -50, 5.6, MoveUnit.Rotations)
    motors.largeB.run(-30, 560, MoveUnit.Degrees)
    motors.mediumA.run(-20, 45, MoveUnit.Degrees)
}
```

## Шаг 12 - Испытайте робота на поле

**Загрузите** программу, нажмите **Enter** на старте **2** и посмотрите, какую метку считывает датчик. Не прикасайтесь к роботу, пока он не пересечёт линию базы. Если вы коснулись робота за пределами базы, пока он перевозил космонавта, верните экипаж в исходное положение и начните заново. Проверьте оба положения экипажа.

## Шаг 13 - Оцените выполнение миссии

**Бронза** — вы подняли другого космонавта. **Серебро** — вы подняли командира, но не вернули её на базу. **Золото** — вы доставили командира на базу.

**Платина** — добавьте собственное улучшение к выполнению миссии на золото. Может ли модуль EV3 показать, по какому маршруту он проехал?

### Источник

Адаптировано из урока LEGO® Education MINDSTORMS® EV3 [Комплектация экипажа](https://education.lego.com/en-us/lessons/ev3-space-challenge/3-assemble-your-crew/).
