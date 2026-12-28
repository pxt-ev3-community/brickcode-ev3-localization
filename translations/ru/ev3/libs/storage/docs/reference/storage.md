# Хранилище

Расширение «Хранилище» предоставляет доступ к файлам на контроллере EV3, включая временное, внутреннее и внешнее хранилище.

## Чтение

```cards
storage.internal.exists("data.rtf")
storage.internal.size("data.rtf")
storage.internal.read("data.rtf")
```

## Запись

```cards
storage.internal.overwrite("data.rtf", "Hello")
storage.internal.append("data.rtf", "Hello")
storage.internal.appendLine("data.rtf", "Hello")
```

## Управление

```cards
storage.internal.limit("data.rtf", 1024)
storage.internal.remove("data.rtf")
```

## CSV (Дополнительно)

```cards
storage.internal.overwriteCSVHeaders("data.csv", ["Time", "Distance"])
storage.internal.appendCSVHeaders("data.csv", ["Time", "Distance"])
storage.internal.appendCSV("data.csv", [1, 100])
storage.internal.readCSVRow("data.csv", 0)
storage.internal.readCSVCell("data.csv", 0, 1)
storage.internal.csvRowCount("data.csv")
storage.setCSVSeparator(CSVSeparator.Comma)
```

## Расположения хранилища

| Экземпляр           | Путь на EV3                                                                   | Описание                                                             |
| ------------------- | ----------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| `storage.temporary` | `/tmp/logs/`                                                                  | Файлы хранятся во временной памяти и удаляются при перезагрузке EV3. |
| `storage.internal`  | `/home/root/lms2012/prjs/BrkProg_SAVE/` (или `prjs/<path>` / абсолютный путь) | Файлы хранятся во внутренней файловой системе EV3.                   |
| `storage.external`  | `/media/card/`                                                                | Файлы хранятся на SD-карте.                                          |

## Пути к файлам

### Временное хранилище

Временные файлы сохраняются в памяти в `/tmp/logs/` и автоматически удаляются при перезагрузке EV3. Начальный символ `/` удаляется перед добавлением префикса `/tmp/logs/`.

Пример:

```blocks
storage.temporary.append("log.rtf", "Hello")
```

### Внутреннее хранилище

Файлы хранятся во внутренней файловой системе EV3.

Имя файла без указания пути автоматически сохраняется в:

```text
/home/root/lms2012/prjs/BrkProg_SAVE/
```

Пример:

```text
data.rtf → /home/root/lms2012/prjs/BrkProg_SAVE/data.rtf
```

Относительный путь сохраняется внутри каталога проектов EV3:

```text
Logs/data.rtf → /home/root/lms2012/prjs/Logs/data.rtf
```

Абсолютные пути Linux используются без изменений:

```text
/home/root/data.rtf → /home/root/data.rtf
```

При создании отсутствующего файла автоматически создаётся только один уровень родительского каталога (создание каталогов не рекурсивно).

### Внешнее хранилище

Файлы сохраняются на SD-карте в `/media/card/`. Начальный символ `/` удаляется перед добавлением префикса `/media/card/`.

Пример:

```blocks
storage.external.append("data.rtf", "Hello")
```

## Форматы файлов

### Текстовые файлы

Для файлов, которые должны отображаться и читаться в интерфейсе EV3, используйте расширение `.rtf`.

Пример:

```text
notes.rtf
```

### CSV-файлы

CSV-файлы можно использовать для хранения табличных данных.

Пример:

```text
data.csv
```

Файловый менеджер EV3 не отображает CSV-файлы.

## Автоматическое журналирование консоли

При загрузке пакета `storage` он автоматически удаляет `console.txt` из `storage.temporary` и регистрирует обработчик, который дописывает весь вывод `console` в `storage.temporary` (`console.txt`), ограничивая размер файла пределом в `65536` байт через `limit()`.

## Методы работы с буферами в TypeScript

Помимо перечисленных выше API блоков, каждый экземпляр `storage.Storage` предоставляет следующие методы TypeScript:

- `appendBuffer(filename: string, data: Buffer): void` — дописать сырые байты в новый или существующий файл.
- `overwriteWithBuffer(filename: string, data: Buffer): void` — заменить содержимое файла сырыми байтами.
- `readAsBuffer(filename: string): Buffer` — прочитать содержимое файла как `Buffer` (создаёт пустой файл, если его не существует).
- `dirname(filename: string): string` — вернуть часть пути с каталогом из `filename`.

## Поддержка симулятора

Некоторые файловые операции в симуляторе браузера работают иначе:

- `exists(filename)` в симуляторе всегда возвращает `true`, поскольку прокси `mmapRegistry` симулятора создаёт запись виртуального файла при обращении.
- `size(filename)` для несуществующих файлов возвращает `0` в симуляторе (на реальном контроллере EV3 возвращается `-1`).
- Каталоги в памяти симулируются как плоская структура, а большие файлы могут вести себя иначе, чем на реальном оборудовании.

Всегда проверяйте важный код работы с хранилищем на реальном контроллере EV3.

## См. также

- [Текстовые файлы](/reference/storage/text-files)
- [CSV-файлы](/reference/storage/csv-files)
- [добавить текст](/reference/storage/append)
- [добавить новую строку](/reference/storage/append-line)
- [перезаписать файл](/reference/storage/overwrite)
- [прочитать файл](/reference/storage/read)
- [существует ли файл](/reference/storage/exists)
- [размер файла](/reference/storage/size)
- [установить предел](/reference/storage/limit)
- [удалить файл](/reference/storage/remove)
- [разделитель CSV](/reference/storage/set-csv-separator)
- [перезаписать заголовки CSV](/reference/storage/overwrite-csv-headers)
- [добавить заголовки CSV](/reference/storage/append-csv-headers)
- [добавить в CSV](/reference/storage/append-csv)
- [прочитать строку CSV](/reference/storage/read-csv-row)
- [прочитать ячейку CSV](/reference/storage/read-csv-cell)
- [число строк CSV](/reference/storage/csv-row-count)

```package
storage
```
