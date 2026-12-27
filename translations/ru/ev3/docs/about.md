# О редакторе

Добро пожаловать в редактор **Microsoft MakeCode** для **@boardname@**!

## Программирование: [Блоки](/blocks) или [JavaScript](/javascript)

Вы можете запрограммировать @boardname@ с помощью [Блоков](/blocks) или [JavaScript](/javascript) в вашем браузере:

```blocks
brick.buttonEnter.onEvent(ButtonEvent.Bumped, () => {
    motors.largeA.run(50)
})
```
```typescript
brick.buttonEnter.onEvent(ButtonEvent.Bumped, () => {
    motors.largeA.run(50)
})
```

Редактор работает в [большинстве современных браузеров](/browsers) и не требует установки. Сейчас требуется подключение к интернету; подробности смотрите на странице [работы офлайн](/offline). Взгляните на некоторые из [функций](/about/editor-features) редактора.

### ~ hint

#### Использование LEGO® MINDSTORMS® Education NXT

Редактор MakeCode работает с @boardname@. Чтобы создать код для LEGO® MINDSTORMS® Education NXT, вам нужно [загрузить](https://education.lego.com/downloads/retiredproducts/nxt/software) программное обеспечение для его программирования.

### ~

## Компиляция и прошивка: Ваша программа!

Когда код будет готов, подключите блок EV3 к компьютеру с помощью кабеля USB, чтобы он отображался как подключенный диск (с именем **@drivename@**).

Компиляция в машинный код из [блоков](/blocks) или [JavaScript](/javascript) происходит в браузере. Вы сохраняете двоичный файл программы в файл **.uf2**, который затем копируете на диск **@drivename@**. Процесс копирования устройство прошьётся новой программой.

### ~ hint

#### Поддержка Bluetooth

**Экспериментальная поддержка** для загрузки через Bluetooth теперь доступна. Пожалуйста, прочитайте страницу [Bluetooth](/bluetooth) для получения дополнительной информации.

### ~

## Эмулятор: протестируйсте свой код

Вы можете запустить свой код с помощью эмулятора @boardname@, все одном и том же окне браузера.
Эмулятор имеет поддержку экрана контроллера EV3, кнопок, датчиков и двигателей.

```sim
brick.buttonEnter.onEvent(ButtonEvent.Bumped, () => {
    motors.largeA.run(50)
    motors.mediumD.run(50)
    sensors.touch1.pauseUntil(ButtonEvent.Pressed)
    sensors.ultrasonic4.pauseUntil(UltrasonicSensorEvent.ObjectDetected)
})
```