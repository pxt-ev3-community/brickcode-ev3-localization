# Musik-Stein

## Anleitung @unplugged

Verwandle dein @boardname@ in ein Musikinstrument!

![Drück meine Knöpfe Nachricht](/static/tutorials/music-brick/press-my-buttons.png)

## Schritt 1

Öffne das `||brick:Stein||`-Fach. Ziehe aus dem Abschnitt **Display** einen `||brick:zeige Text an||`-Block auf die Arbeitsfläche, und lass ihn in den `||loops:beim Start||`-Block fallen. Du hörst und siehst wie der Block an der Stelle einrastet.

```blocks
brick.showString("Hallo Welt", 1)
```

## Schritt 2

Im `||brick:zeige Text an||` Block, gibst du den Text `"Drück meine Knöpfe!"` ein um `"Hello world"` zu ersetzen.

```blocks
brick.showString("Drück meine Knöpfe!", 1)
```

## Schritt 3

Öffne das `||brick:Stein||`-Fach. Ziehe aus dem Abschnitt **Stein/Knöpfe** einen `||brick:wenn Taste||` irgendwo auf den Arbeitsbereich.

```blocks
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {

})
brick.showString("Drück meine Knöpfe!", 1)
```

## Schritt 4

Öffne den `||music:Musik||` Werkzeugkasten. Ziehe **5** `||music:Musik spiele Ton||` Blöcke in den Arbeitsbereich und ziehe sie in den `||brick:wenn Knopf||` Block. **Hinweis:** Du kannst auch mit der rechten Maustaste auf einen Block klicken und "Duplizieren" wählen, um Blöcke zu kopieren.

```blocks
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    music.playTone(262, music.beat(BeatFraction.Half))
    music.playTone(262, music.beat(BeatFraction.Half))
    music.playTone(262, music.beat(BeatFraction.Half))
    music.playTone(262, music.beat(BeatFraction.Half))
    music.playTone(262, music.beat(BeatFraction.Half))
})
brick.showString("Drück meine Knöpfe!", 1)
```

## Schritt 5

Verwende in den `||music:spiele Ton||`Blöcken das Dropdown-Menü, um eine Note für jeden Block auzuwählen.  Du kannst auch die Dauer festlegen, wie lange jede Note abgespielt werden soll.

![Tonwahltastatur](/static/tutorials/music-brick/play-tone-dropdown.png)

```blocks
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    music.playTone(440, music.beat(BeatFraction.Half))
    music.playTone(494, music.beat(BeatFraction.Half))
    music.playTone(392, music.beat(BeatFraction.Half))
    music.playTone(196, music.beat(BeatFraction.Half))
    music.playTone(294, music.beat(BeatFraction.Whole))
})
brick.showString("Drück meine Knöpfe!", 1)
```

## Schritt 6

Verbinde deinen EV3-Stein jetzt über ein USB-Kabel mit dem Computer und klicke am unteren Bildschirmrand auf den **Download**-Knopf. Folge den Anweisungen um das Programm auf deinen EV3-Stein zu speichern.

Du kannst mehr `||brick:wenn Taste||`-Blöcke zum Arbeitsbereich hinzufügen und andere `||music:spiele Ton||` Melodien erstellen, wenn verschiedene Tasten gedrückt werden um deinen Baustein in ein Instrument zu verwandeln!