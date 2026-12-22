# millis

Получить количество времени, отсчитываемое таймером в миллисекундах.

Счетчик таймера начинается с `0` при запуске программы или [сбрасывается ](/reference/control/timer/reset).

## Возвращает

- [число](/types/number), которое представляет собой количество прошедшего времени в миллисекундах с момента запуска или сброса таймера.

## Пример

Узнайте, сколько миллисекунд проходит между нажатиями кнопки `вниз` на контроллере.

```blocks
brick.buttonDown.onEvent(ButtonEvent.Pressed, function () {
    brick.showValue("DownButtonTime", control.timer1.millis(), 1)
    control.timer1.reset()
})
```

## См. также

[seconds](/reference/control/timer/seconds), [reset](/reference/control/timer/reset)

