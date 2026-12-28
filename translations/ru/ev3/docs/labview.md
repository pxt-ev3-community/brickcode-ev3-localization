# Программирование с MakeCode

Это руководство помогает пользователям, которые привыкли работать с @boardname@ познакомиться с использованием блоков в MakeCode.

## Соедините блоки между собой

Как и в LabView, блоки в редакторе MakeCode можно перетаскивать и соединять между собой, чтобы создать последовательность инструкций программы.

Взгляните на программу LabView ниже: она **запускается**, включает двигатель A, ожидает секунду и, наконец, останавливает двигатель A.

![последовательность блоков](/static/labview/sequencing.png)

Блоки в MakeCode имеют схожие функции и соединяются друг с другом аналогичным образом: они прикрепляются к блоку `||loops:при начале||`, а затем соединяются друг с другом вертикально.

```blocks
motors.largeA.run(50)
pause(1000)
motors.largeA.stop()
```

Любую блочную программу можно преобразовать в JavaScript, и вы можете редактировать её, записывая код построчно.

```typescript
motors.largeA.run(50)
pause(1000)
motors.largeA.stop()
```

## Скачать на ваш EV3

Прежде чем запускать программу на EV3, вы можете сначала попробовать её в симуляторе. Редактор MakeCode включает в себя встроенный в браузер симулятор, позволяющий тестировать код. Вы можете вносить изменения в свою программу и проверять их в симуляторе, чтобы убедиться, что ваш код работает так, как вы хотите. Симулятор распознает изменения в коде и автоматически перезапускается для выполнения нового кода.

Когда вы будете готовы перенести свою программу на EV3, нажмите кнопку `|Скачать|` и следуйте инструкциям.

## Одиночные двигатели

Эта программа управляет большим двигателем в порту А несколькими различными способами. Она задает только скорость, а затем устанавливает скорость: на время, угол и количество оборотов.

![Одномоторные блоки](/static/labview/motors.png)

```blocks
motors.largeA.run(50);
motors.largeA.run(50, 1000, MoveUnit.MilliSeconds);
motors.largeA.run(50, 360, MoveUnit.Degrees);
motors.largeA.run(50, 1, MoveUnit.Rotations);
motors.largeA.stop();
```

## Рулевого управления

Блоки **рулевого управления** позволяют синхронизировать два мотора на точной скорости. Они также могут задавать продолжительность, угол или количество оборотов, которые должны совершить двигатели.

![Блоки рулевого управления](/static/labview/steer.png)

```blocks
motors.largeBC.steer(0, 50);
motors.largeBC.steer(0, 50, 1000, MoveUnit.MilliSeconds);
motors.largeBC.steer(0, 50, 360, MoveUnit.Degrees);
motors.largeBC.steer(0, 50, 1, MoveUnit.Rotations);
motors.largeBC.stop();
```

### ~ hint

Диапазон руления составляет от -200 до 200, в отличие от LabView, где использовались значения от -100 до 100.

### ~

## Независимое управление

Блок **независимого управления** регулирует скорость двух двигателей. Они обычно используются в роботах с дифференциальным приводом. В блоках также можно указать продолжительность, угол или количество оборотов.

![Блок независимого управления](/static/labview/tank.png)

```blocks
motors.largeBC.tank(50, 50);
motors.largeBC.tank(50, 50, 1000, MoveUnit.MilliSeconds);
motors.largeBC.tank(50, 50, 360, MoveUnit.Degrees);
motors.largeBC.tank(50, 50, 1, MoveUnit.Rotations);
motors.largeBC.stop();
```

## Торможение накатом и удержанием

По умолчанию все двигатели тормозят по инерции после завершения любой команды, использованной для перемещения. Изменить торможение накатом можно с помощью блока `||motors:установить удержание при тормозе||`.

![Блок торможения](/static/labview/brake.png)

```blocks
motors.largeD.setBrake(true);
motors.largeD.run(50, 1, MoveUnit.Rotations)
```

## Инвертирование или реверс и регулирование моторов

Если вы хотите изменить направление вращения двигателя, используйте блок `||motors:установить обратный ход||`.

![Блок торможения](/static/labview/invertmotor.png)

```blocks
motors.largeA.setInverted(true);
```

По умолчанию регулируется скорость двигателей. Это означает, что если ваш робот поднимется на горку, регулятор отрегулирует мощность в соответствии с требуемой скоростью. Вы можете отключить эту функцию с помощью команды `||motors:установить регулирование||`.

