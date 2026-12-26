# Make a Sound Machine

Сконструируйте проигрыватель, который мог бы воспроизводить ритм, музыку или просто шум!

**Duration:** 45–90 min. · **Level:** Beginner · **Grades:** 6–8 (ages 11–14)

![Maker – Make a Sound Machine Main Image](/static/lessons/maker/make-a-sound-machine/lego-maker-sound-machine-1.jpg)

## Установление взаимосвязей

Музыка — сочетание звуков, нот и ритма. Ритм — повторяющееся движение или набор движений, которые можно использовать разными способами. В различных механизмах ритм используется для обеспечения плавности хода. В музыке его также можно использовать для воспроизведения различных звуков.

![Sound Machine 3 Stock Footage Images](/static/lessons/maker/make-a-sound-machine/three-stock.jpg)

**Look at the photos and think about:**

- What do you see?
- Видите ли вы возможности для конструирования?
- Какие проблемы здесь изображены?
- Как можно использовать кубики LEGO, программируемый модуль EV3, моторы и датчики?

### Вам потребуется

- [@boardname@ Core Set](https://education.lego.com/en-us/products/legomindstormseducationev3coreset/5003400)

Дополнительные материалы для проигрывателя:

- небольшие музыкальные инструменты, например колокольчики, бубенчики и небольшие барабаны;
- Arts and crafts materials such as:
> * Cardboard
> * Construction paper
> * Pipe cleaners
> * Plastic or paper cups
> * Recycled materials
> * Rubber bands
> * Wire

### Необходимые знания

Для выполнения данного задания необходимо использовать датчики и различные значения вращения мотора. You may want to try the [Use](/getting-started/use) or [Object Detection](/lessons/coding-activities/object-detection) activity before this one. Вы также можете начать выполнять это задание и изучить работу датчиков и моторов самостоятельно.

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

### Пример решения: «Устройство воспроизведения ритма»

Эта программа была создана для небольшой модели, которая может выстукивать бит и ритм на любой поверхности.

![Sound Machine Tinkering Example](/static/lessons/maker/make-a-sound-machine/lego-maker-sound-machine.jpg)

#### Программирование

1. Перетащите блок `||motors:large motor A||` внутрь цикла `||loops:постоянно||`.
2. Нажмите кнопку **(+)**.
3. Change the rotations to `2`.
4. Перетащите блок `||loops:pause||` и поместите его под блоком мотора.
5. Установите значение продолжительности паузы равным `200` мс.
6. Перетащите блок `||run large motor A||` внутрь цикла `||loops:постоянно||`.
7. Нажмите кнопку **(+)**.
8. Установите значение мощности равным `100`.
9. Change the rotations to `1`.

```blocks
forever(function () {
    motors.largeA.run(50, 2, MoveUnit.Rotations)
    pause(200)
    motors.largeA.run(100, 1, MoveUnit.Rotations)
})
```

Нажмите на кнопку «**Загрузить**» и следуйте инструкциям на экране, чтобы загрузить свою программу в модуль EV3. Press the `center` button on the EV3 Brick to run the program.

### Пример решения: «Мелодия датчика цвета»

Вы можете также провести несколько экспериментов с использованием датчиков.

![Sound Machine Color Sensor](/static/lessons/maker/make-a-sound-machine/lego-maker-sound-machine-color-sensor.jpg)

#### Программирование

1. Перетащите блок логики `||logic:if else||` и поместите его внутрь цикла `||loops:постоянно||`.
2. Add a comparison checking if `||sensors:color sensor 3 color||` equals `blue`.
3. Drag a `||music:play tone||` block inside the `||logic:if||` branch and set the tone to `Middle G` (`392` Hz) for `1` beat.
4. Press **(+)** on `||logic:if else||` to add an `||logic:else if||` branch checking if `||sensors:color sensor 3 color||` equals `red`.
5. Inside it, play `High C` (`523` Hz) for `1/2` beat.
6. Press **(+)** again to add another `||logic:else if||` branch checking if `||sensors:color sensor 3 color||` equals `green`.
7. Inside it, play `High D` (`587` Hz) for `1/2` beat.

```blocks
forever(function () {
    if (sensors.color3.color() == ColorSensorColor.Blue) {
        music.playTone(392, music.beat(BeatFraction.Whole))
    } else if (sensors.color3.color() == ColorSensorColor.Red) {
        music.playTone(523, music.beat(BeatFraction.Half))
    } else if (sensors.color3.color() == ColorSensorColor.Green) {
        music.playTone(587, music.beat(BeatFraction.Half))
    }
})
```

Нажмите на кнопку «**Загрузить**» и следуйте инструкциям на экране, чтобы загрузить свою программу в модуль EV3. Press the `center` button on the EV3 Brick to run the program.

## Source

Adapted from the LEGO® Education MINDSTORMS® EV3 Maker lesson [Make a Sound Machine](https://education.lego.com/en-us/lessons/maker-middleschool/make-a-sound-machine/).
