# отправить сообщение

Отправляет транслируемое сообщение для запуска подходящих обработчиков без ожидания их завершения.

```sig
broadcast.sendMessage(0)
```

Этот блок вызывает внутреннее событие трансляции для указанного сообщения и сразу же возвращает управление. Все обработчики `||broadcast:когда получено||`, зарегистрированные для этого сообщения, выполняются параллельно.

Используйте `||broadcast:отправить и ждать||`, если нужно дождаться завершения обработчика перед продолжением текущего кода.

## Параметры

- **message**: идентификатор отправляемого сообщения ([число](/types/number), обычно выбирается из списка **Сообщения** в блоках).

## Пример

Запустить отдельный обработчик для обновления экрана при нажатии кнопки «Вверх».

```blocks
enum Messages {
    Start
}

broadcast.onMessageReceived(Messages.Start, function () {
    brick.clearScreen()
    brick.showString("Started!", 1)
})

brick.buttonUp.onEvent(ButtonEvent.Pressed, function () {
    broadcast.sendMessage(Messages.Start)
})
```

## См. также

[при получении сообщения](/reference/broadcast/on-message-received),
[отправить сообщение и ждать](/reference/broadcast/send-message-and-pause),
[Трансляция](/reference/broadcast)

```package
broadcast
```
