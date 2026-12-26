# Свободное падение

## Шаг 1 — Введение в задание @unplugged

Как измерить время падения предмета с помощью датчика касания и по результату оценить ускорение свободного падения? Запускайте башню для сбрасывания предметов только при ненажатом датчике приземления. Записывайте результаты корректных сбрасываний и сравнивайте расчётное ускорение со значением около 9,8 м/с².

**Продолжительность:** 90–120 мин. · **Уровень:** средний · **Классы:** 6–8 (возраст 11–14 лет)

![Парашютист в свободном падении](/static/lessons/engineering-lab/free-falling/preview.jpg)

## Шаг 2 — Изучите пример урока @unplugged

Откройте урок [«Свободное падение»](https://education.lego.com/en-us/lessons/ev3-engineering-lab/5-free-falling/) и проследите по официальному изображению программы, как открывается рычаг и измеряется время с помощью датчика касания. Видеоматериалы для этого урока не предусмотрены.

## Шаг 3 — Соберите модель

Соберите башню для сбрасывания предметов по [официальной инструкции](https://assets.education.lego.com/v3/assets/blt293eea581807678a/blt2dabb79cdf91ccbb/5ec7bb092bcd084408602e6a/49.pdf). Подключите **большой мотор к порту A**, пусковой датчик касания — к **порту 1**, а датчик касания для регистрации приземления — к **порту 4**. Соблюдайте заданную высоту падения **0,5 м** и перед каждым запуском убедитесь, что датчик приземления не нажат.
## Шаг 4 — Определите закрытое положение рычага

Блоком `||motors:запустить||` переместите рычаг в исходное положение, задав мотору A нерегулируемую мощность +15%. Блоком `||loops:приостановить до||` дождитесь остановки мотора при достижении упора. Если отведённое время ожидания выхода в исходное положение истекло, остановите выполнение. Отведите рычаг на 2° назад с регулируемой скоростью 50% и блоком `||motors:сбросить||` обнулите показания энкодера, чтобы закрытому положению соответствовал нулевой угол.

```blocks
brick.printString("Resetting arm", 1)
motors.largeA.setBrake(true)
motors.largeA.setRegulated(false)
control.timer1.reset()
motors.largeA.run(15)
pause(100)
pauseUntil(() => motors.largeA.speed() == 0 || control.timer1.millis() >= 1500)
if (motors.largeA.speed() != 0) {
    motors.largeA.stop()
    brick.printString("Check the arm", 1)
    brick.buttonEnter.pauseUntil(ButtonEvent.Pressed)
    brick.exitProgram()
}
motors.largeA.stop()
motors.largeA.setRegulated(true)
motors.largeA.run(-50, 2, MoveUnit.Degrees)
motors.largeA.reset()
```
## Шаг 5 — Сбросьте шарик

Блоком `||loops:приостановить до||` дождитесь, пока и пусковой датчик касания, и датчик приземления будут отпущены. Когда блок `||sensors:пауза до датчик касания||` зарегистрирует нажатие пускового датчика, откройте рычаг на 70° при скорости −100%, только если его положение больше −5°.

```blocks
brick.printString("Resetting arm", 1)
motors.largeA.setBrake(true)
motors.largeA.setRegulated(false)
control.timer1.reset()
motors.largeA.run(15)
pause(100)
pauseUntil(() => motors.largeA.speed() == 0 || control.timer1.millis() >= 1500)
if (motors.largeA.speed() != 0) {
    motors.largeA.stop()
    brick.printString("Check the arm", 1)
    brick.buttonEnter.pauseUntil(ButtonEvent.Pressed)
    brick.exitProgram()
}
motors.largeA.stop()
motors.largeA.setRegulated(true)
motors.largeA.run(-50, 2, MoveUnit.Degrees)
motors.largeA.reset()
forever(() => {
    brick.clearScreen()
    brick.printString("Load ball. Press 1", 1)
    pauseUntil(() => !sensors.touch4.isPressed())
    pauseUntil(() => !sensors.touch1.isPressed())
    sensors.touch1.pauseUntil(ButtonEvent.Pressed)
    if (motors.largeA.angle() > -5) {
        motors.largeA.setPauseOnRun(false)
        motors.largeA.run(-100, 70, MoveUnit.Degrees)
    }
})
```
## Шаг 6 — Измерьте время падения

Блоком `||loops:пока||` дождитесь, пока показание энкодера станет меньше −29°, затем запустите отсчёт времени блоком `||control:таймер 1 сброс||`. Остановите отсчёт времени, когда датчик касания 4 зарегистрирует приземление. Считайте показания блока `||control:таймер 1 сек||`, чтобы получить результат в секундах. Ограничивайте время ожидания, если движение или контакт не произошли.

```blocks
brick.printString("Resetting arm", 1)
motors.largeA.setBrake(true)
motors.largeA.setRegulated(false)
control.timer1.reset()
motors.largeA.run(15)
pause(100)
pauseUntil(() => motors.largeA.speed() == 0 || control.timer1.millis() >= 1500)
if (motors.largeA.speed() != 0) {
    motors.largeA.stop()
    brick.printString("Check the arm", 1)
    brick.buttonEnter.pauseUntil(ButtonEvent.Pressed)
    brick.exitProgram()
}
motors.largeA.stop()
motors.largeA.setRegulated(true)
motors.largeA.run(-50, 2, MoveUnit.Degrees)
motors.largeA.reset()
forever(() => {
    brick.clearScreen()
    brick.printString("Load ball. Press 1", 1)
    pauseUntil(() => !sensors.touch4.isPressed())
    pauseUntil(() => !sensors.touch1.isPressed())
    sensors.touch1.pauseUntil(ButtonEvent.Pressed)
    if (motors.largeA.angle() > -5) {
        motors.largeA.setPauseOnRun(false)
        motors.largeA.run(-100, 70, MoveUnit.Degrees)
    }
    control.timer1.reset()
    while (motors.largeA.angle() >= -29 && control.timer1.millis() < 1000) {
        pause(1)
    }
    let fallSeconds = 0
    if (motors.largeA.angle() < -29) {
        control.timer1.reset()
        while (!sensors.touch4.isPressed() && control.timer1.millis() < 1000) {
            pause(1)
        }
        if (sensors.touch4.isPressed()) {
            fallSeconds = control.timer1.seconds()
        }
    }
    motors.largeA.pauseUntilReady(1000)
    motors.largeA.stop()
    motors.largeA.setPauseOnRun(true)
})
```
## Шаг 7 — Проверьте результат измерения и закройте рычаг

Блоком `||logic:если то иначе||` учитывайте результат только в том случае, если измерено время падения и 2 × 0,5 ÷ время² больше 8 м/с². Блоком `||brick:показать значение||` выводите время корректных измерений. Остановите открытие и верните рычаг обратно ровно на измеренный угол открытия, но не более чем на 70°.

```blocks
brick.printString("Resetting arm", 1)
motors.largeA.setBrake(true)
motors.largeA.setRegulated(false)
control.timer1.reset()
motors.largeA.run(15)
pause(100)
pauseUntil(() => motors.largeA.speed() == 0 || control.timer1.millis() >= 1500)
if (motors.largeA.speed() != 0) {
    motors.largeA.stop()
    brick.printString("Check the arm", 1)
    brick.buttonEnter.pauseUntil(ButtonEvent.Pressed)
    brick.exitProgram()
}
motors.largeA.stop()
motors.largeA.setRegulated(true)
motors.largeA.run(-50, 2, MoveUnit.Degrees)
motors.largeA.reset()
forever(() => {
    brick.clearScreen()
    brick.printString("Load ball. Press 1", 1)
    pauseUntil(() => !sensors.touch4.isPressed())
    pauseUntil(() => !sensors.touch1.isPressed())
    sensors.touch1.pauseUntil(ButtonEvent.Pressed)
    if (motors.largeA.angle() > -5) {
        motors.largeA.setPauseOnRun(false)
        motors.largeA.run(-100, 70, MoveUnit.Degrees)
    }
    control.timer1.reset()
    while (motors.largeA.angle() >= -29 && control.timer1.millis() < 1000) {
        pause(1)
    }
    let fallSeconds = 0
    if (motors.largeA.angle() < -29) {
        control.timer1.reset()
        while (!sensors.touch4.isPressed() && control.timer1.millis() < 1000) {
            pause(1)
        }
        if (sensors.touch4.isPressed()) {
            fallSeconds = control.timer1.seconds()
        }
    }
    motors.largeA.pauseUntilReady(1000)
    motors.largeA.stop()
    motors.largeA.setPauseOnRun(true)
    brick.clearScreen()
    if (fallSeconds > 0 && 2 * 0.5 / (fallSeconds * fallSeconds) > 8) {
        brick.printString("Drop recorded", 1)
        brick.printValue("Time s", fallSeconds, 2)
    } else {
        brick.printString("Try the drop again", 1)
    }
    pause(3000)
    let closeDegrees = Math.min(70, Math.abs(motors.largeA.angle()))
    if (closeDegrees >= 5) {
        motors.largeA.run(50, closeDegrees, MoveUnit.Degrees)
    }
})
```
## Шаг 8 — Проверьте полную программу

Проверьте всю последовательность: переместите рычаг в исходное положение и обнулите мотор A, убедитесь, что оба датчика отпущены, сбросьте шарик, измерьте время от пересечения рычагом заданного угла до касания при приземлении, проверьте достоверность результата, выведите время и безопасно верните рычаг.

```blocks
brick.printString("Resetting arm", 1)
motors.largeA.setBrake(true)
motors.largeA.setRegulated(false)
control.timer1.reset()
motors.largeA.run(15)
pause(100)
pauseUntil(() => motors.largeA.speed() == 0 || control.timer1.millis() >= 1500)
if (motors.largeA.speed() != 0) {
    motors.largeA.stop()
    brick.printString("Check the arm", 1)
    brick.buttonEnter.pauseUntil(ButtonEvent.Pressed)
    brick.exitProgram()
}
motors.largeA.stop()
motors.largeA.setRegulated(true)
motors.largeA.run(-50, 2, MoveUnit.Degrees)
motors.largeA.reset()
forever(() => {
    brick.clearScreen()
    brick.printString("Load ball. Press 1", 1)
    pauseUntil(() => !sensors.touch4.isPressed())
    pauseUntil(() => !sensors.touch1.isPressed())
    sensors.touch1.pauseUntil(ButtonEvent.Pressed)
    if (motors.largeA.angle() > -5) {
        motors.largeA.setPauseOnRun(false)
        motors.largeA.run(-100, 70, MoveUnit.Degrees)
    }
    control.timer1.reset()
    while (motors.largeA.angle() >= -29 && control.timer1.millis() < 1000) {
        pause(1)
    }
    let fallSeconds = 0
    if (motors.largeA.angle() < -29) {
        control.timer1.reset()
        while (!sensors.touch4.isPressed() && control.timer1.millis() < 1000) {
            pause(1)
        }
        if (sensors.touch4.isPressed()) {
            fallSeconds = control.timer1.seconds()
        }
    }
    motors.largeA.pauseUntilReady(1000)
    motors.largeA.stop()
    motors.largeA.setPauseOnRun(true)
    brick.clearScreen()
    if (fallSeconds > 0 && 2 * 0.5 / (fallSeconds * fallSeconds) > 8) {
        brick.printString("Drop recorded", 1)
        brick.printValue("Time s", fallSeconds, 2)
    } else {
        brick.printString("Try the drop again", 1)
    }
    pause(3000)
    let closeDegrees = Math.min(70, Math.abs(motors.largeA.angle()))
    if (closeDegrees >= 5) {
        motors.largeA.run(50, closeDegrees, MoveUnit.Degrees)
    }
})
```
## Шаг 9 — Загрузите и испытайте программу

Загрузите программу и испытайте её, предварительно освободив зону падения возле башни. Запишите три достоверных значения времени падения. Если высота башни изменилась, измерьте фактическую высоту падения в метрах; средняя скорость равна высоте ÷ времени, а ускорение свободного падения равно 2 × высота ÷ время². Учитывайте, что время срабатывания датчика и периодичность его опроса вносят погрешность в измерения.

### Источник

Адаптировано по материалам урока LEGO® Education MINDSTORMS® EV3 [«Свободное падение»](https://education.lego.com/en-us/lessons/ev3-engineering-lab/5-free-falling/).
