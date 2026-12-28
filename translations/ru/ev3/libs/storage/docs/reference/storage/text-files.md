# Текстовые файлы

Расширение «Хранилище» можно использовать для чтения и записи текстовых файлов.

## Запись в файл

Используйте блок `перезаписать`, чтобы создать или перезаписать файл.

```blocks
storage.internal.overwrite("notes.rtf", "Hello EV3")
```

## Добавление текста

Используйте `добавить`, чтобы дописать новый текст в конец файла.

```blocks
storage.internal.append("notes.rtf", "New line")
```

## Чтение файла

```blocks
let text = storage.internal.read("notes.rtf")
```

## Удаление файла

```blocks
storage.internal.remove("notes.rtf")
```

## Проверка существования файла

```blocks
if (storage.internal.exists("notes.rtf")) {
    brick.printString("Found", 1)
}
```

## См. также

- [Хранилище](/reference/storage)
- [добавить текст](/reference/storage/append)
- [добавить новую строку](/reference/storage/append-line)
- [перезаписать файл](/reference/storage/overwrite)
- [прочитать файл](/reference/storage/read)
- [существует ли файл](/reference/storage/exists)
- [удалить файл](/reference/storage/remove)

```package
storage
```
