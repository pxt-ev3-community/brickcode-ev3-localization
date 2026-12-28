# повернуть

Вернуть новое изображение, повёрнутое на `90°`, `180°` или `-90°`.

```sig
images.screenImage().rotated(ImageRotation.Deg90)
```

Эта операция не изменяет исходное изображение.

## Параметры

- **deg**: угол поворота (`90°`, `180°` или `-90°`).

## Возвращает

- новое повёрнутое изображение [Image](/types/image).

## Пример

Повернуть спрайт стрелки на `90°` по часовой стрелке и нарисовать оба варианта на экране.

```blocks
let arrow = img`
    . . 1 . . . . .
    . . 1 1 . . . .
    1 1 1 1 1 . . .
    . . 1 1 . . . .
    . . 1 . . . . .
`
let turned = arrow.rotated(ImageRotation.Deg90)
brick.drawImage(images.screenImage(), arrow, 40, 50)
brick.drawImage(images.screenImage(), turned, 90, 50)
```

## См. также

[перевернуть горизонтально](/reference/images/image/flip-x), [перевернуть вертикально](/reference/images/image/flip-y), [клонировать](/reference/images/image/clone)
