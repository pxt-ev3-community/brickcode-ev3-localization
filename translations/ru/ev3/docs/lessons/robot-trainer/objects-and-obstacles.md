# Объекты и препятствия

### @explicitHints true

## Шаг 1 - Ваша задача @unplugged

Может ли предупреждающий сигнал становиться громче и чаще по мере приближения кубоида?

**Продолжительность:** 45–90 мин. · **Уровень:** Начальный · **Классы:** 6–8 (возраст 11–14 лет)

![Объекты и препятствия](/static/lessons/robot-trainer/objects-and-obstacles/cover.jpg)

## Шаг 2 - Посмотрите видео к уроку @unplugged

[![Смотреть «Объекты и препятствия»](/static/lessons/robot-trainer/objects-and-obstacles/video.jpg)](https://legoeducation.23video.com/v.ihtml/player.html?token=4b1f8248a6c5647255fcc3bf32276e76\&source=embed\&photo%5fid=55847235\&autoPlay=0\&autoMute=0\&hideBigPlay=1\&showDescriptions=0)

[Смотреть видео к уроку](https://legoeducation.23video.com/v.ihtml/player.html?token=4b1f8248a6c5647255fcc3bf32276e76&source=embed&photo%5fid=55847235&autoPlay=0&autoMute=0&hideBigPlay=1&showDescriptions=0)

## Шаг 3 - Соберите робота

Соберите [Приводную платформу](https://assets.education.lego.com/v3/assets/blt293eea581807678a/bltdb0d9e7188f73df5/5ec7bfb29b2ffb61d5c8091a/ev3-rem-driving-base.pdf) с левым мотором на порту **B** и правым мотором на порту **C**. Установите [Ультразвуковой датчик](https://education.lego.com/v3/assets/blt293eea581807678a/bltedef29b6f889ec04/5ec7bfe42de1237ddb71fd6a/ev3-ultrasonic-sensor-driving-base.pdf) на порт **4** и соберите [Кубоид](https://education.lego.com/v3/assets/blt293eea581807678a/blte4254820c190a5cb/5ec7bfe8bda9fc0fb1cde3fd/ev3-cuboid.pdf).

#### ~ tutorialhint

![Приводная платформа для урока «Объекты и препятствия»](/static/lessons/robot-trainer/objects-and-obstacles/build.png)

## Шаг 4 - Считайте расстояние

Создайте логическую переменную `||variables:monitoring||`. Нажмите «Вправо» один раз, чтобы выводить `||sensors:ультразвук — расстояние||` в см с помощью `||brick:показать значение||` и подавать звуковой сигнал блоком `||music:проиграть тон||` при расстоянии меньше 15 см.

#### ~ tutorialhint

```blocks
let monitoring = false
brick.buttonRight.onEvent(ButtonEvent.Pressed, function () {
    monitoring = true
    while (monitoring) {
        brick.printValue("cm", sensors.ultrasonic4.distance(), 1)
        if (sensors.ultrasonic4.distance() < 15) {
            music.playTone(262, 200)
        }
        pause(20)
    }
})
```

## Шаг 5 - Подъезд и отъезд

Добавьте кнопку «Влево», чтобы завершить мониторинг, остановиться ближе 6 см, подождать одну секунду и отъехать назад, пока показание `||sensors:ультразвук — расстояние||` не изменится более чем на 6 см. Проверьте работу с кубоидом на двух разных расстояниях.

#### ~ tutorialhint

```blocks
let monitoring = false
brick.buttonLeft.onEvent(ButtonEvent.Pressed, function () {
    monitoring = false
    motors.largeBC.run(50)
    while (sensors.ultrasonic4.distance() >= 6) {
        pause(10)
    }
    motors.largeBC.stop()
    pause(1000)
    let near = sensors.ultrasonic4.distance()
    motors.largeBC.run(-50)
    while (Math.abs(sensors.ultrasonic4.distance() - near) <= 6) {
        pause(10)
    }
    motors.largeBC.stop()
})
```

## Шаг 6 - Начните медленное сближение

Замените оба события и переменную на программу в блоке `||basic:при начале||`. Запустите моторы на 20% и используйте цикл `||loops:пока||`, пока расстояние не меньше 5 см. Остановите моторы после цикла.

#### ~ tutorialhint

```blocks
motors.largeBC.run(20)
while (sensors.ultrasonic4.distance() >= 5) {
    pause(10)
}
motors.largeBC.stop()
```

## Шаг 7 - Измените предупреждение

Замените паузу внутри цикла. Вычтите расстояние из 100 для блока `||music:установить громкость||`. Разделите расстояние в см на 200 для секунд или умножьте на 5 для миллисекунд.

#### ~ tutorialhint

```blocks
while (sensors.ultrasonic4.distance() >= 5) {
    music.setVolume(Math.max(0, 100 - sensors.ultrasonic4.distance()))
    music.playTone(262, 100)
    pause(sensors.ultrasonic4.distance() * 5)
}
```

## Шаг 8 - Проверьте полную программу

Сравните свои блоки с полной программой задания.

#### ~ tutorialhint

```blocks
motors.largeBC.run(20)
while (sensors.ultrasonic4.distance() >= 5) {
    music.setVolume(Math.max(0, 100 - sensors.ultrasonic4.distance()))
    music.playTone(262, 100)
    pause(sensors.ultrasonic4.distance() * 5)
}
motors.largeBC.stop()
```

## Шаг 9 - Загрузите и проверьте

**Загрузите** программу на модуль EV3. Поставьте кубоид примерно на расстоянии 40 см. Проследите, что паузы сокращаются, а громкость растёт. Убедитесь, что моторы останавливаются при расстоянии меньше 5 см. Направляйте датчик на плоскую сторону кубоида.

### Источник

Адаптировано из урока LEGO® Education MINDSTORMS® EV3 [Объекты и препятствия](https://education.lego.com/en-us/lessons/ev3-robot-trainer/2-objects-and-obstacles/).
