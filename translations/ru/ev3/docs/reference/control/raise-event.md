# @дополнения

# Пример #example

Зарегистрируйте два события из источника `22`. Сделайте так, чтобы статус контроллера высвечивался, когда события `0` и ` 1` *вызваны*.

```blocks
const statusLighter = 22;

control.runInParallel(() => {
    for (let i = 0; i < 2; i++) {
        pause(1000);
        control.raiseEvent(statusLighter, i);
    }
})

control.onEvent(statusLighter, 0, () => {
    brick.setStatusLight(StatusLight.OrangePulse)
})

control.onEvent(statusLighter, 1, () => {
    brick.setStatusLight(StatusLight.GreenPulse)
})
```