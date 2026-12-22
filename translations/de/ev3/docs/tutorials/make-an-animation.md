# Erstelle eine eigene Animation

## Anleitung @unplugged

Erstelle eine eigene Animation für deinen EV3-Stein

![Knopfdruck auf EV3-Stein](/static/tutorials/make-an-animation/button-pressed.gif)

## Schritt 1

Öffne das `||brick:Stein||`-Fach. Ziehe den Block `||brick:zeige Text an||` auf die Arbeitsfläche und lasse ihn im Block `||loops:beim Start||` fallen. Du hörst und siehst wie der Block an der Stelle einrastet.

```blocks
brick.showString("Hallo Welt", 1) 
```

## Schritt 2

Gib im Block `||brick:zeige Text an||` den Text `"Drück meinen Knopf!"` ein, um `"Hallo Welt"` zu ersetzen.

```blocks
brick.showString("Drück meinen Knopf!", 1) 
```

## Schritt 3

Öffne das `||brick:Stein||`-Fach. Ziehe den Block `||brick:wenn Taste||` irgendwo auf die Arbeitsfläche.

```blocks
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () { 
     
}) 
brick.showString("Drück meinen Knopf!", 1) 
```

## Schritt 4

Öffne das `||brick:Stein||`-Fach. Ziehe den Block `||brick:zeige Bild an||` auf die Arbeitsfläche und lasse ihn im Block `||brick:wenn Taste||` fallen.

```blocks
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () { 
    brick.showImage(images.expressionsBigSmile) 
}) 
brick.showString("Drück meinen Knopf!", 1) 
```

## Schritt 5

Probiere deinen Code im EV3-Stein-Simulator aus!

Drücke die `Enter`-Taste und kontrolliere, ob das Bild wie erwartet angezeigt wird.

## Schritt 6

Öffne das `||brick:Stein||`-Fach. Ziehe den Block `||brick:stelle Stein-Statusleuchte auf||` auf die Arbeitsfläche und lasse ihn im Block `||brick:wenn Taste||` nach dem Block `||brick:zeige Bild an||` fallen.

```blocks
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () { 
    brick.showImage(images.expressionsBigSmile) 
    brick.setStatusLight(StatusLight.Orange) 
}) 
brick.showString("Drück meinen Knopf!", 1) 
```

## Schritt 7

Verbinde deinen EV3-Stein über ein USB-Kabel mit dem Computer und klicke am unteren Bildschirmrand auf **Download**. Folge den Anweisungen um das Programm auf deinen EV3-Stein zu speichern.
