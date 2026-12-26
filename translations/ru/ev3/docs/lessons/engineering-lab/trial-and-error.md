# Метод проб и ошибок

## Шаг 1 — Введение в задание @unplugged

Сможет ли робот с коническими зубчатыми колёсами проехать 100 см, если рассчитать число оборотов колеса по передаточному отношению? Спрогнозируйте расстояние, измерьте его рулеткой в трёх испытаниях и сравните прогноз с фактическим перемещением. Большие опорные колёса не определяют расстояние, пройденное ведущим колесом.

**Продолжительность:** 45–90 мин. · **Уровень:** начальный · **Классы:** 6–8 (возраст 11–14 лет)

## Шаг 2 — Посмотрите видео урока @unplugged

[![Посмотрите видеообзор раздела «Инженерная лаборатория»](/static/lessons/engineering-lab/trial-and-error/preview.jpg)](https://legoeducation.23video.com/v.ihtml/player.html?token=49b153d8ac2659400dca3cc34c647527\&source=embed\&photo%5fid=55846973\&autoPlay=0\&autoMute=0\&hideBigPlay=1\&showDescriptions=0)

[Посмотрите официальное видео](https://legoeducation.23video.com/v.ihtml/player.html?token=49b153d8ac2659400dca3cc34c647527&source=embed&photo%5fid=55846973&autoPlay=0&autoMute=0&hideBigPlay=1&showDescriptions=0)

## Шаг 3 — Соберите модель

Соберите [робота с коническими зубчатыми колёсами](https://assets.education.lego.com/v3/assets/blt293eea581807678a/blt9404b871f09ad3ee/5fe32ac6055e9c0f68189411/en-gb_6d552435-1a52-4fdc-93a5-dd66f0e25669.pdf?locale=en-us). Подключите его **средний мотор к порту A**. Диаметр ведущего колеса составляет **3 см**; зубчатая передача обеспечивает **20 оборотов мотора на 12 оборотов колеса**. Измеряйте перемещение по ведущему колесу, а не по опорным колёсам.
## Шаг 4 — Рассчитайте число оборотов мотора

Используйте блоки `||variables:установить||`, чтобы задать диаметр колеса 3 см и передаточное отношение 20 ÷ 12. Вычислите 100 ÷ (диаметр × 3.14) × передаточное отношение; получится примерно 17.69 оборота мотора.

```blocks
let diameterCm = 3
let gearRatio = 20 / 12
let targetRotations = 100 / (diameterCm * 3.14) * gearRatio
```
## Шаг 5 — Сбросьте показания энкодера и начните движение

Используйте `||motors:удержание при остановке||`, `||motors:сбросить||` и `||motors:запустить||`, чтобы включить торможение, сбросить значение энкодера мотора A и затем запустить мотор A против часовой стрелки со скоростью 100% на рассчитанное число оборотов.

```blocks
let diameterCm = 3
let gearRatio = 20 / 12
let targetRotations = 100 / (diameterCm * 3.14) * gearRatio
motors.mediumA.setBrake(true)
motors.mediumA.reset()
motors.mediumA.run(-100, targetRotations, MoveUnit.Rotations)
```
## Шаг 6 — Выведите расчётные и измеренные значения

После остановки мотора считайте `||motors:угол||` и переведите показания энкодера из градусов с учётом знака в обороты, разделив их на −360. Вычислите приблизительное пройденное расстояние: число оборотов мотора × длина окружности колеса ÷ передаточное отношение. Используйте `||brick:показать значение||`, чтобы вывести заданное и фактическое число оборотов и расчётное расстояние в сантиметрах.

```blocks
let diameterCm = 3
let gearRatio = 20 / 12
let targetRotations = 100 / (diameterCm * 3.14) * gearRatio
motors.mediumA.setBrake(true)
motors.mediumA.reset()
motors.mediumA.run(-100, targetRotations, MoveUnit.Rotations)
let actualRotations = motors.mediumA.angle() / -360
let estimatedCm = actualRotations * diameterCm * 3.14 / gearRatio
brick.printValue("Target turns", targetRotations, 1)
brick.printValue("Motor turns", actualRotations, 2)
brick.printValue("Estimate cm", estimatedCm, 3)
```
## Шаг 7 — Проверьте полную программу

Убедитесь, что программа сбрасывает показания энкодера и запускает мотор A, а затем считывает показания энкодера и выводит все три значения. В расчёте используйте диаметр ведущего колеса.

```blocks
let diameterCm = 3
let gearRatio = 20 / 12
let targetRotations = 100 / (diameterCm * 3.14) * gearRatio
motors.mediumA.setBrake(true)
motors.mediumA.reset()
motors.mediumA.run(-100, targetRotations, MoveUnit.Rotations)
let actualRotations = motors.mediumA.angle() / -360
let estimatedCm = actualRotations * diameterCm * 3.14 / gearRatio
brick.printValue("Target turns", targetRotations, 1)
brick.printValue("Motor turns", actualRotations, 2)
brick.printValue("Estimate cm", estimatedCm, 3)
```
## Шаг 8 — Загрузите и испытайте программу

Загрузите программу на модуль EV3 и отметьте линию старта. Измерьте пройденное расстояние в трёх испытаниях и сравните каждый результат с расчётным. Изменяйте только один параметр за раз.

### Источник

Адаптировано по материалам урока LEGO® Education MINDSTORMS® EV3 [«Метод проб и ошибок»](https://education.lego.com/en-us/lessons/ev3-engineering-lab/1-trial-and-error/).
