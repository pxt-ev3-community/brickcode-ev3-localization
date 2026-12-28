# Прочитать строку CSV

Считывает строку из CSV-файла в виде массива строк.

Перед чтением CSV-файла настройте разделитель, который использовался при его создании.

## Пример

```blocks
let row = storage.internal.readCSVRow("scores.csv", 0)
```

## Параметры

### filename

Имя CSV-файла.

### row

Индекс строки для чтения с отсчётом от нуля (`0` — первая строка).

## Примечания

- Возвращает пустой массив, если `row` отрицательно, выходит за пределы диапазона или строка пустая.
- Вызывает `read()`, поэтому на контроллере EV3 отсутствующий файл создаётся пустым.

## См. также

- [Хранилище](/reference/storage)
- [CSV-файлы](/reference/storage/csv-files)
- [разделитель CSV](/reference/storage/set-csv-separator)
- [прочитать ячейку CSV](/reference/storage/read-csv-cell)
- [число строк CSV](/reference/storage/csv-row-count)

```package
storage
```
