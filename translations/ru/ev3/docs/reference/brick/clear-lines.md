# очистить строки

Очистить несколько строк текста на экране контроллера.

```sig
brick.clearLines([1, 2, 3])
```

## Параметры

- **lines**: [массив](/types/array) номеров строк экрана для очистки (от `1` до `12`, нумерация с `1`).

## Пример

Вывести на экран четыре строки текста, сделать паузу `2` секунды и очистить строки `1` и `3`.

```blocks
brick.showString("Line 1", 1);
brick.showString("Line 2", 2);
brick.showString("Line 3", 3);
brick.showString("Line 4", 4);
pause(2000);
brick.clearLines([1, 3]);
```

## См. также

[очистить строку](/reference/brick/clear-line), [очистить экран](/reference/brick/clear-screen), [показать строку](/reference/brick/show-string)
