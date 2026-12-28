# Число строк CSV

Возвращает количество строк в CSV-файле.

Первая строка обычно содержит заголовки и учитывается при подсчёте.

## Пример

```blocks
let rows = storage.internal.csvRowCount("data.csv")
brick.printNumber(rows, 1)
```

## Параметры

### filename

Имя CSV-файла.

## Примечания

- Возвращает `0`, если файл пуст.
- Завершающая пустая строка, вызванная переводом строки CRLF в конце файла, игнорируется.
- Вызывает `read()`, поэтому на контроллере EV3 отсутствующий файл создаётся пустым.

## См. также

- [Хранилище](/reference/storage)
- [CSV-файлы](/reference/storage/csv-files)
- [добавить в CSV](/reference/storage/append-csv)
- [прочитать строку CSV](/reference/storage/read-csv-row)
- [прочитать ячейку CSV](/reference/storage/read-csv-cell)

```package
storage
```
