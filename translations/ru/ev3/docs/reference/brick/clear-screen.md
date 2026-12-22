# Очистить экран

Очистить любой текст или числа, отображаемые на экране. Экран будет пустым.

```sig
brick.clearScreen();
```

## Пример

Очистить экран после отображения сообщения.

```blocks
brick.showString("This message will", 1);
brick.showString("self-destruct in:", 2);
brick.showString("seconds", 5);
for (let i = 0; i < 10; i++) {
    brick.showNumber(10 - i, 4);
    pause(1000);
}
brick.clearScreen();
```
