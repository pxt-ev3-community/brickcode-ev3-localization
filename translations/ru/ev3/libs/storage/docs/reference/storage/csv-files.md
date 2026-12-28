# CSV-файлы

Файлы CSV (значения, разделённые запятыми) хранят табличные данные в виде обычного текста. Значения разделяются запятыми или точками с запятой.

Используйте CSV-файлы для сохранения измерений, журналов, показаний датчиков и других данных, которые затем можно открыть в табличных редакторах.

## Создание CSV-файла

```blocks
storage.internal.overwriteCSVHeaders("scores.csv", ["Time", "Score"])
```

## Запись заголовков

```blocks
storage.internal.appendCSVHeaders("scores.csv", ["Time", "Score"])
```

## Запись строк

```blocks
storage.internal.appendCSV("scores.csv", [10, 20])
```

## Чтение строк

```blocks
let row = storage.internal.readCSVRow("scores.csv", 0)
```

## Чтение ячеек

```blocks
let value = storage.internal.readCSVCell("scores.csv", 0, 1)
```

## Подсчёт строк

```blocks
let rows = storage.internal.csvRowCount("scores.csv")
```

## Пример

```blocks
storage.setCSVSeparator(CSVSeparator.Comma)
storage.internal.overwriteCSVHeaders("data.csv", ["Time", "Distance"])
storage.internal.appendCSV("data.csv", [1, 100])
let distance = storage.internal.readCSVCell("data.csv", 1, 1)
```

## Примечания

- CSV-файлы сохраняются как обычный текст.
- Создание CSV-файла блоком **перезаписать заголовки CSV** удаляет всё существующее содержимое.
- В отличие от **добавить заголовки CSV**, блок **перезаписать заголовки CSV** не экранирует специальные символы (кавычки, разделители или переводы строк) в строках заголовков.
- Первая строка часто содержит заголовки столбцов.
- Табличные редакторы могут использовать запятую или точку с запятой в качестве разделителя в зависимости от региональных настроек.
- Используйте **разделитель CSV**, чтобы выбрать разделитель для чтения и записи CSV-файлов.
- CSV-файлы не отображаются в файловом менеджере EV3.

## См. также

- [Хранилище](/reference/storage)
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
