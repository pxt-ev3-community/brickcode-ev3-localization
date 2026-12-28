# уровень звука (сырой)

Получает сырое 12-битное значение АЦП с датчика звука NXT.

```sig
sensors.nxtSound1.soundLevelRaw(NXTSoundSensorMode.Db)
```

Этот блок полезен для тонкой калибровки и фильтрации, когда шкала `0-100%` недостаточно точна.
**Примечание:** шкала сырых значений АЦП инвертирована. Значение `4095` соответствует полной тишине, а `0` — максимальной измеряемой громкости.

## Параметры

- **mode**: используемый режим аппаратного фильтра (`dB` — все частоты, `dBA` — профиль человеческого слуха).

## Возвращает

- [число](/types/number) от `0` (очень громко) до `4095` (тишина).

## Пример

Непрерывно считывать сырые невзвешенные данные о звуке (`dB`) и выводить их на экран контроллера EV3 для подбора собственных порогов.

```blocks
forever(function () {
    let raw = sensors.nxtSound1.soundLevelRaw(NXTSoundSensorMode.Db)
    brick.printValue("Raw Audio:", raw, 1)
})
```

## См. также

[уровень звука](/reference/sensors/nxt-sound-sensor/sound-level),
[установить диапазон дБ](/reference/sensors/nxt-sound-sensor/set-db-range),
[установить диапазон дБА](/reference/sensors/nxt-sound-sensor/set-dba-range)

```package
nxt-sound-sensor
```
