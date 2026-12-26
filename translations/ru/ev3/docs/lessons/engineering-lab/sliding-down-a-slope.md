# Скольжение вниз по склону

## Шаг 1 — Введение в задание @unplugged

Можете ли вы измерить угол наклона в тот момент, когда исследуемый предмет начинает скользить? По этому углу оцените коэффициент трения. Повторите эксперимент с разными поверхностями и сравните результаты трёх испытаний для каждого материала.

**Продолжительность:** 45–90 мин. · **Уровень:** средний · **Классы:** 6–8 (возраст 11–14 лет)

![Сцепление и трение](/static/lessons/engineering-lab/sliding-down-a-slope/preview.jpg)

## Шаг 2 — Изучите пример урока @unplugged

Откройте урок [«Скольжение вниз по склону»](https://education.lego.com/en-us/lessons/ev3-engineering-lab/4-sliding-down-a-slope/) и по изображению программы изучите последовательность возврата платформы в исходное положение и измерения угла. Видеоматериалы для этого урока не предусмотрены.

## Шаг 3 — Соберите модель

Соберите наклонную платформу по [официальной инструкции](https://assets.education.lego.com/v3/assets/blt293eea581807678a/bltee3a83f32ee5d76a/5ec7baa0401560610eb7bce8/47.pdf). Подключите **средний мотор к порту A**, датчик касания для управления — к **порту 1**, гироскопический датчик — к **порту 2**, а датчик касания для определения крайнего положения — к **порту 4**. Начните с горизонтального положения платформы и убедитесь, что ничто не препятствует её движению.
## Шаг 4 — Верните наклонную платформу в исходное положение

Используйте `||motors:запустить||`, чтобы запустить мотор A против часовой стрелки со скоростью 40%. Используйте `||loops:приостановить до||`, чтобы дождаться отпускания датчика касания 4, затем запустите мотор по часовой стрелке со скоростью 40% до нажатия датчика. Поверните мотор ещё на 90 градусов и дайте платформе одну секунду для стабилизации, затем используйте `||sensors:сброс гироскопа||`, чтобы обнулить показания гироскопа в горизонтальном положении, и сбросьте показания энкодера мотора.

```blocks
brick.printString("Resetting ramp", 1)
motors.mediumA.setBrake(true)
control.timer1.reset()
motors.mediumA.run(-40)
pauseUntil(() => !sensors.touch4.isPressed() || control.timer1.millis() >= 6000)
if (sensors.touch4.isPressed()) {
    motors.mediumA.stop()
    brick.printString("Check touch 4", 1)
    brick.buttonEnter.pauseUntil(ButtonEvent.Pressed)
    brick.exitProgram()
}
control.timer1.reset()
motors.mediumA.run(40)
pauseUntil(() => sensors.touch4.isPressed() || control.timer1.millis() >= 6000)
if (!sensors.touch4.isPressed()) {
    motors.mediumA.stop()
    brick.printString("Check touch 4", 1)
    brick.buttonEnter.pauseUntil(ButtonEvent.Pressed)
    brick.exitProgram()
}
motors.mediumA.run(40, 90, MoveUnit.Degrees)
pause(1000)
sensors.gyro2.reset()
motors.mediumA.reset()
```
## Шаг 5 — Начните поднимать платформу

Используйте `||sensors:пауза до датчик касания||`, чтобы дождаться нажатия и отпускания датчика касания 1. Используйте `||motors:запустить||`, чтобы начать медленный подъём платформы со скоростью −7%. Перед загрузкой и запуском программы добавьте на шаге 6 отображение текущего угла и остановку при достижении предельных значений.

```blocks
brick.printString("Resetting ramp", 1)
motors.mediumA.setBrake(true)
control.timer1.reset()
motors.mediumA.run(-40)
pauseUntil(() => !sensors.touch4.isPressed() || control.timer1.millis() >= 6000)
if (sensors.touch4.isPressed()) {
    motors.mediumA.stop()
    brick.printString("Check touch 4", 1)
    brick.buttonEnter.pauseUntil(ButtonEvent.Pressed)
    brick.exitProgram()
}
control.timer1.reset()
motors.mediumA.run(40)
pauseUntil(() => sensors.touch4.isPressed() || control.timer1.millis() >= 6000)
if (!sensors.touch4.isPressed()) {
    motors.mediumA.stop()
    brick.printString("Check touch 4", 1)
    brick.buttonEnter.pauseUntil(ButtonEvent.Pressed)
    brick.exitProgram()
}
motors.mediumA.run(40, 90, MoveUnit.Degrees)
pause(1000)
sensors.gyro2.reset()
motors.mediumA.reset()
brick.clearScreen()
brick.printString("Press touch 1", 1)
sensors.touch1.pauseUntil(ButtonEvent.Pressed)
sensors.touch1.pauseUntil(ButtonEvent.Released)
brick.clearScreen()
control.timer1.reset()
motors.mediumA.run(-7)
```
## Шаг 6 — Измерьте угол и остановите платформу при начале скольжения

Как только предмет начнёт скользить, нажмите датчик касания 1. Используйте `||sensors:угол гироскопа||`, чтобы считать угол, и `||motors:остановить||`, чтобы остановить мотор и оставить на экране абсолютное значение конечного угла гироскопа. Не записывайте результаты испытания, если предмет не начал скользить.

```blocks
brick.printString("Resetting ramp", 1)
motors.mediumA.setBrake(true)
control.timer1.reset()
motors.mediumA.run(-40)
pauseUntil(() => !sensors.touch4.isPressed() || control.timer1.millis() >= 6000)
if (sensors.touch4.isPressed()) {
    motors.mediumA.stop()
    brick.printString("Check touch 4", 1)
    brick.buttonEnter.pauseUntil(ButtonEvent.Pressed)
    brick.exitProgram()
}
control.timer1.reset()
motors.mediumA.run(40)
pauseUntil(() => sensors.touch4.isPressed() || control.timer1.millis() >= 6000)
if (!sensors.touch4.isPressed()) {
    motors.mediumA.stop()
    brick.printString("Check touch 4", 1)
    brick.buttonEnter.pauseUntil(ButtonEvent.Pressed)
    brick.exitProgram()
}
motors.mediumA.run(40, 90, MoveUnit.Degrees)
pause(1000)
sensors.gyro2.reset()
motors.mediumA.reset()
brick.clearScreen()
brick.printString("Press touch 1", 1)
sensors.touch1.pauseUntil(ButtonEvent.Pressed)
sensors.touch1.pauseUntil(ButtonEvent.Released)
brick.clearScreen()
control.timer1.reset()
motors.mediumA.run(-7)
let angleDegrees = 0
while (!sensors.touch1.isPressed() && control.timer1.millis() < 45000 && angleDegrees < 60) {
    angleDegrees = Math.abs(sensors.gyro2.angle())
    brick.printValue("Angle deg", angleDegrees, 1)
    pause(20)
}
let slideSeen = sensors.touch1.isPressed()
motors.mediumA.stop()
angleDegrees = Math.abs(sensors.gyro2.angle())
```
## Шаг 7 — Выведите коэффициент трения

Преобразуйте измеренный угол из градусов в радианы перед вычислением Math.tan. Используйте `||brick:показать значение||`, чтобы вывести абсолютное значение тангенса как оценку безразмерного коэффициента трения. Нажмите кнопку «Ввод», чтобы завершить просмотр результата.

```blocks
brick.printString("Resetting ramp", 1)
motors.mediumA.setBrake(true)
control.timer1.reset()
motors.mediumA.run(-40)
pauseUntil(() => !sensors.touch4.isPressed() || control.timer1.millis() >= 6000)
if (sensors.touch4.isPressed()) {
    motors.mediumA.stop()
    brick.printString("Check touch 4", 1)
    brick.buttonEnter.pauseUntil(ButtonEvent.Pressed)
    brick.exitProgram()
}
control.timer1.reset()
motors.mediumA.run(40)
pauseUntil(() => sensors.touch4.isPressed() || control.timer1.millis() >= 6000)
if (!sensors.touch4.isPressed()) {
    motors.mediumA.stop()
    brick.printString("Check touch 4", 1)
    brick.buttonEnter.pauseUntil(ButtonEvent.Pressed)
    brick.exitProgram()
}
motors.mediumA.run(40, 90, MoveUnit.Degrees)
pause(1000)
sensors.gyro2.reset()
motors.mediumA.reset()
brick.clearScreen()
brick.printString("Press touch 1", 1)
sensors.touch1.pauseUntil(ButtonEvent.Pressed)
sensors.touch1.pauseUntil(ButtonEvent.Released)
brick.clearScreen()
control.timer1.reset()
motors.mediumA.run(-7)
let angleDegrees = 0
while (!sensors.touch1.isPressed() && control.timer1.millis() < 45000 && angleDegrees < 60) {
    angleDegrees = Math.abs(sensors.gyro2.angle())
    brick.printValue("Angle deg", angleDegrees, 1)
    pause(20)
}
let slideSeen = sensors.touch1.isPressed()
motors.mediumA.stop()
angleDegrees = Math.abs(sensors.gyro2.angle())
if (slideSeen) {
    brick.printValue("Angle deg", angleDegrees, 1)
    brick.printValue("Friction", Math.abs(Math.tan(angleDegrees * 3.141592653589793 / 180)), 2)
} else {
    brick.printString("No slide recorded", 2)
}
brick.buttonEnter.pauseUntil(ButtonEvent.Pressed)
brick.exitProgram()
```
## Шаг 8 — Проверьте полную программу

Убедитесь, что программа возвращает платформу в исходное положение с помощью датчика касания 4, обнуляет показания гироскопа на горизонтальной платформе, поднимает платформу до момента, когда пользователь отмечает начало скольжения, а затем останавливается и выводит угол и коэффициент. Ограничения времени ожидания и угла наклона приведены в примере для безопасного выполнения эксперимента.

```blocks
brick.printString("Resetting ramp", 1)
motors.mediumA.setBrake(true)
control.timer1.reset()
motors.mediumA.run(-40)
pauseUntil(() => !sensors.touch4.isPressed() || control.timer1.millis() >= 6000)
if (sensors.touch4.isPressed()) {
    motors.mediumA.stop()
    brick.printString("Check touch 4", 1)
    brick.buttonEnter.pauseUntil(ButtonEvent.Pressed)
    brick.exitProgram()
}
control.timer1.reset()
motors.mediumA.run(40)
pauseUntil(() => sensors.touch4.isPressed() || control.timer1.millis() >= 6000)
if (!sensors.touch4.isPressed()) {
    motors.mediumA.stop()
    brick.printString("Check touch 4", 1)
    brick.buttonEnter.pauseUntil(ButtonEvent.Pressed)
    brick.exitProgram()
}
motors.mediumA.run(40, 90, MoveUnit.Degrees)
pause(1000)
sensors.gyro2.reset()
motors.mediumA.reset()
brick.clearScreen()
brick.printString("Press touch 1", 1)
sensors.touch1.pauseUntil(ButtonEvent.Pressed)
sensors.touch1.pauseUntil(ButtonEvent.Released)
brick.clearScreen()
control.timer1.reset()
motors.mediumA.run(-7)
let angleDegrees = 0
while (!sensors.touch1.isPressed() && control.timer1.millis() < 45000 && angleDegrees < 60) {
    angleDegrees = Math.abs(sensors.gyro2.angle())
    brick.printValue("Angle deg", angleDegrees, 1)
    pause(20)
}
let slideSeen = sensors.touch1.isPressed()
motors.mediumA.stop()
angleDegrees = Math.abs(sensors.gyro2.angle())
if (slideSeen) {
    brick.printValue("Angle deg", angleDegrees, 1)
    brick.printValue("Friction", Math.abs(Math.tan(angleDegrees * 3.141592653589793 / 180)), 2)
} else {
    brick.printString("No slide recorded", 2)
}
brick.buttonEnter.pauseUntil(ButtonEvent.Pressed)
brick.exitProgram()
```
## Шаг 9 — Загрузите и испытайте программу

Загрузите программу и перезапускайте её перед каждым новым испытанием. Выполните три испытания для каждой поверхности. Запишите материал, конечный угол и коэффициент трения. Убедитесь, что платформа находится в горизонтальном положении перед возвратом в исходное положение, и не записывайте результаты испытания, если предмет так и не начал скользить.

### Источник

Адаптировано по материалам урока LEGO® Education MINDSTORMS® EV3 [«Скольжение вниз по склону»](https://education.lego.com/en-us/lessons/ev3-engineering-lab/4-sliding-down-a-slope/).
