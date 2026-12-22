# battery Property

Return the information about the battery

```sig
brick.batteryInfo(BatteryProperty.Level)
```

## Параметры

* property: the kind of information

## Возвращает

* a [number](/types/number) which represents the value of the property requested.

## Пример

Показывать уровень заряда батареи на экране. Также, установить индикатор на зеленый свет, если уровень батареи превышает 15%. Если уровень батареи ниже 15%, но выше 5%, то индикатор будет оранжевым. Но если уровень батареи ниже 5%, будет импульсный красный цвет.

```blocks
let battery = 0;
forever(function() {
    brick.showString("Battery level:", 1)
    brick.showNumber(battery, 2)
    battery = brick.batteryInfo(BatteryProperty.Level);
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

Or see all the values

```blocks
forever(function () {
    brick.showValue("bat V", brick.batteryInfo(BatteryProperty.Voltage), 1)
    brick.showValue("bat %", brick.batteryInfo(BatteryProperty.Level), 2)
    brick.showValue("bat I", brick.batteryInfo(BatteryProperty.Current), 3)
})
```