# Безопасное движение задним ходом

Спроектируйте функции автомобиля, повышающие безопасность при движении задним ходом.

**Продолжительность:** 45–90 мин. · **Уровень:** средний · **Классы:** 6–8 (11–14 лет)

[![Рычаг коробки передач в положении заднего хода — нажмите, чтобы посмотреть вводное видео](/static/lessons/coding-activities/reversing-safely/gear-reverse-car.jpg)](https://legoeducation.23video.com/v.ihtml/player.html?token=25617f1f4975ab6f4d0113bd495a23d1\&source=embed\&photo%5fid=19282070)

## Установление взаимосвязей _(5 мин.)_

Нажмите на изображение выше (или откройте [вводное видео](https://legoeducation.23video.com/v.ihtml/player.html?token=25617f1f4975ab6f4d0113bd495a23d1&source=embed&photo%5fid=19282070)), чтобы посмотреть ролик.

**Подумайте:**

- В чём опасность движения задним ходом на автомобиле или другом транспортном средстве?
- Какова статистика в вашем регионе по авариям с участием автомобилей, двигающихся задним ходом?
- Как сделать движение автомобиля задним ходом более безопасным?
- Какие внешние сигналы подают автомобили при движении задним ходом, чтобы предупредить пешеходов и других водителей?

## Конструирование _(15–30 мин.)_

### Сборка

Соберите приводную платформу Robot Educator, а затем установите датчик касания для имитации переключения передней и задней передачи или заднего бампера.

[![Приводная платформа робота EV3](/static/lessons/coding-activities/autonomous-parking/ev3-robot-driving-base.jpg)](https://assets.education.lego.com/v3/assets/blt293eea581807678a/blt951b6546a40a3a6e/5ebea74a6b79b57b4bea0b82/ev3-rem-driving-base.pdf?locale=en-us)

[![Приводная платформа с датчиком касания](/static/lessons/make-it-smarter/ev3-parts-touch-sensor.jpg)](https://assets.education.lego.com/v3/assets/blt293eea581807678a/blt90339126a4318f05/5ebea6e74f8f8f50c7a8b1da/ev3-touch-sensor-driving-base.pdf?locale=en-us)

### ~hint

Если при нажатии на изображения инструкция не открывается, щёлкните по нужному изображению правой кнопкой мыши и выберите «Сохранить ссылку как...», чтобы скачать PDF (первое изображение — базовая модель EV3; второе — приводная платформа с датчиком касания).

### ~

### Проверьте

Перед программированием проверьте:

- Правильно ли подключены кабели от моторов к портам `B` и `C`?
- Правильно ли установлены колёса?
- Свободно ли вращаются колёса?
- Правильно ли подключён кабель от датчика касания к порту `1`?

### Программа

Запрограммируйте робота так, чтобы он имитировал безопасное движение задним ходом, включая световую сигнализацию (`Brick Status Light`). Используйте датчик касания как бампер или «тормоз», запускающий движение задним ходом.

**Подумайте:**

- Какой блок запускает моторы `B` и `C` одновременно?
- Как дождаться срабатывания (щелчка) датчика касания?
- Какой блок включает жёлто-оранжевый индикатор на @boardname@?

### ~hint

Попробуйте использовать в своём решении эти блоки:

```block
motors.largeBC.run(50)
sensors.touch1.pauseUntil(ButtonEvent.Bumped)
motors.largeBC.stop()
brick.setStatusLight(StatusLight.OrangeFlash)
```

### ~

### Образец решения — Удар и задний ход

1. Двигайтесь вперёд по прямой с нужной скоростью.
2. Дождитесь срабатывания датчика касания `1` (имитирующего включение задней передачи).
3. Остановите моторы и подождите `1` секунду.
4. Включите «огни заднего хода» (мигающий оранжевый индикатор на модуле EV3).
5. Двигайтесь задним ходом `2` секунды, а затем выключите индикатор состояния.

```blocks
brick.setStatusLight(StatusLight.Off)
motors.largeBC.run(50)
sensors.touch1.pauseUntil(ButtonEvent.Bumped)
motors.largeBC.stop()
pause(1000)
brick.setStatusLight(StatusLight.OrangeFlash)
motors.largeBC.run(-50, 2, MoveUnit.Seconds)
brick.setStatusLight(StatusLight.Off)
```

### Загрузите и испытайте

Нажмите на кнопку «**Загрузить**» и следуйте инструкциям на экране, чтобы загрузить свою программу в модуль EV3. Проверьте, как робот останавливается при срабатывании датчика касания `1`, включает предупреждающий свет и едет назад.

## Рефлексия _(35 мин.)_

Доработайте предыдущую программу так, чтобы она имитировала переднюю и заднюю передачи:

- Используйте датчик касания `1` как бампер для остановки робота.
- Используйте кнопки модуля (например, кнопку `Вниз`) для включения задней передачи.
- Настройте подачу сигналов о действиях робота.

### Образец решения — Удар и ожидание задней передачи

1. Двигайтесь вперёд по прямой с нужной скоростью.
2. Дождитесь срабатывания датчика касания `1`, затем остановите моторы.
3. Дождитесь нажатия кнопки модуля `Вниз` (имитация включения задней передачи).
4. Включите оранжевые «огни заднего хода» на модуле EV3 и двигайтесь назад `2` секунды.

```blocks
brick.setStatusLight(StatusLight.Off)
motors.largeBC.run(50)
sensors.touch1.pauseUntil(ButtonEvent.Bumped)
motors.largeBC.stop()
brick.buttonDown.pauseUntil(ButtonEvent.Pressed)
brick.setStatusLight(StatusLight.OrangeFlash)
motors.largeBC.run(-50, 2, MoveUnit.Seconds)
brick.setStatusLight(StatusLight.Off)
```

### Дифференциация

Используйте экран модуля EV3 как приборную панель, отображающую стрелки направления движения (`forward`, `stop`, `backward`). Попробуйте также добавить дополнительные сигналы:

- **Указатели поворота:** мигающий оранжевый индикатор при нажатии кнопок модуля `Влево` или `Вправо`
- **Звуковой сигнал:** воспроизведение звука клаксона при нажатии кнопки модуля `Ввод`

### Образец решения — Задний ход со световыми и звуковыми сигналами

```blocks
let leftSignal = false
let rightSignal = false
brick.buttonLeft.onEvent(ButtonEvent.Bumped, function () {
    leftSignal = !(leftSignal)
    rightSignal = false
})
brick.buttonRight.onEvent(ButtonEvent.Bumped, function () {
    rightSignal = !(rightSignal)
    leftSignal = false
})
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    music.playSoundEffect(sounds.mechanicalHorn2)
})
forever(function () {
    if (leftSignal || rightSignal) {
        brick.setStatusLight(StatusLight.Orange)
        pause(500)
        brick.setStatusLight(StatusLight.Off)
        pause(500)
    }
})
brick.setStatusLight(StatusLight.Off)
brick.showImage(images.informationForward)
motors.largeBC.run(50)
sensors.touch1.pauseUntil(ButtonEvent.Bumped)
motors.largeBC.stop()
brick.showImage(images.informationStop1)
brick.buttonDown.pauseUntil(ButtonEvent.Pressed)
brick.setStatusLight(StatusLight.OrangeFlash)
brick.showImage(images.informationBackward)
motors.largeBC.run(-50, 2, MoveUnit.Seconds)
brick.setStatusLight(StatusLight.Off)
brick.clearScreen()
```

### Поделиться

**Подумайте:**

- Как сочетание внешних предупреждающих огней и индикаторов на экране делает движение задним ходом безопаснее?
- Сравните своё решение с программами одноклассников — как ещё можно управлять переключением передач и поворотниками?

## Продолжить _(45 мин.)_

- Откройте вкладку **JavaScript** и поэкспериментируйте со скоростью моторов, длительностью пауз и изображениями на экране.
- Попробуйте заменить переключение передачи кнопкой модуля на цикл, проверяющий датчик касания `1`, второй датчик касания в порту `2` или ультразвуковой датчик в порту `4`.
- Оформите проект в виде презентации, видеоролика или кода с комментариями, показывающего работу ваших систем безопасности.

## Источник

Адаптировано на основе урока LEGO® Education MINDSTORMS® EV3 [Безопасное движение задним ходом](https://education.lego.com/en-us/lessons/mindstorms-ev3/reversing-safely/).
