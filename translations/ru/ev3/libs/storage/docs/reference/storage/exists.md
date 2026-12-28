# Существует ли файл

Проверяет, существует ли файл.

## Пример

```blocks
if (storage.internal.exists("log.rtf")) {
    brick.printString("Found", 1)
}
```

## Параметры

### filename

Имя файла для проверки.

## Примечания

- Возвращает `true`, если файл существует на контроллере EV3, или `false` в противном случае.
- В симуляторе браузера `exists` всегда возвращает `true`, так как прокси виртуальной файловой системы создаёт записи при обращении.

## См. также

- [Хранилище](/reference/storage)
- [размер файла](/reference/storage/size)
- [прочитать файл](/reference/storage/read)
- [удалить файл](/reference/storage/remove)

```package
storage
```
