# Прочитать ячейку CSV

Считывает одну ячейку из CSV-файла в виде строки.

Перед чтением CSV-файла настройте разделитель, который использовался при его создании.

## Пример

```blocks
let value = storage.internal.readCSVCell("scores.csv", 0, 1)
```

## Параметры

### filename

Имя CSV-файла.

### row

Индекс строки с отсчётом от нуля (`0` — первая строка).

### column

Индекс столбца с отсчётом от нуля (`0` — первый столбец).

## Примечания

- Возвращает пустую строку, если `row` или `column` отрицательны или выходят за пределы диапазона.
- Вызывает `readCSVRow()` → `read()`, поэтому на контроллере EV3 отсутствующий файл создаётся пустым.

## См. также

- [Хранилище](/reference/storage)
- [CSV-файлы](/reference/storage/csv-files)
- [разделитель CSV](/reference/storage/set-csv-separator)
- [прочитать строку CSV](/reference/storage/read-csv-row)
- [число строк CSV](/reference/storage/csv-row-count)

```package
storage
```
