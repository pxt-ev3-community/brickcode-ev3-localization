# Изображения

Создавайте, рисуйте и преобразуйте монохромные изображения и графику на экране EV3.

## Создание

```cards
images._spriteImage(img`.`)
images.createImage(178, 128)
images.screenImage().clone()
image.getDimension(images.screenImage(), ImageDimension.Width)
```

## Рисование

```cards
brick.drawImage(images.screenImage(), img`.`, 0, 0)
brick.drawLine(images.screenImage(), 0, 0, 10, 10, 1)
brick.drawRect(images.screenImage(), 0, 0, 20, 20, 1)
brick.fillRect(images.screenImage(), 0, 0, 20, 20)
brick.drawCircle(images.screenImage(), 10, 10, 5, 1)
brick.fillCircle(images.screenImage(), 10, 10, 5)
```

## Преобразование

```cards
images.screenImage().flipX()
images.screenImage().flipY()
images.screenImage().rotated(ImageRotation.Deg90)
images.screenImage().clear()
```

## См. также

[спрайт-изображение](/reference/images/sprite-image),
[создать изображение](/reference/images/create),
[клонировать](/reference/images/image/clone),
[получить размер](/reference/images/get-dimension),
[нарисовать изображение](/reference/brick/draw-image),
[нарисовать линию](/reference/images/draw-line),
[нарисовать прямоугольник](/reference/images/draw-rect),
[закрасить прямоугольник](/reference/images/fill-rect),
[нарисовать круг](/reference/images/draw-circle),
[закрасить круг](/reference/images/fill-circle),
[перевернуть горизонтально](/reference/images/image/flip-x),
[перевернуть вертикально](/reference/images/image/flip-y),
[повернуть](/reference/images/image/rotated),
[очистить](/reference/images/clear)
