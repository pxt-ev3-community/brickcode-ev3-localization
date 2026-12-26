# Обеспечение энергоснабжения

## Шаг 1 - Обсуждение миссии @unplugged

Станции на Марсе необходима электроэнергия. Как марсоход может развернуть солнечную батарею, не опрокинув её? Найдите зелёную полосу, совместите рабочий механизм с рукояткой и поворачивайте её, пока панель не зафиксируется в вертикальном положении.

**Продолжительность:** 90–120 мин. · **Уровень:** Средний · **Классы:** 6–8 (возраст 11–14 лет)

![Солнечная батарея на свету](/static/lessons/space-challenge/secure-the-power-supply/cover.jpg)

## Шаг 2 - Посмотрите видео урока @unplugged

[![Посмотрите видео урока](/static/lessons/space-challenge/secure-the-power-supply/mission.jpg)](https://legoeducation.23video.com/v.ihtml/player.html?token=145d05aa30d0a11cfc41fb76f5b84df0\&source=embed\&photo%5fid=12545995\&autoPlay=0\&autoMute=0\&hideBigPlay=1\&showDescriptions=0)

[Посмотрите видео урока](https://legoeducation.23video.com/v.ihtml/player.html?token=145d05aa30d0a11cfc41fb76f5b84df0&source=embed&photo%5fid=12545995&autoPlay=0&autoMute=0&hideBigPlay=1&showDescriptions=0)

## Шаг 3 - Соберите робота

Соберите [космическую приводную платформу](https://education.lego.com/v3/assets/blt293eea581807678a/blt9bb3c75df83a0b6b/5ec6ccaa2238e044d39d060f/45570_digit_mod09.pdf), [солнечный модуль](https://education.lego.com/v3/assets/blt293eea581807678a/bltd409cae640ddd100/5ec6cc201881872623d28dd2/45570_digit_mod16.pdf) и [ориентированный вниз датчик цвета](https://education.lego.com/v3/assets/blt293eea581807678a/blt5f0ef820b148befd/5ec6cc9ba8bb8c02ad275636/45570_digit_mod10.pdf). [Инструкции по сборке](https://education.lego.com/v3/assets/blt293eea581807678a/blte6378ffa48746c62/5ec6cc170482bd7de6945e03/45570_digit_mod22.pdf). Используйте моторы **B+C** для колёс, мотор **A** для вилки, порт **3** для датчика цвета.

![Космическая приводная платформа с датчиком цвета и двумя зубцами вилки для рукоятки панели](/static/lessons/space-challenge/secure-the-power-supply/robot.jpg)

## Шаг 4 - Спланируйте маршрут

Сложите модель [Солнечная батарея](https://education.lego.com/v3/assets/blt293eea581807678a/blt4d7c78be1bc73d8e/5ec6ca287c05d40f7a65fdb7/45570_digit_mod06.pdf) в исходное положение. На **старте 1** найдите зелёную линию и полосу с плавным переходом от чёрного к белому. Какая из них поможет определить момент остановки, а какая — необходимый угол поворота?

## Шаг 5 - Измерьте отражённый свет на поле

В `||basic:при начале||` используйте `||brick:показать значение||` для интенсивности отражённого света с датчика на порту **3**. **Загрузите** программу и перезапустите её, чтобы определить среднее между чёрным и белым (**50**) и показание при правильном направлении на градиентной полосе (**65**).

```blocks
brick.printValue("Light", sensors.color3.light(LightIntensityMode.Reflected), 1)
```

## Шаг 6 - Пересеките стартовую полосу

Замените проверочный блок на `||brick:пауза пока кнопка «Ввод» не будет нажата||` и включите удержание при торможении ходовых моторов. Используйте `||motors:рулевое управление||` с коэффициентом поворота **0** на **100 градусов**, чтобы добраться до белой полосы. Скорректируйте расстояние так, чтобы датчик всё ещё находился над белой полосой.

```blocks
brick.buttonEnter.pauseUntil(ButtonEvent.Pressed)
motors.largeBC.setBrake(true)
motors.largeBC.steer(0, 30, 100, MoveUnit.Degrees)
```

## Шаг 7 - Найдите тёмный край

Добавьте `||control:таймер 1 сброс||` и двигайтесь со скоростью **20%**. Добавьте `||loops:приостановить до||` с `||logic:или||`, чтобы дождаться интенсивности отражённого света ниже среднего значения или истечения **4 секунд**. Остановите моторы **B+C** и завершите программу, если время истекло.

```blocks
control.timer1.reset()
motors.largeBC.steer(0, 20)
pauseUntil(() => sensors.color3.light(LightIntensityMode.Reflected) < 50 || control.timer1.seconds() >= 4)
motors.largeBC.stop()
if (control.timer1.seconds() >= 4) {
    brick.exitProgram()
}
```

## Шаг 8 - Найдите зелёную полосу

Выполните поворот мотором **B** на **200 градусов**. Сбросьте таймер, начните движение и настройте датчик на порту **3** на распознавание **зелёного цвета** в режиме определения цвета. Остановитесь на зелёной полосе или через **10 секунд**. Если полоса найдена, продвиньтесь на **30 градусов**, чтобы считать значение на градиенте.

```blocks
motors.largeB.run(30, 200, MoveUnit.Degrees)
control.timer1.reset()
motors.largeBC.steer(0, 20)
pauseUntil(() => sensors.color3.isColorDetected(ColorSensorColor.Green) || control.timer1.seconds() >= 10)
motors.largeBC.stop()
if (control.timer1.seconds() >= 10) {
    brick.exitProgram()
}
motors.largeBC.steer(0, 20, 30, MoveUnit.Degrees)
```

## Шаг 9 - Скорректируйте направление

Задайте переменной `||variables:correction||` значение: (интенсивность отражённого света минус **65**) умножить на **1.8**. Используйте `||logic:если||`, чтобы повернуть мотор **C** не менее чем на один градус или пропустить поворот. При нулевом угле мотор вращается непрерывно.

```blocks
let correction = (sensors.color3.light(LightIntensityMode.Reflected) - 65) * 1.8
if (correction >= 1) {
    motors.largeC.run(20, correction, MoveUnit.Degrees)
} else if (correction <= -1) {
    motors.largeC.run(-20, 0 - correction, MoveUnit.Degrees)
}
```

## Шаг 10 - Захватите рукоятку

Запустите `||motors:запустить||` для мотора **A** без указания длительности, чтобы зубцы вилки вращались во время подъезда. Выключите удержание при торможении ходовых моторов. Проедьте вперёд на **432 градуса**, подождите **3 секунды** и остановите мотор **A**. Скорректируйте подъезд так, чтобы зубцы зацепили рукоятку, не сдвигая стойку.

```blocks
motors.mediumA.run(100)
motors.largeBC.setBrake(false)
motors.largeBC.steer(0, 20, 432, MoveUnit.Degrees)
pause(3000)
motors.mediumA.stop()
```

## Шаг 11 - Отъедьте назад

Добавьте `||motors:рулевое управление||` со скоростью **-30%** на **4 оборота**. Начните с небольшого коэффициента поворота **10**. Посмотрите сбоку и убедитесь, что при движении назад зубцы свободно выходят из зацепления.

```blocks
motors.largeBC.steer(10, -30, 4, MoveUnit.Rotations)
```

## Шаг 12 - Проверьте полную программу

Сравните свои блоки с полной программой ниже.

```blocks
brick.buttonEnter.pauseUntil(ButtonEvent.Pressed)
motors.largeBC.setBrake(true)
motors.largeBC.steer(0, 30, 100, MoveUnit.Degrees)
control.timer1.reset()
motors.largeBC.steer(0, 20)
pauseUntil(() => sensors.color3.light(LightIntensityMode.Reflected) < 50 || control.timer1.seconds() >= 4)
motors.largeBC.stop()
if (control.timer1.seconds() >= 4) {
    brick.exitProgram()
}
motors.largeB.run(30, 200, MoveUnit.Degrees)
control.timer1.reset()
motors.largeBC.steer(0, 20)
pauseUntil(() => sensors.color3.isColorDetected(ColorSensorColor.Green) || control.timer1.seconds() >= 10)
motors.largeBC.stop()
if (control.timer1.seconds() >= 10) {
    brick.exitProgram()
}
motors.largeBC.steer(0, 20, 30, MoveUnit.Degrees)
let correction = (sensors.color3.light(LightIntensityMode.Reflected) - 65) * 1.8
if (correction >= 1) {
    motors.largeC.run(20, correction, MoveUnit.Degrees)
} else if (correction <= -1) {
    motors.largeC.run(-20, 0 - correction, MoveUnit.Degrees)
}
motors.mediumA.run(100)
motors.largeBC.setBrake(false)
motors.largeBC.steer(0, 20, 432, MoveUnit.Degrees)
pause(3000)
motors.mediumA.stop()
motors.largeBC.steer(10, -30, 4, MoveUnit.Rotations)
```

## Шаг 13 - Испытайте робота на поле

**Загрузите** программу и нажмите **Enter** на старте **1**. Не касайтесь робота за пределами базы. Если зубцы не попадают в рукоятку, сравните показание датчика света со значением при правильном направлении и скорректируйте множитель. Если панель складывается обратно, проверьте, как долго вращается рукоятка. Верните модели в исходное положение и повторите испытание.

## Шаг 14 - Оцените выполнение миссии

**Бронза** — панель осталась сложенной. **Серебро** — панель раскрылась, но сложилась обратно. **Золото** — панель осталась раскрытой и вертикальной после отъезда робота.

**Платина** — добавьте собственное улучшение к выполнению миссии на золото. Справится ли робот с небольшим изменением начального угла?

### Источник

Адаптировано из урока LEGO® Education MINDSTORMS® EV3 [Обеспечение энергоснабжения](https://education.lego.com/en-us/lessons/ev3-space-challenge/7-secure-the-power-supply/).
