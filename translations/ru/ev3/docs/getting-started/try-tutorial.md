# Попробуйте

## Introduction @unplugged

Познакомьтесь с принципами программирования с использованием конструкторов EV3.

![Экран модуля EV3 с музыкальными нотами](/static/getting-started/01_EyesOn_Intro.png)

Мы рады помочь вам начать работу с конструкторами @boardname@. В рамках этого проекта мы расскажем вам, как подключить модуль EV3, поможем написать первую программу и научим управлять большим мотором, датчиком касания и датчиком цвета. Подготовка может занять до 45 минут.

## Turn on your EV3 Brick @unplugged

Включите модуль EV3 нажатием центральной кнопки.

![Кнопка включения](/static/getting-started/02_PowerOn.png)

## Connect Your EV3 Brick to Your Device @unplugged

Используйте USB-кабель для подключения модуля EV3 к устройству.

![Компьютер и кабель, подключённый к модулю EV3](/static/getting-started/03_insert-usb-02.png)

## Обработка нажатия на кнопку @fullscreen

Перетащите блок `||brick:on button||` из раздела «Кнопки» в секцию инструментов `||brick:Brick||`.

```blocks
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
})
```

## Change of mood @fullscreen

Перетащите блок экрана модуля `||brick:show mood||` внутрь блока `||brick:on button||`.
Выберите настроение `neutral` (нейтральное).

```blocks
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    brick.showMood(moods.neutral)
})
```

## Simulate @fullscreen

**Попробуйте ваш код в эмуляторе!**

Click the center button on the EV3 Brick in the web page. It should display the mood you selected on the screen. Не стесняйтесь использовать симулятор, чтобы проверять свой код во время этого туториала!

![Эмулятор блока EV3](/static/getting-started/simulate.png)

## Play some tunes @fullscreen

Перетащите музыкальный блок `||music:play sound effect||` под блок `||brick:show mood||`.
Выберите звуковой эффект `communication hello` («Скажи привет»).

```blocks
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    brick.showMood(moods.neutral)
    music.playSoundEffect(sounds.communicationHello)
})
```

## Download to your brick @unplugged

**Загрузка.** Нажмите на кнопку «**Загрузить**» и следуйте инструкциям на экране, чтобы загрузить свою программу в модуль EV3. Для запуска программы нажмите центральную кнопку на модуле EV3.

### Получилось?

Убедитесь, что в результате работы созданной программы на экране модуля появилось изображение глаз, а модуль EV3 воспроизводит сообщение «Привет!».

![Модуль EV3 с глазами на экране](/static/getting-started/05_EyesOn.png)

**Отлично!**

## Запустить снова

![Программа Try в папке BrkProg_Save в файловом менеджере на контроллере EV3 ](/static/getting-started/try-in-file-manager.png)

Используйте кнопки на модуле и перейдите на вкладку Файловый Менеджер.  Open the **BrkProg_SAVE** folder, select **Try** and click the center button to run it again.

## Connect a Large Motor @unplugged

Теперь вы будете учиться управлять большим мотором.

![Модуль EV3 и руки человека, подключающего большой мотор к порту D](/static/getting-started/06_PlugInLargeMotor.png)

Подключите большой мотор к **порту D** вашего модуля EV3 с помощью подходящего соединительного кабеля.

## Run a motor @fullscreen

Перетащите блок `||motors:run large A motor||` внутрь блока `||brick:on button||`.

```blocks
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    motors.largeA.run(50)
})
```

## Tune your motor @fullscreen

Измените значение `large motor A` на `large motor D`.
Click on the **(+)** sign and change to `1` rotation.

```blocks
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    motors.largeD.run(50, 1, MoveUnit.Rotations)
})
```

## Download @unplugged

**Загрузка.** Нажмите на кнопку «**Загрузить**» и следуйте инструкциям на экране, чтобы загрузить свою программу в модуль EV3. Для запуска программы нажмите центральную кнопку на модуле EV3.

