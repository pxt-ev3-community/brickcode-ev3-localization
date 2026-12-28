# при получении сообщения

Выполняет код при отправке указанного транслируемого сообщения внутри программы.

```sig
broadcast.onMessageReceived(0, function () {
	
})
```

Регистрирует один или несколько обработчиков для именованного сообщения. Каждый раз, когда блок `||broadcast:отправить||` или `||broadcast:отправить и ждать||` отправляет это сообщение, выполняется зарегистрированный код. После завершения `body` обработчик автоматически сигнализирует о завершении работы, чтобы любой вызов `||broadcast:отправить и ждать||` мог продолжить выполнение.

## Параметры

- **message**: идентификатор отслеживаемого сообщения ([число](/types/number), обычно выбирается из списка **Сообщения** в блоках).
- **body**: код, который выполняется при получении сообщения.

## Пример

Мигать индикатором состояния и воспроизводить звук при отправке сообщения `Alert` нажатием центральной кнопки.

```blocks
enum Messages {
    Alert
}

broadcast.onMessageReceived(Messages.Alert, function () {
    brick.setStatusLight(StatusLight.OrangePulse)
    music.playTone(Note.C, music.beat(BeatFraction.Half))
    brick.setStatusLight(StatusLight.Green)
})

brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    broadcast.sendMessage(Messages.Alert)
})
```

## См. также

[отправить сообщение](/reference/broadcast/send-message),
[отправить сообщение и ждать](/reference/broadcast/send-message-and-pause),
[Трансляция](/reference/broadcast)

```package
broadcast
```
