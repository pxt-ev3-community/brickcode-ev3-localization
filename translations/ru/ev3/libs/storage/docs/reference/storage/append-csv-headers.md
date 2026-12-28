# Добавить заголовки CSV

Дописывает строку с заголовками столбцов CSV в файл.

## Пример

```blocks
storage.internal.appendCSVHeaders("data.csv", ["Name", "Score"])
```

## Параметры

### filename

Имя CSV-файла.

Пример:

```typescript
"data.csv"
```

### headers

Массив названий заголовков для добавления.

## Примечания

- Значения CSV разделяются текущим выбранным разделителем CSV.
- Используйте блок `разделитель CSV`, чтобы изменить разделитель.
- Файлы `.csv` не отображаются в файловом менеджере EV3.

## См. также

- [Хранилище](/reference/storage)
- [CSV-файлы](/reference/storage/csv-files)
- [разделитель CSV](/reference/storage/set-csv-separator)
- [перезаписать заголовки CSV](/reference/storage/overwrite-csv-headers)
- [добавить в CSV](/reference/storage/append-csv)

```package
storage
```
