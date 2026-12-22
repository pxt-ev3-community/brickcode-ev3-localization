# секунды

Получить количество времени, отсчитываемое таймером в секундах.

Счетчик таймера начинается с `0` при запуске программы или [сбрасывается ](/reference/control/timer/reset). Количество возвращаемых секунд также включает в себя миллисекунды, если есть часть секунды.

## Возвращает

- [число](/types/number), которое представляет собой количество прошедшего времени в секундах с момента запуска или сброса таймера.

## Пример

Узнайте, сколько миллисекунд проходит между нажатиями кнопки `вниз` на контроллере.

```blocks
brick.buttonDown.onEvent(ButtonEvent.Pressed, function () {
    brick.showValue("DownButtonTime", control.timer1.seconds(), 1)
    control.timer1.reset()
})
```

## См. также

[millis](/reference/control/timer/millis), [reset](/reference/control/timer/reset)

