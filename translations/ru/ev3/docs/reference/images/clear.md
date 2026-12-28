# очистить

Стереть все пиксели в буфере изображения, заполнив его значениями `0` (пустой/белый цвет).

```sig
images.screenImage().clear()
```

Используйте `clear`, чтобы сбросить переменную закадрового буфера `Image` перед рисованием следующего кадра. Чтобы очистить сам дисплей модуля EV3, также можно использовать [очистить экран](/reference/brick/clear-screen).

## Пример

Создать закадровое изображение, нарисовать в нём круг, очистить его и вместо этого нарисовать прямоугольник.

```blocks
let picture = images.createImage(40, 40)
brick.drawCircle(picture, 20, 20, 15)
picture.clear()
brick.drawRect(picture, 5, 5, 30, 30)
brick.drawImage(images.screenImage(), picture, 60, 40)
```

## См. также

[создать изображение](/reference/images/create), [очистить экран](/reference/brick/clear-screen), [нарисовать изображение](/reference/brick/draw-image)
