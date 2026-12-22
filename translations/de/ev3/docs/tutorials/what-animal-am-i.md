# Welches Tier bin ich?

## Anleitung @unplugged

Erstelle verschiedene Tiereffekte mit deinem @boardname@.

![Errate, welches Tier es ist](/static/tutorials/what-animal-am-i/guess-animal.gif)

## Schritt 1

Öffne das `||brick:Stein||`-Fach. Ziehe einen `||brick:zeige Text an||` -Block aus dem **Screen**-Bereich auf die Arbeitsflächeund lasse sie in den `||loops:beim Start||`-Block fallen. Du hörst und siehst wie der Block an der Stelle einrastet.

```blocks
brick.showString("Hallo Welt", 1)
```

## Schritt 2

Tippe im `||brick:zeige Text||`-Block, den Text `"Guess the animal"` um `"Hello world"` zu ersetzen.

```blocks
brick.showString("Errate das Tier!", 1)
```

## Schritt 3

Öffne das `||brick:Stein||`-Fach. Zihe aus dem **Tasten**-Abschnitt, einen`||brick:wenn Taste||`-Block irgendwo auf ie Arbeitsfläche.

```blocks
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () { 
     
}) 
brick.showString("Errate das Tier!", 1)
```

## Schritt 4

Verwende im `||brick:wenn Taste||`-Block, das Dropdown-Menü um den `nach links` Button auszuwählen.

![Dropdown mit Tastenauswahl](/static/tutorials/what-animal-am-i/on-button-dropdown.png)

```blocks
brick.buttonLeft.onEvent(ButtonEvent.Pressed, function () { 
     
}) 
brick.showString("Errate das Tier!", 1) 
```

## Schritt 5

Öffne das `||brick:Stein||`-Fach. Ziehe aus dem **Tasten**-Bereich **3** weitere `||brick:wenn Taste||` Blöcke. Wähle mit dem Dropdown-Menü die Tasten `rechts`, `hoch`, und `runter` für diese 3 Blöcke.

```blocks
brick.buttonLeft.onEvent(ButtonEvent.Pressed, function () { 
     
}) 
brick.buttonRight.onEvent(ButtonEvent.Pressed, function () { 
     
}) 
brick.buttonUp.onEvent(ButtonEvent.Pressed, function () { 
     
}) 
brick.buttonDown.onEvent(ButtonEvent.Pressed, function () { 
     
}) 
brick.showString("Errate das Tier!", 1) 
```

## Schritt 6

Öffne das `||brick:Stein||`-Fach. Ziehe **4** `||brick:zeige Bild an||`-Blöcke auf die Arbeitsfläche und lass jeweils einen davon in jeden `||brick:wenn Taste||`-Block fallen.

```blocks
brick.buttonLeft.onEvent(ButtonEvent.Pressed, function () { 
    brick.showImage(images.expressionsBigSmile) 
}) 
brick.buttonRight.onEvent(ButtonEvent.Pressed, function () { 
    brick.showImage(images.expressionsBigSmile) 
}) 
brick.buttonUp.onEvent(ButtonEvent.Pressed, function () { 
    brick.showImage(images.expressionsBigSmile) 
}) 
brick.buttonDown.onEvent(ButtonEvent.Pressed, function () { 
    brick.showImage(images.expressionsBigSmile) 
}) 
brick.showString("Errate das Tier!", 0)
```

## Schritt 7

Verwende in den `||brick:zeige Bild an||`-Blöcken das Drop-down Menü um unterschiedliche Bilder für jeden Block zu zeigen.

![Dropdown mit Bildauswahl](/static/tutorials/what-animal-am-i/show-image-dropdown.png)

```blocks
brick.buttonLeft.onEvent(ButtonEvent.Pressed, function () {
    brick.showImage(images.expressionsMouth2shut)
})
brick.buttonRight.onEvent(ButtonEvent.Pressed, function () {
    brick.showImage(images.expressionsMouth1open)
})
brick.buttonUp.onEvent(ButtonEvent.Pressed, function () {
    brick.showImage(images.objectsBoom)
})
brick.buttonDown.onEvent(ButtonEvent.Pressed, function () {
    brick.showImage(images.objectsPirate)
})
brick.showString("Errate das Tier!", 0)
```

## Schritt 8

Öffne den `||music:Musik||` Werkzeugkasten. Ziehe**4** `||music:spiele Soundeffekt||`-Blöcke heraus und lasse jeweils einen in einen`||brick:wenn Taste||`-Block fallen, unmittebar nach dem `||brick:zeige Bild an||`-Block.

```blocks
brick.buttonLeft.onEvent(ButtonEvent.Pressed, function () {
    brick.showImage(images.expressionsMouth2shut)
    music.playSoundEffect(sounds.animalsCatPurr)
}) 
brick.buttonRight.onEvent(ButtonEvent.Pressed, function () {
    brick.showImage(images.expressionsMouth1open)
    music.playSoundEffect(sounds.animalsCatPurr)
})
brick.buttonUp.onEvent(ButtonEvent.Pressed, function () {
    brick.showImage(images.objectsBoom)
    music.playSoundEffect(sounds.animalsCatPurr)
})
brick.buttonDown.onEvent(ButtonEvent.Pressed, function () {
    brick.showImage(images.objectsPirate)
    music.playSoundEffect(sounds.animalsCatPurr)
})
brick.showString("Errate das Tier!", 0)
```

## Schritt 9

Verwende in jedem `||music:spiele Soundeffekt||`-Block das Dropdown-Menü um verschiedene Tierstimmen zum Abspielen auszuwählen.

![Dropdown mit Sound-Effekt-Auswahl](/static/tutorials/what-animal-am-i/play-sound-effect-dropdown.png)

```blocks
brick.buttonLeft.onEvent(ButtonEvent.Pressed, function () {
    brick.showImage(images.expressionsMouth2shut)
    music.playSoundEffect(sounds.animalsCatPurr)
})
brick.buttonRight.onEvent(ButtonEvent.Pressed, function () {
    brick.showImage(images.expressionsMouth1open)
    music.playSoundEffect(sounds.animalsDogBark1)
})
brick.buttonUp.onEvent(ButtonEvent.Pressed, function () {
    brick.showImage(images.objectsBoom)
    music.playSoundEffect(sounds.animalsElephantCall)
})
brick.buttonDown.onEvent(ButtonEvent.Pressed, function () {
    brick.showImage(images.objectsPirate)
    music.playSoundEffect(sounds.animalsSnakeHiss)
})
brick.showString("Errate das Tier!", 0)
```

## Schritt 10

Verbinde deinen EV3-Stein jetzt über ein USB-Kabel mit dem Computer und klicke am unteren Bildschirmrand auf den **Download**-Knopf. Folge den Anweisungen um das Programm auf deinen EV-Stein zu speichern.

Teste dein Programm mit einem Freund, indem du die Knöpfe rechts, links, oben und unten auf deinem Baustein drückst. Lasse deinen Freund erraten, welches Tier es ist!
