# Добавить в CSV

Дописывает строку с числовыми данными CSV в файл.

## Пример

```blocks
storage.internal.appendCSV("data.csv", [10, 20, 30])
```

## Параметры

### filename

Имя CSV-файла.

Пример:

```typescript
"data.csv"
```

### data

Массив числовых значений для добавления.

## Примечания

- Значения CSV разделяются текущим выбранным разделителем CSV.
- Используйте блок `разделитель CSV`, чтобы изменить разделитель.
- Файлы `.csv` не отображаются в файловом менеджере EV3.

## См. также

- [Хранилище](/reference/storage)
- [CSV-файлы](/reference/storage/csv-files)
- [разделитель CSV](/reference/storage/set-csv-separator)
- [перезаписать заголовки CSV](/reference/storage/overwrite-csv-headers)
- [добавить заголовки CSV](/reference/storage/append-csv-headers)
- [прочитать строку CSV](/reference/storage/read-csv-row)
- [число строк CSV](/reference/storage/csv-row-count)

```package
storage
```
