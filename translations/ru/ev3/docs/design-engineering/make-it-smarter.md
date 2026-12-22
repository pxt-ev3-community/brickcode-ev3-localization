# Сделайте робота умнее и быстрее

## Установление взаимосвязей

### Design Brief

Спроектируйте, постройте и запрограммируйте роботизированное существо, которое может воспринимать окружающую среду и реагировать следующим образом:

https://www.youtube.com/watch?v=y9-A_C_08KY

- Что необходимо роботам, показанным в этом видео, чтобы воспринимать окружающую среду, планировать и реагировать соответствующим образом?
- Какие органы чувств есть у людей и почему они важны для нас?
- Сколько органов чувств, подобных человеческим, демонстрируют роботы?

### Мозговой штурм

Обсудите различные варианты решения задания на проектирование.

Подумайте над этим:

- Какое это может быть существо?
- Как оно может двигаться?
- Что оно должно знать, чтобы быть в безопасности, в тепле (или прохладе) и иметь достаточно пищи?
- Ищет ли оно пищу, безопасное укрытие или тёплое место, чтобы погреться на солнышке?
- Ему нужно двигаться быстро или медленно?
- Нужно ли ему поворачиваться?
- Нужно ли ему двигаться спиной вперёд?

![Модуль EV3 и кубики](/static/lessons/make-it-smarter/bricks.png)

## Конструирование

### Build

Чтобы найти идеи для вдохновения, вспомните, как перемещаются различные животные. Собранный вами механизм может быть подключён или не подключён к модулю EV3. Для создания своей модели вы можете использовать элементы LEGO, изображённые на рисунке, а затем добавить другие элементы.

Другие конструкторские идеи

- [EV3 Frames]
- [Color Sensor 1]
- [Gyro Sensor]
- [Ultrasonic Sensor]
- [Touch Sensor]
- [Jaw]
- [Leg 1]
- [Leg 2]
- [Leg 3]

### ~hint

Если открыть инструкции при помощи нажатия на ссылки выше невозможно, нажмите на рисунок правой кнопкой мыши и выберите «Сохранить ссылку как...», чтобы загрузить файл в формате PDF.

### ~

### Программа

Перед тем как начать программировать, ответьте на следующие вопросы:

- Как вы запрограммируете способность робота чувствовать?
- Как вы запрограммируете способность робота реагировать на окружающую среду?
- Какие программные блоки вы будете использовать?

### ~hint

**Подсказка:** изучите различные программные блоки и меню датчиков.

### ~

### Пример решения

Это насекомое использует ультразвуковой датчик, чтобы обнаружить опасность и вовремя убежать от неё.

https://www.youtube.com/watch?v=PoeYoiXHHE4 <br/>
The Insect solution combines these building ideas:

- [EV3 Frames]
- [Leg 2]
- [Leg 3]
- [Ultrasonic Sensor]

Были собраны четыре копии ноги 3: передняя левая, задняя правая и две их зеркальные копии для передней правой и задней левой ноги.

Инструкции по сборке

[![Робот-насекомое](/static/lessons/make-it-smarter/insect-bot.jpg)](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/insect-94b8a46f0dc5082c9d78ddb734626dc9.pdf)

### ~hint

Если открыть инструкции при помощи нажатия на ссылки выше невозможно, нажмите на рисунок правой кнопкой мыши и выберите «Сохранить ссылку как...», чтобы загрузить файл в формате PDF.

### ~

### Пример решения

Программа проверяет, замечает ли ультразвуковой датчик какие-либо объекты рядом с роботом.

Программные блоки, включённые в цикл `||loops:постоянно||`, используются для выполнения следующих действий.

1. Включение `зелёного` индикатора состояния модуля EV3.
2. Ожидание обнаружения объекта ультразвуковым датчиком.
3. Включение моторов `A` и `D`, вращающихся в противоположных направлениях.
4. Wait for one and a half seconds (`1500` milli seconds).
5. Изменение направления вращения моторов `A` и `D`.
6. Подождите полторы секунды.
7. Выключить все моторы.
8. Make an insect chirping sound.
9. Создание бесконечного цикла, чтобы ультразвуковой датчик обнаруживал объекты, пока ваш робот-насекомое ползает вокруг.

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

### Загрузите и испытайте

Нажмите на кнопку «**Загрузить**» и следуйте инструкциям на экране, чтобы загрузить свою программу в модуль EV3. Для запуска программы нажмите центральную кнопку на модуле EV3.

## Contemplate

### Test and Analyze

As you work on your solution:
1. опишите какую-либо часть своей модели, которая работает особенно хорошо;
2. опишите какое-либо изменение конструкции, которое вы должны были сделать;
3. What will you try next?

### Review and Revise

Take a moment to reflect on your robot solution.

Подумайте над этим:

- Двигается ли робот, когда датчик включён?
- Если нет, что необходимо изменить, чтобы сделать более наглядной способность робота ощущать и реагировать?
- Какие другие действия можно добавить, чтобы сделать робота более реалистичным?

Укажите два способа, с помощью которых можно улучшить вашего робота.

## Продолжить

Персонализируйте свой проект:

- Добавьте/удалите детали LEGO, чтобы сделать движения робота более точными.
- Перейдите на вкладку JavaScript и попробуйте поменять значения различных переменных, используемых в программе.
- Добавьте любые изображения и звуки, выбрав соответствующие программные блоки из меню «Модуль» или «Музыка».
- Ваш робот напоминает какое-нибудь животное? Возможно, стоит использовать какие-нибудь дополнительные материалы для вашего проекта?

## Общение

Вот несколько идей.

- Сделайте видеозапись своего проекта, в особенности его итоговой презентации и функционирования робота. Объясните некоторые важные функции вашей программы.
- Составьте инструкцию по сборке вашей модели, сделав серию фотографий в процессе её разборки.
- Приложите изображение вашей программы с комментариями.
- Добавьте фото вашей рабочей группы!

Поздравляем! Что вы будете проектировать дальше?

[EV3 Frames]: <[Рамки EV3](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/ev3%20frames-5054ee378e624fb4cb31158d2fc8e5cf.pdf)>
[Color Sensor 1]: <[Датчик цвета 1](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/color%20sensor_v1-16a7231bdc187cd88a8da120c68f58d5.pdf)>
[Gyro Sensor]: <[Гироскопический датчик](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/gyro%20sensor-6f0fdbd82ae45fe0effa0ebf3f460f3d.pdf)>
[Ultrasonic Sensor]: <[Ультразвуковой датчик](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/ultrasonic%20sensor-a56156c72e8946ed4c58c5e69f3520d3.pdf)>
[Touch Sensor]: <[Датчик касания](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/touch%20sensor-868fda1b9d6070a0a034fb22456a7fc9.pdf)>
[Jaw]: [Челюсть]\(https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/jaw-ee93e8f3243e4d30cd34b0c337c33653.pdf\)
[Leg 1]: <[Нога 1](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/leg%201-c14624046ea3a95148820ed404f5ac65.pdf)>
[Leg 2]: <[Нога 3](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/leg%203-575d52ef15fb79f1e4d3350d36607160.pdf)>
[Leg 3]: <[Нога 3](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/leg%203-575d52ef15fb79f1e4d3350d36607160.pdf)>
