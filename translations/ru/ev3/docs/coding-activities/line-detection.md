# Обнаружение линии

Напишите программу, которая позволит сделать дороги безопаснее и поможет водителям не заснуть за рулём и не попасть в аварию.

**Duration:** 45–90 min. · **Level:** Intermediate · **Grades:** 6–8 (ages 11–14)

[![Car following the line on the road — click to watch Connect video](/static/lessons/coding-activities/line-detection/car-road-line.jpg)](https://legoeducation.23video.com/v.ihtml/player.html?token=ee87465314f1ca7eb6a90c973c074756\&source=embed\&photo%5fid=19837734)

## Connect _(5 min.)_

Click the image above (or open the [Connect video](https://legoeducation.23video.com/v.ihtml/player.html?token=ee87465314f1ca7eb6a90c973c074756&source=embed&photo%5fid=19837734)) to watch the intro video.

**Think about:**

- Как автономные автомобили реагируют на различные сигналы светофора?
- Что может произойти, если водитель заснёт за рулём?
- Как обнаружить, что водитель засыпает?

## Construct _(15–30 min.)_

### Build

Сконструируйте автомобиль @boardname@, который может безопасно припарковаться без вмешательства водителя. Начните со сборки следующей модели:

[![EV3 robot with color sensor](/static/lessons/coding-activities/line-detection/ev3-robot-color-sensor-down.jpg)](https://le-www-live-s.legocdn.com/sc/media/lessons/mindstorms-ev3/building-instructions/ev3-rem-color-sensor-down-driving-base-d30ed30610c3d6647d56e17bc64cf6e2.pdf)

Соберите красный и зелёный «сигналы», которые ваш робот должен будет распознать. Вы можете использовать кубики LEGO, разноцветную клейкую ленту или маркер и белую бумагу. Инструкции по сборке:

[![Color Squares](/static/lessons/coding-activities/line-detection/ev3-color-squares.jpg)](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/color%20squares-0a88dfd98bb2e64b5b8151fc422bae36.pdf)

### ~hint

Если открыть инструкции при помощи нажатия на рисунки выше невозможно, нажмите на рисунок правой кнопкой мыши и выберите «Сохранить ссылку как...», чтобы загрузить файл в формате PDF.

### ~

### Проверьте

Перед тем как начать программировать, проверьте:

- Are all the wires correctly connected from the motors to ports `B` and `C`?
- Правильно ли установлены колёса?
- Свободно ли вращаются колёса?
- Are the wires connected from the Color Sensor to port `3`?

![EV3 Driving Base](/static/lessons/coding-activities/line-detection/ev3-robot-driving-base.jpg)

### Программа

Автономные автомобили должны автоматически распознавать сигналы светофора и реагировать на них. Напишите программу, которая заставит вашего робота останавливаться, когда включён красный сигнал светофора. Убедитесь, что ваш робот реагирует только на красный цвет. После того как программа будет готова и успешно пройдёт испытания, запрограммируйте робота продолжить движение, когда снова включится зелёный сигнал светофора.

**Before you program, think about:**

- Как вы запрограммируете робота распознавать цвета?
- Как вы запрограммируете робота останавливаться при обнаружении какого-либо цвета?
- Какие программные блоки вы будете использовать?

### ~hint

Consider using these blocks in your solution:

```block
loops.forever(function () {

})
motors.largeBC.steer(0, 50)
sensors.color3.pauseUntilColorDetected(ColorSensorColor.Red)
motors.stopAll()
```

### ~

### Sample Solution - Red light detection

1. Создать бесконечный цикл.
2. Запустить моторы `B` и `C` (движение вперёд).
3. Подождать, пока датчик цвета обнаружит красный цвет.
4. Выключить все моторы.

```blocks
loops.forever(function () {
    motors.largeBC.steer(0, 50)
    sensors.color3.pauseUntilColorDetected(ColorSensorColor.Red)
    motors.stopAll()
})
```

### Загрузите и испытайте

Нажмите на кнопку «**Загрузить**» и следуйте инструкциям на экране, чтобы загрузить свою программу в модуль EV3.

Поздравляем! Ваш робот останавливается, если включается красный сигнал светофора.

Now add to your program and have your robot drive forward again when the light changes from red to green.

### Пример решения: «Цикл обнаружения красного и зелёного цвета»

1. Запустить моторы `B` и `C` (движение вперёд).
2. Подождать, пока датчик цвета обнаружит красный цвет.
3. Выключить все моторы.
4. Подождать, пока датчик цвета обнаружит зелёный цвет.
5. Создать бесконечный цикл.

```blocks
loops.forever(function () {
    motors.largeBC.steer(0, 50)
    sensors.color3.pauseUntilColorDetected(ColorSensorColor.Red)
    motors.stopAll()
    sensors.color3.pauseUntilColorDetected(ColorSensorColor.Green)
})
```

### Загрузите и испытайте

Нажмите на кнопку «**Загрузить**» и следуйте инструкциям на экране, чтобы загрузить свою программу в модуль EV3.

## Contemplate _(35 min.)_

Чтобы сымитировать ситуацию, которая может произойти, если водитель заснул за рулём, ваш робот может подавать аварийный звуковой сигнал при пересечении линии. Такая функция предусмотрена на современных новых автомобилях.

Запрограммируйте своего робота на выполнение этой функции.

С помощью маркера или клейкой ленты обозначьте тёмную линию, которую будет пересекать ваш робот.

### ~hint

Consider using these blocks in your solution:

```block
motors.largeBC.steer(0, 50)
music.playSoundEffect(sounds.systemGeneralAlert)
```
### ~

### Пример решения: «Цикл обнаружения линии»

1. Запустить моторы `B` и `C` (движение вперёд и поворот в сторону линии).
2. Подождать, пока датчик цвета обнаружит чёрный цвет.
3. Воспроизвести `общий аварийный звуковой сигнал системы`.
4. Запустить моторы `B` и `C` (движение вперёд и поворот в противоположную сторону от линии).
5. Подождать, пока датчик цвета обнаружит белый цвет.
6. Создать бесконечный цикл.

```blocks
loops.forever(function () {
    motors.largeBC.steer(-30, 20)
    sensors.color3.pauseUntilColorDetected(ColorSensorColor.Black)
    music.playSoundEffect(sounds.systemGeneralAlert)
    motors.largeBC.steer(30, 20)
    sensors.color3.pauseUntilColorDetected(ColorSensorColor.White)
})
```

### Загрузите и испытайте

Нажмите на кнопку «**Загрузить**» и следуйте инструкциям на экране, чтобы загрузить свою программу в модуль EV3.

### Differentiation

Запрограммируйте робота двигаться по заданному пути в режиме автопилота. Вам необходимо написать программу, которая позволяет роботу распознавать тёмную или светлую линии и реагировать на них определённым образом. Ваш робот должен двигаться вдоль линии, не теряя контакт с ней.

Вам будет необходимо постоянно совершенствовать свою программу, чтобы робот двигался вдоль линии настолько плавно, насколько это возможно.

### ~hint

Consider using these blocks in your solution:

```block
while (true) {

}
motors.largeBC.steer(0, 50)
```

> **- ИЛИ -**

```block
if (true) {

} else {

}
```

### ~

### Sample Solutions - Line Following in Loop

#### Метод 1

1. Если датчик цвета обнаружит чёрный цвет, запустить моторы `B` и `C` (движение вперёд и поворот в сторону линии).
2. Если датчик цвета обнаружит белый цвет, запустить моторы `B` и `C` (движение вперёд и поворот в противоположную сторону от линии).
3. Создать бесконечный цикл.

```blocks
forever(function () {
    while (sensors.color3.color() == ColorSensorColor.Black) {
        motors.largeBC.steer(-30, 50)
    }
    while (sensors.color3.color() == ColorSensorColor.White) {
        motors.largeBC.steer(30, 50)
    }
})
```

#### Метод 2

1. Если датчик цвета обнаружит чёрный цвет, запустить моторы `B` и `C` (движение вперёд и поворот в сторону линии).
Если датчик цвета обнаружит белый цвет, запустить моторы `B` и `C` (движение вперёд и поворот в противоположную сторону от линии).
2. Создать бесконечный цикл.

```blocks
forever(function () {
    if (sensors.color3.color() == ColorSensorColor.Black) {
        motors.largeBC.steer(-30, 50)
    } else {
        motors.largeBC.steer(30, 50)
    }
})
```

### Загрузите и испытайте

Нажмите на кнопку «**Загрузить**» и следуйте инструкциям на экране, чтобы загрузить свою программу в модуль EV3.

### Поделиться

**Think about:**

- Что вам показалось сложным?
- Were there any surprises?
- Как можно улучшить программу?
- Можно ли сделать вашу программу более рациональной? Возможно, вы использовали слишком много блоков?
- Существует ли более эффективный способ написания программы?
- Как можно использовать вашу программу в реальном мире?

## Continue _(45 min.)_

- Перейдите на вкладку **JavaScript** и попробуйте поменять значения различных переменных, используемых в программе.
- Добавьте любые изображения или звуки из меню `||brick:Brick||` или `||music:Music||`.
- Сделайте видеозапись своего проекта, в особенности его итоговой презентации и функционирования робота. Объясните некоторые важные функции вашей программы.
- Приложите изображение вашей программы с комментариями.
- Добавьте фото вашей рабочей группы!

## Source

Adapted from the LEGO® Education MINDSTORMS® EV3 lesson [Line Detection](https://education.lego.com/en-us/lessons/mindstorms-ev3/line-detection/).
