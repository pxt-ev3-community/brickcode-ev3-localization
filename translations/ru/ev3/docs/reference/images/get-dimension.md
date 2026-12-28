# получить размер

Получить ширину или высоту изображения в пикселях.

```sig
image.getDimension(images.screenImage(), ImageDimension.Width)
```

## Параметры

- **picture**: изображение [Image](/types/image), размер которого нужно измерить.
- **dimension**: нужное измерение: ширина (`ImageDimension.Width`) или высота (`ImageDimension.Height`).

## Возвращает

- [число](/types/number), обозначающее ширину или высоту изображения в пикселях.

## Пример

Создать изображение, измерить его ширину и высоту и вывести оба значения на экран.

```blocks
let myImage = img`
    . 1 1 . . .
    1 . . 1 . .
    1 . . 1 . .
    . 1 1 . . .
`
let w = image.getDimension(myImage, ImageDimension.Width)
let h = image.getDimension(myImage, ImageDimension.Height)
brick.showValue("width", w, 1)
brick.showValue("height", h, 2)
```

## См. также

[создать изображение](/reference/images/create), [клонировать](/reference/images/image/clone), [Изображение экрана](/reference/images/screen-image)
