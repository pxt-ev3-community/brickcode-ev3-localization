# Инициирование запуска

## Шаг 1 - Обсуждение миссии @unplugged

Это заключительная миссия. Завершите остальные попытки перед запуском ракеты. Двигайтесь вдоль края Земли к пусковой установке, нажмите её кнопку и отправьте ракету на Марс, чтобы активировать станцию на Марсе.

**Продолжительность:** 90–120 мин. · **Уровень:** Средний · **Классы:** 6–8 (возраст 11–14 лет)

![Ракета на стартовой площадке](/static/lessons/space-challenge/initiate-launch/cover.jpg)

## Шаг 2 - Посмотрите видео урока @unplugged

[![Посмотрите видео урока](/static/lessons/space-challenge/initiate-launch/mission.jpg)](https://legoeducation.23video.com/v.ihtml/player.html?token=64e6d8bd83398f4b0bf3e68058186966\&source=embed\&photo%5fid=12545992\&autoPlay=0\&autoMute=0\&hideBigPlay=1\&showDescriptions=0)

[Посмотрите видео урока](https://legoeducation.23video.com/v.ihtml/player.html?token=64e6d8bd83398f4b0bf3e68058186966&source=embed&photo%5fid=12545992&autoPlay=0&autoMute=0&hideBigPlay=1&showDescriptions=0)

## Шаг 3 - Соберите робота

Соберите [космическую приводную платформу](https://education.lego.com/v3/assets/blt293eea581807678a/blt9bb3c75df83a0b6b/5ec6ccaa2238e044d39d060f/45570_digit_mod09.pdf), [пусковой модуль](https://education.lego.com/v3/assets/blt293eea581807678a/blt1288fcff639b18ca/5ec6cc9fd5c7d2262a38b3e9/45570_digit_mod17.pdf) и [ориентированный вниз датчик цвета](https://education.lego.com/v3/assets/blt293eea581807678a/blt5f0ef820b148befd/5ec6cc9ba8bb8c02ad275636/45570_digit_mod10.pdf). [Инструкции по сборке](https://education.lego.com/v3/assets/blt293eea581807678a/blt21b4bf3c6ea2463b/5ec6cc94bdc37e61dc2949c4/45570_digit_mod23.pdf). Используйте моторы **B+C** для колёс, мотор **A** для рычага, порт **3** для датчика цвета.

![Космическая приводная платформа с пусковым рычагом и зубчатой передачей над модулем EV3](/static/lessons/space-challenge/initiate-launch/robot.jpg)

## Шаг 4 - Спланируйте маршрут

Верните модели [Ракета и пусковая установка](https://education.lego.com/v3/assets/blt293eea581807678a/blt6c0362f9a4be49f9/5ec6ca580384060fb0a5d3c1/45570_digit_mod07.pdf) и [Станция на Марсе](https://education.lego.com/v3/assets/blt293eea581807678a/bltbf99e38a7221d216/5ec6caade806087c31d71a7b/45570_digit_mod08.pdf) в исходное положение. Поднимите рычаг, чтобы он не касался кнопки. Наметьте маршрут от **старта 2** к Земле. Для проверок точности подъезда пока не устанавливайте ракету на пусковую установку.

## Шаг 5 - Найдите край Земли

Перетащите блок `||brick:показать значение||` в `||basic:при начале||`. Считайте интенсивность отражённого света с датчика на порту **3**. **Загрузите** программу и перезапустите её сначала над тёмной частью поля, затем над изображением Земли. Выберите порог выше показания на тёмной поверхности и ниже показания на изображении Земли. Сначала попробуйте значение **20**.

```blocks
brick.printValue("Earth", sensors.color3.light(LightIntensityMode.Reflected), 1)
```

## Шаг 6 - Поверните при выезде из базы

Замените проверочный блок на `||brick:пауза пока кнопка «Ввод» не будет нажата||`. Включите удержание при торможении моторов **B+C**. Используйте `||motors:рулевое управление||` с коэффициентом поворота вправо **40** на **140 градусов**. Добавьте `||motors:запустить||`, чтобы повернуть мотор **B** ещё на **150 градусов**.

```blocks
brick.buttonEnter.pauseUntil(ButtonEvent.Pressed)
motors.largeBC.setBrake(true)
motors.largeBC.steer(40, 30, 140, MoveUnit.Degrees)
motors.largeB.run(30, 150, MoveUnit.Degrees)
```

## Шаг 7 - Пропустите белую стартовую линию

Добавьте `||control:таймер 1 сброс||` и двигайтесь прямо со скоростью **30%**. Подождите **1000 мс** перед проверкой показания датчика цвета, чтобы он проехал разметку базы. Убедитесь, что в этот момент датчик всё ещё находится над тёмной частью поля.

```blocks
control.timer1.reset()
motors.largeBC.steer(0, 30)
pause(1000)
```

## Шаг 8 - Остановитесь у Земли

Добавьте блок `||loops:приостановить до||`. С помощью `||logic:или||` дождитесь показания отражённого света выше порога или истечения **8 секунд** по таймеру. Остановите моторы **B+C**. Используйте `||logic:если||`, чтобы завершить программу при истечении времени и не нажимать кнопку пусковой установки, если робот не доехал.

```blocks
pauseUntil(() => sensors.color3.light(LightIntensityMode.Reflected) > 20 || control.timer1.seconds() >= 8)
motors.largeBC.stop()
if (control.timer1.seconds() >= 8) {
    brick.exitProgram()
}
```

## Шаг 9 - Выровняйте рычаг

Проедьте **110 градусов** со скоростью **20%**. **Загрузите** программу и проведите испытание со старта **2** без ракеты. Расположите рычаг по центру кнопки. Настройте поворот для нужного направления, а последнее движение — для точного подъезда.

```blocks
motors.largeBC.steer(0, 20, 110, MoveUnit.Degrees)
```

## Шаг 10 - Нажмите кнопку

Используйте `||motors:запустить||` для среднего мотора **A** со скоростью **-100%** на **600 градусов**. Проведите испытание без ракеты. Опускается ли поднятый рычаг прямо на кнопку? Верните рычаг в исходное положение.

```blocks
motors.mediumA.run(-100, 600, MoveUnit.Degrees)
```

## Шаг 11 - Проверьте полную программу

Сравните свои блоки с полной программой ниже.

```blocks
brick.buttonEnter.pauseUntil(ButtonEvent.Pressed)
motors.largeBC.setBrake(true)
motors.largeBC.steer(40, 30, 140, MoveUnit.Degrees)
motors.largeB.run(30, 150, MoveUnit.Degrees)
control.timer1.reset()
motors.largeBC.steer(0, 30)
pause(1000)
pauseUntil(() => sensors.color3.light(LightIntensityMode.Reflected) > 20 || control.timer1.seconds() >= 8)
motors.largeBC.stop()
if (control.timer1.seconds() >= 8) {
    brick.exitProgram()
}
motors.largeBC.steer(0, 20, 110, MoveUnit.Degrees)
motors.mediumA.run(-100, 600, MoveUnit.Degrees)
```

## Шаг 12 - Испытайте робота на поле

**Загрузите** окончательную программу. Верните обе модели в исходное положение, установите ракету и освободите её путь. Нажмите **Enter** на старте **2** и дайте роботу выполнить задание самостоятельно. Покинула ли ракета Землю, достигла ли Марса и активировала ли станцию на Марсе? Запишите каждый результат. На этом испытание завершается.

## Шаг 13 - Оцените выполнение миссии

**Бронза** — ракета взлетела. **Серебро** — ракета достигла Марса. **Золото** — ракета также активировала станцию на Марсе.

**Платина** — добавьте собственное улучшение к выполнению миссии на золото. Покажите судье своё улучшение, подсчитайте награды и объясните, какое испытание больше всего повлияло на вашу конструкцию.

### Источник

Адаптировано из урока LEGO® Education MINDSTORMS® EV3 [Инициирование запуска](https://education.lego.com/en-us/lessons/ev3-space-challenge/8-initiate-launch/).
