# отправить сообщение и ждать

Отправляет транслируемое сообщение и приостанавливает текущий код до завершения работы обработчика.

```sig
broadcast.sendMessageAndPause(0)
```

Этот блок вызывает внутреннее событие трансляции для заданного сообщения, а затем ждёт завершения работы обработчика `||broadcast:когда получено||` для этого сообщения.

### ~ hint

#### Важные особенности работы

- Если для этого сообщения **не** задано ни одного обработчика, блок приостановит выполнение **навсегда**.
- Если для одного сообщения задано **несколько** обработчиков, выполнение продолжится сразу после завершения **первого** из них.
- Избегайте вызова `||broadcast:отправить и ждать||` с тем же сообщением внутри его собственного обработчика — это может привести к взаимной блокировке.

### ~

## Параметры

- **message**: идентификатор отправляемого сообщения ([число](/types/number), обычно выбирается из списка **Сообщения** в блоках).

## Пример

Выполнить два шага строго последовательно, дожидаясь завершения `Move` перед запуском `Beep`.

```blocks
enum Messages {
    Move,
    Beep
}

broadcast.onMessageReceived(Messages.Move, function () {
    motors.largeB.run(50, 1, MoveUnit.Rotations)
})

broadcast.onMessageReceived(Messages.Beep, function () {
    music.playTone(Note.C, music.beat(BeatFraction.Half))
})

broadcast.sendMessageAndPause(Messages.Move)
broadcast.sendMessageAndPause(Messages.Beep)
```

## См. также

[при получении сообщения](/reference/broadcast/on-message-received),
[отправить сообщение](/reference/broadcast/send-message),
[Трансляция](/reference/broadcast)

```package
broadcast
```
