# Objekt in der Nähe?

## Anleitung @unplugged

Der digitale Ultraschallsensor erzeugt Schallwellen und liest ihre Echos aus, um Entfernungen zu Objekten in Zentimetern zu erkennen und zu messen. Erstelle ein Programm, das erkennt, wann sich ein Objekt in der Nähe befindet.

![Simulator mit Stein und Ultraschallsensor](/static/tutorials/object-near/ultrasonic-near.gif)

## Schritt 1

Öffne das `||variables:Variablen||`-Fach. Klicke auf "erstelle eine Variable" und erstelle eine Variable. Ziehen einen `||variables:setze Variable auf||` auf den Arbeitsbereich und lege sie in den `||Schleifen:dauerhaft||` Block.

```blocks
let item = 0
forever(function () {
    item = 0
})
```

## Schritt 2

Gehe zu `||variables: setze... auf ||`, klicke auf die Dropdown-Liste des Variablennamens und wähle "Variable umbenennen...". In dem Fenster, das erscheint, benenne die Variable in `Nähe` um, und klicke **Ok**.

```blocks
let Nähe = 0
forever(function () {
    Nähe = 0
})
```

## Schritt 3

Öffne das Steinmenü `||sensors:Sensoren||`. Ziehe den Block `||sensors:Ultraschallsensor Abstand||` heraus und ersetze die `0` im `||variables:setze Nähe auf||` Block.

```blocks
let nearness = 0
forever(function () {
    nearness = sensors.ultrasonic4.distance()
})
```

## Schritt 4

Hole dir einen `||logic:wenn dann||` Block aus der `||logic:Logik||` Schublade und platziere ihn unterhalb von `||variables:setze Nähe auf||`. Suche den `||logic:0 < 0||` Bedingungsblock und ersetze den `wahr` Wert der `||logic:wenn dann||` Bedingung mit ihm.

```blocks
let Nähe = 0
forever(function () {
    Nähe = sensors.ultrasonic4.distance()
    if (0 < 0) {

    }
})
```

## Schritt 5

Bewege die `||variables:Nähe||` Variable aus der `||variables:Variablen||` Schublade in den ersten Schlitz der `||logic:0 < ||` Bedingung. Ändere den Wert von `0` im zweiten Slot auf `50`. Dies setzt unsere Reichweite für ein nahes Objekt.

```blocks
let Nähe = 0
forever(function () {
    Nähe = sensors.ultrasonic4.distance()
    if (Nähe < 50) {

    }
})
```

## Schritt 6

Hole einen `||brick:Wert anzeigen||` Block aus der `||brick:Stein||` Toolbox Schublade und lege es in die `||logic:wenn... dann||` Bedingung. Setze den Text im ersten Slot auf `"Entfernung (cm)"`. Holen dir eine weitere `||variables:Nähe||` und lasse sie in den zweiten Slot fallen.

```blocks
let Nähe= 0
forever(function () {
    Nähe = sensors.ultrasonic4.distance()
    if (Nähe < 50) {
        brick.showValue("Entfernung (cm)", Nähe, 1)
    }
})
```

## Schritt 7

Fügen wir nun einen Ton als Warnung hinzu, wenn etwas in der Nähe ist. In der `||music:Musik||` Schublade, nehmen wir den `||music:Soundeffekt abspielen||` Block und lege es unter `||brick:zeige Zahl||`.

```blocks
let Nähe = 0
forever(function () {
    Nähe = sensors.ultrasonic4.distance()
    if (Nähe < 50) {
        brick.showValue("Entfernung (cm)", Nähe, 1)
        music.playSoundEffect(sounds.animalsCatPurr)
    }
})
```

## Schritt 8

Verwende im `|| music:Soundeffekt abspielen||` Block das Dropdown-Menü, um den `information detected` Soundeffekt auszuwählen.

![Sound-Effekt aus der Dropdown-Liste auswählen](/static/tutorials/object-near/play-sound-effect-dropdown.png)

Wenn ein Objekt in der Nähe ist, wird unser Baustein die Entfernung anzeigen, dass das Objekt in Zentimetern erkannt wird, und dann `"detected"` sagen.

```blocks
let Nähe = 0
forever(function () {
    Nähe = sensors.ultrasonic4.distance()
    if (nearness < 50) {
        brick.showValue("Entfernung (cm)", Nähe, 1)
        music.playSoundEffect(sounds.informationDetected)
    }
})
```

## Schritt 9

Um etwas Zeit zu haben, um die Nachricht zu sehen, lege eine kleine Pause mit `||loops:warte||` hinter den `||music:spiele Soundeffekt||` Block. Ändere die Zeit von `100` auf `1500` Millisekunden. Ziehe einen `||brick:Display löschen||` und lege ihn hinter `||loops:warte||`.

```blocks
let nearness = 0
forever(function () {
    nearness = sensors.ultrasonic4.distance()
    if (nearness < 50) {
        brick.showValue("Distanz (cm)", nearness, 1)
        music.playSoundEffect(sounds.informationDetected)
        pause(1500)
        brick.clearScreen()
    }
})
```

## Schritt 10

Verbinde deinen EV3-Stein jetzt über ein USB-Kabel mit dem Computer und klicke am unteren Bildschirmrand auf den **Download**-Knopf. Folge den Anweisungen um das Programm auf deinen EV3-Stein zu speichern.

Füge einen Ultraschallsensor an Port 4 deines EV3-Bausteins an. Teste dein Programm, indem du ein Objekt in unterschiedlichen Entfernungen vor den Ultraschallsensor stellst – ein Objekt mit 50 Zentimetern oder näher sollte erkannt werden.