![Блок торможения](/static/labview/unregulatedmotor.png)

```blocks
motors.largeA.setRegulated(false);
```

## Контроллер

В категории **Контроллер** представлен ряд блоков для отображения графики на экране контроллера.

![изображение контроллера](/static/labview/brickimage.png)

```blocks
brick.clearScreen()
brick.showImage(images.expressionsWink)
```

![индикатор состояния контроллера](/static/labview/brickstatuslight.png)

```blocks
brick.setStatusLight(StatusLight.Off);
brick.setStatusLight(StatusLight.Red);
brick.setStatusLight(StatusLight.OrangePulse);
```

## Ожидание (пауза)

Нередко приходится ждать завершения задачи или изменения состояния датчика, например, нажатие датчика касания. Блоки `||loops:пауза||` и `||sensors:приостановить доl||` позволяют вашей программе ожидать определенный период времени.

![пауза на время](/static/labview/pausefortime.png)

```blocks
motors.largeD.run(50)
pause(1000)
motors.largeD.stop();
```

![приостановить до касания](/static/labview/pausefortouch.png)

```blocks
motors.largeD.run(50)
sensors.touch1.pauseUntil(ButtonEvent.Pressed)
motors.largeD.stop();
```

![пауза до расстояния](/static/labview/pausefordistance.png)

```blocks
motors.largeD.run(50)
sensors.ultrasonic4.pauseUntil(UltrasonicSensorEvent.ObjectNear)
motors.largeD.stop();
```

Также можно использовать блок `||loops:приостановить до||` для ожидания любого выражения [логического значения](/types/boolean). В процессе выполнения программа ожидает, пока условие (выражение) внутри не станет истинным.

```blocks
motors.largeD.run(50)
pauseUntil(() => sensors.touch1.isPressed())
motors.largeD.stop()
```

## Циклы

![Один цикл](/static/labview/loopinfinite.png)

```blocks
forever(() => {
    motors.largeD.run(50, 1, MoveUnit.Rotations);
    motors.largeD.run(-50, 1, MoveUnit.Rotations);
})
```

![Цикл пока](/static/labview/while.png)

```blocks
for(let i = 0; i < 10; i++) {
    motors.largeD.run(50, 1, MoveUnit.Rotations);
    motors.largeD.run(-50, 1, MoveUnit.Rotations);
}
let k = 0;
while(k < 10) {
    motors.largeD.run(50, 1, MoveUnit.Rotations);
    motors.largeD.run(-50, 1, MoveUnit.Rotations);    
    k++;
}
```

## Переменные

![Блок переменной](/static/labview/speedoflightvar.png)

```blocks
let light = 0;
forever(function () {
    light = sensors.color3.light(LightIntensityMode.Reflected);
    motors.largeD.run(light)
})
```

## Параллельные циклы

Вы можете запустить несколько циклов `||loops:постоянно||`, которые будут работать одновременно. На самом деле, в любой конкретный момент времени выполняется код в одном из циклов. Каждый цикл по очереди выполняет весь свой код, что приводит к их [_параллельному_](https://en.wikipedia.org/wiki/Concurrent_computing) выполнению.

![Несколько циклов, запущенных одновременно](/static/labview/multipleloops.png)

```blocks
forever(() => {
    motors.largeD.run(50, 1, MoveUnit.Rotations);
    motors.largeD.run(-50, 1, MoveUnit.Rotations);
})
forever(() => {
    brick.showImage(images.eyesMiddleRight)
    pause(1000)
    brick.showImage(images.eyesMiddleLeft)
    pause(1000)
})
```

## Условные конструкции

Блок `||logic:если||` позволяет выполнять разный код в зависимости от того, является ли какое-либо условие ([логическое](/types/boolean) выражение) `истинным` или `ложным`. Кроме того, это похоже на блок `||loops:переключить||`.

![Блок торможения](/static/labview/ife.png)

```blocks
forever(function() {
    if(sensors.touch1.isPressed()) {
        motors.largeD.run(50)
    } else {
        motors.largeD.stop()
    }
})
```

## Случайный

Блок `||math:случайно||` возвращает случайное число, выбранное из диапазона чисел.

![Блок торможения](/static/labview/random.png)

```blocks
forever(function () {
    motors.largeBC.steer(Math.randomRange(-5, 5), 50)
    pause(100)
})
```