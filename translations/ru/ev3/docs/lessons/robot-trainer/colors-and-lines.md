# Цвета и линии

### @explicitHints true

## Шаг 1 - Ваша задача @unplugged

Линия из ленты соединяет две рабочие станции. Сможет ли робот удержаться на её краю без карты?

**Продолжительность:** 45–90 мин. · **Уровень:** Средний · **Классы:** 6–8 (возраст 11–14 лет)

![Цвета и линии](/static/lessons/robot-trainer/colors-and-lines/cover.jpg)

## Шаг 2 - Посмотрите видео к уроку @unplugged

[![Смотреть «Цвета и линии»](/static/lessons/robot-trainer/colors-and-lines/video.jpg)](https://legoeducation.23video.com/v.ihtml/player.html?token=e1e9580bb6b513559d9b5c0097262f1d\&source=embed\&photo%5fid=55847239\&autoPlay=0\&autoMute=0\&hideBigPlay=1\&showDescriptions=0)

[Смотреть видео к уроку](https://legoeducation.23video.com/v.ihtml/player.html?token=e1e9580bb6b513559d9b5c0097262f1d&source=embed&photo%5fid=55847239&autoPlay=0&autoMute=0&hideBigPlay=1&showDescriptions=0)

## Шаг 3 - Соберите робота

Соберите [Приводную платформу](https://assets.education.lego.com/v3/assets/blt293eea581807678a/bltdb0d9e7188f73df5/5ec7bfb29b2ffb61d5c8091a/ev3-rem-driving-base.pdf) с левым мотором на порту **B** и правым мотором на порту **C**. Установите [Датчик цвета (вниз)](https://assets.education.lego.com/v3/assets/blt293eea581807678a/bltf0abfd3aebba904b/5ec7c0f300455b25665ae803/ev3-rem-color-sensor-down-driving-base.pdf) на порт **3**. Наклейте чёрную ленту на светлую поверхность.

#### ~ tutorialhint

![Приводная платформа для урока «Цвета и линии»](/static/lessons/robot-trainer/colors-and-lines/build.png)

## Шаг 4 - Запишите две опорные точки

Создайте переменные `||variables:dark||` и `||variables:bright||`. Используйте `||brick:при кнопке||`, чтобы записать `||sensors:датчик цвета — отражённый свет||`: нажмите «Вниз» над чёрным и «Вверх» над белым. Кнопка «Ввод» восстанавливает диапазон по умолчанию. Каждая кнопка издаёт свой звуковой сигнал подтверждения.

#### ~ tutorialhint

```blocks
let dark = 0
let bright = 100
brick.buttonUp.onEvent(ButtonEvent.Pressed, function () {
    bright = sensors.color3.light(LightIntensityMode.Reflected)
    music.playTone(523, 200)
})
brick.buttonDown.onEvent(ButtonEvent.Pressed, function () {
    dark = sensors.color3.light(LightIntensityMode.Reflected)
    music.playTone(262, 200)
})
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    dark = 0
    bright = 100
    music.playTone(370, 200)
})
```

## Шаг 5 - Масштабируйте показания

Создайте функцию `||functions:reflection||` с возвращаемым значением. Вычтите dark и разделите на измеренный диапазон, чтобы перевести показание в проценты. Выполните калибровку заново, если значение bright не больше dark.

Для ориентира подсказка включает предыдущие блоки калибровки. Оставьте их и добавьте только функцию reflection.

#### ~ tutorialhint

```blocks
let dark = 0
let bright = 100
brick.buttonUp.onEvent(ButtonEvent.Pressed, function () {
    bright = sensors.color3.light(LightIntensityMode.Reflected)
    music.playTone(523, 200)
})
brick.buttonDown.onEvent(ButtonEvent.Pressed, function () {
    dark = sensors.color3.light(LightIntensityMode.Reflected)
    music.playTone(262, 200)
})
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    dark = 0
    bright = 100
    music.playTone(370, 200)
})
function reflection() {
    let reading = (sensors.color3.light(LightIntensityMode.Reflected) - dark) * 100 / Math.max(1, bright - dark)
    return Math.max(0, Math.min(100, reading))
}
```

## Шаг 6 - Найдите линию

Добавьте логическую переменную `||variables:following||`. Кнопка «Влево» отключает слежение и выводит датчик на ленту с помощью `||motors:запустить||` на моторе C. Используйте `||sensors:пауза пока датчик цвета не обнаружит||`, чтобы дождаться чёрного цвета, затем остановите мотор C.

#### ~ tutorialhint

```blocks
let following = false
brick.buttonLeft.onEvent(ButtonEvent.Pressed, function () {
    following = false
    motors.largeC.run(50)
    sensors.color3.pauseUntilColorDetected(ColorSensorColor.Black)
    motors.largeC.stop()
})
```

## Шаг 7 - Сравните два способа коррекции

Добавьте кнопку «Вправо» для переключения между двумя скоростями колёс с помощью `||logic:если иначе||` и `||motors:независимое управление||`. Загрузите и проверьте программу до и после калибровки. Нажмите «Влево», чтобы вернуться к поиску чёрной линии.

Оставьте прежние переменные, блоки калибровки и функции, показанные в подсказке. Добавьте только событие кнопки «Вправо».

#### ~ tutorialhint

```blocks
let following = false
let dark = 0
let bright = 100
brick.buttonUp.onEvent(ButtonEvent.Pressed, function () {
    bright = sensors.color3.light(LightIntensityMode.Reflected)
    music.playTone(523, 200)
})
brick.buttonDown.onEvent(ButtonEvent.Pressed, function () {
    dark = sensors.color3.light(LightIntensityMode.Reflected)
    music.playTone(262, 200)
})
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    dark = 0
    bright = 100
    music.playTone(370, 200)
})
function reflection() {
    let reading = (sensors.color3.light(LightIntensityMode.Reflected) - dark) * 100 / Math.max(1, bright - dark)
    return Math.max(0, Math.min(100, reading))
}
brick.buttonLeft.onEvent(ButtonEvent.Pressed, function () {
    following = false
    motors.largeC.run(50)
    sensors.color3.pauseUntilColorDetected(ColorSensorColor.Black)
    motors.largeC.stop()
})
brick.buttonRight.onEvent(ButtonEvent.Pressed, function () {
    following = true
    while (following) {
        if (reflection() < 50) {
            motors.largeBC.tank(50, 0)
        } else {
            motors.largeBC.tank(0, 50)
        }
        pause(10)
    }
})
```

## Шаг 8 - Сгладьте повороты

Замените блок «если иначе» внутри цикла одним блоком `||motors:рулевое управление||` на скорости 25%. Вычтите значение reflection из 50 и удвойте результат для шкалы рулевого управления BrickCode. Значение 50 направляет робота прямо.

## Шаг 9 - Проверьте полную программу

Сравните свои блоки с полной программой задания.

#### ~ tutorialhint

```blocks
let following = false
let dark = 0
let bright = 100
brick.buttonUp.onEvent(ButtonEvent.Pressed, function () {
    bright = sensors.color3.light(LightIntensityMode.Reflected)
    music.playTone(523, 200)
})
brick.buttonDown.onEvent(ButtonEvent.Pressed, function () {
    dark = sensors.color3.light(LightIntensityMode.Reflected)
    music.playTone(262, 200)
})
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    dark = 0
    bright = 100
    music.playTone(370, 200)
})
function reflection() {
    let reading = (sensors.color3.light(LightIntensityMode.Reflected) - dark) * 100 / Math.max(1, bright - dark)
    return Math.max(0, Math.min(100, reading))
}
brick.buttonLeft.onEvent(ButtonEvent.Pressed, function () {
    following = false
    motors.largeC.run(50)
    sensors.color3.pauseUntilColorDetected(ColorSensorColor.Black)
    motors.largeC.stop()
})
brick.buttonRight.onEvent(ButtonEvent.Pressed, function () {
    following = true
    while (following) {
        motors.largeBC.steer(2 * (50 - reflection()), 25)
        pause(10)
    }
})
```

## Шаг 10 - Загрузите и проверьте

**Загрузите** программу на модуль EV3. Выполните калибровку на двух поверхностях. Расположите датчик на краю линии так, чтобы чёрная полоса была слева от него, и один раз нажмите «Вправо». Сравните время прохождения и число отклонений с первым запуском.

### Источник

Адаптировано из урока LEGO® Education MINDSTORMS® EV3 [Цвета и линии](https://education.lego.com/en-us/lessons/ev3-robot-trainer/4-colors-and-lines/).
