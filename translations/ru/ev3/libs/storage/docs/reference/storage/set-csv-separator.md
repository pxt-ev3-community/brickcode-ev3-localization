# Разделитель CSV

Задаёт символ-разделитель, используемый для CSV-файлов.

Различные табличные редакторы и региональные настройки могут требовать разные разделители.

По умолчанию используется запятая.

## Пример

```blocks
storage.setCSVSeparator(CSVSeparator.Semicolon)
```

## Параметры

### sep

Тип разделителя CSV.

Доступные значения:

- `CSVSeparator.Comma`
- `CSVSeparator.Semicolon`

## Примечания

- Разделитель влияет на следующие блоки:

  - `перезаписать заголовки CSV`
  - `добавить заголовки CSV`
  - `добавить в CSV`
  - `прочитать строку CSV`
  - `прочитать ячейку CSV`
- Во многих европейских региональных настройках вместо запятых используется точка с запятой.

## См. также

- [Хранилище](/reference/storage)
- [CSV-файлы](/reference/storage/csv-files)
- [перезаписать заголовки CSV](/reference/storage/overwrite-csv-headers)
- [добавить заголовки CSV](/reference/storage/append-csv-headers)
- [добавить в CSV](/reference/storage/append-csv)
- [прочитать строку CSV](/reference/storage/read-csv-row)
- [прочитать ячейку CSV](/reference/storage/read-csv-cell)

```package
storage
```
