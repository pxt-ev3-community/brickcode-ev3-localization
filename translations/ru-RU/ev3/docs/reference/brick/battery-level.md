# Уровень заряда батареи

Возвращает текущий уровень заряда батареи.

```sig
brick.batteryLevel();
```

## Возвращает

- [число,](/types/number) которое является текущим уровнем заряда батареи кирпича. Это процент от общего заряда, оставшейся в батарее.

## Пример

Показывать уровень заряда батареи на экране. Также, установить индикатор на зеленый свет, если уровень батареи превышает 15%. Если уровень батареи ниже 15%, но выше 5%, то индикатор будет оранжевым. Но если уровень батареи ниже 5%, будет импульсный красный цвет.

```blocks
let battery = 0;
forever(function() {
    brick.showString("Battery level:", 1)
    brick.showNumber(battery, 2)
    battery = brick.batteryLevel();
    if (battery > 15)
    {
        brick.setStatusLight(StatusLight.Green);
    } else if (battery > 5) {
        brick.setStatusLight(StatusLight.Orange);
    } else {
        brick.setStatusLight(StatusLight.RedPulse)
    }
    pause(30000)
})
```