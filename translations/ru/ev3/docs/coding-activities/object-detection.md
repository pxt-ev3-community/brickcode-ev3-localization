# Обнаружение объекта

Напишите программу, которая поможет избежать столкновения с другими автомобилями и различными препятствиями на дороге.

**Duration:** 45–90 min. · **Level:** Intermediate · **Grades:** 6–8 (ages 11–14)

![Deer in the road](/static/lessons/coding-activities/object-detection/road-deer.jpg)

## Connect _(5 min.)_

**Think about:**

- В каких ситуациях автомобиль может столкнуться с препятствием?
- Что необходимо сделать, чтобы предотвратить столкновение с различными препятствиями?
- Что зачастую становится причиной пробок в городах с высокой плотностью населения?

## Construct _(15–30 min.)_

### Build

Сконструируйте автомобиль @boardname@, который поможет избежать столкновений с автомобилями и различными препятствиями на дороге. Начните со сборки следующей модели:

[![EV3 Ultrasonic Sensor Driving Base](/static/lessons/common/ev3-ultrasonic-sensor-driving-base.jpg)](https://le-www-live-s.legocdn.com/sc/media/lessons/mindstorms-ev3/building-instructions/ev3-ultrasonic-sensor-driving-base-61ffdfa461aee2470b8ddbeab16e2070.pdf)

Соберите препятствие, которое будет необходимо обнаружить вашему роботу. Соберите из кубиков LEGO **кубоид** или любое другое препятствие.

[![Cuboid block](/static/lessons/coding-activities/object-detection/ev3-cuboid.jpg)](https://le-www-live-s.legocdn.com/sc/media/lessons/mindstorms-ev3/building-instructions/ev3-cuboid-dc93b2e60bed2981e76b3bac9ea04558.pdf)

### ~hint

Если открыть инструкции при помощи нажатия на рисунки выше невозможно, нажмите на рисунок правой кнопкой мыши и выберите «Сохранить ссылку как...», чтобы загрузить файл в формате PDF.

### ~

### Проверьте

Перед тем как начать программировать, проверьте:

- Are all the wires correctly connected from the motors to ports `B` and `C`?
- Правильно ли установлены колёса?
- Свободно ли вращаются колёса?
- Are the wires connected from the Ultrasonic Sensor to port `4`?

### Программа

- Запрограммируйте робота на обнаружение препятствий, которые он может встретить на своём пути при движении вперёд (или назад).
- Запрограммируйте робота останавливаться при обнаружении препятствия на расстоянии менее 20 см от него.

**Before you program, think about:**

- Как вы запрограммируете робота для обнаружения препятствий?
- Как вы запрограммируете робота останавливаться при обнаружении какого-либо препятствия?
- Какие программные блоки вы будете использовать?

### ~hint

Consider using these blocks in your solution:

```block
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {

})
motors.largeBC.steer(0, 50)
pauseUntil(() => true)
let near = sensors.ultrasonic4.distance() < 20
motors.stopAll()
```

### ~

### Пример решения

1. Запустить программу после нажатия кнопки «`Ввод`» на модуле EV3.
2. Включить моторы `B` и `C` со скоростью `50`.
3. Подождать, пока ультразвуковой датчик обнаружит препятствие, находящееся на расстоянии менее `20` см от него.
4. Stop all motors.

```blocks
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    motors.largeBC.steer(0, 50)
    pauseUntil(() => sensors.ultrasonic4.distance() < 20)
    motors.stopAll()
})
```

### Загрузите и испытайте

Нажмите на кнопку «**Загрузить**» и следуйте инструкциям на экране, чтобы загрузить свою программу в модуль EV3. Press the `center` button on the EV3 Brick to run the program.

## Contemplate _(35 min.)_

On the road, when a driver sees an object, they slow their car down before coming to a full stop.

Запрограммируйте приводную платформу EV3 на выполнение таких же действий.

Если ультразвуковой датчик:

- обнаруживает препятствие на расстоянии менее `10` см, робот должен остановиться;
- обнаруживает препятствие на расстоянии от `10` до `20` см, робот должен замедлить ход;
- Does not detect any object, continue to move at full speed.

### ~hint

Consider using this block in your solution:

```block
if (true) {
}
```

### ~

### Sample Solution - Detect Objects and React

1. Loop forever.
2. If the Ultrasonic Sensor detects an object less than `10` cm away, stop all motors.
3. Otherwise, if it detects an object less than `20` cm away, slow down to speed `10`.
4. Otherwise, turn motors `B` and `C` on at speed `50`.

```blocks
loops.forever(function () {
    if (sensors.ultrasonic4.distance() < 10) {
        motors.stopAll()
    } else if (sensors.ultrasonic4.distance() < 20) {
        motors.largeBC.steer(0, 10)
    } else {
        motors.largeBC.steer(0, 50)
    }
})
```

### Загрузите и испытайте

Нажмите на кнопку «**Загрузить**» и следуйте инструкциям на экране, чтобы загрузить свою программу в модуль EV3. Press the `center` button on the EV3 Brick to run the program.

### Differentiation

- Объединитесь с другими группами и создайте автомобильную пробку, расположив всех своих роботов в линию на различном расстоянии друг от друга.
- Пусть все запустят своих роботов одновременно, чтобы посмотреть, что произойдёт.
- Внесите в свои программы необходимые изменения, чтобы заставить роботов продолжать движение на одинаковой скорости, сохраняя одинаковое расстояние друг от друга.

### Поделиться

**Think about:**

- Расскажите, как вы понимаете выражение «эффективное программирование».
- Изучите различные решения, предложенные другими программистами.

## Continue _(45 min.)_

- Click on the **JavaScript** tab and experiment with changing the values in the code.
- Add a custom image or sounds from the `||brick:Brick||` or `||music:Music||` menus.
- Сделайте видеозапись своего проекта, в особенности его итоговой презентации и функционирования робота. Объясните некоторые важные функции вашей программы.
- Приложите изображение вашей программы с комментариями.
- Добавьте фото вашей рабочей группы!

## Source

Adapted from the LEGO® Education MINDSTORMS® EV3 lesson [Object Detection](https://education.lego.com/en-us/lessons/mindstorms-ev3/object-detection/).
