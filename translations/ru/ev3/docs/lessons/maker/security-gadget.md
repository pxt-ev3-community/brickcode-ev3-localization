# Создание охранного устройства

Создайте охранное устройство, которое смогло бы защитить ваши вещи, подав сигнал тревоги!

**Duration:** 45–90 min. · **Level:** Advanced · **Grades:** 6–8 (ages 11–14)

![Maker – Make a Security Gadget Main Image](/static/lessons/maker/make-a-security-gadget/lego-maker-security-detect.jpg)

## Установление взаимосвязей

В течение многих лет люди разрабатывали различные способы защиты своих вещей от кражи. Они изобретали простые системы сигнализации и даже ловушки!

![Make a Security Gadget 3 Stock Footage Images](/static/lessons/maker/make-a-security-gadget/three-stock.jpg)

**Look at the photos and think about:**

- What do you see?
- Видите ли вы возможности для конструирования?
- Какие проблемы здесь изображены?
- Как можно использовать кубики LEGO, программируемый модуль EV3, моторы и датчики?

### Вам потребуется

- [@boardname@ Core Set](https://education.lego.com/en-us/products/legomindstormseducationev3coreset/5003400)

Дополнительные материалы для охранного устройства:

- String
- Arts and crafts materials such as:
> * Cardboard
> * Construction paper
> * Pipe cleaners
> * Plastic or paper cups
> * Recycled materials
> * Rubber bands
> * Wire

### Необходимые знания

Для выполнения этого задания вам потребуется использовать датчики. You may want to try the [Use](/getting-started/use) or [Object Detection](/lessons/coding-activities/object-detection) activity before this one. Вы также можете начать выполнять это задание и изучить работу датчиков самостоятельно.

## Contemplate

Выполните шаги _«Алгоритм конструирования Maker»_ для данного урока:

- Определение сути проблемы
- Мозговой штурм
- Определение критериев оценки проекта
- Go Make
- Review and Revise Your Solution
- Communicate Your Solution

### Определение сути проблемы

1. Какие проблемы вы можете себе представить?
2. Выберите одну проблему и объясните партнёру, в чём она заключается.

### Brainstorm

После того как вы определили проблему, вы можете начинать искать способы её решения.

### ~hint

Some things to do while brainstorming:

- Используйте кубики LEGO, чтобы задокументировать новые идеи. Вы также можете записывать новые идеи на листе бумаги.
- Цель мозгового штурма — найти как можно больше решений поставленной задачи. Вы можете использовать значения параметров из раздела «Примеры решений» для начала работы.
- Поделитесь своими идеями и узнайте мнение других учащихся о них. Возможно, у вас появятся новые идеи!

### ~

### Определение критериев оценки проекта

- Необходимо предложить несколько идей. Теперь выберите лучшую идею для конструирования.
- Запишите два-три конкретных критерия, которым должен соответствовать ваш проект.

### Go Make

It is time to start making!

- Используйте детали из Базового набора @boardname@ и дополнительные материалы для персонализации вашего решения.
- В процессе работы проводите испытания и анализируйте свою модель, фиксируя все выполняемые вами усовершенствования.

### Review and Revise Your Solution

- Вам удалось решить проблему, определённую в начале урока?
- Взгляните на свои критерии оценки проекта. Насколько хорошо работает выбранное вами решение?
- Как можно улучшить вашу модель?

### Communicate Your Solution

После того как ваше решение будет готово, вы можете:

- сделать набросок, фото или видео своей модели;
- обозначить три самые важные части модели и объяснить, как они работают;
- поделиться результатами своей работы с другими учащимися.

## Продолжить

### Phone Protector - Sample Solution

Данный пример программы был создан для небольшой модели, которая подаёт звуковой сигнал, если кто-то её поднимает. Эта программа активирует сигнализацию, если объект будет поднят перед датчиком касания.

![Security Gadget Tinkering Example #1 – Phone Stand](/static/lessons/maker/make-a-security-gadget/lego-maker-security-gadget.jpg)

#### Программирование

1. Перетащите блок `||sensors:pause until touch||` и поместите его внутрь цикла `||loops:постоянно||`.
2. Change the event to `released` so the alarm triggers when the object is lifted off Touch Sensor `1`.
3. Перетащите блок `||music:play sound effect||` и поместите его под блоком `||sensors:pause until||`.
4. Выберите звук `mechanical horn1` («Механический сигнал 1»).

```blocks
forever(function () {
    sensors.touch1.pauseUntil(ButtonEvent.Released)
    music.playSoundEffect(sounds.mechanicalHorn1)
})
```

Нажмите на кнопку «**Загрузить**» и следуйте инструкциям на экране, чтобы загрузить свою программу в модуль EV3. Press the `center` button on the EV3 Brick to run the program.

### Пример решения: «Обнаружение объекта»

Данный пример программы был создан для небольшой модели, которая подаёт звуковой сигнал, если кто-то (или что-то) встречается на её пути. Эта программа активирует сигнализацию, если объект окажется перед ультразвуковым датчиком.

![Security Gadget Tinkering Example #2 – Mouse detector](/static/lessons/maker/make-a-security-gadget/lego-maker-security-detect.jpg)

#### Программирование

1. Перетащите блок `||sensors:pause until ultrasonic||` и поместите его внутрь цикла `||loops:постоянно||`.
2. Перетащите блок `||music:play sound effect||` и поместите его под блоком `||sensors:pause until||`.
3. Выберите звук `mechanical horn1` («Механический сигнал 1»).

```blocks
forever(function () {
    sensors.ultrasonic4.pauseUntil(UltrasonicSensorEvent.ObjectDetected)
    music.playSoundEffect(sounds.mechanicalHorn1)
})
```

Нажмите на кнопку «**Загрузить**» и следуйте инструкциям на экране, чтобы загрузить свою программу в модуль EV3. Press the `center` button on the EV3 Brick to run the program.

## Source

Adapted from the LEGO® Education MINDSTORMS® EV3 Maker lesson [Make a Security Gadget](https://education.lego.com/en-us/lessons/maker-middleschool/make-a-security-gadget/).
