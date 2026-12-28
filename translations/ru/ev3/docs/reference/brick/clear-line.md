# очистить строку

Очистить одну строку текста на экране контроллера.

```sig
brick.clearLine(1)
```

## Параметры

- **line**: номер строки экрана ([число](/types/number)) для очистки (от `1` до `12`, нумерация с `1`).

## Пример

Вывести на экран две строки текста, подождать `2` секунды и очистить только первую строку.

```blocks
brick.showString("First line", 1);
brick.showString("Second line", 2);
pause(2000);
brick.clearLine(1);
```

## См. также

[очистить строки](/reference/brick/clear-lines), [очистить экран](/reference/brick/clear-screen), [показать строку](/reference/brick/show-string)
