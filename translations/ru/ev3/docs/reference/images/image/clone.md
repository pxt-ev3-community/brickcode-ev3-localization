# клонировать

Создать независимую копию изображения.

```sig
images.screenImage().clone()
```

Изменение клонированной копии не меняет исходное изображение.

## Возвращает

- новое изображение [Image](/types/image), содержащее копию пикселей из `picture`.

## Пример

Клонировать спрайт стрелки, отразить копию по горизонтали и нарисовать обе стрелки на экране.

```blocks
let arrow = img`
    . . 1 . . . . .
    . . 1 1 . . . .
    1 1 1 1 1 . . .
    . . 1 1 . . . .
    . . 1 . . . . .
`
let flipped = arrow.clone()
flipped.flipX()
brick.drawImage(images.screenImage(), arrow, 40, 50)
brick.drawImage(images.screenImage(), flipped, 100, 50)
```

## См. также

[создать изображение](/reference/images/create), [перевернуть горизонтально](/reference/images/image/flip-x), [перевернуть вертикально](/reference/images/image/flip-y)
