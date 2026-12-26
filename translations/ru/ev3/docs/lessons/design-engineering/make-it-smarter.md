# Сделайте робота умнее и быстрее

## Шаг 1 — Введение в задание @unplugged

Спроектируйте роботизированное существо, которое обнаруживает угрозу поблизости и реагирует движением. Решите, как оно должно перемещаться, насколько близко должен находиться объект и как вы узнаете, что оно спаслось.

**Продолжительность:** 90–120 мин. · **Уровень:** средний · **Классы:** 6–8 (возраст 11–14 лет)

![Иллюстрация к уроку LEGO Education](/static/lessons/design-engineering/make-it-smarter.png)

## Шаг 2 — Посмотрите видео урока @unplugged

Видео ниже размещено на официальной странице этого задания LEGO Education.

[![Посмотрите официальное видео урока «Насекомое»](/static/lessons/design-engineering/make-it-smarter-video.jpg)](https://legoeducation.23video.com/v.ihtml/player.html?autoMute=0\&autoPlay=0\&hideBigPlay=1\&photo_id=19857960\&showDescriptions=0\&source=embed\&token=74bab756dab29eb872f0a49f84a5bddc)

[Посмотрите официальное видео урока «Насекомое»](https://legoeducation.23video.com/v.ihtml/player.html?autoMute=0&autoPlay=0&hideBigPlay=1&photo_id=19857960&showDescriptions=0&source=embed&token=74bab756dab29eb872f0a49f84a5bddc)

## Шаг 3 — Соберите систему

Соберите модель «Насекомое» из рамы EV3, узла «Нога 2» и четырёх узлов «Нога 3». Установите ноги на противоположных углах зеркально. Подключите моторы ног к портам A и D, направьте ультразвуковой датчик 4 вперёд и подключите датчик касания 1 для отдельного архивного варианта EV3 Lab.

![EV3 и детали LEGO из исходного урока](/static/lessons/make-it-smarter/bricks.png)

**Подключения:** используйте большие моторы **A и D**, ультразвуковой датчик в **порту 4** и датчик касания в **порту 1**. В сохранённом ниже примере BrickCode используется только событие ультразвукового датчика; архивный вариант EV3 Lab также использует датчик касания 1.

[Откройте инструкции по сборке](https://assets.education.lego.com/v3/assets/blt293eea581807678a/blt3b9cfb09dd7d5b68/5ec7eff98f512b0f851f6c82/insect-bi.pdf?locale=en-us)

## Шаг 4 — Запрограммируйте поведение системы

Сохранённый пример BrickCode ждёт события обнаружения объекта ультразвуковым датчиком 4, запускает моторы A и D в противоположных направлениях на 1.5 секунды, меняет направления на 1.5 секунды, останавливается и издаёт стрекотание. Архивный вариант EV3 Lab существует отдельно: модель перемещается, пока расстояние не станет меньше 15 см, затем приближается до нажатия датчика касания 1 и воспроизводит стрекотание насекомого.

## Шаг 5 — Измерьте расстояние

Используйте `||brick:показать значение||` вместе с `||sensors:ультразвук расстояние||` для ультразвукового датчика 4 и сравните его показания с линейкой около порога 15 см, который применяется в архивном решении EV3 Lab (шаг 7). Сохранённый пример BrickCode (шаг 8) реагирует на изменение расстояния, а не на фиксированное расстояние.

```blocks
forever(function () {
    brick.printValue("cm", sensors.ultrasonic4.distance(), 1)
    pause(100)
})
```

## Шаг 6 — Испытайте движение в разные стороны

Установите модель на приподнятую подставку и используйте `||motors:независимое управление||`, чтобы проверить первое движение моторов A/D и убедиться в правильности обоих знаков скорости.

```blocks
let drive = motors.largeAD
drive.setBrake(true)
drive.tank(50, -50, 3000, MoveUnit.MilliSeconds)
pause(250)
```

## Шаг 7 — Архивное решение LEGO EV3 Lab

Это архивный вариант EV3 Lab, использующий порты, указанные выше. Это отдельный вариант, отличающийся от сохранённого примера BrickCode.

```blocks
let drive = motors.largeAD
let threat = false

function waitWhileClear(milliseconds: number) {
    control.timer1.reset()
    while (!threat && control.timer1.millis() < milliseconds) {
        threat = sensors.ultrasonic4.distance() < 15
        pause(20)
    }
}

drive.setBrake(true)
brick.setStatusLight(StatusLight.Green)
threat = sensors.ultrasonic4.distance() < 15
while (!threat) {
    drive.tank(50, -50)
    waitWhileClear(3000)
    drive.stop()
    waitWhileClear(250)
    if (!threat) {
        drive.tank(-50, 50)
        waitWhileClear(3000)
        drive.stop()
        waitWhileClear(250)
    }
}
brick.setStatusLight(StatusLight.OrangePulse)
drive.tank(100, 100)
pauseUntil(() => sensors.touch1.isPressed())
drive.stop()
music.setVolume(100)
music.playSoundEffectUntilDone(sounds.animalsInsectChirp)
```

## Шаг 8 — Проверьте полную программу

Перед загрузкой сравните соединения блоков и их параметры с этой полной программой.

```blocks
forever(function () {
    brick.setStatusLight(StatusLight.Green)
    sensors.ultrasonic4.pauseUntil(UltrasonicSensorEvent.ObjectDetected)
    motors.largeAD.tank(50, -50)
    pause(1500)
    motors.largeAD.tank(-50, 50)
    pause(1500)
    motors.stopAll()
    music.playSoundEffectUntilDone(sounds.animalsInsectChirp)
})
```

## Шаг 9 — Загрузите и испытайте программу

Поместите модель «Насекомое» на свободную площадку для испытаний. Запустите программу, затем поднесите безопасный предмет к датчику в порту 4. Запишите, обнаружила ли модель объект, выполнила ли обе фазы поворота, издала ли стрекотание и остановилась ли. Следите, чтобы руки и свободные провода не попадали на испытательную площадку. Если датчик не реагирует, проверьте подключение к порту 4 и убедитесь, что он направлен вперёд.

## Шаг 10 — Подведите итоги и усовершенствуйте конструкцию

Опишите одну удачную часть конструкции и одно внесённое вами изменение. Хорошо ли заметна реакция модели «Насекомое» при обнаружении объекта? Попробуйте изменить расположение ног или продолжительность поворота. В архивном решении EV3 Lab на шаге 7 попробуйте изменить порог расстояния 15 см; в сохранённом примере BrickCode на шаге 8 проверьте, как изменение измеряемого расстояния вызывает событие. Объясните изменение в коротком видео, фотографиях разобранной конструкции с пояснениями или на изображении программы с комментариями.

### Источник

Адаптировано по материалам урока LEGO® Education MINDSTORMS® EV3 [«Сделайте робота умнее и быстрее»](https://education.lego.com/en-us/lessons/ev3-dep/make-it-smarter-and-faster/).

Архив официальных примеров EV3 Lab: [Скачайте программу-пример LEGO](https://assets.education.lego.com/v3/assets/blt293eea581807678a/blt4149837a699b0c80/5ec7efd1bdc37e61dc296f36/and-faster.ev3?locale=en-us).
