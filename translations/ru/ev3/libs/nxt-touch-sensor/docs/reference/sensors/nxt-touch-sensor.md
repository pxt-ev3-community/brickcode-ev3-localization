# Датчик касания NXT

Датчик касания NXT — это аналоговый датчик, который определяет нажатие и отпускание его передней кнопки. С его помощью робот может ощущать препятствия вокруг себя, либо датчик можно использовать как кнопку запуска программы.

```cards
sensors.nxtTouch1.isPressed()
sensors.nxtTouch1.wasPressed()
sensors.nxtTouch1.onEvent(ButtonEvent.Pressed, function () {})
sensors.nxtTouch1.pauseUntil(ButtonEvent.Pressed)
```

## См. также

[нажат?](/reference/sensors/nxt-touch-sensor/is-pressed),
[был нажат?](/reference/sensors/nxt-touch-sensor/was-pressed),
[при событии](/reference/sensors/nxt-touch-sensor/on-event),
[пауза до](/reference/sensors/nxt-touch-sensor/pause-until)

```package
nxt-touch-sensor
```
