# Aufwachen!

## Anleitung @unplugged

Zeige unterschiedliche Stimmungen auf deinem @boardname@.

![Stimmung auf dem Bildschirm anzeigen](/static/tutorials/wake-up/show-mood.gif)

## Schritt 1 @fullscreen

Öffne das `||brick:Stein||`-Fach. Ziehe den `||brick:zeige Stimmung an||`-Block auf die Arbeitsfläche und lasse ihn im Block`||loops:beim Start||` fallen. Du hörst und siehst wie der Block an der Stelle einrastet.

```blocks
brick.showMood(moods.sleeping)
```

## Schritt 2

Beachte deinen EV3 Brick der mit geschlossenen Augen im Simulator schnarcht! Lass ihn uns wecken. Öffne den `||brick:Stein||` Werkzeugkasten erneut. Nimm **2** weitere `||brick:zeige Stimmung||` Blöcke und ziehe sie ebenfalls in `||loops:beim Start||`.

```blocks
brick.showMood(moods.sleeping) 
brick.showMood(moods.sleeping) 
brick.showMood(moods.sleeping) 
```

## Schritt 3

Im zweiten `||brick:zeige Stimmung an||`-Block, klicke auf das Dropdown-Menü um die müde Stimmung auszuwählen.

![Stimmungs-Dropdown-Auswahl anzeigen](/static/tutorials/wake-up/show-mood-dropdown-1.png)

```blocks
brick.showMood(moods.sleeping) 
brick.showMood(moods.tired) 
brick.showMood(moods.sleeping) 
```

## Schritt 4

In den dritten `||brick:zeige Stimmung an||`-Block, klicke auf das Dropdown-Menü um Liebesstimmung auszuwählen.

![Stimmungs-Dropdown-Auswahl anzeigen](/static/tutorials/wake-up/show-mood-dropdown-2.png)

```blocks
brick.showMood(moods.sleeping) 
brick.showMood(moods.tired) 
brick.showMood(moods.love)
```

## Schritt 5

Verbinde deinen EV3-Stein jetzt über ein USB-Kabel mit dem Computer und klicke am unteren Bildschirmrand auf den **Download**-Knopf. Folge den Anweisungen um das Programm auf deinen EV-Stein zu speichern.