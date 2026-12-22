# @дополнения

## Пример #example

Отправьте созданную вами ошибку «красный код», если контроллер врезается в стену.

```blocks
let codeRed = 1
let codeBlue = 2
sensors.touch1.onEvent(ButtonEvent.Pressed, function () {
    control.panic(codeRed)  
})
```