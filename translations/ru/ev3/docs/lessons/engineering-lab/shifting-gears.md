# Переключение передач

## Шаг 1 — Введение в задание @unplugged

Как зубчатая передача влияет на скорость движения машины? Сравните варианты зубчатых передач: каждый раз выполняйте одинаковое число оборотов мотора, затем измеряйте пройденное машиной расстояние и вычисляйте её скорость. Сохраняйте одинаковое начальное положение и маршрут движения.

**Продолжительность:** 45–90 мин. · **Уровень:** средний · **Классы:** 6–8 (возраст 11–14 лет)

![Коробка передач автомобиля](/static/lessons/engineering-lab/shifting-gears/preview.jpg)

## Шаг 2 — Изучите пример урока @unplugged

Откройте урок [«Переключение передач»](https://education.lego.com/en-us/lessons/ev3-engineering-lab/3-shifting-gears/), чтобы изучить пример программы и варианты зубчатых передач. Видеоматериалы для этого урока не предусмотрены.

## Шаг 3 — Соберите модель

Соберите машину с зубчатой передачей по [официальной инструкции](https://assets.education.lego.com/v3/assets/blt293eea581807678a/blta07b9100589b8cd5/5fe32afaed4a5c0f8defef4e/en-gb_7d5bdfa8-82f9-48a8-b609-fe69d1c8b4ff.pdf?locale=en-us). Подключите **большой мотор к порту A**, а ультразвуковой датчик — к **порту 4**. Расположите датчик перпендикулярно стене на расстоянии не менее 10 см от неё, направив машину в противоположную от стены сторону. Используйте ровную поверхность.
## Шаг 4 — Дождитесь действий пользователя

Используйте `||brick:показать строку||`, чтобы вывести подсказку. Добавьте `||brick:пауза пока кнопка «Ввод» не будет нажата||`, затем ещё один блок ожидания отпускания кнопки. Используйте `||motors:сбросить||`, чтобы сбросить значение энкодера мотора A, и очистите экран перед новым испытанием.

```blocks
motors.largeA.setBrake(true)
brick.printString("Press Enter", 1)
forever(() => {
    brick.buttonEnter.pauseUntil(ButtonEvent.Pressed)
    brick.buttonEnter.pauseUntil(ButtonEvent.Released)
    motors.largeA.reset()
    brick.clearScreen()
})
```
## Шаг 5 — Измерьте движение машины

Используйте `||control:таймер 1 сброс||`, затем `||sensors:ультразвук расстояние||`, чтобы измерить начальное расстояние в сантиметрах. Используйте `||motors:запустить||`, чтобы повернуть мотор A на один оборот со скоростью −25%, затем считайте прошедшее время в секундах и новое показание датчика расстояния.

```blocks
motors.largeA.setBrake(true)
brick.printString("Press Enter", 1)
forever(() => {
    brick.buttonEnter.pauseUntil(ButtonEvent.Pressed)
    brick.buttonEnter.pauseUntil(ButtonEvent.Released)
    motors.largeA.reset()
    brick.clearScreen()
    control.timer1.reset()
    let initialCm = sensors.ultrasonic4.distance()
    motors.largeA.run(-25, 1, MoveUnit.Rotations)
    let elapsedSeconds = control.timer1.seconds()
    let distanceCm = sensors.ultrasonic4.distance() - initialCm
})
```
## Шаг 6 — Вычислите и отобразите результаты

Вычтите начальное расстояние из конечного. Переведите сантиметры в метры и разделите результат на прошедшее время в секундах, чтобы определить скорость машины. Используйте `||motors:угол||`, переведите показания энкодера в обороты и разделите их на время в секундах, чтобы получить число оборотов мотора в секунду; используйте `||brick:показать значение||`, чтобы вывести расстояние, скорость и обороты мотора в секунду.

```blocks
motors.largeA.setBrake(true)
brick.printString("Press Enter", 1)
forever(() => {
    brick.buttonEnter.pauseUntil(ButtonEvent.Pressed)
    brick.buttonEnter.pauseUntil(ButtonEvent.Released)
    motors.largeA.reset()
    brick.clearScreen()
    control.timer1.reset()
    let initialCm = sensors.ultrasonic4.distance()
    motors.largeA.run(-25, 1, MoveUnit.Rotations)
    let elapsedSeconds = control.timer1.seconds()
    let distanceCm = sensors.ultrasonic4.distance() - initialCm
    let velocity = distanceCm / 100 / elapsedSeconds
    let motorRps = motors.largeA.angle() / -360 / elapsedSeconds
    brick.printValue("Distance cm", distanceCm, 1)
    brick.printValue("Speed m/s", velocity, 2)
    brick.printValue("Motor rev/s", motorRps, 3)
})
```
## Шаг 7 — Проверьте полную программу

Убедитесь, что каждое нажатие кнопки «Ввод» запускает одно испытание: сброс, считывание показаний датчика, движение на один оборот, вычисление и вывод всех трёх результатов. Убедитесь, что датчик направлен на стену, пока машина движется от неё.

```blocks
motors.largeA.setBrake(true)
brick.printString("Press Enter", 1)
forever(() => {
    brick.buttonEnter.pauseUntil(ButtonEvent.Pressed)
    brick.buttonEnter.pauseUntil(ButtonEvent.Released)
    motors.largeA.reset()
    brick.clearScreen()
    control.timer1.reset()
    let initialCm = sensors.ultrasonic4.distance()
    motors.largeA.run(-25, 1, MoveUnit.Rotations)
    let elapsedSeconds = control.timer1.seconds()
    let distanceCm = sensors.ultrasonic4.distance() - initialCm
    let velocity = distanceCm / 100 / elapsedSeconds
    let motorRps = motors.largeA.angle() / -360 / elapsedSeconds
    brick.printValue("Distance cm", distanceCm, 1)
    brick.printValue("Speed m/s", velocity, 2)
    brick.printValue("Motor rev/s", motorRps, 3)
})
```
## Шаг 8 — Загрузите и испытайте программу

Испытайте каждый вариант зубчатой передачи три раза с одной и той же отметки. Направьте датчик перпендикулярно стене. Запишите отображаемое расстояние, скорость машины и число оборотов мотора в секунду. Чтобы оценить время одного оборота в секундах, разделите 1 на число оборотов мотора в секунду. Двигайтесь от стены в пределах диапазона измерения датчика.

### Источник

Адаптировано по материалам урока LEGO® Education MINDSTORMS® EV3 [«Переключение передач»](https://education.lego.com/en-us/lessons/ev3-engineering-lab/3-shifting-gears/).