### Did It Rotate?

Убедитесь, что мотор выполнил один оборот с мощностью 50 и затем прекратил работу.

Загрузите и запустите программу столько раз, сколько потребуется для проверки этой функции. Вы также можете изменить значения мощности и количества вращений мотора.

![Большой мотор D со стрелкой направления вращения, надпись «Р-р-р-р», рука человека, модуль EV3](/static/getting-started/08_WorkingLargeMotor.png)

## Connect a Touch Sensor @unplugged

Теперь мы будем управлять большим мотором с помощью датчика касания.

Подключите большой мотор к **порту D** и затем подключите датчик касания к **порту 1** вашего модуля EV3.

![Руки человека, подключающего датчик касания к порту 1 модуля EV3](/static/getting-started/09_Connect_Touch.png)

## Modify Your Program @fullscreen

- Добавьте блок датчика `||sensors:pause until touch 1 pressed||` на блок `||motors:run large motor D||`.

```blocks
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    sensors.touch1.pauseUntil(ButtonEvent.Pressed)
    motors.largeD.run(50, 1, MoveUnit.Rotations)
})
```

## Download @unplugged

**Загрузка.** Нажмите на кнопку «**Загрузить**» и следуйте инструкциям на экране, чтобы загрузить свою программу в модуль EV3. Для запуска программы нажмите центральную кнопку на модуле EV3.

### Нажмите на датчик касания

Убедитесь, что большой мотор совершил один оборот ПОСЛЕ нажатия на датчик касания.

Загрузите и запустите программу столько раз, сколько потребуется для проверки этой функции. Вы также можете изменить значения для датчика касания и большого мотора.

![Рука человека, нажимающего датчик касания, модуль EV3 и большой мотор](/static/getting-started/11_TouchMotorWorking.png)

## Connect a Color Sensor @unplugged

Теперь мы попытаемся управлять большим мотором с помощью другого датчика.

![Рука человека, подключающего датчик цвета к порту 4, большой мотор и модуль EV3](/static/getting-started/12_ConnectColor.png)

Подключите большой мотор к **порту D** и затем подключите датчик цвета к **порту 4**.

## Update your code @fullscreen

Using the same program, replace the `||sensors:pause until touch 1||` block with a `||sensors:pause color sensor 3||` for color block.

```blocks
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    sensors.color3.pauseUntilColorDetected(ColorSensorColor.Green)
    motors.largeD.run(50, 1, MoveUnit.Rotations)
})
```

Don't forget to select the color you want to detect (e.g., green)!

## Download @unplugged

**Загрузка.** Нажмите на кнопку «**Загрузить**» и следуйте инструкциям на экране, чтобы загрузить свою программу в модуль EV3. Для запуска программы нажмите центральную кнопку на модуле EV3.

### Place a Colored Brick in Front of the Color Sensor

Убедитесь, что большой мотор совершил один оборот ПОСЛЕ того, как датчик цвета обнаружил цветной кубик.

Загрузите и запустите программу столько раз, сколько потребуется для проверки этой функции. Вы также можете изменить значения для датчика цвета и большого мотора.

![Изображение: цветные кубики перед датчиком цвета, руки человека, модуль EV3](/static/getting-started/14_ColorSensorWorking.png)

## JavaScript @fullscreen

Перейдитена вкладку **JavaScript** и выберите цвет, который будет определять датчик цвета: Black (чёрный), Blue (синий), Green (зелёный), Yellow (жёлтый), Red (красный), White (белый) или Brown (коричневый). Пишите названия цветов с заглавной буквы.

```typescript
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    sensors.color3.pauseUntilColorDetected(ColorSensorColor.Blue)
    motors.largeD.run(50, 1, MoveUnit.Rotations)
})
```

## Отлично! @unplugged

Теперь вы знаете, как управлять некоторыми выходами и входами модуля EV3.
