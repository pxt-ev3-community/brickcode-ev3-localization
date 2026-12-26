# Автономная парковка

Спроектируйте автомобиль, который может безопасно припарковаться без вмешательства водителя.

**Duration:** 45–90 min. · **Level:** Beginner · **Grades:** 6–8 (ages 11–14)

[![Autonomous parking — click to watch Connect video](/static/lessons/coding-activities/autonomous-parking/auto-parking-connect.jpg)](https://legoeducation.23video.com/v.ihtml/player.html?token=2a6bac3258214b3af3ba77d2c1dfe44b\&source=embed\&photo%5fid=19280101)

## Connect _(5 min.)_

Click the image above (or open the [Connect video](https://legoeducation.23video.com/v.ihtml/player.html?token=2a6bac3258214b3af3ba77d2c1dfe44b&source=embed&photo%5fid=19280101)) to watch the intro video.

**Подумайте над этим:**

- Как работает автономный автомобиль?
- Как обеспечить безопасность автономных автомобилей?
- Какие движения должны уметь выполнять автономные автомобили?

## Construct _(15–30 min.)_

### Build

Сконструируйте автомобиль @boardname@, который может безопасно припарковаться без вмешательства водителя. Начните со сборки следующей модели:

[![EV3 Robot Driving Base](/static/lessons/coding-activities/autonomous-parking/ev3-robot-driving-base.jpg)](https://le-www-live-s.legocdn.com/sc/media/lessons/mindstorms-ev3/building-instructions/ev3-rem-driving-base-79bebfc16bd491186ea9c9069842155e.pdf)

### ~hint

Если открыть инструкции при помощи нажатия на рисунок выше невозможно, нажмите на него правой кнопкой мыши и выберите «Сохранить ссылку как...», чтобы загрузить файл в формате PDF.

### ~

### Check

Перед тем как начать программировать, проверьте:

- Are all the wires correctly connected from the motors to ports `B` and `C`?
- Правильно ли установлены колёса?
- Свободно ли вращаются колёса?

### Программа

Напишите программу, которая заставит робота сделать три поворота в разные стороны.

**Подумайте над этим:**

- Как запрограммировать робота, чтобы он поворачивал в разные стороны?
- Как запрограммировать робота, чтобы он выполнил разворот в три приёма?

### ~hint

Consider using this block in your solution:

```block
motors.largeBC.tank(50, 50, 1, MoveUnit.Seconds)
```

### ~

### Пример решения: «Разворот в три приёма»

1. When the brick button is pressed, turn the driving base right for 1.5 seconds.
2. Turn the driving base left for 1 second.
3. Перемещать приводную платформу вперёд в течение 3 секунд.

```blocks
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    motors.largeBC.tank(75, 30, 1.5, MoveUnit.Seconds)
    motors.largeBC.tank(-30, -75, 1, MoveUnit.Seconds)
    motors.largeBC.tank(50, 50, 3, MoveUnit.Seconds)
})
```

### Загрузите и испытайте

Click **Download** and follow the instructions to get your code onto your EV3 Brick. Press the `center` button on the EV3 Brick to run the program.

## Contemplate _(35 min.)_

Выберите один из следующих сценариев автономного движения и создайте соответствующую программу:

- Параллельная парковка
- Парковка под углом к тротуару
- Парковка под прямым углом

### ~hint

Document pseudocode for your program before choosing programming blocks.

### ~

### Пример решения: «Параллельная парковка»

1. После нажатия на кнопку модуля перемещать приводную платформу вдоль прямой линии в течение 3 оборотов мотора.
2. Подождать 1 секунду.
3. Выполнить поворот в течение 1,5 оборота мотора, изменив при этом направление вращения мотора.
4. Выполнить поворот в другую сторону в течение 1,5 оборота мотора, изменив при этом направление вращения мотора.
5. Двигаться задним ходом вдоль прямой линии в течение 0,5 оборота мотора.
6. Drive forward in a straight line for 1 rotation.

```blocks
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    motors.largeBC.steer(0, 50, 3, MoveUnit.Rotations)
    pause(1000)
    motors.largeBC.steer(-50, -50, 1.5, MoveUnit.Rotations)
    motors.largeBC.steer(50, -50, 1.5, MoveUnit.Rotations)
    motors.largeBC.steer(0, -50, 0.5, MoveUnit.Rotations)
    motors.largeBC.steer(0, 50, 1, MoveUnit.Rotations)
})
```

### Загрузите и испытайте

Click **Download** and follow the instructions to get your code onto your EV3 Brick. Press the `center` button on the EV3 Brick to run the program.

### Differentiation

Напишите программу, которая заставит ваш автомобиль подавать соответствующий предупреждающий сигнал во время парковки.

### ~hint

Consider using this block in your solution:

```block
brick.setStatusLight(StatusLight.OrangeFlash)
```

### ~

### Пример решения: «Движение задним ходом и включение задних сигнальных огней»

1. После нажатия на кнопку модуля перемещать приводную платформу вдоль прямой линии в течение 3 оборотов мотора.
2. Подождать 1 секунду.
3. Установить для светового индикатора состояния модуля значение «мигающий оранжевый».
4. Выполнить поворот в течение 1,5 оборота мотора, изменив при этом направление вращения мотора.
5. Выполнить поворот в другую сторону в течение 1,5 оборота мотора, изменив при этом направление вращения мотора.
6. Двигаться задним ходом вдоль прямой линии в течение 0,5 оборота мотора.
7. Отключить световой индикатор состояния модуля.
8. Drive forward in a straight line for 1 rotation.

```blocks
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    motors.largeBC.steer(0, 50, 3, MoveUnit.Rotations)
    pause(1000)
    brick.setStatusLight(StatusLight.OrangeFlash)
    motors.largeBC.steer(-50, -50, 1.5, MoveUnit.Rotations)
    motors.largeBC.steer(50, -50, 1.5, MoveUnit.Rotations)
    motors.largeBC.steer(0, -50, 0.5, MoveUnit.Rotations)
    brick.setStatusLight(StatusLight.Off)
    motors.largeBC.steer(0, 50, 1, MoveUnit.Rotations)
})
```

### Загрузите и испытайте

Click **Download** and follow the instructions to get your code onto your EV3 Brick. Press the `center` button on the EV3 Brick to run the program.

### Поделиться

**Подумайте над этим:**

- Что вам показалось сложным?
- Were there any surprises?
- Как можно улучшить программу?
- Можно ли сделать вашу программу более рациональной? Возможно, вы использовали слишком много блоков?
- Существует ли более эффективный способ написания программы?
- Как можно использовать вашу программу в реальном мире?

## Continue _(45 min.)_

- Click on the **JavaScript** tab and experiment with changing the values in the code.
- Add a custom image or sounds from the `||brick:Brick||` or `||music:Music||` menus.
- Сделайте видеозапись своего проекта, в особенности его итоговой презентации и функционирования робота. Объясните некоторые важные функции вашей программы.
- Приложите изображение вашей программы с комментариями.
- Добавьте фото вашей рабочей группы!

## Source

Adapted from the LEGO® Education MINDSTORMS® EV3 lesson [Autonomous Parking](https://education.lego.com/en-us/lessons/mindstorms-ev3/autonomous-parking/).
